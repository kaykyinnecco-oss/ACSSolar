# Contato, consentimento e marcas

## Configuração comercial

O arquivo `src/data/company.mjs` define o nome, CNPJ, fundação, CEO, número de projetos e clientes, cobertura, horário, telefone, WhatsApp, Instagram, e-mail e link de avaliações. A função `whatsapp(mensagem)` codifica os links contextuais. Para mudar as opções do formulário, edite as listas de faixas e tipos de imóvel em `src/conversion.mjs` e revise a política em `/privacidade/`.

## Funcionamento do formulário

O navegador valida nome, cidade, faixa de consumo financeiro, tipo de imóvel e telefone brasileiro com DDD. Também normaliza a entrada colada com prefixo +55. O botão abre o endereço oficial wa.me com o texto codificado no parâmetro text. A página não recebe os campos por HTTP e não mantém banco de dados, cookies ou armazenamento local para o formulário. Antes da publicação a ACS deve revisar o aviso e a política, incluindo eventuais práticas adicionais da hospedagem e do atendimento.

## Fabricantes

A faixa é uma seleção preliminar de sete fabricantes. As imagens locais em `public/brands` foram obtidas dos sites dos respectivos titulares. O endereço exato de origem acompanha cada arquivo em `src/data/manufacturers.mjs`; a mesma configuração registra os demais fabricantes sugeridos para análise. A exibição pública da seleção e o uso comercial das marcas devem ser validados pela ACS antes da publicação. O acesso ao arquivo oficial, por si só, não comprova licença comercial. Em caso de restrição, remova a entrada da configuração antes do build. A seção de financiamento tem sua própria seleção de marcas e fontes.

A marca WhatsApp utilizada no atalho é a versão distribuída na coleção de marcas Font Awesome Free 6.7.2, sob CC BY 4.0, com a atribuição original preservada no SVG. [Arquivo da coleção](https://github.com/FortAwesome/Font-Awesome/blob/6.x/svgs/brands/whatsapp.svg) · [Licença](https://fontawesome.com/license/free).

## Preparação para campanhas

Nenhuma tag é carregada. O arquivo `public/tracking-config.js` concentra o estado de ativação, o consentimento, os identificadores opcionais de Meta Pixel, GA4, Google Tag Manager e conversões do Google Ads e a lista de adaptadores.

Para habilitar no futuro:

1. Revise a política, defina a finalidade de cada integração e implemente o controle de consentimento pertinente.
2. Insira somente os identificadores reais dos provedores escolhidos. Defina `consentGranted()` para consultar a decisão atual do usuário e permitir revogação. Com finalidades separadas, cada adaptador também deve checar a permissão específica do provedor.
3. Implemente os adaptadores em `tracking.adapters`; cada função recebe exclusivamente o nome de um evento permitido. Carregue SDKs assincronamente apenas após o consentimento. Vincule tags via GTM ou integração direta, evitando duplicar medições.
4. Para GA4, encaminhe nomes definidos no plano de medição. Para GTM, envie somente o nome do evento a uma camada de dados. Para Meta e Google Ads, escolha as ações que a empresa considera contatos e use a classificação correspondente. Um clique ou redirecionamento não comprova o envio de mensagem nem uma venda.
5. Desative captura automática de interações, dados de formulário e parâmetros de URL que possam conter os dados do visitante. Não envie nome, telefone, cidade informada, valor da conta, texto do WhatsApp ou URL completa de destino.
6. Após revisar privacidade e testar em ambiente controlado, altere `enabled` para `true`. Configurar somente um identificador não ativa rastreamento.

Eventos previstos: `page_view`, `whatsapp_click`, `phone_click`, `form_start`, `form_validated`, `form_forwarded`, `simulator_interaction`. A interação do simulador é sinalizada internamente pelo evento `acs:simulator`. O módulo descarta eventos quando a medição está inativa. Nenhuma fila ou histórico é criado nesse estado.

## Revisão antes de publicar

Confirmar os fabricantes usados nos projetos e os direitos de uso das marcas, revisar a política de privacidade e testar o atendimento com o número oficial e os links comerciais em aparelhos reais.

## Verificação local dos componentes

Playwright com Google Chrome headless verificou o layout destes componentes nas dez larguras do briefing, a decodificação das sete marcas, a pausa do movimento, a máscara com +55, o texto com acentos no link de orçamento e o retorno da política ao site. O teste interceptou o destino wa.me no navegador e verificou o telefone e o parâmetro de mensagem sem contatar a empresa. Nenhum erro de JavaScript foi observado nesse percurso.


## Marcas das instituições financeiras

A faixa agrupa Banco BV, Sol Agora, Solfácil e Santander. As artes são locais, preservam as cores da identidade de cada instituição e não carregam recursos de terceiros no navegador. A variante clara da Solfácil utiliza um fundo escuro para contraste.

Os caminhos dos arquivos e os endereços exatos de origem estão em `src/data/finance.mjs`. O endereço do arquivo do BV pertence ao CDN utilizado pelo portal oficial de Relações com Investidores. O PNG do BV foi redimensionado proporcionalmente. O SVG do Santander preserva o caminho vetorial e seu preenchimento; o arquivo local dispensa os metadados de edição do Illustrator.

| Marca | Página oficial de origem |
| --- | --- |
| Banco BV | [Relações com Investidores do banco BV](https://ri.bv.com.br/) |
| Sol Agora | [Sol Agora](https://solagora.com.br/) |
| Solfácil | [Solfácil](https://solfacil.com.br/) |
| Santander | [Sala de imprensa do Santander](https://www.santander.com/en/press-room) |

Antes de publicar, confirmar com as instituições a permissão para uso comercial das marcas nos canais da ACS. O Santander informa uso editorial em sua [central de recursos de imprensa](https://www.santander.com/en/press-room/media-resources). A autorização comercial da ACS deve abranger o uso pretendido. Para substituir uma instituição, atualizar o arquivo local e sua respectiva entrada na configuração.
