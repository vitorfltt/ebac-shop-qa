class CartPage {
  constructor(page) {
    this.page = page;
    this.cartTable = page.getByRole('table').filter({
      has: page.getByRole('columnheader', { name: 'Product', exact: true }),
    });
    this.emptyCartMessage = page.getByRole('status').filter({
      hasText: 'Seu carrinho está vazio.',
    });
    this.cartHeader = page.getByRole('button', { name: /Cart\s*:/i });
    this.cartItemCount = this.cartHeader.locator('.mini-cart-items');
    this.cartHeaderAmount = this.cartHeader.locator(
      '.woocommerce-Price-amount',
    );
    this.summaryTable = page.getByRole('table').filter({
      has: page.getByRole('rowheader', { name: 'Total', exact: true }),
    });
    this.updateCartButton = page.getByRole('button', {
      name: 'Update Cart',
      exact: true,
    });
    this.cartUpdatedMessage = page.getByRole('alert').filter({
      hasText: 'Carrinho atualizado.',
    });
    this.checkoutLink = page.getByRole('link', {
      name: /^Concluir compra/,
    });
  }

  async navigate() {
    await this.page.goto('/carrinho/', { waitUntil: 'domcontentloaded' });
  }

  getProductRow(productName, size, color) {
    return this.cartTable.getByRole('row').filter({
      has: this.page.getByRole('link', {
        name: `${productName} - ${size}, ${color}`,
        exact: true,
      }),
    });
  }

  getUnitPrice(productName, size, color) {
    return this.getProductRow(productName, size, color)
      .locator('td.product-price');
  }

  getQuantity(productName, size, color) {
    return this.getProductRow(productName, size, color).getByRole('spinbutton', {
      name: 'Qty',
    });
  }

  getLineTotal(productName, size, color) {
    return this.getProductRow(productName, size, color)
      .locator('td.product-subtotal');
  }

  getRemoveProductLink(productName, size, color) {
    return this.getProductRow(productName, size, color).getByRole('link', {
      name: 'Remove this item',
      exact: true,
    });
  }

  async incrementQuantity(productName, size, color) {
    await this.getProductRow(productName, size, color)
      .getByRole('button', { name: '+', exact: true })
      .click();
  }

  async setQuantity(productName, size, color, quantity) {
    await this.getQuantity(productName, size, color).fill(String(quantity));
  }

  async updateCart() {
    await this.updateCartButton.click();
  }

  getCartUpdatedMessage() {
    return this.cartUpdatedMessage;
  }

  getSubtotal() {
    return this.summaryTable.getByRole('row').filter({
      has: this.page.getByRole('rowheader', { name: 'Subtotal', exact: true }),
    }).getByRole('cell');
  }

  getTotal() {
    return this.summaryTable.getByRole('row').filter({
      has: this.page.getByRole('rowheader', { name: 'Total', exact: true }),
    }).getByRole('cell');
  }

  async goToCheckout() {
    await this.checkoutLink.click();
  }
}

module.exports = { CartPage };
