# Cobertura de testes — EBAC Shop

## Objetivo e escopo

Este documento relaciona os requisitos do fluxo obrigatório de compra com os
testes Playwright e registra os limites conhecidos da cobertura.

O conjunto automatizado contém:

- **CT01:** jornada da vitrine até o checkout preenchido, terminando antes do
  envio do pedido.
- **CT02–CT04:** cenários adicionais de variações obrigatórias, estoque e
  quantidade mínima.
- **CT05:** remoção do único produto do carrinho.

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

| Etapa obrigatória | Cenário | Funcionalidade | Validações realizadas | Tipo de cobertura | Resultado da terceira execução |
|---|---|---|---|---|---|
| 1. Acessar a página inicial | CT01 | Página inicial e vitrine | Abre a página inicial, verifica a vitrine e a presença de produtos | Total — funcional, interface | Aprovado |
| 2. Selecionar um produto da vitrine | CT01 | Página do produto | Seleciona Ingrid Running Jacket, verifica o título e o preço de R$ 84,00; seleciona M/White, confirma as opções, disponibilidade em estoque e quantidade inicial 1 | Total — funcional, interface | Aprovado |
| 3. Adicionar o produto ao carrinho | CT01 | Inclusão no carrinho | Adiciona uma unidade e confirma a mensagem de inclusão do produto | Total — funcional, interface | Aprovado |
| 4. Acessar a tela do carrinho | CT01 | Carrinho | Abre o carrinho e verifica produto e variações, preço unitário, quantidade 1, total da linha, subtotal e total de R$ 84,00 | Total — funcional, cálculos do carrinho | Aprovado |
| 5. Alterar a quantidade de um item | CT01 | Atualização do carrinho | Altera a quantidade de 1 para 2, atualiza o carrinho e verifica a mensagem, quantidade final 2, total da linha, subtotal e total de R$ 168,00 | Total — funcional, cálculos do carrinho | Aprovado |
| 6. Prosseguir para o checkout | CT01 | Checkout | Acessa o formulário e verifica produto e variações, quantidade 2, subtotal e total de R$ 168,00 | Total — funcional, interface | Aprovado |
| 7. Finalizar a compra até onde for tecnicamente possível | CT01 | Preparação do checkout | Preenche dados fictícios, seleciona transferência bancária, aceita os termos, valida dados e resumo e verifica que o botão de finalização está visível e habilitado; não envia o pedido | Parcial — a validação termina antes do envio | Aprovado até o limite pré-envio |

As seis primeiras etapas são totalmente cobertas no fluxo selecionado. A sétima
é parcialmente coberta: a automação prepara e valida a interface do checkout,
mas não envia o pedido. Esse limite foi uma decisão de segurança para evitar a
criação de pedidos ou a realização de pagamentos em uma aplicação externa.
O resultado **Aprovado** refere-se ao CT01 na terceira execução e ao escopo
executado; não significa que houve pedido ou pagamento.

## Cenários adicionais

| Cenário | Objetivo e justificativa | Validações principais | Resultado da terceira execução |
|---|---|---|---|
| CT02 — Impedir inclusão sem selecionar variações | Evitar a inclusão incompleta de um produto variável | Carrinho vazio e contador zero antes da tentativa; alerta de orientação; ausência de confirmação de inclusão; carrinho vazio e contador zero depois | Aprovado |
| CT03 — Impedir inclusão de variação fora de estoque | Evitar a inclusão da combinação XL/Red configurada como indisponível | Estado fora de estoque, alerta da aplicação, ausência de confirmação e carrinho e contador sem itens | Aprovado |
| CT04 — Validar quantidade mínima | Garantir que a quantidade não fique abaixo de uma unidade | M/White selecionados, disponibilidade em estoque, quantidade inicial 1 e quantidade mantida em 1 após diminuir | Aprovado |
| CT05 — Remover o único produto do carrinho | Confirmar a remoção e a atualização do estado do carrinho sem recarregar | Produto e quantidade 1 antes; ausência do produto e mensagem de carrinho vazio após remover; contador esperado em 0 | Reprovado: produto removido e mensagem apresentada, mas contador permaneceu em 1 durante a validação. BUG-001 reproduzido. |

