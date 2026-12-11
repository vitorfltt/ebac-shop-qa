# Cenários críticos do desafio EBAC Shop

Este documento descreve os cinco cenários automatizados e sua relevância de
negócio. Os resultados abaixo são expectativas dos testes; não representam
resultados de execução.

## CT01 — Jornada de compra até o checkout sem enviar o pedido

- **Objetivo:** validar a jornada desde a vitrine até o preenchimento do
  checkout, incluindo produto, variações, quantidades e valores.
- **Prioridade:** Crítica.
- **Justificativa da prioridade:** cobre o principal fluxo de receita e cruza
  seleção de produto, cálculo de valores e preparação dos dados de checkout.
- **Impacto para o negócio:** falhas podem impedir a conversão ou apresentar
  valores incorretos antes da conclusão do pedido.
- **Impacto para o cliente:** pode impedir a revisão e o preenchimento dos
  dados necessários para prosseguir com a compra.
- **Resultado esperado:** o produto Ingrid Running Jacket, tamanho M e cor
  White, é adicionado com quantidade inicial 1; os valores do carrinho são
  validados, a quantidade é alterada para 2 e o resumo exibe R$ 168,00. Os
  dados fictícios, o método de pagamento e os termos são validados no checkout.
  O fluxo termina antes do envio do pedido, sem efetivar compra ou pagamento.

## CT02 — Impedir inclusão sem selecionar variações

- **Objetivo:** confirmar que um produto variável não é incluído sem tamanho e
  cor.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** impede uma tentativa de inclusão incompleta
  e verifica que o estado do carrinho permanece consistente.
- **Impacto para o negócio:** inclusões sem variações válidas poderiam gerar
  itens inválidos ou interromper o processamento posterior.
- **Impacto para o cliente:** evita que uma escolha incompleta seja tratada
  como uma inclusão bem-sucedida.
- **Resultado esperado:** a aplicação apresenta o alerta de orientação; não há
  confirmação de inclusão, o carrinho permanece vazio e o contador continua
  em zero.

## CT03 — Impedir inclusão de variação fora de estoque

- **Objetivo:** verificar o bloqueio da combinação tamanho XL e cor Red,
  configurada nos dados de teste como indisponível.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** evita oferecer como disponível uma combinação
  que não pode ser fornecida.
- **Impacto para o negócio:** uma inclusão indevida pode gerar cancelamentos,
  retrabalho e divergência de inventário.
- **Impacto para o cliente:** evita expectativa de compra de um item indisponível.
- **Resultado esperado:** a indisponibilidade é apresentada, a aplicação exibe
  o alerta correspondente, não confirma a inclusão, e o carrinho e o contador
  permanecem vazios/zerados.

## CT04 — Validar quantidade mínima

- **Objetivo:** assegurar que a quantidade do produto não seja reduzida abaixo
  do mínimo de uma unidade.
- **Prioridade:** Média.
- **Justificativa da prioridade:** é uma regra de quantidade delimitada à
  página do produto e não percorre o processamento completo da compra.
- **Impacto para o negócio:** quantidades inválidas podem causar inconsistências
  em totais e no processamento do carrinho.
- **Impacto para o cliente:** evita uma quantidade que não possa ser comprada.
- **Resultado esperado:** após selecionar M e White, o teste identifica
  disponibilidade em estoque; a quantidade começa em 1 e permanece em 1 após
  a tentativa de diminuí-la.

## CT05 — Remover o único produto do carrinho

- **Objetivo:** validar a remoção do único item e a atualização do estado vazio
  do carrinho.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** a remoção é uma ação central de gestão do
  carrinho e o contador precisa refletir a alteração sem recarregar a página.
- **Impacto para o negócio:** um estado ou contador incorreto pode distorcer a
  percepção do conteúdo do carrinho e afetar a continuidade da compra.
- **Impacto para o cliente:** pode deixar visível um item que já foi removido
  ou indicar uma quantidade incorreta.
- **Resultado esperado:** com M e White selecionados e estoque disponível, uma
  unidade é adicionada e exibida no carrinho com contador 1. Após remover o
  produto, ele deixa de aparecer, é apresentada a mensagem de carrinho vazio e
  o contador mostra 0 sem recarregar a página.
