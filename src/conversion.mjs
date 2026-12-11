import { icon } from './home.mjs';
import { company, contacts, whatsapp } from './data/company.mjs';
import { manufacturersList } from './data/manufacturers.mjs';

const navigation = [
  ['Início', '#inicio'], ['Soluções', '#solucoes'], ['Projetos', '#projetos'],
  ['Sobre nós', '#sobre'], ['Financiamento', '#financiamento'], ['Contato', '#contato'],
];
const tariffBands = ['Até R$ 300', 'De R$ 301 a R$ 500', 'De R$ 501 a R$ 1.000', 'De R$ 1.001 a R$ 2.000', 'Acima de R$ 2.000'];
const properties = ['Residencial', 'Comercial', 'Industrial', 'Rural', 'Outros'];
const serviceLinks = ['Solar residencial', 'Solar comercial', 'Solar industrial', 'Solar rural', 'Híbridos e off-grid', 'Manutenção e limpeza'];
const external = 'target="_blank" rel="noopener noreferrer"';
const arrow = icon('arrow-up-right').replace('<svg ', '<svg class="cv-arrow" ');
const waIcon = '<img class="cv-wa-icon" src="brands/whatsapp.svg" alt="" width="23" height="23">';
const wa = (message) => whatsapp(`Olá! Conheci a ACS Solar pelo site. ${message}`);
const options = (items) => items.map((label) => `<option>${label}</option>`).join('');

export function manufacturers() {
  const group = (duplicate) => `<ul class="cv-brands-group" ${duplicate ? 'aria-hidden="true"' : 'aria-label="Fabricantes de equipamentos fotovoltaicos"'}>${manufacturersList.map(({name, file}) => `<li><img src="brands/${file}" class="${file === 'sungrow.svg' ? 'cv-brand-dark' : ''}" loading="lazy" width="140" height="44" alt="${duplicate ? '' : name}"></li>`).join('')}</ul>`;
  return `<section class="cv-brands" aria-labelledby="fabricantes-titulo"><div class="wrap"><div class="cv-brands-heading">
    <div><h2 id="fabricantes-titulo">Tecnologia dos grandes fabricantes do mercado.</h2>
    <p>Equipamentos selecionados para oferecer qualidade, eficiência e confiabilidade em cada projeto.</p></div>
    <button class="cv-motion" type="button" aria-label="Pausar animação dos fabricantes" aria-pressed="false" hidden><span class="cv-control-icon" aria-hidden="true"></span></button>
  </div></div><div class="cv-marquee"><div class="cv-track">${group(false)}${group(true)}</div></div></section>`;
}