CT05 preserva a asserção que espera o contador zerado. O defeito reproduzido e
seus dados constam em [relatorio-de-defeitos.md](./relatorio-de-defeitos.md).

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
| Múltiplos produtos no carrinho | Ausente | CT01 e CT05 usam um único produto; CT01 altera sua quantidade, o que não cobre várias linhas de produto. |
| Outras combinações de tamanho e cor | Parcial | CT01/CT04/CT05 cobrem M/White e CT03 cobre XL/Red. Outras combinações, disponibilidade e transições entre opções não são cobertas. |
| Compatibilidade entre navegadores | Parcial | A configuração executa somente Chromium Desktop Chrome. Firefox, WebKit e outros navegadores não são validados. |
| Responsividade e dispositivos móveis | Ausente | A configuração usa o dispositivo desktop; não há execução em viewport ou perfil de dispositivo móvel. |
| Acessibilidade | Ausente como avaliação | Os testes usam localizadores por papel acessível para interagir, mas não realizam auditoria de acessibilidade, teclado, leitores de tela ou critérios WCAG. |
| Segurança | Ausente | Não há testes de autenticação/autorização, vulnerabilidades, privacidade ou proteção de dados. |
| Desempenho | Ausente | Não há medições de tempos, carga, estresse ou capacidade. |
| Integrações de APIs e banco de dados | Ausente | A cobertura é pela interface; não há chamadas controladas, validação de contratos ou verificação direta de persistência no banco. |

### Observações exploratórias não equivalentes a cobertura automatizada

- **BUG-001:** a terceira execução automatizada reproduziu o contador do
  cabeçalho permanecendo em 1 depois da remoção do único produto; o CT05 falhou
  embora o produto tivesse desaparecido e a mensagem de carrinho vazio estivesse
  visível.
- **OBS-001:** na exploração de M/White, o carrinho mostrou quantidade 2 e
  total R$ 168,00 após a atualização, enquanto o cabeçalho permaneceu em 1 e
  R$ 84,00 até a recarga; depois mostrou 2 e R$ 168,00. A observação está
  pendente de confirmação adicional e não é resultado de uma asserção
  automatizada.
- Também foram relatadas a interceptação do clique na imagem do produto na
  vitrine e a mistura de idiomas na interface. São observações exploratórias,
  não funcionalidades validadas pelos cenários nem defeitos reproduzidos na
  terceira execução.

## Resultados das execuções

| Execução | Aprovados | Reprovados | Resultado informado |
|---|---:|---:|---|
| Primeira | 2 | 3 | CT01 e CT04 aprovados. CT02/CT03 falharam ao tentar interagir com o link do carrinho; CT05 não chegou à remoção após a aplicação apresentar alerta de variação não selecionada. |
| Segunda | 2 | 3 | CT01 e CT04 aprovados. CT02, CT03 e CT05 falharam por violação de modo estrito: o seletor `.mini-cart-items` encontrou dois elementos. |
| Terceira | 4 | 1 | CT01–CT04 aprovados. CT05 reprovado ao validar o contador após a remoção; a inconsistência foi registrada como BUG-001. |

As primeiras execuções apresentaram problemas de interação, seleção e
sincronização da automação; esses resultados não devem ser confundidos com o
defeito funcional reproduzido na terceira execução. A hipótese de condição de
corrida na seleção da variação de CT05 não foi confirmada como causa raiz.

A taxa de aprovação de **80%** na terceira execução corresponde a quatro
cenários aprovados entre cinco executados. Ela **não representa o percentual de
requisitos cobertos**; a matriz usa classificações qualitativas por requisito.

## Recomendações futuras

1. **Prioridade alta — Corrigir e revalidar BUG-001:** investigar a atualização
   do contador sem recarregar e repetir CT05 mantendo a asserção de contador
   zerado.
2. **Prioridade alta — Confirmar OBS-001:** repetir a observação de alteração de
   quantidade com registro dos valores do carrinho e do cabeçalho antes da
   atualização, logo após ela e após recarregar; manter a causa em aberto até
   haver evidência.
3. **Prioridade alta — Cobrir pedido e pagamento em ambiente isolado:** criar
   cobertura separada com serviços de teste/sandbox, sem transações reais, para
   envio, criação de pedido e confirmação de pagamento.
4. **Prioridade média — Ampliar regras de checkout e carrinho:** adicionar
   validações negativas de campos, cupons, frete e múltiplos produtos.
5. **Prioridade média — Aumentar a cobertura do catálogo:** testar outras
   combinações de tamanho/cor com dados de estoque controlados.
6. **Prioridade média — Validar navegadores e dispositivos:** incluir outros
   navegadores e viewports móveis, mantendo evidências por configuração.
7. **Prioridade planejada — Avaliações especializadas:** planejar verificações
   de acessibilidade, segurança, desempenho e integrações de APIs/banco em
   ambientes e suítes apropriados.
