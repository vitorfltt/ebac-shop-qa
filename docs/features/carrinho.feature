# language: pt

Funcionalidade: Remoção de produto do carrinho
  Para manter no carrinho somente os produtos desejados
  Como cliente da EBAC Shop
  Quero remover um produto que não desejo mais

  Cenário: CT05 - Remover o único produto do carrinho
    Dado que acesso a página inicial da loja
    Quando seleciono o produto "Ingrid Running Jacket" pela vitrine
    E seleciono o tamanho "M" e a cor "White"
    Então vejo que as variações estão selecionadas e há unidades disponíveis em estoque
    E a quantidade inicial é 1
    Quando adiciono uma unidade do produto ao carrinho
    Então vejo a confirmação de que o produto foi adicionado
    E vejo o produto e a quantidade 1 no carrinho
    E o contador de itens do cabeçalho mostra 1
    Quando removo esse produto do carrinho
    Então o produto não aparece mais no carrinho
    E vejo a mensagem "Seu carrinho está vazio."
    E o contador de itens do cabeçalho mostra 0 sem recarregar a página

  Cenário: CT06 - Manter o carrinho após recarregar a página
    Dado que adiciono uma unidade de "Ingrid Running Jacket" no tamanho "M" e cor "White"
    Quando acesso o carrinho
    Então vejo o produto, suas variações, quantidade e valores corretos
    Quando recarrego a página do carrinho
    Então as informações do produto e os valores permanecem consistentes
    E o contador de itens do cabeçalho mostra 1

  Cenário: CT07 - Atualizar o cabeçalho após alterar a quantidade
    Dado que adiciono uma unidade de "Ingrid Running Jacket" no tamanho "M" e cor "White"
    E o carrinho mostra quantidade 1 e valor unitário de R$ 84,00
    Quando altero a quantidade para 2 e atualizo o carrinho
    Então o subtotal e o total são R$ 168,00
    E o contador e o valor do cabeçalho refletem a alteração sem recarregar a página

  Cenário: CT08 - Adicionar dois produtos e validar o total
    Dado que adiciono uma unidade de "Ingrid Running Jacket" no tamanho "M" e cor "White"
    E adiciono uma unidade de "Augusta Pullover Jacket" no tamanho "M" e cor "Red"
    Quando acesso o carrinho
    Então vejo os dois produtos com suas variações, quantidades e preços corretos
    E o subtotal e o total correspondem à soma dos dois produtos
    E o contador de itens do cabeçalho mostra 2

  Cenário: CT09 - Remover um produto e manter o outro no carrinho
    Dado que adiciono "Ingrid Running Jacket" e "Augusta Pullover Jacket" ao carrinho
    E confirmo que os dois produtos estão presentes
    E o contador e o valor do cabeçalho correspondem aos dois produtos
    Quando removo "Augusta Pullover Jacket" do carrinho
    Então "Augusta Pullover Jacket" não aparece mais no carrinho
    E "Ingrid Running Jacket" permanece com quantidade 1
    E o subtotal e o total do produto restante são R$ 84,00
    E o contador e o valor do cabeçalho refletem o produto restante sem recarregar
    E não vejo uma mensagem de carrinho vazio
