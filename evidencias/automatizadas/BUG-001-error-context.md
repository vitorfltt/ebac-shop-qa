# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.js >> Cenários do carrinho >> CT05 - Remover o único produto do carrinho
- Location: tests/cart.spec.js:8:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('button', { name: /Cart\s*:/i }).locator('.mini-cart-items')
Timeout: 5000ms
- Expected  - 1
+ Received  + 2

- 0
+
+             	   1                

Call log:
  - Expect "toHaveText" getByRole('button', { name: /Cart\s*:/i }).locator('.mini-cart-items') with timeout 5000ms
  - waiting for getByRole('button', { name: /Cart\s*:/i }).locator('.mini-cart-items')
    14 × locator resolved to <span class="mini-cart-items">↵            ⇆   1                </span>
       - unexpected value "
            	   1                "

```

```yaml
- text: "1"
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const { HomePage } = require('../pages/HomePage');
  3  | const { ProductPage } = require('../pages/ProductPage');
  4  | const { CartPage } = require('../pages/CartPage');
  5  | const { testData } = require('../fixtures/testData');
  6  | 
  7  | test.describe('Cenários do carrinho', () => {
  8  |   test('CT05 - Remover o único produto do carrinho', async ({ page }) => {
  9  |     const homePage = new HomePage(page);
  10 |     const productPage = new ProductPage(page);
  11 |     const cartPage = new CartPage(page);
  12 |     const { product } = testData;
  13 | 
  14 |     await test.step('Acessar a página inicial e selecionar o produto', async () => {
  15 |       await homePage.navigate();
  16 |       await expect(homePage.productCards.filter({ visible: true })).not.toHaveCount(
  17 |         0,
  18 |       );
  19 |       await homePage.selectProduct(product.name);
  20 |       await expect(productPage.title).toHaveText(product.name);
  21 |     });
  22 | 
  23 |     await test.step('Selecionar M e White e adicionar uma unidade', async () => {
  24 |       await productPage.selectSize(product.size);
  25 |       await expect(
  26 |         productPage.sizeGroup.getByRole('radio', {
  27 |           name: new RegExp(`^${product.size}(?:\\s+${product.size})?$`),
  28 |         }),
  29 |       ).toBeChecked();
  30 |       await productPage.selectColor(product.color);
  31 |       await expect(
  32 |         productPage.colorGroup.getByRole('radio', {
  33 |           name: new RegExp(`^${product.color}(?:\\s+${product.color})?$`),
  34 |         }),
  35 |       ).toBeChecked();
  36 |       await expect(productPage.variationId).toHaveValue(/^[1-9]\d*$/);
  37 |       await expect(productPage.stockAvailability).toContainText(
  38 |         /\d+\s+em estoque/,
  39 |       );
  40 |       await productPage.setQuantity(product.initialQuantity);
  41 |       await expect(productPage.quantity).toHaveValue(
  42 |         String(product.initialQuantity),
  43 |       );
  44 |       await productPage.addToCart();
  45 |       await expect(productPage.getAddToCartSuccess()).toContainText(
  46 |         'foi adicionado no seu carrinho.',
  47 |       );
  48 |       await productPage.goToCart();
  49 |     });
  50 | 
  51 |     await test.step('Validar o produto e a quantidade antes da remoção', async () => {
  52 |       const productRow = cartPage.getProductRow(
  53 |         product.name,
  54 |         product.size,
  55 |         product.color,
  56 |       );
  57 | 
  58 |       await expect(productRow).toBeVisible();
  59 |       await expect(
  60 |         cartPage.getQuantity(product.name, product.size, product.color),
  61 |       ).toHaveValue(String(product.initialQuantity));
  62 |       await expect(cartPage.cartItemCount).toHaveText(
  63 |         String(product.initialQuantity),
  64 |       );
  65 |     });
  66 | 
  67 |     await test.step('Remover o produto e validar o estado do carrinho', async () => {
  68 |       await cartPage
  69 |         .getRemoveProductLink(product.name, product.size, product.color)
  70 |         .click();
  71 | 
  72 |       await expect(
  73 |         cartPage.getProductRow(product.name, product.size, product.color),
  74 |       ).toHaveCount(0);
  75 |       await expect(cartPage.emptyCartMessage).toHaveText(
  76 |         'Seu carrinho está vazio.',
  77 |       );
> 78 |       await expect(cartPage.cartItemCount).toHaveText('0');
     |                                            ^ Error: expect(locator).toHaveText(expected) failed
  79 |     });
  80 |   });
  81 | });
  82 | 
```