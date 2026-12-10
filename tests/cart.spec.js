const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { testData } = require('../fixtures/testData');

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
});
