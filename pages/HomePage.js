class HomePage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('main .product-block.grid');
  }

  async navigate() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async selectProduct(productName) {
    const productLink = this.productCards
      .filter({ visible: true })
      .filter({
        has: this.page.getByRole('heading', {
          name: productName,
          exact: true,
        }),
      })
      .getByRole('heading', { name: productName, exact: true })
      .getByRole('link', { name: productName, exact: true });

    await productLink.click();
  }
}

module.exports = { HomePage };
