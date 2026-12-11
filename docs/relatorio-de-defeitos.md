# Relatório de defeitos — EBAC Shop

Este relatório registra o resultado informado da terceira execução no GitHub
Actions e distingue a falha reproduzida de observações exploratórias ainda
pendentes de confirmação. As observações não têm causa raiz atribuída.

## BUG-001 — Contador do carrinho não atualiza após remover o único produto

- **Descrição:** após a remoção do único produto, a página passou a exibir o
  estado vazio, mas o contador de itens do cabeçalho continuou indicando uma
  unidade.
- **Ambiente:** GitHub Actions; runner `ubuntu-latest`, Node.js 24 e projeto
  Playwright Chromium. O workflow executa com um worker, em modo headless e sem
  retries.
- **Pré-condições:** carrinho inicialmente vazio; produto Ingrid Running Jacket
  disponível; CT05 seleciona tamanho M e cor White e adiciona uma unidade.
- **Passos para reprodução:**
  1. Acessar a página inicial e abrir Ingrid Running Jacket pela vitrine.
  2. Selecionar tamanho M e cor White.
  3. Adicionar uma unidade e acessar o carrinho.
  4. Confirmar a presença do produto e quantidade 1.
  5. Remover o único produto.
  6. Verificar o estado vazio e o contador do cabeçalho sem recarregar a página.
- **Resultado esperado:** o produto deixa de aparecer, a mensagem
  **“Seu carrinho está vazio.”** é apresentada, o contador passa a 0 e o valor
  do cabeçalho passa a R$ 0,00, sem recarregar a página.
- **Resultado obtido:** o produto Ingrid Running Jacket deixou de aparecer e a
  mensagem **“Seu carrinho está vazio.”** foi apresentada. O contador do
  cabeçalho permaneceu em 1. Na asserção automatizada da linha 78 de
  `tests/cart.spec.js`, o Playwright esperou cinco segundos e fez 14
  verificações; esperava 0, mas recebeu 1. Separadamente, a captura de tela
  mostra o valor do cabeçalho ainda em R$ 84,00, quando o esperado seria
  R$ 0,00. Esse valor foi identificado visualmente, não validado por uma
  asserção automatizada.
- **Severidade sugerida:** Média.
- **Prioridade sugerida:** Média.
- **Impacto para o cliente:** o contador pode levar o cliente a acreditar que
  ainda há um item no carrinho, mesmo quando a página informa que ele está vazio.
- **Cenário automatizado relacionado:** CT05 — Remover o único produto do
  carrinho.
- **Evidências disponíveis:**
  - [resultado-execucao.png](../evidencias/automatizadas/resultado-execucao.png) —
    resultado dos cinco cenários da terceira execução.
  - [BUG-001.png](../evidencias/automatizadas/BUG-001.png) — captura visual do
    produto removido, mensagem de carrinho vazio e cabeçalho desatualizado.
  - [BUG-001-error-context.md](../evidencias/automatizadas/BUG-001-error-context.md) —
    detalhes da falha automatizada do CT05.
  - O trace completo foi preservado localmente e não será versionado por
    segurança; ele contém registros de cookies em requisições HTTP.
- **Status:** Reproduzido.
- **Causa raiz:** ainda não identificada.

## Observações exploratórias pendentes de confirmação

As ocorrências abaixo foram relatadas como observações durante a exploração.
Não são classificadas como defeitos reproduzidos nesta execução.

### OBS-001 — Cabeçalho desatualizado após alteração da quantidade

- **Descrição:** durante a exploração de Ingrid Running Jacket, tamanho M e cor
  White, a quantidade inicial era 1 e o valor era R$ 84,00. A quantidade foi
  alterada para 2 e, após clicar em Update Cart, o carrinho apresentou
  quantidade 2 e total de R$ 168,00, enquanto o cabeçalho continuou indicando
  uma unidade e R$ 84,00 imediatamente após a atualização. Depois de recarregar
  a página, o cabeçalho passou a indicar duas unidades e R$ 168,00.
- **Status:** Pendente de confirmação.
- **Evidências disponíveis:** valores e comportamento observados durante a
  exploração, conforme descritos acima. Nenhum caminho de arquivo ou link de
  evidência foi fornecido.
- **Confirmação adicional:** pendente.
- **Causa raiz:** não atribuída.

### OBS-002 — Interceptação do clique na imagem do produto na vitrine

- **Descrição:** durante uma tentativa exploratória de abrir o produto clicando
  na imagem da vitrine, a ação não foi concluída e houve relato de interceptação
  de eventos de ponteiro por elementos da página.
- **Status:** Pendente de confirmação como defeito da aplicação.
- **Evidências disponíveis:** na exploração via Playwright MCP, a tentativa de
  clique expirou após cinco segundos; o registro da ferramenta indicou que
  `#tbay-main-content` e a região do cabeçalho interceptavam o clique. Não foi
  fornecido um arquivo de captura ou trace para anexar.
- **Causa raiz:** não identificada. A observação, isoladamente, não determina
  se há falha funcional persistente ou uma condição específica de sobreposição
  durante a exploração.

### OBS-003 — Inconsistências de idioma na interface

- **Descrição:** foram observados rótulos em inglês e português na interface,
  por exemplo, “Home” e “Início”, além de “Cart”, “Size” e “Color” em uma
  interface que também apresenta ações em português, como “Comprar”.
- **Status:** Pendente de confirmação e avaliação de escopo.
- **Evidências disponíveis:** observação em snapshots anteriores da interface.
  Não foi fornecido um inventário completo de telas, capturas anexas ou critério
  de idioma esperado para todas as áreas.
- **Causa raiz:** não investigada.

## Limites deste relatório

- A taxa de aprovação de 80% e os resultados CT01–CT05 correspondem ao relato
  da terceira execução; este documento não executou nem repetiu os testes.
- Somente o BUG-001 está marcado como reproduzido, conforme o resultado
  informado do CT05.
- CT05, suas asserções, os demais arquivos de automação e o pipeline não foram
  alterados.
