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
