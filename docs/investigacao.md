# Desafio de investigação

**Problema:** Às vezes, o cliente paga, mas o pedido não aparece na tela de "Meus Pedidos".

Esta é uma estratégia de investigação proposta para uma situação hipotética.
As hipóteses descritas não representam causas-raiz confirmadas, e os cenários
propostos não foram executados.

## 1. Qual seria minha primeira ação e por quê?

Minha primeira ação seria coletar informações sobre ocorrências reais com o apoio do time de Produto, identificando as transações afetadas, os identificadores dos pedidos, quando disponíveis, as datas, os horários e as evidências de confirmação dos pagamentos.

Como o problema é intermitente, buscaria também identificar sua frequência, abrangência e impacto para os clientes.

Essa coleta permitiria direcionar a investigação e correlacionar as informações com os logs disponíveis, evitando conclusões precipitadas sobre a origem do problema.

## 2. Qual seria minha hipótese inicial?

Minha hipótese inicial seria uma inconsistência na integração entre o processamento do pagamento e o registro, atualização ou disponibilização das informações do pedido.

Consideraria a possibilidade de falhas na comunicação entre serviços, timeouts, atrasos no processamento assíncrono ou problemas na persistência e recuperação dos dados.

Entretanto, não descartaria inicialmente uma falha na API de consulta ou no tratamento das informações pelo Frontend.

## 3. Como reduziria rapidamente a incerteza?

Com o apoio do time de Backend, seguiria uma investigação por etapas:

1. Validaria se o pagamento foi efetivamente processado e confirmado.
2. Verificaria se o pedido foi persistido corretamente no banco de dados, incluindo seu status, valor e associação com o cliente.
3. Analisaria a API responsável pela consulta dos pedidos, comparando as informações retornadas com os dados persistidos.
4. Caso a API retornasse corretamente o pedido na resposta recebida pela interface, investigaria o tratamento das informações e sua apresentação no Frontend.
5. Correlacionaria os identificadores das transações com os logs disponíveis, buscando erros, timeouts e inconsistências na comunicação entre serviços.
6. Compararia casos de sucesso e falha para identificar possíveis padrões, como método de pagamento, horário da ocorrência, tempo de resposta ou status do processamento.

Essa abordagem permitiria isolar progressivamente a etapa em que ocorre a inconsistência, reduzindo o número de hipóteses e direcionando a investigação com base em evidências.

## 4. Reprodução e validação em homologação

Após identificar possíveis diferenças entre as transações bem-sucedidas e as afetadas, elaboraria cenários de teste em homologação que reproduzissem as condições encontradas.

Caso existissem evidências de timeout ou falhas de comunicação, investigaria, junto ao Backend, possíveis gargalos, indisponibilidades temporárias e problemas nos mecanismos de recuperação ou reprocessamento.

A reprodução controlada permitiria fortalecer ou enfraquecer as hipóteses levantadas e apoiar a identificação da causa raiz.

A ausência de reprodução em homologação não seria considerada suficiente para descartar uma hipótese, devido às possíveis diferenças entre os ambientes.

## 5. Validação da correção e prevenção de regressões

Após a implementação de uma possível correção, validaria não apenas se o pedido passou a ser apresentado corretamente na tela de "Meus Pedidos", mas também os impactos da solução sobre o restante do fluxo financeiro.

Caso a correção envolvesse mecanismos de retry ou reprocessamento, priorizaria os seguintes riscos:

- Duplicidade de cobranças.
- Duplicidade de pedidos.
- Inconsistência nos valores e status das transações.
- Falhas no tratamento de múltiplas tentativas.
- Problemas de concorrência.
- Regressões em outros métodos de pagamento.

Também validaria a idempotência das operações envolvidas, garantindo que o reprocessamento de uma mesma transação não produza efeitos financeiros indevidos.

Consideraria a duplicidade de pagamentos um dos riscos mais críticos, devido ao impacto financeiro direto para o cliente.

## 6. Cuidados com o ambiente de produção

Por se tratar de um ambiente de produção e de um fluxo financeiro, realizaria somente consultas autorizadas, preservando os dados dos clientes e evitando alterações diretas no banco de dados, pagamentos reais ou reprocessamentos sem autorização.

Caso não tivesse acesso direto ao banco de dados ou às ferramentas de monitoramento, solicitaria o apoio dos responsáveis por esses recursos.

Meu objetivo seria identificar a origem do problema com base em evidências, apoiar os times envolvidos na resolução e garantir que a correção não introduza novos riscos ao negócio.
