# Análise de riscos — EBAC Shop

## Critérios

As probabilidades são **estimativas qualitativas** (Baixa, Média ou Alta), não
frequências calculadas. O impacto considera efeitos para o cliente e para o
negócio. A classificação geral também é qualitativa:

- **Crítica:** impacto crítico, especialmente em riscos que interrompem ou
  comprometem a jornada de compra.
- **Alta:** impacto alto com probabilidade estimada média ou alta.
- **Média:** impacto moderado ou probabilidade estimada baixa.

As coberturas indicadas descrevem as asserções existentes nos testes, não
resultados de execução.

## Riscos

### R01 — Falha na jornada de compra

- **Descrição:** uma etapa entre a seleção do produto e a preparação do checkout
  pode falhar ou perder o estado da compra.
- **Probabilidade estimada:** Média.
- **Impacto:** Crítico.
- **Classificação:** Crítica.
- **Estratégia de mitigação:** monitorar a jornada ponta a ponta na integração
  contínua, preservar rastreios e capturas de tela de falhas e acompanhar
  separadamente falhas de aplicação, automação e ambiente.
- **Cobertura existente:** CT01 percorre vitrine, produto, carrinho e checkout,
  validando variações, quantidades, totais e dados preenchidos. O cenário
  termina antes de enviar o pedido.

### R02 — Cálculo incorreto de preços e quantidades

- **Descrição:** preço unitário, total da linha, subtotal ou total podem não
  corresponder ao preço e à quantidade apresentados.
- **Probabilidade estimada:** Média.
- **Impacto:** Alto.
- **Classificação:** Alta.
- **Estratégia de mitigação:** validar os valores em mais de uma etapa do fluxo
  e manter evidências de alterações de preço e quantidade; revisar a massa
  quando os dados comerciais mudarem.
- **Cobertura existente:** CT01 valida R$ 84,00 para quantidade 1 e R$ 168,00
  para quantidade 2 no carrinho e no resumo do checkout. CT06 confirma a
  persistência dos valores após recarga, CT07 verifica atualização de totais
  sem recarga, CT08 soma produtos distintos e CT09 valida valores após remoção
  parcial. CT07 e CT09 falharam na asserção de contador antes da verificação
  monetária do cabeçalho.

### R03 — Inclusão de produto indisponível

- **Descrição:** uma variação sem estoque pode ser apresentada ou aceita como
  disponível.
- **Probabilidade estimada:** Média.
- **Impacto:** Alto.
- **Classificação:** Alta.
- **Estratégia de mitigação:** validar o estado de estoque no momento da
  seleção e antes da inclusão; ampliar a cobertura para combinações relevantes
  sem assumir que o estoque seja estático.
- **Cobertura existente:** CT03 verifica uma variação fora de estoque; CT10
  lê dinamicamente o estoque, tenta adicionar estoque + 1 e verifica `max`,
  `rangeOverflow`, evento `invalid`, mensagem nativa, ausência de confirmação e
  carrinho vazio. CT01, CT05, CT06–CT09 também selecionam variações disponíveis
  e verificam sua inclusão.

### R04 — Inclusão sem variações obrigatórias

- **Descrição:** um produto variável pode ser incluído sem que as opções
  necessárias tenham sido selecionadas.
- **Probabilidade estimada:** Média.
- **Impacto:** Alto.
- **Classificação:** Alta.
- **Estratégia de mitigação:** validar a resposta de negócio e o estado real do
  carrinho, em vez de depender somente da ausência de uma mensagem.
- **Cobertura existente:** CT02 verifica o alerta, a ausência da confirmação de
  inclusão, a mensagem de carrinho vazio e o contador zerado.

### R05 — Inconsistências no carrinho

- **Descrição:** produtos, quantidades, totais ou contador podem não refletir
  corretamente as inclusões, alterações e remoções.
- **Probabilidade estimada:** Média, qualitativa. O contador desatualizado após
  três operações distintas falhou na execução final; ainda não há amostra para
  estimar frequência ou recorrência futura.
- **Impacto:** Alto.
- **Classificação:** Alta.
- **Estratégia de mitigação:** comparar conteúdo, quantidade e contador antes e
  depois de cada operação, sem recarregar a página para ocultar divergências.
  Registrar separadamente defeitos funcionais e falhas dos seletores ou da
  sincronização da automação.
