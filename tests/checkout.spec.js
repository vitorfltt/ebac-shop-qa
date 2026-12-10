const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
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

test('CT01 - Concluir a jornada até o checkout sem enviar o pedido', async ({ page }) => {
  test.setTimeout(120_000);

  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const { product, billing, paymentMethod } = testData;
  const initialTotal = product.unitPrice * product.initialQuantity;
  const finalTotal = product.unitPrice * product.finalQuantity;

  await test.step('Acessar a página inicial e validar a vitrine', async () => {
    await homePage.navigate();
    await expect(
      page.getByRole('heading', {
        name: 'Produtos em destaque',
        exact: true,
      }),
    ).toBeVisible();
    await expect(homePage.productCards.filter({ visible: true })).not.toHaveCount(
      0,
    );
  });

  await test.step('Selecionar o produto na vitrine', async () => {
    await homePage.selectProduct(product.name);
    await expect(productPage.title).toHaveText(product.name);
    await expect(productPage.price).toHaveText(moneyPattern(product.unitPrice));
  });

  await test.step('Configurar a variação e a quantidade inicial', async () => {
    await productPage.selectSize(product.size);
    await expect(selectedRadio(productPage.sizeGroup, product.size)).toBeChecked();
    await productPage.selectColor(product.color);
    await expect(
      selectedRadio(productPage.colorGroup, product.color),
    ).toBeChecked();
    await expect(productPage.stockAvailability).toContainText(
      /\d+\s+em estoque/,
    );
    await productPage.setQuantity(product.initialQuantity);
    await expect(productPage.quantity).toHaveValue(
      String(product.initialQuantity),
    );
  });

  await test.step('Adicionar o produto ao carrinho', async () => {
    await productPage.addToCart();
    await expect(productPage.getAddToCartSuccess()).toContainText(
      'foi adicionado no seu carrinho.',
    );
    await productPage.goToCart();
    await expect(
      page.getByRole('heading', { name: 'Carrinho', exact: true }),
    ).toBeVisible();
  });

  await test.step('Validar produto, quantidade e totais iniciais do carrinho', async () => {
    const row = cartPage.getProductRow(product.name, product.size, product.color);
    await expect(row).toContainText(
      `${product.name} - ${product.size}, ${product.color}`,
    );
    await expect(
      cartPage.getUnitPrice(product.name, product.size, product.color),
    ).toHaveText(moneyPattern(product.unitPrice));
    await expect(
      cartPage.getQuantity(product.name, product.size, product.color),
    ).toHaveValue(String(product.initialQuantity));
    await expect(
      cartPage.getLineTotal(product.name, product.size, product.color),
    ).toHaveText(moneyPattern(initialTotal));
    await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(initialTotal));
    await expect(cartPage.getTotal()).toHaveText(moneyPattern(initialTotal));
  });

  await test.step('Atualizar quantidade e validar os novos totais', async () => {
    await cartPage.setQuantity(
      product.name,
      product.size,
      product.color,
      product.finalQuantity,
    );
    await expect(
      cartPage.getQuantity(product.name, product.size, product.color),
    ).toHaveValue(String(product.finalQuantity));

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

  await test.step('Acessar o checkout e validar o resumo do pedido', async () => {
    await cartPage.goToCheckout();
    await expect(
      page.getByRole('heading', { name: 'Checkout', exact: true }),
    ).toBeVisible();
    await expect(
      checkoutPage.getOrderProduct(product.name, product.size, product.color),
    ).toContainText(`${product.name} - ${product.size}, ${product.color}`);
    await expect(
      checkoutPage.getOrderQuantity(product.name, product.size, product.color),
    ).toHaveText(`× ${product.finalQuantity}`);
    await expect(checkoutPage.getSubtotal()).toHaveText(moneyPattern(finalTotal));
    await expect(checkoutPage.getTotal()).toHaveText(moneyPattern(finalTotal));
  });

  await test.step('Preencher dados fictícios e validar o checkout sem enviar o pedido', async () => {
    await checkoutPage.fillBillingDetails(billing);
    await checkoutPage.selectPaymentMethod(paymentMethod);
    await checkoutPage.acceptTerms();

    await expect(checkoutPage.billingFirstName).toHaveValue(billing.firstName);
    await expect(checkoutPage.billingLastName).toHaveValue(billing.lastName);
    await expect(checkoutPage.countryCombobox).toHaveText(billing.country);
    await expect(checkoutPage.billingAddress).toHaveValue(billing.address);
    await expect(checkoutPage.billingCity).toHaveValue(billing.city);
    await expect(checkoutPage.stateCombobox).toHaveText(billing.state);
    await expect(checkoutPage.billingPostcode).toHaveValue(billing.postcode);
    await expect(checkoutPage.billingPhone).toHaveValue(billing.phone);
    await expect(checkoutPage.billingEmail).toHaveValue(billing.email);
    await expect(
      page.getByRole('radio', { name: paymentMethod, exact: true }),
    ).toBeChecked();
    await expect(checkoutPage.termsCheckbox).toBeChecked();

    await expect(
      checkoutPage.getOrderProduct(product.name, product.size, product.color),
    ).toContainText(`${product.name} - ${product.size}, ${product.color}`);
    await expect(
      checkoutPage.getOrderQuantity(product.name, product.size, product.color),
    ).toHaveText(`× ${product.finalQuantity}`);
    await expect(checkoutPage.getSubtotal()).toHaveText(moneyPattern(finalTotal));
    await expect(checkoutPage.getTotal()).toHaveText(moneyPattern(finalTotal));
    await expect(checkoutPage.getPlaceOrderButton()).toBeVisible();
    await expect(checkoutPage.getPlaceOrderButton()).toBeEnabled();
  });
});
