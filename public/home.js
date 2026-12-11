const menu=document.querySelector('#nav-main');
const toggle=document.querySelector('.nav-toggle');
function setMenu(open){
  menu?.classList.toggle('is-open',open);
  toggle?.setAttribute('aria-expanded',String(open));
  toggle?.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
}
toggle?.addEventListener('click',()=>setMenu(!menu?.classList.contains('is-open')));
menu?.addEventListener('click',event=>{
  if(event.target instanceof HTMLAnchorElement){
    setMenu(false);
    const target=document.getElementById(event.target.hash.slice(1));
    if(target){target.tabIndex=-1;target.focus({preventScroll:true});}
  }
});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.classList.contains('is-open')){setMenu(false);if(toggle instanceof HTMLElement)toggle.focus();}});
document.addEventListener('click',event=>{if(event.target instanceof Element&&!event.target.closest('.site-head'))setMenu(false);});
document.addEventListener('focusin',event=>{if(event.target instanceof Element&&!event.target.closest('.site-head'))setMenu(false);});
matchMedia('(min-width:1001px)').addEventListener('change',()=>setMenu(false));
const hero=document.querySelector('.hero');
const pause=document.querySelector('.motion-control');
pause?.addEventListener('click',()=>{
 const paused=hero?.toggleAttribute('data-paused')??false;
 pause.setAttribute('aria-pressed',String(paused));
 pause.setAttribute('aria-label',paused?'Retomar movimento do banner':'Pausar movimento do banner');
});
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const counters=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue;
  counters.unobserve(entry.target);
  if(reduced.matches)continue;
  const value=Number(entry.target.getAttribute('data-counter')),start=performance.now();
  function frame(time){const p=Math.min((time-start)/650,1);entry.target.textContent=String(Math.round((1-(1-p)**3)*value));if(p<1)requestAnimationFrame(frame);}
  requestAnimationFrame(frame);
 }
});
document.querySelectorAll('[data-counter]').forEach(el=>counters.observe(el));
const navLinks=Array.from(document.querySelectorAll('#nav-main a'));
const locationObserver=new IntersectionObserver(entries=>{
 for(const entry of entries.filter(item=>item.isIntersecting)){
   navLinks.forEach(link=>{if(link.getAttribute('href')==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
 }
},{rootMargin:'-10% 0px -55% 0px'});
navLinks.forEach(a=>{const target=document.getElementById(a.getAttribute('href').slice(1));if(target)locationObserver.observe(target);});

const head=document.querySelector('.site-head');
if(hero&&head){
 const stickyObserver=new IntersectionObserver(([entry])=>head.classList.toggle('is-stuck',!entry.isIntersecting));
 stickyObserver.observe(hero);
}
