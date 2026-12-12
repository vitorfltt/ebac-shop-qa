class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByRole('heading', { level: 1 });
    this.price = page.locator('.summary .price');
    this.variationForm = page.locator('form.variations_form.wvs-loaded');
    this.variationId = this.variationForm.locator(
      'input[name="variation_id"]',
    );
    this.sizeGroup = this.variationForm.getByRole('radiogroup', {
      name: 'Size',
    });
    this.colorGroup = this.variationForm.getByRole('radiogroup', {
      name: 'Color',
    });
    this.quantity = page.getByRole('spinbutton', { name: 'Qty' });
    this.decreaseQuantityButton = this.variationForm.getByRole('button', {
      name: '-',
      exact: true,
    });
    this.stockAvailability = page.locator(
      '.woocommerce-variation-availability',
    );
    this.addToCartButton = page.getByRole('button', { name: /^Comprar/ });
    this.addToCartSuccess = page.getByRole('alert').filter({
      hasText: 'foi adicionado no seu carrinho.',
    });
    this.viewCartLink = this.addToCartSuccess.getByRole('link', {
      name: /^Ver carrinho/,
    });
  }

  async getTitle() {
    return this.title.innerText();
  }

  async getPrice() {
    return this.price.innerText();
  }

  async selectSize(size) {
    await this.sizeGroup.getByRole('radio', { name: size, exact: true }).click();
  }

  async selectColor(color) {
    await this.colorGroup
      .getByRole('radio', { name: color, exact: true })
      .click();
  }

  async setQuantity(quantity) {
    await this.quantity.fill(String(quantity));
  }

  async decreaseQuantity() {
    await this.decreaseQuantityButton.click();
  }

  async getStockAvailability() {
    return this.stockAvailability.innerText();
  }

  async getAvailableStock() {
    const stockText = await this.getStockAvailability();
    const match = stockText.match(/(\d+)\s+em estoque/i);

    if (!match) {
      throw new Error(
        `Não foi possível identificar o estoque em: "${stockText}"`,
      );
    }

    return Number(match[1]);
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  getAddToCartSuccess() {
    return this.addToCartSuccess;
  }

  async goToCart() {
    await this.viewCartLink.click();
  }
}

module.exports = { ProductPage };