- **Defeito funcional reproduzido:** a execução final reproduziu falhas de
  contador em CT05, CT07 e CT09. Em CT05, o produto foi removido e a mensagem
  de carrinho vazio apareceu, mas o contador esperado 0 permaneceu em 1. Em
  CT07, após a quantidade passar de 1 para 2, Update Cart ficou habilitado e a
  atualização ocorreu; subtotal e total passaram a R$ 168,00, mas o contador
  esperado 2 permaneceu em 1. Em CT09, Augusta Pullover Jacket foi removido e
  Ingrid Running Jacket permaneceu com total R$ 84,00, mas o contador esperado
  1 permaneceu em 2. Em cada ocorrência, o locator foi resolvido corretamente
  em 14 verificações durante 5.000 ms. Em CT07 e CT09, a asserção monetária do
  cabeçalho não foi executada por causa da falha anterior do contador.
- **Limite da consolidação:** os três sintomas são agrupados sob BUG-001 por
  compartilharem a inconsistência do cabeçalho; não há evidência que confirme
  uma causa raiz comum. A severidade e prioridade do defeito seguem como
  médias sugeridas no relatório.
- **Investigação do CT07:** em execução anterior, o clique em Update Cart expirou
  porque o botão permaneceu desabilitado. A exploração com Playwright MCP não
  reproduziu o timeout; o incremento habilitou o botão e permitiu a atualização.
  O teste foi ajustado para usar o incremento e verificar o botão habilitado.
  Na execução final alcançou a asserção funcional do contador. A causa do
  timeout anterior não foi identificada.
- **Cobertura existente:** CT01 e CT06–CT09 validam dados e valores do carrinho
  em diferentes transições; CT02/CT03/CT10 validam carrinho vazio e contador
  zerado em tentativas bloqueadas; CT05/CT07/CT09 preservam asserções de
  contador após remoção ou atualização. CT05, CT07 e CT09 falharam na execução
  final e permanecem ativos para tornar as inconsistências observáveis.
- **Referência:** [relatorio-de-defeitos.md](./relatorio-de-defeitos.md),
  BUG-001.

### R06 — Falha no checkout

- **Descrição:** campos, validações ou resumo do checkout podem impedir o
  preenchimento correto ou apresentar dados divergentes.
- **Probabilidade estimada:** Média.
- **Impacto:** Crítico.
- **Classificação:** Crítica.
- **Estratégia de mitigação:** validar os campos obrigatórios, as opções
  selecionadas e o resumo do pedido; complementar com verificações de
  integração em ambiente controlado quando autorizadas.
- **Cobertura existente:** CT01 preenche dados fictícios, verifica valores,
  método de pagamento, termos e resumo, e confirma que o botão de finalização
  está visível e habilitado. O teste não envia o pedido.

### R10 — Quantidade informada acima do estoque

- **Descrição:** a aplicação poderia aceitar uma quantidade superior ao estoque
  disponível para a variação selecionada.
- **Probabilidade estimada:** Baixa, qualitativamente, com base na validação
  nativa observada; a probabilidade não foi calculada estatisticamente.
- **Impacto:** Alto.
- **Classificação:** Média.
- **Estratégia de mitigação:** consultar o limite dinâmico apresentado para a
  variação e validar o bloqueio de quantidade superior sem fixar um estoque no
  teste.
- **Cobertura existente:** CT10 verifica o limite `max`, `rangeOverflow`, o
  evento nativo `invalid`, a mensagem nativa em português ou inglês, a ausência
  de confirmação e a manutenção do carrinho vazio. A execução final foi
  aprovada. A validação automatizada do evento e da mensagem não comprova a
  apresentação visual do popup.

### R07 — Falha em integrações de pagamento ou criação de pedidos

- **Descrição:** a comunicação com serviços de pagamento ou de criação de
  pedidos pode falhar, duplicar operações ou produzir estados inconsistentes.
- **Probabilidade estimada:** Média.
- **Impacto:** Crítico.
- **Classificação:** Crítica.
- **Estratégia de mitigação:** usar ambiente e meios de pagamento de teste,
  validar contratos e idempotência e monitorar respostas de integração. Não
  executar transações reais como parte deste conjunto.
- **Cobertura da interface:** CT01 valida somente a seleção do método de
  pagamento, o preenchimento dos dados e a preparação do checkout, incluindo o
  resumo e o botão de finalização antes do envio.
- **Cobertura da integração propriamente dita:** Não coberta. CT01 não envia o
  pedido e não valida autorização de pagamento, comunicação com o provedor ou
  criação efetiva de pedido. A validação da interface não constitui validação
  dessa integração.

### R08 — Instabilidade da aplicação externa

- **Descrição:** lentidão, indisponibilidade ou variações de resposta da loja
  externa podem interromper testes ou produzir resultados intermitentes.
