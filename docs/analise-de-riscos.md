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
  para quantidade 2 no carrinho e no resumo do checkout.

### R03 — Inclusão de produto indisponível

- **Descrição:** uma variação sem estoque pode ser apresentada ou aceita como
  disponível.
- **Probabilidade estimada:** Média.
- **Impacto:** Alto.
- **Classificação:** Alta.
- **Estratégia de mitigação:** validar o estado de estoque no momento da
  seleção e antes da inclusão; ampliar a cobertura para combinações relevantes
  sem assumir que o estoque seja estático.
- **Cobertura existente:** CT03 verifica que XL/Red está fora de estoque e que
  a tentativa não confirma a inclusão nem altera o carrinho. CT01 e CT05 também
  verificam a presença de estoque para M/White.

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
  remoção foi reproduzido uma vez na terceira execução; não há dados suficientes
  para estimar a frequência de recorrência.
- **Impacto:** Alto.
- **Classificação:** Alta.
- **Estratégia de mitigação:** comparar conteúdo, quantidade e contador antes e
  depois de cada operação, sem recarregar a página para ocultar divergências.
  Registrar separadamente defeitos funcionais e falhas dos seletores ou da
  sincronização da automação.
- **Defeito funcional reproduzido:** na terceira execução do GitHub Actions,
  CT05 removeu o produto e apresentou a mensagem de carrinho vazio, mas o
  contador permaneceu em 1 durante os cinco segundos de validação (14
  verificações), embora a asserção esperasse 0.
- **Riscos potenciais relacionados:** outras divergências entre conteúdo,
  quantidade, valores e contador continuam sendo riscos. Na exploração de
  Ingrid Running Jacket, M/White, quantidade 1 e valor R$ 84,00, após alterar a
  quantidade para 2 e clicar em Update Cart, o carrinho mostrou quantidade 2 e
  total R$ 168,00, enquanto o cabeçalho permaneceu em 1 e R$ 84,00 até a
  recarga. Após recarregar, o cabeçalho mostrou 2 e R$ 168,00. Essa observação
  exploratória permanece pendente de confirmação adicional e não é resultado
  de uma asserção automatizada.
- **Cobertura existente:** CT01 valida produto, quantidade e totais; CT02/CT03
  validam carrinho vazio e contador zero; CT05 valida o item antes da remoção e
  verifica o estado vazio e o contador após a remoção, sem recarregar. A
  asserção final de CT05 reproduziu a inconsistência descrita acima.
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

- **Terceira execução do GitHub Actions:** CT01, CT02, CT03 e CT04 foram
  aprovados; CT05 foi reprovado. A taxa informada foi de 80%. A falha de CT05
  reproduziu o BUG-001: o produto foi removido e a mensagem de carrinho vazio
  apareceu, mas o contador permaneceu em 1 durante os cinco segundos de
  validação (14 verificações). Consulte
  [relatorio-de-defeitos.md](./relatorio-de-defeitos.md).
- **Falha funcional reproduzida:** o resultado do CT05 é evidência de
  inconsistência do contador após remover o único produto. A causa raiz ainda
  não foi identificada.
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
  remoção do último produto e passou a 0 após recarregar a página. A terceira
  execução confirmou a inconsistência sem recarga.
- **Outra observação exploratória pendente:** após alterar M/White de 1 unidade
  e R$ 84,00 para 2 unidades e R$ 168,00, o carrinho refletiu os novos valores,
  mas o cabeçalho permaneceu com 1 unidade e R$ 84,00 até a recarga; depois,
  exibiu 2 unidades e R$ 168,00. A confirmação adicional permanece pendente.
- **Instabilidade e ambiente:** lentidão e tempos limite excedidos foram
  relatados, mas parte das falhas anteriores foi associada à automação. A causa
  das demais não foi estabelecida e não se atribui instabilidade exclusivamente
  à aplicação externa.
- Os riscos não reproduzidos continuam sendo **riscos potenciais**. Não foram
  executados novos testes para esta atualização documental.
