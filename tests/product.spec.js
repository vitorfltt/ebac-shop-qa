const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { testData } = require('../fixtures/testData');

function selectedRadio(group, option) {
  return group.getByRole('radio', {
    name: new RegExp(`^${option}(?:\\s+${option})?$`),
  });
}

async function clickBuyAndExpectDialog(page, productPage, expectedMessage) {
  const dialogPromise = page
    .waitForEvent('dialog', { timeout: 10_000 })
    .then(async (dialog) => {
      try {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe(expectedMessage);
      } finally {
        await dialog.accept();
      }
    });
  const addToCartPromise = productPage.addToCart();

  await Promise.all([dialogPromise, addToCartPromise]);
}

test.describe('Cenários da página de produto', () => {
  let productPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);

    await test.step('Acessar o produto pela vitrine', async () => {
      await homePage.navigate();
      await expect(homePage.productCards.filter({ visible: true })).not.toHaveCount(
        0,
      );
      await homePage.selectProduct(testData.product.name);
      await expect(productPage.title).toHaveText(testData.product.name);
    });
  });

  async function expectCartEmptyFromProductPage(page) {
    await cartPage.navigate();
    await expect(cartPage.emptyCartMessage).toHaveText(
      'Seu carrinho está vazio.',
    );
    await expect(cartPage.cartItemCount).toHaveText('0');
    await page.goBack();
    await expect(productPage.title).toBeVisible();
    await expect(productPage.title).toHaveText(testData.product.name);
  }

  test('CT02 - Impedir a inclusão sem selecionar as variações', async ({ page }) => {
    await test.step('Validar que o carrinho está vazio antes da tentativa', async () => {
      await expectCartEmptyFromProductPage(page);
    });

    await test.step('Confirmar que tamanho e cor não foram selecionados', async () => {
      await expect(
        productPage.sizeGroup.getByRole('radio', { checked: true }),
      ).toHaveCount(0);
      await expect(
        productPage.colorGroup.getByRole('radio', { checked: true }),
      ).toHaveCount(0);
    });

    await test.step('Tentar adicionar o produto e validar o diálogo', async () => {
      await clickBuyAndExpectDialog(
        page,
        productPage,
        testData.validationMessages.missingVariations,
      );
    });

    await test.step('Confirmar que o produto não foi adicionado', async () => {
      await expect(productPage.getAddToCartSuccess()).toBeHidden();
      await expectCartEmptyFromProductPage(page);
    });
  });

  test('CT03 - Impedir a inclusão da variação fora de estoque', async ({
    page,
  }) => {
    const { unavailableVariation } = testData;

    await test.step('Validar que o carrinho está vazio antes da tentativa', async () => {
      await expectCartEmptyFromProductPage(page);
    });

    await test.step('Selecionar XL e Red e validar indisponibilidade', async () => {
      await productPage.selectSize(unavailableVariation.size);
      await expect(
        selectedRadio(productPage.sizeGroup, unavailableVariation.size),
      ).toBeChecked();
      await productPage.selectColor(unavailableVariation.color);
      await expect(
        selectedRadio(productPage.colorGroup, unavailableVariation.color),
      ).toBeChecked();
      await expect(productPage.stockAvailability).toContainText(
        unavailableVariation.stockMessage,
      );
    });

    await test.step('Tentar adicionar e validar o bloqueio funcional', async () => {
      await clickBuyAndExpectDialog(
        page,
        productPage,
        unavailableVariation.dialogMessage,
      );
      await expect(productPage.getAddToCartSuccess()).toBeHidden();
      await expectCartEmptyFromProductPage(page);
    });
  });

  test('CT04 - Validar a quantidade mínima do produto', async () => {
    const { product } = testData;

    await test.step('Selecionar M e White e validar o estoque', async () => {
      await productPage.selectSize(product.size);
      await expect(selectedRadio(productPage.sizeGroup, product.size)).toBeChecked();
      await productPage.selectColor(product.color);
      await expect(
        selectedRadio(productPage.colorGroup, product.color),
      ).toBeChecked();
      await expect(productPage.stockAvailability).toContainText(
        /\d+\s+em estoque/,
      );
    });

    await test.step('Validar que a quantidade não fica abaixo de 1', async () => {
      await expect(productPage.quantity).toHaveValue(
        String(product.initialQuantity),
      );
      await productPage.decreaseQuantity();
      await expect(productPage.quantity).toHaveValue(
        String(product.initialQuantity),
      );
    });
  });

  test('CT10 - Impedir a inclusão de quantidade superior ao estoque', async ({
    page,
  }) => {
    const { product } = testData;
    let availableStock;

    await test.step('Confirmar que o carrinho está vazio antes da tentativa', async () => {
      await expectCartEmptyFromProductPage(page);
    });

    await test.step('Selecionar uma variação disponível e identificar o estoque', async () => {
      await productPage.selectSize(product.size);
      await expect(selectedRadio(productPage.sizeGroup, product.size)).toBeChecked();
      await productPage.selectColor(product.color);
      await expect(
        selectedRadio(productPage.colorGroup, product.color),
      ).toBeChecked();
      await expect(productPage.variationId).toHaveValue(/^[1-9]\d*$/);
      await expect(productPage.stockAvailability).toContainText(
        /\d+\s+em estoque/i,
      );
      availableStock = await productPage.getAvailableStock();
      expect(availableStock).toBeGreaterThan(0);
      await expect(productPage.quantity).toHaveAttribute(
        'max',
        String(availableStock),
      );
    });

    await test.step('Tentar informar uma quantidade acima do estoque', async () => {
      const excessQuantity = availableStock + 1;

      await productPage.setQuantity(excessQuantity);
      await expect(productPage.quantity).toHaveValue(String(excessQuantity));
      await expect.poll(() =>
        productPage.quantity.evaluate((input) => input.validity.rangeOverflow),
      ).toBe(true);
    });

    await test.step('Preparar a captura do evento nativo de validação', async () => {
      await productPage.quantity.evaluate((input) => {
        input.dataset.qaInvalidEventObserved = 'false';
        input.addEventListener(
          'invalid',
          () => {
            input.dataset.qaInvalidEventObserved = 'true';
          },
          { once: true },
        );
      });
    });

    await test.step('Confirmar o bloqueio da inclusão na página do produto', async () => {
      await productPage.addToCart();
      await expect(productPage.getAddToCartSuccess()).toBeHidden();
      await expect.poll(() =>
        productPage.quantity.evaluate((input) => input.validity.rangeOverflow),
      ).toBe(true);
      await expect(productPage.quantity).toHaveAttribute(
        'data-qa-invalid-event-observed',
        'true',
      );

      const validationMessage = await productPage.quantity.evaluate(
        (input) => input.validationMessage,
      );
      const validationMessagePattern = new RegExp(
        `^(?:O valor deve ser menor ou igual a|Value must be less than or equal to)\\s+${availableStock}\\.$`,
        'i',
      );

      expect(validationMessage).not.toBe('');
      expect(validationMessage).toMatch(validationMessagePattern);
    });

    await test.step('Validar que o produto não foi incluído no carrinho', async () => {
      await cartPage.navigate();
      await expect(cartPage.emptyCartMessage).toHaveText(
        'Seu carrinho está vazio.',
      );
      await expect(
        cartPage.getProductRow(product.name, product.size, product.color),
      ).toHaveCount(0);
      await expect(cartPage.cartItemCount).toHaveText('0');
    });
  });
});
