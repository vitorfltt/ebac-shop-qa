# Cenários críticos do desafio EBAC Shop

Este documento descreve os dez cenários automatizados, suas prioridades e o
resultado informado da execução final no GitHub Actions. Resultados são dados da
execução reportada, não expectativa de aprovação futura.

## CT01 — Jornada de compra até o checkout sem enviar o pedido

- **Objetivo:** validar a jornada desde a vitrine até o checkout preenchido,
  incluindo produto, variações, quantidades e valores.
- **Prioridade:** Crítica.
- **Justificativa da prioridade:** cobre o principal fluxo de receita e cruza
  seleção de produto, cálculo de valores e preparação dos dados de checkout.
- **Impacto para o negócio:** falhas podem impedir conversão ou apresentar
  valores incorretos antes da conclusão do pedido.
- **Impacto para o cliente:** pode impedir a revisão e o preenchimento dos
  dados necessários para prosseguir com a compra.
- **Resultado esperado:** o produto é adicionado com a variação selecionada;
  os valores do carrinho, os dados fictícios e o resumo do checkout são
  validados. O fluxo termina antes do envio do pedido.
- **Resultado final:** Aprovado (7,38 s).

## CT02 — Impedir inclusão sem selecionar variações

- **Objetivo:** confirmar que um produto variável não é incluído sem tamanho e
  cor.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** impede tentativa de inclusão incompleta e
  verifica que o estado do carrinho permanece consistente.
- **Impacto para o negócio:** inclusões sem variações válidas poderiam gerar
  itens inválidos ou interromper o processamento posterior.
- **Impacto para o cliente:** evita que uma escolha incompleta seja tratada
  como inclusão bem-sucedida.
- **Resultado esperado:** a aplicação orienta a seleção das variações, não
  confirma inclusão e mantém carrinho vazio e contador em zero.
- **Resultado final:** Aprovado (4,07 s).

## CT03 — Impedir inclusão de variação fora de estoque

- **Objetivo:** verificar o bloqueio de uma combinação indisponível.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** evita oferecer como disponível uma combinação
  que não pode ser fornecida.
- **Impacto para o negócio:** inclusão indevida pode gerar cancelamentos,
  retrabalho e divergência de inventário.
- **Impacto para o cliente:** evita expectativa de compra de um item indisponível.
- **Resultado esperado:** a indisponibilidade é informada, não há confirmação
  de inclusão e carrinho e contador permanecem vazios/zerados.
- **Resultado final:** Aprovado (4,92 s).

## CT04 — Validar quantidade mínima

- **Objetivo:** assegurar que a quantidade não seja reduzida abaixo de uma
  unidade.
- **Prioridade:** Média.
- **Justificativa da prioridade:** verifica uma regra delimitada à página do
  produto, sem percorrer o processamento completo da compra.
- **Impacto para o negócio:** quantidades inválidas podem causar inconsistências
  em totais e no processamento do carrinho.
- **Impacto para o cliente:** evita uma quantidade que não possa ser comprada.
- **Resultado esperado:** a quantidade permanece em uma unidade após a
  tentativa de diminuí-la.
- **Resultado final:** Aprovado (2,89 s).

## CT05 — Remover o único produto do carrinho

- **Objetivo:** validar a remoção do único item e a atualização do estado vazio.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** a remoção é uma ação central de gestão do
  carrinho e o contador deve refletir a alteração sem recarregar a página.
- **Impacto para o negócio:** um estado ou contador incorreto pode distorcer a
  percepção do conteúdo do carrinho e afetar a continuidade da compra.
- **Impacto para o cliente:** pode indicar que ainda há um item no carrinho
  depois que ele foi removido.
- **Resultado esperado:** o produto deixa de aparecer, é exibida a mensagem de
  carrinho vazio e o contador passa a zero.
- **Resultado final:** Reprovado (14,76 s). Produto removido e mensagem vazia
  apresentada, mas contador obtido 1 em vez de 0; BUG-001.

## CT06 — Validar persistência do carrinho após recarregar a página

- **Objetivo:** confirmar que produto, variação, quantidade e valores continuam
  consistentes após recarregar o carrinho.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** a perda de estado após recarga pode
  interromper uma jornada em andamento.
- **Impacto para o negócio:** perda de itens ou valores pode reduzir conversões
  e gerar divergências.
- **Impacto para o cliente:** pode exigir que refaça escolhas e quantidades.
- **Resultado esperado:** o item, as variações, a quantidade, preço unitário,
  subtotal, total e contador permanecem corretos após recarga.
- **Resultado final:** Aprovado (5,14 s).

## CT07 — Atualizar cabeçalho após alterar a quantidade

- **Objetivo:** validar se contador e valor do cabeçalho refletem a nova
  quantidade sem recarregar a página.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** o resumo do cabeçalho deve permanecer
  coerente com o carrinho após uma alteração de quantidade.
- **Impacto para o negócio:** valores ou contagem divergentes prejudicam a
  confiança nas informações da compra.
- **Impacto para o cliente:** pode apresentar um resumo incorreto do carrinho.
- **Resultado esperado:** após atualizar de uma para duas unidades, quantidades,
  subtotal, total, contador e valor do cabeçalho refletem a alteração.
- **Resultado final:** Reprovado (10,15 s). Quantidade e totais do carrinho
  atualizados, mas contador obtido 1 em vez de 2; BUG-001.

## CT08 — Adicionar dois produtos e validar o total geral

- **Objetivo:** verificar presença, variações, quantidades, preços e total
  agregado de dois produtos diferentes.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** cálculos com múltiplas linhas são essenciais
  para consistência do carrinho.
- **Impacto para o negócio:** somas incorretas podem resultar em cobrança
  divergente ou abandono da compra.
- **Impacto para o cliente:** pode apresentar total incompatível com os itens
  selecionados.
- **Resultado esperado:** ambos os produtos e valores individuais são exibidos
  corretamente, e o subtotal, total geral e contador correspondem às unidades.
- **Resultado final:** Aprovado (8,88 s).

## CT09 — Remover um produto e manter o outro no carrinho

- **Objetivo:** validar a remoção de somente um item de um carrinho com dois
  produtos.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** a remoção parcial precisa preservar os outros
  itens e atualizar o resumo.
- **Impacto para o negócio:** remoção incorreta pode alterar itens ou valores
  que deveriam permanecer.
- **Impacto para o cliente:** pode perder um item não removido ou ver um resumo
  incorreto.
- **Resultado esperado:** Augusta Pullover Jacket deixa de aparecer, Ingrid
  Running Jacket permanece, e o contador e valor do cabeçalho refletem o item
  restante.
- **Resultado final:** Reprovado (13,99 s). Augusta removido e Ingrid mantido,
  mas contador obtido 2 em vez de 1; BUG-001.

## CT10 — Impedir inclusão de quantidade superior ao estoque

- **Objetivo:** garantir que a quantidade solicitada não ultrapasse o estoque
  disponível da variação selecionada.
- **Prioridade:** Alta.
- **Justificativa da prioridade:** limita a inclusão à quantidade que pode ser
  fornecida e protege consistência do inventário.
- **Impacto para o negócio:** aceitação de quantidade acima do estoque pode
  gerar cancelamentos e divergência de inventário.
- **Impacto para o cliente:** evita confirmar uma quantidade que não está
  disponível.
- **Resultado esperado:** a tentativa acima do limite é bloqueada pelo
  navegador; o produto não é incluído e o carrinho permanece vazio.
- **Resultado final:** Aprovado (4,93 s).