export function contactFooter() {
  const floatingLink = wa('Gostaria de conversar com um especialista pelo atendimento do site.');
  const mobileLink = wa('Estou no site pelo celular e gostaria de conversar sobre energia solar.');
  return `<section id="contato" class="cv-contact" aria-labelledby="titulo-contato"><div class="wrap cv-contact-grid">
    <div class="cv-contact-intro"><p class="eyebrow">Orçamento</p><h2 id="titulo-contato">Comece a transformar sua conta de energia.</h2>
      <p>Preencha os dados abaixo e converse com nossa equipe sobre seu projeto.</p>
      <div class="cv-contact-direct"><span>Prefere ligar?</span><a href="tel:+${contacts.phone}">${contacts.phoneDisplay} ${arrow}</a><small>Atendimento das ${company.hours}.</small></div>
    </div>
    <form class="cv-form" id="form-orcamento" data-phone="${contacts.phone}" autocomplete="on">
      <label class="cv-wide">Nome<input type="text" name="nome" autocomplete="name" required minlength="2" maxlength="90"></label>
      <label>WhatsApp com DDD<input type="tel" name="telefone" autocomplete="tel-national" inputmode="tel" placeholder="(22) 99999-9999" required maxlength="22"></label>
      <label>Cidade<input type="text" name="cidade" autocomplete="address-level2" required minlength="2" maxlength="90"></label>
      <label>Conta de energia por mês<select name="conta" required><option value="" selected disabled>Selecione a faixa</option>${options(tariffBands)}</select></label>
      <label>Tipo de imóvel<select name="imovel" required><option value="" selected disabled>Selecione o tipo</option>${options(properties)}</select></label>
      <p id="cv-disclosure" class="cv-wide">Os dados preenchidos serão incluídos na mensagem do WhatsApp. Você poderá revisá-la antes de enviar. <a href="privacidade/">Política de privacidade</a>.</p>
      <button disabled type="submit" class="btn cv-wide" aria-describedby="cv-disclosure">Continuar no WhatsApp ${arrow}</button>
      <noscript><p class="cv-wide">Para solicitar uma proposta, <a href="${wa('Gostaria de solicitar um orçamento pelo formulário de contato.')}">fale com a equipe pelo WhatsApp</a>.</p></noscript>
    </form>
  </div></section>
  <footer class="cv-footer"><div class="wrap"><div class="cv-footer-grid">
    <div class="cv-footer-brand"><a href="#inicio" aria-label="ACS Solar, início" class="cv-logo-box"><img src="media/logo.webp" width="110" height="62" loading="lazy" alt="ACS Solar"></a>
    <p>Energia solar com equipe própria de instalação em todo o estado do Rio de Janeiro desde ${company.since}.</p>
    <a class="cv-footer-cta" href="${wa('Gostaria de solicitar um orçamento pelo contato do rodapé.')}" ${external}>Solicite seu orçamento ${arrow}</a></div>
    <nav aria-label="Navegação do rodapé"><h3>Navegação</h3><ul>${navigation.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul></nav>
    <div><h3>Soluções</h3><ul>${serviceLinks.map(label => `<li><a href="${wa('Gostaria de saber mais sobre ' + label.toLocaleLowerCase('pt-BR') + '.')}" ${external}>${label}</a></li>`).join('')}</ul></div>
    <div><h3>Fale com a ACS</h3><ul><li><a href="${wa('Gostaria de atendimento pelo WhatsApp do rodapé.')}" ${external}>WhatsApp ${arrow}</a></li><li><a href="tel:+${contacts.phone}">${contacts.phoneDisplay}</a></li><li><a href="mailto:${contacts.email}">${contacts.email}</a></li>
    <li><a href="${contacts.instagram}" ${external}>Instagram ${arrow}</a></li><li><a href="${contacts.reviews}" ${external}>Avaliações no Google ${arrow}</a></li><li>Das ${company.hours}</li></ul></div>
  </div><div class="cv-legal"><span>© <span data-cv-year>${new Date().getFullYear()}</span> ACS Solar. Todos os direitos reservados.</span><span>CNPJ ${company.cnpj}</span><a href="privacidade/">Política de privacidade</a></div></div></footer>
  <a class="cv-floating" href="${floatingLink}" ${external} aria-label="Conversar com a ACS Solar no WhatsApp">${waIcon}</a>
  <nav class="cv-dock" aria-label="Contato rápido"><a class="cv-dock-budget" href="#contato">Solicitar orçamento ${arrow}</a><a class="cv-dock-wa" href="${mobileLink}" ${external} aria-label="Falar no WhatsApp">${waIcon}</a></nav>`;
}

export function privacy() {
  return `<main id="conteudo" class="cv-privacy"><div class="wrap"><a class="cv-back" href="../"> Voltar ao site</a>
    <article><p class="eyebrow">ACS Solar</p><h1>Política de privacidade</h1>
    <p class="cv-lead">Saiba como os dados que você preenche no site participam do atendimento da ACS Solar.</p>
    <h2>Pedido de orçamento</h2><p>O formulário solicita nome, WhatsApp, cidade, faixa de valor da conta de energia e tipo de imóvel. Essas informações ajudam a equipe a entender o projeto e responder ao pedido.</p>
    <h2>Encaminhamento ao WhatsApp</h2><p>Ao escolher “Continuar no WhatsApp”, o navegador inclui os dados em um link e abre o WhatsApp com a mensagem preenchida. Você pode editá-la e decidir se deseja enviá-la. O formulário funciona no navegador e o site não grava suas respostas em banco de dados.</p>
    <p>O simulador também calcula os resultados no navegador. Se você solicitar uma simulação personalizada, o valor da conta informado segue no link para o WhatsApp.</p>
    <h2>Serviços externos</h2><p>Ao abrir o WhatsApp, o Instagram ou as avaliações no Google, você acessa serviços de terceiros. O uso desses serviços segue as políticas de privacidade de cada plataforma.</p>
    <h2>Ferramentas de análise</h2><p>Esta versão do site não ativa ferramentas de análise de audiência ou publicidade e não instala cookies de marketing. Se essas ferramentas forem adotadas, a ACS Solar deverá atualizar esta política e disponibilizar os controles de consentimento pertinentes.</p>
    <h2>Contato sobre seus dados</h2><p>Para pedir informações sobre seus dados no atendimento ou solicitar sua correção ou exclusão, entre em contato com a ACS Solar, CNPJ ${company.cnpj}, pelo e-mail <a href="mailto:${contacts.email}">${contacts.email}</a> ou pelo telefone <a href="tel:+${contacts.phone}">${contacts.phoneDisplay}</a>, das ${company.hours}.</p></article>
  </div></main>`;
}

