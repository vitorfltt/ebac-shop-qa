# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.js >> Cenários do carrinho >> CT09 - Remover um produto e manter o outro no carrinho
- Location: tests/cart.spec.js:324:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('button', { name: /Cart\s*:/i }).locator('.mini-cart-items')
Timeout: 5000ms
- Expected  - 1
+ Received  + 2

- 1
+
+             	   2                

Call log:
  - Expect "toHaveText" getByRole('button', { name: /Cart\s*:/i }).locator('.mini-cart-items') with timeout 5000ms
  - waiting for getByRole('button', { name: /Cart\s*:/i }).locator('.mini-cart-items')
    14 × locator resolved to <span class="mini-cart-items">↵            ⇆   2                </span>
       - unexpected value "
            	   2                "

```

```yaml
- text: "2"
```

# Test source

```ts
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
  346 | 
  347 |     await test.step('Confirmar que os dois produtos estão presentes', async () => {
  348 |       await expect(
  349 |         cartPage.getProductRow(product.name, product.size, product.color),
  350 |       ).toBeVisible();
  351 |       await expect(
  352 |         cartPage.getProductRow(
  353 |           secondProduct.name,
  354 |           secondProduct.size,
  355 |           secondProduct.color,
  356 |         ),
  357 |       ).toBeVisible();
  358 |       await expect(cartPage.emptyCartMessage).toBeHidden();
  359 |       await expect(cartPage.cartItemCount).toHaveText(
  360 |         String(combinedItemCount),
  361 |       );
  362 |       await expect(cartPage.cartHeaderAmount).toHaveText(
  363 |         moneyPattern(combinedTotal),
  364 |       );
  365 |     });
  366 | 
  367 |     await test.step('Remover somente Augusta Pullover Jacket', async () => {
  368 |       await cartPage
  369 |         .getRemoveProductLink(
  370 |           secondProduct.name,
  371 |           secondProduct.size,
  372 |           secondProduct.color,
  373 |         )
  374 |         .click();
  375 | 
  376 |       await expect(
  377 |         cartPage.getProductRow(
  378 |           secondProduct.name,
  379 |           secondProduct.size,
  380 |           secondProduct.color,
  381 |         ),
  382 |       ).toHaveCount(0);
  383 |       await expect(
  384 |         cartPage.getProductRow(product.name, product.size, product.color),
  385 |       ).toBeVisible();
  386 |       await expect(cartPage.emptyCartMessage).toBeHidden();
  387 |     });
  388 | 
  389 |     await test.step('Validar produto restante e valores do carrinho', async () => {
  390 |       await expect(
  391 |         cartPage.getQuantity(product.name, product.size, product.color),
  392 |       ).toHaveValue(String(product.initialQuantity));
  393 |       await expect(
  394 |         cartPage.getUnitPrice(product.name, product.size, product.color),
  395 |       ).toHaveText(moneyPattern(product.unitPrice));
  396 |       await expect(
  397 |         cartPage.getLineTotal(product.name, product.size, product.color),
  398 |       ).toHaveText(moneyPattern(remainingTotal));
  399 |       await expect(cartPage.getSubtotal()).toHaveText(
  400 |         moneyPattern(remainingTotal),
  401 |       );
  402 |       await expect(cartPage.getTotal()).toHaveText(
  403 |         moneyPattern(remainingTotal),
  404 |       );
> 405 |       await expect(cartPage.cartItemCount).toHaveText(
      |                                            ^ Error: expect(locator).toHaveText(expected) failed
  406 |         String(product.initialQuantity),
  407 |       );
  408 |       await expect(cartPage.cartHeaderAmount).toHaveText(
  409 |         moneyPattern(remainingTotal),
  410 |       );
  411 |       await expect(cartPage.emptyCartMessage).toBeHidden();
  412 |     });
  413 |   });
  414 | });
  415 | 
```