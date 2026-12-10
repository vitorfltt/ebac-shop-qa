class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.billingFirstName = page.getByRole('textbox', {
      name: 'Nome',
      exact: true,
    });
    this.billingLastName = page.getByRole('textbox', {
      name: 'Sobrenome',
      exact: true,
    });
    this.billingAddress = page.getByRole('textbox', {
      name: 'Endereço',
      exact: true,
    });
    this.billingCity = page.getByRole('textbox', {
      name: 'Cidade',
      exact: true,
    });
    this.billingPostcode = page.getByRole('textbox', {
      name: 'CEP',
      exact: true,
    });
    this.billingPhone = page.getByRole('textbox', {
      name: 'Telefone',
      exact: true,
    });
    this.billingEmail = page.getByRole('textbox', {
      name: 'Endereço de e-mail',
      exact: true,
    });
    this.countryCombobox = page.getByRole('combobox', {
      name: 'País',
      exact: true,
    });
    this.stateCombobox = page.getByRole('combobox', {
      name: 'Estado',
      exact: true,
    });
    this.termsCheckbox = page.getByRole('checkbox', {
      name: /Li e concordo com o\(s\) termos e condições do site/,
    });
    this.orderSummaryTable = page.getByRole('table').filter({
      has: page.getByRole('rowheader', { name: 'Total', exact: true }),
    });
    this.placeOrderButton = page.getByRole('button', {
      name: 'Finalizar compra',
      exact: true,
    });
  }

  async fillBillingDetails(details) {
    await this.selectCountry(details.country);
    await this.selectState(details.state);
    await this.billingFirstName.fill(details.firstName);
    await this.billingLastName.fill(details.lastName);
    await this.billingAddress.fill(details.address);
    await this.billingCity.fill(details.city);
    await this.billingPostcode.fill(details.postcode);
    await this.billingPhone.fill(details.phone);
    await this.billingEmail.fill(details.email);
  }

  async selectCountry(country) {
    await this.countryCombobox.click();
    await this.page.getByRole('option', { name: country, exact: true }).click();
  }

  async selectState(state) {
    await this.stateCombobox.click();
    await this.page.getByRole('option', { name: state, exact: true }).click();
  }

  async selectPaymentMethod(method) {
    await this.page.getByRole('radio', { name: method, exact: true }).check();
  }

  async acceptTerms() {
    await this.termsCheckbox.check();
  }

  getOrderProduct(productName, size, color) {
    return this.orderSummaryTable.getByRole('row').filter({
      hasText: `${productName} - ${size}, ${color}`,
    });
  }

  getOrderQuantity(productName, size, color) {
    return this.getOrderProduct(productName, size, color).getByText(/×\s*\d+/);
  }

  getSubtotal() {
    return this.orderSummaryTable.getByRole('row').filter({
      has: this.page.getByRole('rowheader', { name: 'Subtotal', exact: true }),
    }).getByRole('cell');
  }

  getTotal() {
    return this.orderSummaryTable.getByRole('row').filter({
      has: this.page.getByRole('rowheader', { name: 'Total', exact: true }),
    }).getByRole('cell');
  }

  getPlaceOrderButton() {
    return this.placeOrderButton;
  }
}

module.exports = { CheckoutPage };
