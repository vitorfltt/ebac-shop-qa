# language: pt

Funcionalidade: Seleção e inclusão de produtos
  Para adicionar produtos disponíveis ao carrinho
  Como cliente da EBAC Shop
  Quero selecionar as variações e a quantidade desejadas

  Cenário: CT02 - Impedir a inclusão sem selecionar as variações
    Dado que acesso o produto "Ingrid Running Jacket" pela vitrine
    E o carrinho está vazio
    E o contador de itens mostra 0
    E não seleciono tamanho nem cor
    Quando tento adicionar o produto ao carrinho
    Então vejo um alerta com a mensagem "Selecione uma das opções do produto antes de adicioná-lo ao carrinho."
    E não vejo a confirmação de inclusão do produto
    E o carrinho continua vazio
    E o contador de itens continua em 0

  Cenário: CT03 - Impedir a inclusão de uma variação fora de estoque
    Dado que acesso o produto "Ingrid Running Jacket" pela vitrine
    E o carrinho está vazio
    E o contador de itens mostra 0
    Quando seleciono o tamanho "XL" e a cor "Red"
    Então vejo que o produto está fora de estoque
    Quando tento adicionar essa variação ao carrinho
    Então vejo um alerta com a mensagem "Desculpe, este produto não está disponível. Escolha uma combinação diferente."
    E não vejo a confirmação de inclusão do produto
    E o carrinho continua vazio
    E o contador de itens continua em 0

  Cenário: CT04 - Validar a quantidade mínima
    Dado que acesso o produto "Ingrid Running Jacket" pela vitrine
    Quando seleciono o tamanho "M" e a cor "White"
    Então vejo o tamanho "M" e a cor "White" selecionados
    E vejo que há unidades disponíveis em estoque
    E a quantidade inicial é 1
    Quando tento diminuir a quantidade
    Então a quantidade permanece em 1

  Cenário: CT10 - Impedir a inclusão de quantidade superior ao estoque
    Dado que acesso o produto "Ingrid Running Jacket" pela vitrine
    E o carrinho está vazio
    Quando seleciono uma variação disponível
    E informo uma unidade a mais que o estoque disponível
    E tento adicionar o produto ao carrinho
    Então a loja impede a inclusão da quantidade acima do estoque
    E não vejo a confirmação de inclusão do produto
    E o carrinho continua vazio
    E o produto não aparece no carrinho
    E o contador de itens continua em 0
