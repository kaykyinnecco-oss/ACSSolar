# ACS Solar

Site institucional em português brasileiro para atendimento em todo o estado do Rio de Janeiro. A página inicial conduz das soluções e instalações reais até a simulação, o financiamento e o pedido de orçamento pelo WhatsApp. A segunda página apresenta a política de privacidade.

## Executar localmente

Com Node.js 24 e npm instalados, abra um terminal na raiz do projeto.

```sh
npm ci
npm run dev
```

Abra [a prévia local](http://127.0.0.1:4173). O comando gera os arquivos e mantém o servidor local em execução. Para encerrar, use Ctrl+C. Para atualizar a prévia após editar um módulo, execute `npm run build` em outro terminal e recarregue o navegador. O servidor lê a saída em `dist/`.

Neste computador as dependências já estão instaladas. Também é possível usar diretamente `node scripts/build.mjs` e `node scripts/serve.mjs`, sem um executável npm no PATH. A variável `PORT` permite trocar a porta.

## Arquitetura e direção de arte

O build em Node.js gera HTML semântico, CSS e módulos JavaScript pequenos. O site funciona em hospedagem estática. As interações usam recursos nativos do navegador, como IntersectionObserver, dialog, scroll snap e elementos de vídeo. As animações respeitam a preferência por movimento reduzido.

Manrope nos títulos, Inter no corpo e ícones Lucide são servidos localmente. O banner usa uma imagem ilustrativa gerada para o projeto, com recorte AVIF para celular e alternativas WebP. O portfólio e os vídeos utilizam o material da ACS.

Na referência comercial, os indicadores de experiência, a segmentação dos serviços e os convites ao orçamento organizam a navegação. A ACS apresenta seus próprios números e obras. Na página, o visitante pode ajustar sua conta antes de pedir uma simulação e consultar as condições de pagamento diretamente com a equipe. [Referência estrutural analisada](https://solaronregiaodoslagos.eco.br/).

| Arquivo ou diretório | Conteúdo |
| --- | --- |
| `src/home.mjs`, `src/base.css` | Cabeçalho, banner, indicadores, tipografia e componentes globais |
| `src/sections.mjs`, `src/sections.css` | Soluções, tecnologias, simulador, diferenciais, portfólio, vídeos, institucional, CEO, contratação, financiamento, avaliações, cobertura e FAQ |
| `src/conversion.mjs`, `src/conversion.css` | Fabricantes, formulário, rodapé, barra móvel e política de privacidade |
| `src/data/` | Empresa e contatos, serviços, projetos agrupados, fabricantes, financiamento, perguntas, simulador e mapa |
| `public/*.js` | Interações de navegação, vídeos, galeria, simulação e orçamento |
| `public/media/`, `public/brands/` | Derivados web e marcas com origem documentada |
| `scripts/build.mjs` | Páginas, fontes, compressão, metadados, dados estruturados, sitemap e robots |
| `docs/` | Relatório, capturas, fontes das marcas e integração de campanhas |

As faixas da conta e os tipos de imóvel ficam em `src/conversion.mjs`. As preferências do simulador estão em `src/data/simulator.mjs`. A reserva de R$ 90 e o fator de 70% sobre o restante são hipóteses ilustrativas. A ACS pode alterá-los e revisar o texto antes da publicação. O mapa tem como base o contorno estadual do IBGE. [API de Malhas do IBGE](https://servicodados.ibge.gov.br/api/docs/malhas?versao=3).

## Validação

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Com o servidor aberto e o Google Chrome instalado, execute em outro terminal:

```sh
npm test
npm run audit:mobile
```

Playwright gera capturas e verifica os fluxos. Lighthouse gera o relatório HTML completo e um resumo JSON. A variável `TEST_URL` permite apontar os testes para outra porta. [Relatório de testes](docs/relatorio.md).

## Importar o projeto na Vercel

Selecione **Add New → Project** e importe o repositório GitHub [kaykyinnecco-oss/ACSSolar](https://github.com/kaykyinnecco-oss/ACSSolar), branch **main**. As configurações correspondem ao gerador estático que já integra o projeto.

| Campo | Valor |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Raiz do repositório (.) |
| Node.js | 24.x |
| Install Command | npm ci |
| Build Command | npm run build |
| Output Directory | dist |
| Variáveis obrigatórias | Nenhuma |

Após conectar o domínio em **Settings → Domains**, siga as instruções de DNS e configure a variável opcional de build `SITE_URL` com a origem HTTPS definitiva. Um novo build gera o sitemap e os links canônicos. A página de privacidade possui HTML próprio em `dist/privacidade/index.html`. [Integração Vercel com GitHub](https://vercel.com/docs/git/vercel-for-github).

## Aprovações pendentes

- Autorizar a divulgação das fotografias de imóveis, trechos das obras e imagem e fala do CEO. Conferir os enquadramentos selecionados. [Inventário de mídias](media-inventory.md).
- Aprovar os sete fabricantes exibidos e o uso comercial de suas marcas. As quatro instituições financeiras aparecem com suas marcas oficiais. Validar o uso comercial antes da publicação, inclusive as condições editoriais do Santander. [Fontes das marcas e configuração comercial](docs/conversion.md).
- Validar as hipóteses do simulador e a disponibilidade das condições de financiamento no lançamento.
- Revisar a política de privacidade em conjunto com as práticas de hospedagem e atendimento da empresa. Configurar consentimento e integrações somente quando houver uma campanha aprovada. [Preparação para campanhas](docs/conversion.md).
- Definir o domínio, a hospedagem e a autorização de publicação.


