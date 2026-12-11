# language: pt

Funcionalidade: Jornada de compra até o checkout
  Para revisar os dados da compra antes de concluí-la
  Como cliente da EBAC Shop
  Quero selecionar um produto, validar o carrinho e preencher o checkout
  sem enviar o pedido

  Cenário: CT01 - Concluir a jornada até o checkout sem efetivar a compra
    Dado que acesso a página inicial da loja
    Então vejo a vitrine de produtos
    Quando seleciono o produto "Ingrid Running Jacket" na vitrine
    Então vejo o título do produto "Ingrid Running Jacket"
    E vejo o preço unitário de R$ 84,00
    Quando seleciono o tamanho "M" e a cor "White"
    Então vejo o tamanho e a cor selecionados
    E vejo a disponibilidade em estoque
    Quando informo a quantidade de 1 unidade
    Então a quantidade do produto é 1
    Quando adiciono o produto ao carrinho
    Então vejo a confirmação de que o produto foi adicionado
    E acesso o carrinho
    E vejo no carrinho o produto "Ingrid Running Jacket" no tamanho "M" e na cor "White"
    E vejo a quantidade 1 e o preço unitário de R$ 84,00
    E vejo o total da linha, o subtotal e o total do carrinho de R$ 84,00
    Quando altero a quantidade do produto para 2 unidades
    E atualizo o carrinho
    Então vejo a confirmação de atualização do carrinho
    E vejo a quantidade 2
    E vejo o total da linha, o subtotal e o total do carrinho de R$ 168,00
    Quando acesso o checkout
    Então vejo o formulário do checkout
    E vejo o produto "Ingrid Running Jacket" no tamanho "M" e na cor "White"
    E vejo a quantidade 2 e o subtotal e total de R$ 168,00
    Quando preencho os dados fictícios de faturamento:
      | campo       | valor                   |
      | Nome        | QA                      |
      | Sobrenome   | Teste                   |
      | País        | Brasil                  |
      | Estado      | São Paulo               |
      | Endereço    | Rua Exemplo, 100        |
      | Cidade      | São Paulo               |
      | CEP         | 01001-000               |
      | Telefone    | 11900000000             |
      | E-mail      | qa.teste@example.com    |
    E seleciono o pagamento por transferência bancária
    E aceito os termos e condições
    Então vejo os dados de faturamento preenchidos
    E vejo o método de pagamento selecionado e os termos aceitos
    E o resumo continua mostrando o produto, a quantidade 2, o subtotal e o total de R$ 168,00
    E o botão para finalizar a compra está visível e habilitado
    E o fluxo termina sem enviar o pedido nem efetivar o pagamento
