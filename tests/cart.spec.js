const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { testData } = require('../fixtures/testData');

function moneyPattern(amount) {
  const [whole, cents] = amount.toFixed(2).split('.');
  return new RegExp(`^\\s*R\\$\\s*${whole},${cents}\\s*$`);
}

function selectedRadio(group, option) {
  return group.getByRole('radio', {
    name: new RegExp(`^${option}(?:\\s+${option})?$`),
  });
}

async function addConfiguredProduct(homePage, productPage, product) {
  await homePage.navigate();
  await homePage.selectProduct(product.name);
  await expect(productPage.title).toHaveText(product.name);
  await expect(productPage.price).toHaveText(moneyPattern(product.unitPrice));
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
  expect(await productPage.getAvailableStock()).toBeGreaterThan(0);
  await productPage.setQuantity(product.quantity);
  await expect(productPage.quantity).toHaveValue(String(product.quantity));
  await productPage.addToCart();
  await expect(productPage.getAddToCartSuccess()).toContainText(
    'foi adicionado no seu carrinho.',
  );
  await productPage.goToCart();
  await expect(
    productPage.page.getByRole('heading', { name: 'Carrinho', exact: true }),
  ).toBeVisible();
}

test.describe('Cenários do carrinho', () => {
  test('CT05 - Remover o único produto do carrinho', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const { product } = testData;

    await test.step('Acessar a página inicial e selecionar o produto', async () => {
      await homePage.navigate();
      await expect(homePage.productCards.filter({ visible: true })).not.toHaveCount(
        0,
      );
      await homePage.selectProduct(product.name);
      await expect(productPage.title).toHaveText(product.name);
    });

    await test.step('Selecionar M e White e adicionar uma unidade', async () => {
      await productPage.selectSize(product.size);
      await expect(
        productPage.sizeGroup.getByRole('radio', {
          name: new RegExp(`^${product.size}(?:\\s+${product.size})?$`),
        }),
      ).toBeChecked();
      await productPage.selectColor(product.color);
      await expect(
        productPage.colorGroup.getByRole('radio', {
          name: new RegExp(`^${product.color}(?:\\s+${product.color})?$`),
        }),
      ).toBeChecked();
      await expect(productPage.variationId).toHaveValue(/^[1-9]\d*$/);
      await expect(productPage.stockAvailability).toContainText(
        /\d+\s+em estoque/,
      );
      await productPage.setQuantity(product.initialQuantity);
      await expect(productPage.quantity).toHaveValue(
        String(product.initialQuantity),
      );
      await productPage.addToCart();
      await expect(productPage.getAddToCartSuccess()).toContainText(
        'foi adicionado no seu carrinho.',
      );
      await productPage.goToCart();
    });

    await test.step('Validar o produto e a quantidade antes da remoção', async () => {
      const productRow = cartPage.getProductRow(
        product.name,
        product.size,
        product.color,
      );

      await expect(productRow).toBeVisible();
      await expect(
        cartPage.getQuantity(product.name, product.size, product.color),
      ).toHaveValue(String(product.initialQuantity));
      await expect(cartPage.cartItemCount).toHaveText(
        String(product.initialQuantity),
      );
    });

    await test.step('Remover o produto e validar o estado do carrinho', async () => {
      await cartPage
        .getRemoveProductLink(product.name, product.size, product.color)
        .click();

      await expect(
        cartPage.getProductRow(product.name, product.size, product.color),
      ).toHaveCount(0);
      await expect(cartPage.emptyCartMessage).toHaveText(
        'Seu carrinho está vazio.',
      );
      await expect(cartPage.cartItemCount).toHaveText('0');
    });
  });

  test('CT06 - Validar a persistência do carrinho após recarregar a página', async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const { product } = testData;
    const total = product.unitPrice * product.initialQuantity;

    await test.step('Adicionar Ingrid Running Jacket com M e White', async () => {
      await addConfiguredProduct(homePage, productPage, {
        ...product,
        quantity: product.initialQuantity,
      });
    });

    await test.step('Validar produto, variações, quantidade e valores', async () => {
      const row = cartPage.getProductRow(
        product.name,
        product.size,
        product.color,
      );

      await expect(row).toBeVisible();
      await expect(
        cartPage.getQuantity(product.name, product.size, product.color),
      ).toHaveValue(String(product.initialQuantity));
      await expect(
        cartPage.getUnitPrice(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(product.unitPrice));
      await expect(
        cartPage.getLineTotal(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(total));
      await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(total));
      await expect(cartPage.getTotal()).toHaveText(moneyPattern(total));
      await expect(cartPage.cartItemCount).toHaveText(
        String(product.initialQuantity),
      );
    });

    await test.step('Recarregar e confirmar a persistência do carrinho', async () => {
      await page.reload({ waitUntil: 'domcontentloaded' });

      const row = cartPage.getProductRow(
        product.name,
        product.size,
        product.color,
      );

      await expect(row).toBeVisible();
      await expect(
        cartPage.getQuantity(product.name, product.size, product.color),
      ).toHaveValue(String(product.initialQuantity));
      await expect(
        cartPage.getUnitPrice(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(product.unitPrice));
      await expect(
        cartPage.getLineTotal(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(total));
      await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(total));
      await expect(cartPage.getTotal()).toHaveText(moneyPattern(total));
      await expect(cartPage.cartItemCount).toHaveText(
        String(product.initialQuantity),
      );
    });
  });

  test('CT07 - Validar cabeçalho após alterar a quantidade no carrinho', async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const { product } = testData;
    const initialTotal = product.unitPrice * product.initialQuantity;
    const finalTotal = product.unitPrice * product.finalQuantity;

    await test.step('Adicionar uma unidade de Ingrid Running Jacket', async () => {
      await addConfiguredProduct(homePage, productPage, {
        ...product,
        quantity: product.initialQuantity,
      });
    });

    await test.step('Validar quantidade, preço e cabeçalho iniciais', async () => {
      await expect(
        cartPage.getQuantity(product.name, product.size, product.color),
      ).toHaveValue(String(product.initialQuantity));
      await expect(
        cartPage.getUnitPrice(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(product.unitPrice));
      await expect(cartPage.cartItemCount).toHaveText(
        String(product.initialQuantity),
      );
      await expect(cartPage.cartHeaderAmount).toHaveText(
        moneyPattern(initialTotal),
      );
    });

    await test.step('Atualizar a quantidade para duas unidades', async () => {
      await cartPage.incrementQuantity(
        product.name,
        product.size,
        product.color,
      );
      await expect(
        cartPage.getQuantity(product.name, product.size, product.color),
      ).toHaveValue(String(product.finalQuantity));
      await expect(cartPage.updateCartButton).toBeEnabled();
      await cartPage.updateCart();
      await expect(cartPage.getCartUpdatedMessage()).toContainText(
        'Carrinho atualizado.',
      );
      await expect(
        cartPage.getQuantity(product.name, product.size, product.color),
      ).toHaveValue(String(product.finalQuantity));
      await expect(
        cartPage.getLineTotal(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(finalTotal));
      await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(finalTotal));
      await expect(cartPage.getTotal()).toHaveText(moneyPattern(finalTotal));
    });

    await test.step('Validar cabeçalho atualizado sem recarregar a página', async () => {
      await expect(cartPage.cartItemCount).toHaveText(
        String(product.finalQuantity),
      );
      await expect(cartPage.cartHeaderAmount).toHaveText(
        moneyPattern(finalTotal),
      );
    });
  });

  test('CT08 - Adicionar dois produtos e validar o total geral', async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const { product, secondProduct } = testData;
    const firstTotal = product.unitPrice * product.initialQuantity;
    const secondTotal = secondProduct.unitPrice * secondProduct.quantity;
    const cartTotal = firstTotal + secondTotal;
    const itemCount = product.initialQuantity + secondProduct.quantity;

    await test.step('Adicionar Ingrid Running Jacket com M e White', async () => {
      await addConfiguredProduct(homePage, productPage, {
        ...product,
        quantity: product.initialQuantity,
      });
    });

    await test.step('Adicionar Augusta Pullover Jacket com M e Red', async () => {
      await addConfiguredProduct(homePage, productPage, secondProduct);
    });

    await test.step('Validar os dois produtos e seus totais individuais', async () => {
      await expect(
        cartPage.getProductRow(product.name, product.size, product.color),
      ).toBeVisible();
      await expect(
        cartPage.getProductRow(
          secondProduct.name,
          secondProduct.size,
          secondProduct.color,
        ),
      ).toBeVisible();
      await expect(
        cartPage.getQuantity(product.name, product.size, product.color),
      ).toHaveValue(String(product.initialQuantity));
      await expect(
        cartPage.getUnitPrice(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(product.unitPrice));
      await expect(
        cartPage.getLineTotal(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(firstTotal));
      await expect(
        cartPage.getQuantity(
          secondProduct.name,
          secondProduct.size,
          secondProduct.color,
        ),
      ).toHaveValue(String(secondProduct.quantity));
      await expect(
        cartPage.getUnitPrice(
          secondProduct.name,
          secondProduct.size,
          secondProduct.color,
        ),
      ).toHaveText(moneyPattern(secondProduct.unitPrice));
      await expect(
        cartPage.getLineTotal(
          secondProduct.name,
          secondProduct.size,
          secondProduct.color,
        ),
      ).toHaveText(moneyPattern(secondTotal));
      await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(cartTotal));
      await expect(cartPage.getTotal()).toHaveText(moneyPattern(cartTotal));
      await expect(cartPage.cartItemCount).toHaveText(String(itemCount));
    });
  });

  test('CT09 - Remover um produto e manter o outro no carrinho', async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const { product, secondProduct } = testData;
    const remainingTotal = product.unitPrice * product.initialQuantity;
    const secondTotal = secondProduct.unitPrice * secondProduct.quantity;
    const combinedTotal = remainingTotal + secondTotal;
    const combinedItemCount = product.initialQuantity + secondProduct.quantity;

    await test.step('Adicionar Ingrid Running Jacket ao carrinho', async () => {
      await addConfiguredProduct(homePage, productPage, {
        ...product,
        quantity: product.initialQuantity,
      });
    });

    await test.step('Adicionar Augusta Pullover Jacket ao carrinho', async () => {
      await addConfiguredProduct(homePage, productPage, secondProduct);
    });

    await test.step('Confirmar que os dois produtos estão presentes', async () => {
      await expect(
        cartPage.getProductRow(product.name, product.size, product.color),
      ).toBeVisible();
      await expect(
        cartPage.getProductRow(
          secondProduct.name,
          secondProduct.size,
          secondProduct.color,
        ),
      ).toBeVisible();
      await expect(cartPage.emptyCartMessage).toBeHidden();
      await expect(cartPage.cartItemCount).toHaveText(
        String(combinedItemCount),
      );
      await expect(cartPage.cartHeaderAmount).toHaveText(
        moneyPattern(combinedTotal),
      );
    });

    await test.step('Remover somente Augusta Pullover Jacket', async () => {
      await cartPage
        .getRemoveProductLink(
          secondProduct.name,
          secondProduct.size,
          secondProduct.color,
        )
        .click();

      await expect(
        cartPage.getProductRow(
          secondProduct.name,
          secondProduct.size,
          secondProduct.color,
        ),
      ).toHaveCount(0);
      await expect(
        cartPage.getProductRow(product.name, product.size, product.color),
      ).toBeVisible();
      await expect(cartPage.emptyCartMessage).toBeHidden();
    });

    await test.step('Validar produto restante e valores do carrinho', async () => {
      await expect(
        cartPage.getQuantity(product.name, product.size, product.color),
      ).toHaveValue(String(product.initialQuantity));
      await expect(
        cartPage.getUnitPrice(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(product.unitPrice));
      await expect(
        cartPage.getLineTotal(product.name, product.size, product.color),
      ).toHaveText(moneyPattern(remainingTotal));
      await expect(cartPage.getSubtotal()).toHaveText(
        moneyPattern(remainingTotal),
      );
      await expect(cartPage.getTotal()).toHaveText(
        moneyPattern(remainingTotal),
      );
      await expect(cartPage.cartItemCount).toHaveText(
        String(product.initialQuantity),
      );
      await expect(cartPage.cartHeaderAmount).toHaveText(
        moneyPattern(remainingTotal),
      );
      await expect(cartPage.emptyCartMessage).toBeHidden();
    });
  });
});
