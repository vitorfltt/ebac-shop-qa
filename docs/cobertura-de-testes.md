# Cobertura de testes — EBAC Shop

## Objetivo e escopo

Este documento relaciona os requisitos do fluxo obrigatório de compra com os
testes Playwright e registra os limites conhecidos da cobertura.

O conjunto automatizado contém dez cenários:

- **CT01:** jornada da vitrine até o checkout preenchido, terminando antes do
  envio do pedido.
- **CT02–CT04:** variações obrigatórias, estoque e quantidade mínima.
- **CT05–CT09:** remoção total, persistência após recarga, atualização de
  quantidade/cabeçalho, carrinho com múltiplos produtos e remoção parcial.
- **CT10:** bloqueio de quantidade superior ao estoque.

Os testes usam JavaScript, Playwright Test e Page Objects, com dados fictícios
centralizados em `fixtures/testData.js`. A massa inclui Ingrid Running Jacket,
preço unitário de R$ 84,00, M/White como variação disponível esperada e XL/Red
como combinação configurada para indisponibilidade. Os dados fictícios de
faturamento são preenchidos somente para validar a interface do checkout.

A configuração do projeto usa Chromium Desktop Chrome, um worker, base URL da
loja externa, timeout global de 60 segundos e timeout específico de 120 segundos
para CT01. Capturas de tela são configuradas para falhas e traces são retidos em
falhas. O workflow usa runner Ubuntu, Node.js 24, executa Chromium com um worker
e `--retries=0`, e publica o relatório HTML e as evidências como artefatos por
sete dias. Embora a configuração global defina retries em CI, o argumento do
workflow os desativa nessa execução. A execução é headless por padrão.

O escopo é de testes funcionais de interface contra a aplicação externa. Não há
isolamento dos serviços reais da loja nem verificações diretas de API, banco de
dados, pagamento ou criação de pedidos. CT01 não clica em “Finalizar compra”.

### Como interpretar a cobertura

- **Total:** todas as verificações descritas para aquele requisito específico
  estão presentes no cenário.
- **Parcial:** há validações relacionadas, mas elas não abrangem todos os
  aspectos ou combinações da funcionalidade.
- **Ausente:** não há validação automatizada da funcionalidade.

Essas classificações descrevem os requisitos cobertos, não a taxa de aprovação
das execuções.

## Matriz de rastreabilidade — requisitos obrigatórios

| Etapa obrigatória | Cenário | Funcionalidade | Validações realizadas | Tipo de cobertura | Resultado da execução final |
|---|---|---|---|---|---|
| 1. Acessar a página inicial | CT01 | Página inicial e vitrine | Abre a página inicial, verifica a vitrine e a presença de produtos | Total — funcional, interface | Aprovado |
| 2. Selecionar um produto da vitrine | CT01 | Página do produto | Seleciona Ingrid Running Jacket, verifica título e preço; seleciona M/White, confirma opções e disponibilidade | Total — funcional, interface | Aprovado |
| 3. Adicionar o produto ao carrinho | CT01 | Inclusão no carrinho | Adiciona uma unidade e confirma a mensagem de inclusão | Total — funcional, interface | Aprovado |
| 4. Acessar a tela do carrinho | CT01 | Carrinho | Verifica produto e variações, preço unitário, quantidade, linha, subtotal e total | Total — funcional, cálculos do carrinho | Aprovado |
| 5. Alterar a quantidade de um item | CT01 | Atualização do carrinho | Altera quantidade de 1 para 2 e verifica quantidade, linha, subtotal e total de R$ 168,00 | Total — funcional, cálculos do carrinho | Aprovado |
| 6. Prosseguir para o checkout | CT01 | Checkout | Acessa o formulário e verifica produto, variações, quantidade e totais | Total — funcional, interface | Aprovado |
| 7. Finalizar a compra até onde for tecnicamente possível | CT01 | Preparação do checkout | Preenche dados fictícios, seleciona transferência bancária, aceita termos, valida os dados e verifica o botão de finalização; não envia o pedido | Parcial — a validação termina antes do envio | Aprovado até o limite pré-envio |

As seis primeiras etapas são totalmente cobertas no fluxo selecionado. A sétima
é parcialmente coberta: a automação prepara e valida a interface do checkout,
mas não envia o pedido. Esse limite foi uma decisão de segurança para evitar a
criação de pedidos ou a realização de pagamentos em uma aplicação externa.
O resultado **Aprovado** refere-se ao CT01 na execução final e ao escopo
executado; não significa que houve pedido ou pagamento.

## Cenários adicionais

