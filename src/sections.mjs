import { readFileSync } from 'node:fs';
import { services } from './data/services.mjs';
import { projects } from './data/projects.mjs';
import { faq } from './data/faq.mjs';
import { simulator } from './data/simulator.mjs';
import { banks, payments } from './data/finance.mjs';
import { rioPath } from './data/rio.mjs';
import { contacts, whatsapp } from './data/company.mjs';

const iconCache = new Map();
function icon(name) {
  if (!iconCache.has(name)) {
    const svg = readFileSync(new URL('../node_modules/lucide-static/icons/' + name + '.svg', import.meta.url), 'utf8');
    iconCache.set(name, svg.slice(svg.indexOf('<svg')).replace('<svg ', '<svg aria-hidden="true" focusable="false" '));
  }
  return iconCache.get(name);
}
function eyebrow(text) { return '<p class="acs-label">' + text + '</p>'; }
function heading(label, title) { return eyebrow(label) + '<h2>' + title + '</h2>'; }
function cta(text, message, context) {
  return '<a class="btn sec-btn" data-context="' + context + '" href="' + whatsapp(message) + '">' + text + icon('arrow-up-right') + '</a>';
}
function video(slug, title, caption) {
  return `<figure class="film"><div class="film-screen"><video controls playsinline preload="none" width="360" height="640" aria-label="${title}" poster="media/${slug}-poster.webp"><source src="media/${slug}.mp4" type="video/mp4"><track kind="captions" src="media/${slug}.vtt" srclang="pt-BR" label="Português"></video><button type="button" class="play-film" aria-label="Reproduzir vídeo: ${title}">${icon('play')}</button></div><figcaption>${title}${caption ? '<small>' + caption + '</small>' : ''}</figcaption></figure>`;
}

const serviceImages = [
  { file: 'residencial', alt: 'Vista aérea dos painéis ao lado da piscina de uma residência.' },
  { file: 'comercial', alt: 'Conjunto de módulos solares em cobertura metálica branca.' },
  { file: 'industrial', alt: 'Painéis fotovoltaicos na cobertura de um galpão industrial.', illustrative: true },
  { file: 'rural', alt: 'Módulos solares instalados no telhado de uma propriedade arborizada.' },
  { file: 'hibrido', alt: 'Inversor e baterias de um sistema de armazenamento de energia.', illustrative: true },
  { file: 'manutencao', alt: 'Limpeza da superfície de módulos fotovoltaicos.', illustrative: true },
];

function solutions() {
  const cards = services.map((service, index) => {
    const image = serviceImages[index];
    const subject = service.title.toLowerCase();
    const destination = whatsapp('Olá! Vi a seção de soluções da ACS Solar e gostaria de saber mais sobre ' + subject + '.');
    return `<article class="service">
      <figure class="service-image">
        <img src="media/servico-${image.file}.webp" loading="lazy" decoding="async" width="640" height="432" alt="${image.alt}">
        ${image.illustrative ? '<figcaption>Imagem ilustrativa</figcaption>' : ''}
      </figure>
      <div class="service-body"><span class="service-icon">${icon(service.icon)}</span>
        <h3>${service.title}</h3><p>${service.text}</p>
        <a class="sec-link" data-context="solucoes" aria-label="Consultar solução de ${subject}" href="${destination}">Consultar solução ${icon('arrow-up-right')}</a>
      </div>
    </article>`;
  });
  return `<section class="acs-section services" id="solucoes"><div class="wrap">
    ${heading('Soluções', 'A solução certa para cada necessidade de energia.')}
    <div class="service-grid">${cards.join('')}</div>
  </div></section>`;
}

