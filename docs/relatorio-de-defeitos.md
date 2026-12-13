# Relatório de defeitos — EBAC Shop

Este relatório registra os resultados informados da execução final no GitHub
Actions e preserva as observações exploratórias e suas limitações. As três
manifestações de BUG-001 compartilham um sintoma funcional, sem causa raiz comum
confirmada.

## BUG-001 — Cabeçalho do carrinho não reflete as alterações realizadas nos produtos

- **Descrição:** em CT05, CT07 e CT09, o contador do cabeçalho não correspondeu
  às alterações realizadas no carrinho. A consolidação reúne o sintoma
  observado, sem afirmar que as ocorrências possuem a mesma causa raiz.
- **Ambiente:** GitHub Actions; runner `ubuntu-latest`, Node.js 24 e projeto
  Playwright Chromium. O workflow executa com um worker, em modo headless e sem
  retries.
- **Manifestações observadas:**
  - **CT05 — Remoção total:** o produto foi removido e a mensagem
    **“Seu carrinho está vazio.”** foi apresentada. Contador esperado: 0;
    obtido: 1. Falha em `tests/cart.spec.js`, linha 117.
  - **CT07 — Alteração de quantidade:** a quantidade foi atualizada de 1 para
    2; o botão Update Cart estava habilitado e a atualização foi concluída.
    Subtotal e total passaram a R$ 168,00. Contador esperado: 2; obtido: 1.
    Falha em `tests/cart.spec.js`, linha 245.
  - **CT09 — Remoção parcial:** havia dois produtos; Augusta Pullover Jacket
    foi removido e Ingrid Running Jacket permaneceu. O total foi atualizado
    para R$ 84,00. Contador esperado: 1; obtido: 2. Falha em
    `tests/cart.spec.js`, linha 405.
- **Evidência das asserções:** nos três cenários, o locator foi resolvido
  corretamente em 14 verificações durante 5.000 ms. Em CT07 e CT09, as
  asserções posteriores do valor monetário do cabeçalho não foram executadas,
  pois a asserção do contador falhou primeiro.
- **Resultado esperado:** o contador do cabeçalho deve refletir a quantidade
  de produtos no carrinho após cada alteração, sem recarregar a página.
- **Resultado obtido:** os valores dos contadores divergiram do esperado nos
  três casos descritos. Não há evidência suficiente para determinar se as
  manifestações compartilham causa raiz.
- **Severidade sugerida:** Média.
- **Prioridade sugerida:** Média.
- **Impacto para o cliente:** o cabeçalho pode exibir uma quantidade de itens
  que não corresponde ao conteúdo ou à quantidade atual do carrinho.
- **Cenários automatizados relacionados:** CT05, CT07 e CT09.
- **Evidências disponíveis:**
  - Resultado da execução final: [resultado-execucao.png](../evidencias/automatizadas/execucao-final/resultado-execucao.png).
  - CT05: [captura](../evidencias/automatizadas/execucao-final/CT05-BUG-001.png)
    e [contexto de erro](../evidencias/automatizadas/execucao-final/CT05-error-context.md).
  - CT07: [captura](../evidencias/automatizadas/execucao-final/CT07-BUG-001.png)
    e [contexto de erro](../evidencias/automatizadas/execucao-final/CT07-error-context.md).
  - CT09: [captura](../evidencias/automatizadas/execucao-final/CT09-BUG-001.png)
    e [contexto de erro](../evidencias/automatizadas/execucao-final/CT09-error-context.md).
  - O relatório HTML foi disponibilizado pelo GitHub Actions, mas não foi
    versionado.
  - Nenhum trace foi publicado na execução final.
  - As evidências da execução anterior permanecem listadas separadamente no
    histórico abaixo.
- **Status:** Reproduzido nos cenários CT05, CT07 e CT09, conforme resultados
  informados.
- **Causa raiz:** ainda não identificada.

### Evidências históricas da terceira execução

Os arquivos abaixo registram a execução anterior de cinco cenários e não são
evidências da execução final:

- [resultado-execucao.png](../evidencias/automatizadas/resultado-execucao.png) —
  resultado dos cinco cenários.
- [BUG-001.png](../evidencias/automatizadas/BUG-001.png) — captura do estado
  após remoção total no CT05.
- [BUG-001-error-context.md](../evidencias/automatizadas/BUG-001-error-context.md) —
  contexto da falha do CT05.

O trace dessa execução foi mantido localmente e não versionado porque contém
registros de cookies em requisições HTTP. Ele não deve ser confundido com a
execução final, que não publicou trace.

## Observações exploratórias

### OBS-001 — Cabeçalho desatualizado após alteração da quantidade

- **Descrição:** a inconsistência observada durante exploração após a alteração
  de quantidade foi reproduzida pelo CT07 e incorporada ao BUG-001.
- **Status:** Reproduzida no CT07; registrada como manifestação do BUG-001.
- **Limitação:** a execução final falhou na asserção do contador; a asserção
  posterior do valor monetário do cabeçalho não foi executada. A causa raiz não
  foi identificada.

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

- A execução final informada teve dez testes: sete aprovados, três reprovados,
  nenhum ignorado e nenhum flaky; aprovação de 70% e duração aproximada de
  1min20s. Esse percentual não é cobertura funcional.
- O timeout anterior de CT07 ao clicar em Update Cart, que permanecia
  desabilitado, não foi reproduzido durante a investigação com Playwright MCP.
  O incremento habilitou o botão e permitiu a atualização. CT07 foi ajustado
  para essa interação e alcançou a asserção do contador na execução final. A
  causa do timeout anterior não foi identificada.
- As evidências da execução final estão vinculadas neste relatório e no índice
  em [evidencias/automatizadas/README.md](../evidencias/automatizadas/README.md).
  O relatório HTML completo não foi versionado; não foi publicado trace.
- Este relatório não executou nem repetiu os testes.
