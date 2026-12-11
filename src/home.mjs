import {readFileSync} from 'node:fs';
import {company,whatsapp} from './data/company.mjs';
export function icon(name){
  return readFileSync(new URL('../node_modules/lucide-static/icons/'+name+'.svg',import.meta.url),'utf8').replace('<svg','<svg aria-hidden="true" focusable="false"');
}
const navigation = [['Início','inicio'],['Soluções','solucoes'],['Projetos','projetos'],['Sobre nós','sobre'],['Financiamento','financiamento'],['Contato','contato']];
export function header(){
  return `<a class="skip" href="#principal">Ir para o conteúdo</a>
  <header class="site-head"><div class="wrap head-inner">
  <a class="brand" href="#inicio" aria-label="ACS Solar, início"><img src="/media/logo-nav.webp" alt="ACS Solar" width="140" height="62"></a>
  <nav id="nav-main" aria-label="Navegação principal">${navigation.map(([name,id],i)=>`<a href="#${id}"${i===0?' aria-current="location"':''}>${name}</a>`).join('')}</nav>
  <a class="btn head-cta" href="${whatsapp('Olá! Vim pelo menu do site da ACS Solar e gostaria de solicitar um orçamento.')}">Solicitar orçamento ${icon('arrow-up-right')}</a>
  <button class="nav-toggle" aria-label="Abrir menu" aria-controls="nav-main" aria-expanded="false">${icon('menu')}${icon('x')}</button></div></header>`;
}
export function hero(){
  return `<section class="hero" id="inicio" aria-labelledby="hero-title">
  <picture><source type="image/avif" media="(max-width: 620px)" srcset="/media/hero-mobile.avif"><source media="(max-width: 620px)" srcset="/media/hero-mobile.webp"><img class="hero-photo" src="/media/hero-1440.webp" srcset="/media/hero-960.webp 960w,/media/hero-1440.webp 1440w,/media/hero-1942.webp 1942w" sizes="100vw" width="1942" height="809" fetchpriority="high" alt="Imagem ilustrativa de uma residência com painéis solares cercada pela Mata Atlântica"></picture>
  <div class="hero-overlay"></div><div class="hero-content wrap">
  <p class="hero-kicker"><span></span> Especialistas em energia solar desde 2018</p>
  <h1 id="hero-title">Transforme a energia<br class="desk-br"> do sol na sua <em>maior economia.</em></h1>
  <p class="hero-description">Soluções completas em energia solar para residências, empresas, indústrias e propriedades rurais em todo o estado do Rio de Janeiro.</p>
  <div class="hero-actions"><a class="btn" href="${whatsapp('Olá! Conheci a ACS Solar pelo site e quero um orçamento de energia solar.')}">Solicite seu orçamento ${icon('arrow-up-right')}</a>
  <a class="hero-projects" href="#projetos">Conheça nossos projetos ${icon('arrow-down')}</a></div>
  </div><div class="hero-base wrap"><a href="#indicadores" aria-label="Explore a página, ver indicadores">${icon('arrow-down')} <span>Explore a página</span></a><span class="hero-place">${icon('map-pin')} Rio de Janeiro, Brasil</span><button class="motion-control" aria-label="Pausar movimento do banner" aria-pressed="false">${icon('pause')}${icon('play')}</button></div></section>`;
}
export function stats(){
 const data=[['solar-panel','+',String(company.projects),'Projetos realizados'],['users-round','+',String(company.clients),'Clientes atendidos'],['calendar-days','',String(company.since),'Desde '+company.since+' no mercado'],['map-pinned','','RJ','Atendimento em todo o estado']];
 return `<section class="stats" id="indicadores" aria-label="ACS Solar em números"><div class="wrap stats-grid">${data.map(([symbol,prefix,num,caption],i)=>`<div class="stat"><div class="stat-symbol">${icon(symbol)}</div><div><strong>${prefix}<span ${i<2?'data-counter="'+num+'"':''}>${num}</span></strong><p>${caption}</p></div></div>`).join('')}</div></section>`;
}