| Cenário | Objetivo e justificativa | Validações principais | Resultado da execução final |
|---|---|---|---|
| CT02 — Impedir inclusão sem selecionar variações | Evitar a inclusão incompleta de um produto variável | Carrinho vazio e contador zero antes da tentativa; alerta; ausência de confirmação; carrinho vazio e contador zero depois | Aprovado (4,07 s) |
| CT03 — Impedir inclusão de variação fora de estoque | Evitar a inclusão de uma combinação indisponível | Estado fora de estoque; ausência de confirmação; carrinho e contador sem itens | Aprovado (4,92 s) |
| CT04 — Validar quantidade mínima | Garantir que a quantidade não fique abaixo de uma unidade | M/White selecionados; quantidade 1 mantida após diminuir | Aprovado (2,89 s) |
| CT05 — Remover o único produto do carrinho | Confirmar remoção e atualização do estado do carrinho sem recarregar | Produto ausente e mensagem vazia; contador esperado em 0 | Reprovado (14,76 s): produto removido e mensagem apresentada, mas contador obtido 1. BUG-001. |
| CT06 — Persistência do carrinho após recarga | Confirmar que os dados do carrinho permanecem após recarregar | Produto, variações, quantidade, preço unitário, subtotal, total e contador antes e depois da recarga | Aprovado (5,14 s) |
| CT07 — Atualização do cabeçalho após alterar quantidade | Validar a atualização do contador e valor do cabeçalho sem recarga | Altera 1 para 2; valida mensagem de atualização, totais e cabeçalho | Reprovado (10,15 s): contador obtido 1, esperado 2. Asserção posterior do valor do cabeçalho não executada. |
| CT08 — Adicionar dois produtos e validar o total | Confirmar duas linhas de produtos e soma geral | Variações, quantidades, preços e subtotais individuais; total e contador geral | Aprovado (8,88 s) |
| CT09 — Remover um produto e manter o outro | Confirmar remoção parcial sem perder o item restante | Augusta removido, Ingrid mantido, total de R$ 84,00; contador esperado 1 | Reprovado (13,99 s): contador obtido 2. Asserção posterior do valor do cabeçalho não executada. |
| CT10 — Impedir quantidade superior ao estoque | Bloquear tentativa acima do estoque dinâmico | `max`, `rangeOverflow`, evento `invalid`, conteúdo da mensagem nativa, ausência de inclusão e carrinho vazio | Aprovado (4,93 s) |

CT05, CT07 e CT09 preservam as asserções de comportamento esperado e
permanecem ativos para tornar as falhas visíveis. O sintoma comum está
consolidado em [relatorio-de-defeitos.md](./relatorio-de-defeitos.md), sem
atribuir uma causa raiz comum.

## Funcionalidades não testadas ou parcialmente cobertas

| Funcionalidade | Cobertura | Ausência de cobertura e risco residual |
|---|---|---|
| Envio efetivo do pedido | Ausente | CT01 termina antes de clicar em “Finalizar compra”. Não se valida a criação de um pedido real. |
| Processamento e confirmação de pagamento | Ausente | CT01 apenas seleciona transferência bancária e verifica a interface. Não há autorização, processamento ou confirmação de pagamento. |
| Histórico de pedidos | Ausente | Nenhum pedido é enviado; não há dados de histórico a validar. |
| Autenticação e cadastro | Ausente | Os cenários não criam conta nem validam login, logout ou recuperação de acesso. |
| Validações negativas dos campos do checkout | Ausente | CT01 preenche dados fictícios válidos; não testa campos vazios, formatos inválidos ou mensagens de validação. |
| Cupons e descontos | Ausente | Não há aplicação nem cálculo de cupom, promoção ou desconto. |
| Frete e entrega | Ausente | O endereço é preenchido, mas não há validação de opções, cálculo de frete, prazo ou rastreamento de entrega. |
| Múltiplos produtos no carrinho | Parcial | CT08 valida dois produtos diferentes, suas linhas e o total agregado; CT09 valida a remoção parcial. Não cobre mais produtos, todas as combinações ou carrinhos maiores. |
| Outras combinações de tamanho e cor | Parcial | CT01/CT04–CT07/CT10 cobrem Ingrid M/White; CT03 cobre XL/Red; CT08/CT09 incluem Augusta M/Red. Outras combinações e transições ainda não são cobertas. |
| Compatibilidade entre navegadores | Parcial | A configuração executa somente Chromium Desktop Chrome. Firefox, WebKit e outros navegadores não são validados. |
| Responsividade e dispositivos móveis | Ausente | A configuração usa o dispositivo desktop; não há execução em viewport ou perfil de dispositivo móvel. |
| Acessibilidade | Ausente como avaliação | Os testes usam localizadores por papel acessível para interagir, mas não realizam auditoria de acessibilidade, teclado, leitores de tela ou critérios WCAG. |
| Segurança | Ausente | Não há testes de autenticação/autorização, vulnerabilidades, privacidade ou proteção de dados. |
| Desempenho | Ausente | Não há medições de tempos, carga, estresse ou capacidade. |
| Integrações de APIs e banco de dados | Ausente | A cobertura é pela interface; não há chamadas controladas, validação de contratos ou verificação direta de persistência no banco. |

