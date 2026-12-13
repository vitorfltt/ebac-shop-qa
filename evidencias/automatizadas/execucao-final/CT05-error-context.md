# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.js >> Cenários do carrinho >> CT05 - Remover o único produto do carrinho
- Location: tests/cart.spec.js:47:3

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
  17  | 
  18  | async function addConfiguredProduct(homePage, productPage, product) {
  19  |   await homePage.navigate();
  20  |   await homePage.selectProduct(product.name);
  21  |   await expect(productPage.title).toHaveText(product.name);
  22  |   await expect(productPage.price).toHaveText(moneyPattern(product.unitPrice));
  23  |   await productPage.selectSize(product.size);
  24  |   await expect(selectedRadio(productPage.sizeGroup, product.size)).toBeChecked();
  25  |   await productPage.selectColor(product.color);
  26  |   await expect(
  27  |     selectedRadio(productPage.colorGroup, product.color),
  28  |   ).toBeChecked();
  29  |   await expect(productPage.variationId).toHaveValue(/^[1-9]\d*$/);
  30  |   await expect(productPage.stockAvailability).toContainText(
  31  |     /\d+\s+em estoque/i,
  32  |   );
  33  |   expect(await productPage.getAvailableStock()).toBeGreaterThan(0);
  34  |   await productPage.setQuantity(product.quantity);
  35  |   await expect(productPage.quantity).toHaveValue(String(product.quantity));
  36  |   await productPage.addToCart();
  37  |   await expect(productPage.getAddToCartSuccess()).toContainText(
  38  |     'foi adicionado no seu carrinho.',
  39  |   );
  40  |   await productPage.goToCart();
  41  |   await expect(
  42  |     productPage.page.getByRole('heading', { name: 'Carrinho', exact: true }),
  43  |   ).toBeVisible();
  44  | }
  45  | 
  46  | test.describe('Cenários do carrinho', () => {
  47  |   test('CT05 - Remover o único produto do carrinho', async ({ page }) => {
  48  |     const homePage = new HomePage(page);
  49  |     const productPage = new ProductPage(page);
  50  |     const cartPage = new CartPage(page);
  51  |     const { product } = testData;
  52  | 
  53  |     await test.step('Acessar a página inicial e selecionar o produto', async () => {
  54  |       await homePage.navigate();
  55  |       await expect(homePage.productCards.filter({ visible: true })).not.toHaveCount(
  56  |         0,
  57  |       );
  58  |       await homePage.selectProduct(product.name);
  59  |       await expect(productPage.title).toHaveText(product.name);
  60  |     });
  61  | 
  62  |     await test.step('Selecionar M e White e adicionar uma unidade', async () => {
  63  |       await productPage.selectSize(product.size);
  64  |       await expect(
  65  |         productPage.sizeGroup.getByRole('radio', {
  66  |           name: new RegExp(`^${product.size}(?:\\s+${product.size})?$`),
  67  |         }),
  68  |       ).toBeChecked();
  69  |       await productPage.selectColor(product.color);
  70  |       await expect(
  71  |         productPage.colorGroup.getByRole('radio', {
  72  |           name: new RegExp(`^${product.color}(?:\\s+${product.color})?$`),
  73  |         }),
  74  |       ).toBeChecked();
  75  |       await expect(productPage.variationId).toHaveValue(/^[1-9]\d*$/);
  76  |       await expect(productPage.stockAvailability).toContainText(
  77  |         /\d+\s+em estoque/,
  78  |       );
  79  |       await productPage.setQuantity(product.initialQuantity);
  80  |       await expect(productPage.quantity).toHaveValue(
  81  |         String(product.initialQuantity),
  82  |       );
  83  |       await productPage.addToCart();
  84  |       await expect(productPage.getAddToCartSuccess()).toContainText(
  85  |         'foi adicionado no seu carrinho.',
  86  |       );
  87  |       await productPage.goToCart();
  88  |     });
  89  | 
  90  |     await test.step('Validar o produto e a quantidade antes da remoção', async () => {
  91  |       const productRow = cartPage.getProductRow(
  92  |         product.name,
  93  |         product.size,
  94  |         product.color,
  95  |       );
  96  | 
  97  |       await expect(productRow).toBeVisible();
  98  |       await expect(
  99  |         cartPage.getQuantity(product.name, product.size, product.color),
  100 |       ).toHaveValue(String(product.initialQuantity));
  101 |       await expect(cartPage.cartItemCount).toHaveText(
  102 |         String(product.initialQuantity),
  103 |       );
  104 |     });
  105 | 
  106 |     await test.step('Remover o produto e validar o estado do carrinho', async () => {
  107 |       await cartPage
  108 |         .getRemoveProductLink(product.name, product.size, product.color)
  109 |         .click();
  110 | 
  111 |       await expect(
  112 |         cartPage.getProductRow(product.name, product.size, product.color),
  113 |       ).toHaveCount(0);
  114 |       await expect(cartPage.emptyCartMessage).toHaveText(
  115 |         'Seu carrinho está vazio.',
  116 |       );
> 117 |       await expect(cartPage.cartItemCount).toHaveText('0');
      |                                            ^ Error: expect(locator).toHaveText(expected) failed
  118 |     });
  119 |   });
  120 | 
  121 |   test('CT06 - Validar a persistência do carrinho após recarregar a página', async ({
  122 |     page,
  123 |   }) => {
  124 |     const homePage = new HomePage(page);
  125 |     const productPage = new ProductPage(page);
  126 |     const cartPage = new CartPage(page);
  127 |     const { product } = testData;
  128 |     const total = product.unitPrice * product.initialQuantity;
  129 | 
  130 |     await test.step('Adicionar Ingrid Running Jacket com M e White', async () => {
  131 |       await addConfiguredProduct(homePage, productPage, {
  132 |         ...product,
  133 |         quantity: product.initialQuantity,
  134 |       });
  135 |     });
  136 | 
  137 |     await test.step('Validar produto, variações, quantidade e valores', async () => {
  138 |       const row = cartPage.getProductRow(
  139 |         product.name,
  140 |         product.size,
  141 |         product.color,
  142 |       );
  143 | 
  144 |       await expect(row).toBeVisible();
  145 |       await expect(
  146 |         cartPage.getQuantity(product.name, product.size, product.color),
  147 |       ).toHaveValue(String(product.initialQuantity));
  148 |       await expect(
  149 |         cartPage.getUnitPrice(product.name, product.size, product.color),
  150 |       ).toHaveText(moneyPattern(product.unitPrice));
  151 |       await expect(
  152 |         cartPage.getLineTotal(product.name, product.size, product.color),
  153 |       ).toHaveText(moneyPattern(total));
  154 |       await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(total));
  155 |       await expect(cartPage.getTotal()).toHaveText(moneyPattern(total));
  156 |       await expect(cartPage.cartItemCount).toHaveText(
  157 |         String(product.initialQuantity),
  158 |       );
  159 |     });
  160 | 
  161 |     await test.step('Recarregar e confirmar a persistência do carrinho', async () => {
  162 |       await page.reload({ waitUntil: 'domcontentloaded' });
  163 | 
  164 |       const row = cartPage.getProductRow(
  165 |         product.name,
  166 |         product.size,
  167 |         product.color,
  168 |       );
  169 | 
  170 |       await expect(row).toBeVisible();
  171 |       await expect(
  172 |         cartPage.getQuantity(product.name, product.size, product.color),
  173 |       ).toHaveValue(String(product.initialQuantity));
  174 |       await expect(
  175 |         cartPage.getUnitPrice(product.name, product.size, product.color),
  176 |       ).toHaveText(moneyPattern(product.unitPrice));
  177 |       await expect(
  178 |         cartPage.getLineTotal(product.name, product.size, product.color),
  179 |       ).toHaveText(moneyPattern(total));
  180 |       await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(total));
  181 |       await expect(cartPage.getTotal()).toHaveText(moneyPattern(total));
  182 |       await expect(cartPage.cartItemCount).toHaveText(
  183 |         String(product.initialQuantity),
  184 |       );
  185 |     });
  186 |   });
  187 | 
  188 |   test('CT07 - Validar cabeçalho após alterar a quantidade no carrinho', async ({
  189 |     page,
  190 |   }) => {
  191 |     const homePage = new HomePage(page);
  192 |     const productPage = new ProductPage(page);
  193 |     const cartPage = new CartPage(page);
  194 |     const { product } = testData;
  195 |     const initialTotal = product.unitPrice * product.initialQuantity;
  196 |     const finalTotal = product.unitPrice * product.finalQuantity;
  197 | 
  198 |     await test.step('Adicionar uma unidade de Ingrid Running Jacket', async () => {
  199 |       await addConfiguredProduct(homePage, productPage, {
  200 |         ...product,
  201 |         quantity: product.initialQuantity,
  202 |       });
  203 |     });
  204 | 
  205 |     await test.step('Validar quantidade, preço e cabeçalho iniciais', async () => {
  206 |       await expect(
  207 |         cartPage.getQuantity(product.name, product.size, product.color),
  208 |       ).toHaveValue(String(product.initialQuantity));
  209 |       await expect(
  210 |         cartPage.getUnitPrice(product.name, product.size, product.color),
  211 |       ).toHaveText(moneyPattern(product.unitPrice));
  212 |       await expect(cartPage.cartItemCount).toHaveText(
  213 |         String(product.initialQuantity),
  214 |       );
  215 |       await expect(cartPage.cartHeaderAmount).toHaveText(
  216 |         moneyPattern(initialTotal),
  217 |       );
```