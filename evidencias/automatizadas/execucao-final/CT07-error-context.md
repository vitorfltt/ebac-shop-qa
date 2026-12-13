# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.js >> Cenários do carrinho >> CT07 - Validar cabeçalho após alterar a quantidade no carrinho
- Location: tests/cart.spec.js:188:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('button', { name: /Cart\s*:/i }).locator('.mini-cart-items')
Timeout: 5000ms
- Expected  - 1
+ Received  + 2

- 2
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
  218 |     });
  219 | 
  220 |     await test.step('Atualizar a quantidade para duas unidades', async () => {
  221 |       await cartPage.incrementQuantity(
  222 |         product.name,
  223 |         product.size,
  224 |         product.color,
  225 |       );
  226 |       await expect(
  227 |         cartPage.getQuantity(product.name, product.size, product.color),
  228 |       ).toHaveValue(String(product.finalQuantity));
  229 |       await expect(cartPage.updateCartButton).toBeEnabled();
  230 |       await cartPage.updateCart();
  231 |       await expect(cartPage.getCartUpdatedMessage()).toContainText(
  232 |         'Carrinho atualizado.',
  233 |       );
  234 |       await expect(
  235 |         cartPage.getQuantity(product.name, product.size, product.color),
  236 |       ).toHaveValue(String(product.finalQuantity));
  237 |       await expect(
  238 |         cartPage.getLineTotal(product.name, product.size, product.color),
  239 |       ).toHaveText(moneyPattern(finalTotal));
  240 |       await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(finalTotal));
  241 |       await expect(cartPage.getTotal()).toHaveText(moneyPattern(finalTotal));
  242 |     });
  243 | 
  244 |     await test.step('Validar cabeçalho atualizado sem recarregar a página', async () => {
> 245 |       await expect(cartPage.cartItemCount).toHaveText(
      |                                            ^ Error: expect(locator).toHaveText(expected) failed
  246 |         String(product.finalQuantity),
  247 |       );
  248 |       await expect(cartPage.cartHeaderAmount).toHaveText(
  249 |         moneyPattern(finalTotal),
  250 |       );
  251 |     });
  252 |   });
  253 | 
  254 |   test('CT08 - Adicionar dois produtos e validar o total geral', async ({
  255 |     page,
  256 |   }) => {
  257 |     const homePage = new HomePage(page);
  258 |     const productPage = new ProductPage(page);
  259 |     const cartPage = new CartPage(page);
  260 |     const { product, secondProduct } = testData;
  261 |     const firstTotal = product.unitPrice * product.initialQuantity;
  262 |     const secondTotal = secondProduct.unitPrice * secondProduct.quantity;
  263 |     const cartTotal = firstTotal + secondTotal;
  264 |     const itemCount = product.initialQuantity + secondProduct.quantity;
  265 | 
  266 |     await test.step('Adicionar Ingrid Running Jacket com M e White', async () => {
  267 |       await addConfiguredProduct(homePage, productPage, {
  268 |         ...product,
  269 |         quantity: product.initialQuantity,
  270 |       });
  271 |     });
  272 | 
  273 |     await test.step('Adicionar Augusta Pullover Jacket com M e Red', async () => {
  274 |       await addConfiguredProduct(homePage, productPage, secondProduct);
  275 |     });
  276 | 
  277 |     await test.step('Validar os dois produtos e seus totais individuais', async () => {
  278 |       await expect(
  279 |         cartPage.getProductRow(product.name, product.size, product.color),
  280 |       ).toBeVisible();
  281 |       await expect(
  282 |         cartPage.getProductRow(
  283 |           secondProduct.name,
  284 |           secondProduct.size,
  285 |           secondProduct.color,
  286 |         ),
  287 |       ).toBeVisible();
  288 |       await expect(
  289 |         cartPage.getQuantity(product.name, product.size, product.color),
  290 |       ).toHaveValue(String(product.initialQuantity));
  291 |       await expect(
  292 |         cartPage.getUnitPrice(product.name, product.size, product.color),
  293 |       ).toHaveText(moneyPattern(product.unitPrice));
  294 |       await expect(
  295 |         cartPage.getLineTotal(product.name, product.size, product.color),
  296 |       ).toHaveText(moneyPattern(firstTotal));
  297 |       await expect(
  298 |         cartPage.getQuantity(
  299 |           secondProduct.name,
  300 |           secondProduct.size,
  301 |           secondProduct.color,
  302 |         ),
  303 |       ).toHaveValue(String(secondProduct.quantity));
  304 |       await expect(
  305 |         cartPage.getUnitPrice(
  306 |           secondProduct.name,
  307 |           secondProduct.size,
  308 |           secondProduct.color,
  309 |         ),
  310 |       ).toHaveText(moneyPattern(secondProduct.unitPrice));
  311 |       await expect(
  312 |         cartPage.getLineTotal(
  313 |           secondProduct.name,
  314 |           secondProduct.size,
  315 |           secondProduct.color,
  316 |         ),
  317 |       ).toHaveText(moneyPattern(secondTotal));
  318 |       await expect(cartPage.getSubtotal()).toHaveText(moneyPattern(cartTotal));
  319 |       await expect(cartPage.getTotal()).toHaveText(moneyPattern(cartTotal));
  320 |       await expect(cartPage.cartItemCount).toHaveText(String(itemCount));
  321 |     });
  322 |   });
  323 | 
  324 |   test('CT09 - Remover um produto e manter o outro no carrinho', async ({
  325 |     page,
  326 |   }) => {
  327 |     const homePage = new HomePage(page);
  328 |     const productPage = new ProductPage(page);
  329 |     const cartPage = new CartPage(page);
  330 |     const { product, secondProduct } = testData;
  331 |     const remainingTotal = product.unitPrice * product.initialQuantity;
  332 |     const secondTotal = secondProduct.unitPrice * secondProduct.quantity;
  333 |     const combinedTotal = remainingTotal + secondTotal;
  334 |     const combinedItemCount = product.initialQuantity + secondProduct.quantity;
  335 | 
  336 |     await test.step('Adicionar Ingrid Running Jacket ao carrinho', async () => {
  337 |       await addConfiguredProduct(homePage, productPage, {
  338 |         ...product,
  339 |         quantity: product.initialQuantity,
  340 |       });
  341 |     });
  342 | 
  343 |     await test.step('Adicionar Augusta Pullover Jacket ao carrinho', async () => {
  344 |       await addConfiguredProduct(homePage, productPage, secondProduct);
  345 |     });
```