- **Probabilidade estimada:** Média, qualitativamente. Houve relatos anteriores
  de lentidão e tempos limite excedidos, mas parte das falhas foi atribuída a
  seletores e sincronização da automação. A causa das demais ocorrências não
  está estabelecida; não há evidência para atribuí-las exclusivamente à
  aplicação externa.
- **Impacto:** Alto.
- **Classificação:** Alta.
- **Estratégia de mitigação:** distinguir falhas de ambiente/rede de falhas
  funcionais, manter rastreios e registros, usar sincronização baseada em
  condição e evitar repetições que ocultem instabilidade.
- **Cobertura existente:** os testes exercitam fluxos reais da aplicação, mas
  não isolam sua disponibilidade nem garantem estabilidade do serviço externo.

### R09 — Dependência de preços e estoque dinâmicos

- **Descrição:** preços, disponibilidade ou combinações de variação podem mudar
  entre execuções e divergir da massa de dados esperada.
- **Probabilidade estimada:** Alta.
- **Impacto:** Alto.
- **Classificação:** Alta.
- **Estratégia de mitigação:** usar dados controlados em ambiente de teste ou
  obter valores de uma fonte de dados validada; sinalizar mudanças de catálogo
  em vez de ajustar silenciosamente as expectativas.
- **Cobertura existente:** a massa define Ingrid Running Jacket, preço de
  R$ 84,00 e M/White; os testes verificam disponibilidade textual e uma
  combinação XL/Red indisponível. A cobertura não estabiliza o catálogo nem o
  estoque da aplicação externa.

## Evidências observadas e distinção de defeitos

- **Histórico preservado:** primeira execução, 2 aprovados e 3 reprovados;
  segunda, 2 aprovados e 3 reprovados; terceira, 4 aprovados e 1 reprovado
  (80%). As falhas iniciais de locators e sincronização são distintas dos
  defeitos funcionais.
- **Execução final:** 10 testes, 7 aprovados, 3 reprovados, 0 ignorados e 0
  flaky; aprovação de 70% e duração aproximada de 1min20s. CT05, CT07 e CT09
  reproduziram inconsistências no contador do cabeçalho e estão consolidados
  no BUG-001. A taxa de aprovação não representa cobertura de requisitos.
  Consulte [relatorio-de-defeitos.md](./relatorio-de-defeitos.md).
- **Falhas funcionais reproduzidas:** CT05, CT07 e CT09; consultar a descrição
  individual no relatório de defeitos. A causa raiz e a existência de uma causa
  comum ainda não foram identificadas.
- **Falhas anteriores da automação:** houve falhas ao interagir com o link do
  carrinho e uma violação de modo estrito porque o seletor `.mini-cart-items`
  encontrou dois elementos (desktop e mobile). Essas ocorrências são problemas
  de interação/seleção da automação e não devem ser tratadas como defeitos
  funcionais da loja. Também houve tempo limite excedido na navegação inicial
  enquanto se aguardava o carregamento da página; a navegação foi ajustada para
  aguardar `domcontentloaded`. Esse tempo limite, isoladamente, não comprova
  indisponibilidade da loja.
- **Sincronização não confirmada:** em uma tentativa anterior de CT05, após
  selecionar as variações, a aplicação apresentou o alerta de variação não
  selecionada. Foi levantada uma hipótese de condição de corrida, mas ela não
  foi confirmada como causa raiz.
- **Observação exploratória anterior:** o contador permaneceu em 1 após a
  remoção do último produto e passou a 0 após recarregar. A execução final
  voltou a reproduzir contador desatualizado em CT05 e também falhas em CT07 e
  CT09.
- **OBS-001:** o cabeçalho desatualizado após alteração de quantidade foi
  reproduzido por CT07 e incorporado ao BUG-001. A quantidade e os totais do
  carrinho atualizaram para 2 e R$ 168,00; o contador permaneceu em 1. A
  asserção posterior do valor monetário do cabeçalho não foi executada.
- **Instabilidade e ambiente:** lentidão e tempos limite excedidos foram
  relatados, mas parte das falhas anteriores foi associada à automação. A causa
  das demais não foi estabelecida e não se atribui instabilidade exclusivamente
  à aplicação externa.
- Os riscos não reproduzidos continuam sendo **riscos potenciais**. Não foram
  executados novos testes para esta atualização documental.
- A execução final disponibilizou relatório HTML, três screenshots e três
  contextos de erro; nenhum trace foi publicado. Os screenshots e contextos
  estão relacionados em [evidencias/automatizadas/README.md](../evidencias/automatizadas/README.md).
  O relatório HTML completo não foi versionado. A validação automatizada de
  `validationMessage` em CT10 não comprova visualmente o popup nativo.