### Observações exploratórias não equivalentes a cobertura automatizada

- **BUG-001:** na execução final, CT05, CT07 e CT09 falharam em verificações do
  contador do cabeçalho. As três manifestações compartilham o sintoma, mas não
  há evidência de causa raiz comum. Em CT05, produto removido e carrinho vazio
  coexistiram com contador 1. Em CT07, o carrinho atualizou para 2 unidades e
  R$ 168,00, mas o contador permaneceu em 1. Em CT09, Augusta foi removido,
  Ingrid permaneceu com total R$ 84,00, mas o contador permaneceu em 2.
  Consulte [relatorio-de-defeitos.md](./relatorio-de-defeitos.md).
- **OBS-001:** a divergência do cabeçalho após alteração de quantidade foi
  reproduzida pela asserção do CT07 e incorporada ao BUG-001. A verificação
  posterior do valor monetário do cabeçalho não foi executada porque a asserção
  anterior do contador falhou.
- Também foram relatadas a interceptação do clique na imagem do produto na
  vitrine e a mistura de idiomas na interface. São observações exploratórias,
  não funcionalidades validadas pelos cenários nem defeitos reproduzidos na
  terceira execução.

## Resultados das execuções

| Execução | Total | Aprovados | Reprovados | Ignorados | Flaky | Resultado informado |
|---|---:|---:|---:|---:|---:|---|
| Primeira (5 cenários) | 5 | 2 | 3 | Não informado | Não informado | CT01 e CT04 aprovados. CT02/CT03 falharam ao tentar interagir com o link do carrinho; CT05 não chegou à remoção após alerta de variação não selecionada. |
| Segunda (5 cenários) | 5 | 2 | 3 | Não informado | Não informado | CT01 e CT04 aprovados. CT02, CT03 e CT05 falharam por strict mode: `.mini-cart-items` encontrou dois elementos. |
| Terceira (5 cenários) | 5 | 4 | 1 | Não informado | Não informado | CT01–CT04 aprovados. CT05 reprovado ao validar o contador após remoção. |
| Final (10 cenários) | 10 | 7 | 3 | 0 | 0 | CT01–CT04, CT06, CT08 e CT10 aprovados; CT05, CT07 e CT09 reprovados. Duração aproximada: 1min20s. |

As primeiras execuções apresentaram problemas de interação, seleção e
sincronização da automação; esses resultados não devem ser confundidos com o
defeito funcional reproduzido na terceira execução. A hipótese de condição de
corrida na seleção da variação de CT05 não foi confirmada como causa raiz.

A execução final teve taxa de aprovação de **70%** (7 de 10). Isso não
representa percentual de cobertura funcional ou de requisitos; a matriz usa
classificações qualitativas por requisito. O histórico anterior de 80% refere-se
à terceira execução, que continha cinco cenários.

Na execução anterior, CT07 expirou ao tentar clicar em Update Cart enquanto o
botão permanecia desabilitado. A exploração com Playwright MCP não reproduziu
esse timeout; o incremento habilitou o botão e permitiu a atualização. CT07 foi
ajustado para usar o incremento e verificar que o botão está habilitado antes
do clique. Na execução final, passou pelo problema anterior e atingiu a
asserção funcional do contador. A causa do timeout anterior não foi
identificada.

CT10 valida estoque dinâmico, tentativa de estoque + 1, atributo `max`,
`rangeOverflow`, evento nativo `invalid`, conteúdo da propriedade
`validationMessage` em português ou inglês, ausência de confirmação e estado
vazio do carrinho. A validação do evento e da mensagem não comprova visualmente
a apresentação do popup nativo.

## Recomendações futuras

1. **Prioridade alta — Investigar BUG-001:** analisar separadamente as
   manifestações de CT05, CT07 e CT09; preservar as asserções esperadas e não
   presumir causa comum.
2. **Prioridade alta — Cobrir pedido e pagamento em ambiente isolado:** criar
   cobertura separada com serviços de teste/sandbox, sem transações reais, para
   envio, criação de pedido e confirmação de pagamento.
4. **Prioridade média — Ampliar regras de checkout e carrinho:** adicionar
   validações negativas de campos, cupons, frete e mais combinações de produtos.
5. **Prioridade média — Aumentar a cobertura do catálogo:** testar outras
   combinações de tamanho/cor com dados de estoque controlados.
6. **Prioridade média — Validar navegadores e dispositivos:** incluir outros
   navegadores e viewports móveis, mantendo evidências por configuração.
7. **Prioridade planejada — Avaliações especializadas:** planejar verificações
   de acessibilidade, segurança, desempenho e integrações de APIs/banco em
   ambientes e suítes apropriados.
