const testData = {
  product: {
    name: 'Ingrid Running Jacket',
    size: 'M',
    color: 'White',
    unitPrice: 84.0,
    initialQuantity: 1,
    finalQuantity: 2,
  },
  secondProduct: {
    name: 'Augusta Pullover Jacket',
    size: 'M',
    color: 'Red',
    unitPrice: 57.0,
    quantity: 1,
  },
  unavailableVariation: {
    size: 'XL',
    color: 'Red',
    stockMessage: 'Fora de estoque',
    dialogMessage:
      'Desculpe, este produto não está disponível. Escolha uma combinação diferente.',
  },
  validationMessages: {
    missingVariations:
      'Selecione uma das opções do produto antes de adicioná-lo ao carrinho.',
  },
  billing: {
    firstName: 'QA',
    lastName: 'Teste',
    country: 'Brasil',
    state: 'São Paulo',
    address: 'Rua Exemplo, 100',
    city: 'São Paulo',
    postcode: '01001-000',
    phone: '11900000000',
    email: 'qa.teste@example.com',
  },
  paymentMethod: 'Transferência bancária',
};

module.exports = { testData };