/** @type {Array<[string, string, Array<[string, string]>]>} */
const technologies = [
  ['On-grid', 'Geração conectada à rede da concessionária para atender o consumo do imóvel e reduzir os gastos com eletricidade.', [['sun','Solar'],['house','Imóvel'],['utility-pole','Rede']]],
  ['Híbrido', 'Geração solar com armazenamento em baterias. Com a configuração adequada, cargas selecionadas podem continuar funcionando quando a rede falha.', [['sun','Solar'],['battery-charging','Bateria'],['house','Imóvel'],['utility-pole','Rede']]],
  ['Off-grid', 'Operação independente da concessionária. A geração e o armazenamento são dimensionados para o consumo e a autonomia desejada.', [['sun','Solar'],['battery-charging','Bateria'],['house','Imóvel']]],
];
function technologiesSection() {
  return `<section class="acs-section tech" id="tecnologias"><div class="wrap tech-grid"><div>
    ${heading('Tecnologias', 'Três formas de gerar a sua própria energia.')}
    <div class="technology-list">${technologies.map(([name,desc,stops])=>`<article><h3>${name}</h3><p>${desc}</p><div class="diagram" aria-label="Componentes do sistema ${name}">${stops.map(([ico,label])=>`<span>${icon(ico)}${label}</span>`).join('')}</div></article>`).join('')}</div>
    </div>${video('hibridos','Sistemas híbridos','Especialidades da ACS Solar')}</div></section>`;
}
const money = n => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:2}).format(n);
function calculator() {
  const { min, max, defaultBill: bill, estimatedFixedCharges: reserve, variableReduction: rate } = simulator;
  const saving = Math.max(0,bill-reserve)*rate;
  const message = 'Olá! Usei o simulador da ACS Solar. Minha conta média mensal é de ' + money(bill) + ' e gostaria de uma simulação personalizada.';
  return `<section class="acs-section simulator" id="simulador" data-reserve="${reserve}" data-rate="${rate}" data-whatsapp="${whatsapp('')}"><div class="wrap"><div class="sim-shell"><div class="sim-entry">
    ${heading('Simulador de economia', 'Quanto você poderia economizar com energia solar?')}
    <label class="field-title" for="conta-valor">Valor médio mensal da sua conta</label><div class="bill-field"><span>R$</span><input type="number" inputmode="decimal" id="conta-valor" min="${min}" max="${max}" step=".01" value="${bill}" required></div>
    <label class="sr-sec" for="conta-faixa">Ajustar valor médio mensal</label><input type="range" id="conta-faixa" min="${min}" max="${max}" step="1" value="${bill}"><div class="range-ends"><span>${money(min)}</span><span>${money(max)}</span></div>
    <p class="sim-assumption">Neste cenário ilustrativo, reservamos ${money(reserve)} para encargos e aplicamos uma redução de ${Math.round(rate*100)}% sobre o restante.</p>
    </div><div class="sim-results"><h3>Economia estimada</h3><div class="sim-output" aria-live="polite" aria-atomic="true"><p><strong id="mensal">${money(saving)}</strong> por mês</p><p><strong id="anual">${money(saving*12)}</strong> por ano</p></div>
    <div class="bar-row"><span>Conta atual <b id="atual">${money(bill)}</b></span><div class="bar-track"><i></i></div></div>
    <div class="bar-row"><span>Conta simulada <b id="residual">${money(bill-saving)}</b></span><div class="bar-track"><i id="sim-bar" style="transform:scaleX(${(bill-saving)/bill})"></i></div></div>
    <a id="sim-cta" data-context="simulador" class="btn sec-btn" href="${whatsapp(message)}">Quero uma simulação personalizada ${icon('arrow-up-right')}</a></div></div>
    <p class="sim-note">Os valores apresentados são estimativas ilustrativas. A economia efetiva depende do consumo, das características do imóvel, do dimensionamento do sistema, das tarifas e das regras da concessionária. A fatura pode incluir custo de disponibilidade, iluminação pública e outros encargos.</p>
    </div></section>`;
}
const advantages = [
  ['calendar-days','Experiência desde 2018','Uma trajetória dedicada à energia fotovoltaica.'],
  ['hard-hat','Equipe própria','A instalação fica nas mãos dos profissionais da ACS.'],
  ['ruler','Projetos personalizados','Dimensionamento conforme as necessidades do imóvel.'],
  ['cpu','Especialização tecnológica','Atuação com sistemas on-grid, híbridos e off-grid.'],
  ['shield-check','Suporte às garantias','Orientação nas questões de garantia dos equipamentos.'],
  ['map-pin','Todo o Rio de Janeiro','Atendimento a clientes em todo o estado.'],
  ['credit-card','Flexibilidade de pagamento','Opções de financiamento e parcelamento.'],
];
function differences() {
  return `<section class="acs-section differences" id="diferenciais"><div class="wrap"><div class="diff-grid"><div>${heading('Diferenciais', 'Por que escolher a ACS Solar?')}</div><div class="diff-list">${advantages.map(([i,t,d])=>`<article>${icon(i)}<div><h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div></div></div></section>`;
}
function photoSource(id, size) { return 'media/projeto-' + id + '-' + size + '.webp'; }
function gallery() {
  let index = 0;
  const tiles = projects.map(p=>{
    const start=index;
    index+=p.photos.length;
    const [id,alt]=p.photos[0];
    return `<button type="button" class="project-tile" data-open-project="${start}" title="Ampliar fotografia"><img src="${photoSource(id,1080)}" srcset="${[640,1080,1440].map(s=>photoSource(id,s)+' '+s+'w').join(', ')}" sizes="(max-width: 720px) 82vw, (max-width: 1200px) 48vw, 640px" alt="${alt}" width="1080" height="1080" loading="lazy"><span class="project-caption"><span>${p.title}<small>${p.photos.length===1?'1 fotografia':p.photos.length+' fotografias'}</small></span><i>${icon('expand')}</i></span></button>`;
  }).join('');
  const photos=projects.flatMap(p=>p.photos.map(([id,alt])=>({id,src:photoSource(id,1440),alt,title:p.title})));
  return `<section class="acs-section portfolio" id="projetos"><div class="wrap"><div class="sec-headrow"><div>${heading('Portfólio', 'Projetos reais. Resultados que você pode ver.')}</div><p>Conheça algumas das instalações realizadas pela ACS Solar.</p></div>
    <div class="portfolio-grid" aria-label="Galeria de instalações">${tiles}</div>
    <div class="gallery-foot"><div class="project-dots" aria-label="Navegar pelos projetos">${projects.map((p,i)=>`<button type="button" aria-label="Mostrar ${p.title}" data-slide="${i}" ${i===0?'aria-current="true"':''}></button>`).join('')}</div><button type="button" class="sec-link" data-open-project="0">Ver galeria completa ${icon('maximize-2')}</button></div>
    <dialog class="project-dialog" aria-label="Galeria ampliada"><div class="lightbox-top"><span class="lightbox-index"></span><button class="round-control" type="button" data-close-gallery aria-label="Fechar galeria">${icon('x')}</button></div><div class="lightbox-image"><img alt="" width="1080" height="1080"></div><div class="lightbox-control"><button class="round-control" type="button" data-prev-photo aria-label="Fotografia anterior">${icon('arrow-left')}</button><p aria-live="polite"></p><button class="round-control" type="button" data-next-photo aria-label="Próxima fotografia">${icon('arrow-right')}</button></div></dialog>
    <script type="application/json" id="photo-list">${JSON.stringify(photos)}</script>
    </div></section>`;
}
function projectImage(id, alt, sizes) {
  const sources = [640, 1080, 1440].map(width => photoSource(id, width) + ' ' + width + 'w').join(', ');
  return `<img src="${photoSource(id, 1080)}" srcset="${sources}" sizes="${sizes}" width="1080" height="1080" loading="lazy" decoding="async" alt="${alt}">`;
}

function works() {
  return `<section class="acs-section works" id="obras"><div class="wrap">
    ${heading('Obras em destaque', 'Veja nossas instalações em ação.')}
    <div class="works-grid">
      ${video('obra-1', 'Inversor instalado')}
      <figure class="film work-project">
        <button class="film-screen work-photo" type="button" data-open-photo="2" aria-haspopup="dialog" aria-label="Ampliar foto da instalação junto à piscina">
          ${projectImage(2, 'Vista superior dos módulos fotovoltaicos ao lado de uma piscina.', '(max-width: 720px) 75vw, 360px')}
          <span class="photo-expand">${icon('expand')} Ampliar foto</span>
        </button>
        <figcaption>Instalação junto à piscina</figcaption>
      </figure>
      ${video('obra-3', 'Conexões do inversor')}
    </div>
  </div></section>`;
}

function about() {
  const companyPhoto = projectImage(4, 'Vista aérea de uma instalação da ACS com módulos sobre o telhado cerâmico e jardim ao redor.', '(max-width: 720px) 92vw, (max-width: 1300px) 49vw, 625px');
  return `<section id="sobre" class="acs-section about"><div class="wrap about-grid">
    <div class="about-copy">
      ${heading('Sobre a ACS Solar', 'Construindo um futuro mais eficiente desde 2018.')}
      <p>A ACS Solar atua no mercado de energia fotovoltaica desde 2018. Atendemos residências, empresas, indústrias e propriedades rurais em todo o estado do Rio de Janeiro.</p>
      <p>São mais de 500 projetos realizados e mais de 600 clientes atendidos. Nossa equipe própria reúne experiência em sistemas on-grid, híbridos e off-grid para planejar cada instalação de acordo com as necessidades de quem vai usar a energia.</p>
    </div>
    <figure class="about-figure">${companyPhoto}<figcaption>Instalação fotovoltaica da ACS Solar</figcaption></figure>
  </div></section>`;
}

function warranty() {
  return `<section id="garantia" class="acs-section warranty"><div class="wrap warranty-grid"><div class="warranty-intro">${heading('Garantia e pós-venda', 'Nossa responsabilidade vai além da instalação.')}<p>Investir em energia solar é uma decisão de longo prazo. A ACS Solar auxilia seus clientes nas questões relacionadas à garantia dos equipamentos. André Soares, CEO da ACS Solar, explica como a equipe realiza medições no local e encaminha o laudo ao fabricante.</p></div>
    ${video('garantias','André Soares','CEO da ACS Solar')}
    <div class="warranty-details"><ul>${[['shield-check','Garantia dos equipamentos'],['headset','Atendimento após a instalação'],['file-check','Condições descritas na proposta']].map(([i,t])=>'<li>'+icon(i)+t+'</li>').join('')}</ul><p>Os prazos e as condições de garantia variam conforme os equipamentos e os serviços contratados. Consulte os detalhes no seu orçamento.</p>${cta('Fale com a nossa equipe','Olá! Gostaria de conversar com a ACS Solar sobre garantias e suporte após a instalação.','garantia')}</div>
    </div></section>`;
}
const steps = [
  ['Solicite seu orçamento','Entre em contato e informe a sua cidade, o tipo de imóvel e o consumo de energia.'],
  ['Análise e proposta','A equipe avalia as características do projeto e apresenta a solução indicada.'],
  ['Contratação e instalação','Com a proposta aprovada, a equipe planeja e executa a instalação.'],
  ['Ativação e suporte','A equipe prepara o sistema para funcionamento e presta o suporte previsto na contratação.'],
];
function processSection() {
  return `<section id="etapas" class="acs-section process"><div class="wrap">${heading('Etapas', 'Como funciona a contratação?')}<ol class="steps">${steps.map(([t,d],i)=>`<li><span>0${i+1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>`;
}
function financing() {
  const logos = banks.map(({ name, file, width, height, dark }) => `
    <li${dark ? ' class="bank-dark"' : ''}><img src="brands/${file}" alt="${name}" width="${width}" height="${height}" loading="lazy" decoding="async"></li>`).join('');
  return `<section id="financiamento" class="acs-section financing"><div class="wrap">
    <div class="finance-grid"><div>
      ${heading('Financiamento', 'Seu projeto de energia solar pode estar mais perto do que você imagina.')}
      <p>Conheça as possibilidades de pagamento e encontre a condição mais adequada para seu investimento.</p>
      ${cta('Consulte as condições de pagamento','Olá! Gostaria de consultar as condições de pagamento e financiamento para um projeto de energia solar.','financiamento')}
    </div><div>
      <ul class="pay-list">${payments.map(payment => '<li>'+icon('check')+payment+'</li>').join('')}</ul>
      <p class="smallprint">Condições sujeitas à análise de crédito, disponibilidade e regras das instituições financeiras.</p>
    </div></div>
    <ul class="cv-bank-strip" aria-label="Instituições financeiras para consulta">${logos}</ul>
  </div></section>`;
}
function reviews() {
  return `<section id="avaliacoes" class="acs-section reviews"><div class="wrap review-band"><div>${heading('Avaliações de clientes','A confiança de quem já escolheu a ACS Solar.')}</div><a class="sec-link" href="${contacts.reviews}" target="_blank" rel="noopener noreferrer">Veja nossas avaliações no Google ${icon('arrow-up-right')}</a></div></section>`;
}
function area() {
  const regions = ['Região Metropolitana','Região dos Lagos','Região Serrana','Norte Fluminense','Noroeste Fluminense','Costa Verde','Médio Paraíba','Centro-Sul Fluminense'];
  return `<section id="atendimento" class="acs-section area"><div class="wrap area-grid"><div class="map-panel"><svg viewBox="-8 -8 438 315" role="img" aria-label="Contorno do estado do Rio de Janeiro"><path d="${rioPath}" fill="currentColor" stroke="#0088a8" stroke-width="1.4" stroke-linejoin="round"/></svg></div><div>${heading('Área de atendimento','Energia solar em todo o estado do Rio de Janeiro.')}<ul class="regions">${regions.map(r=>'<li>'+r+'</li>').join('')}</ul>${cta('Consulte o atendimento na sua cidade','Olá! Gostaria de consultar o atendimento da ACS Solar na minha cidade.','atendimento')}</div></div></section>`;
}
function questions() {
  return `<section id="faq" class="acs-section questions"><div class="wrap faq-grid"><div><h2>Perguntas frequentes</h2></div><div class="accordion">${faq.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}
export function sections() {
  return [solutions,technologiesSection,calculator,differences,gallery,works,about,warranty,processSection,financing,reviews,area,questions].map(render=>render()).join('\n');
}









