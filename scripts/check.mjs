import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const url=process.env.TEST_URL||'http://127.0.0.1:4173';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',deviceScaleFactor:0.9});
const errors=[],results=[],external=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
page.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('data:'))external.push(r.url());});
await mkdir('docs/capturas',{recursive:true});
try{
 await page.goto(url,{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 assert.equal(await page.locator('h1').count(),1);
 const widths=[320,360,375,390,414,430,768,1024,1366,1440,1920];
 for(const width of widths){
  await page.setViewportSize({width,height:900});
  const size=await page.evaluate(()=>document.documentElement.scrollWidth);
  assert.ok(size<=width,'Overflow em '+width+': '+size);
  assert.equal(await page.getByRole('heading',{name:'Perguntas frequentes',exact:true}).count(),1);
  assert.equal(await page.locator('#faq h2').textContent(),'Perguntas frequentes');
  const loose=await page.evaluate(()=>{
   const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
   while(walker.nextNode())if(/^(?:n|\\n)$/.test(walker.currentNode.textContent.trim()))return true;
   return false;
  });
  assert.equal(loose,false,'Texto solto em '+width);
  const overlaps=await page.locator('main > section').evaluateAll(nodes=>nodes.slice(1).some((node,i)=>node.getBoundingClientRect().top<nodes[i].getBoundingClientRect().bottom-1));
  assert.equal(overlaps,false,'Seções sobrepostas em '+width);
 }
 results.push('Sem rolagem horizontal nas larguras '+widths.join(', ')+' px.');
 results.push('FAQ único no local correto, sem n isolado ou sobreposição entre seções nas larguras verificadas.');
 for(const [name,width,height] of [['desktop',1440,900],['mobile',390,844]]){
  await page.setViewportSize({width:Number(width),height:Number(height)});
  // Load and decode lazy images before capturing the entire long page.
  await page.evaluate(async()=>{await Promise.all([...document.images].filter(im=>im.hasAttribute('src')).map(async im=>{im.loading='eager';await im.decode();}));});
  await page.screenshot({path:'docs/capturas/'+name+'.png',fullPage:true,animations:'disabled'});
 }
 results.push('Capturas de página inteira em 1440 × 900 e 390 × 844. Imagens decodificadas pelo Chrome.');
 await page.locator('.nav-toggle').click();
 assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'true');
 await page.locator('#nav-main a[href="#projetos"]').click();
 assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'),'false');
 await page.locator('[data-open-project]').first().click();
 const light=page.locator('dialog[open]');
 const first=await light.locator('img').getAttribute('src');
 await light.locator('[data-next-photo]').click();
 assert.notEqual(await light.locator('img').getAttribute('src'),first);
 await page.keyboard.press('Escape');assert.equal(await light.count(),0);
 await page.locator('[data-slide]').last().click();
 await page.waitForFunction(()=>document.querySelector('.portfolio-grid').scrollLeft>0);
 results.push('Menu móvel, carrossel de projetos, ampliação, navegação e Escape.');
 await page.locator('#conta-valor').fill('1000');
 assert.match(decodeURIComponent(await page.locator('#sim-cta').getAttribute('href')),/1\.000/);
 await page.locator('#conta-faixa').fill('1500');assert.equal(await page.locator('#conta-valor').inputValue(),'1500');
 await page.locator('#faq summary').first().click();assert.equal(await page.locator('#faq details[open]').count(),1);
 results.push('Simulador por digitação e controle deslizante, CTA com valor atualizado e FAQ.');
 const workPhoto=page.locator('#obras [data-open-photo]');
 await workPhoto.click();
 assert.match(await light.locator('img').getAttribute('src'),/projeto-2-/);
 await page.keyboard.press('Escape');
 assert.equal(await page.locator('video').count(),4);
 for(const video of await page.locator('video').all()){
  await video.evaluate(async v=>{if(!(v instanceof HTMLVideoElement))throw Error('Vídeo ausente');v.muted=true;await v.play();});await page.waitForTimeout(140);
  assert.ok(await video.evaluate(v=>v instanceof HTMLVideoElement&&v.videoWidth>0&&!v.paused));await video.evaluate(v=>v instanceof HTMLVideoElement&&v.pause());
 }
 const hybrid=await page.locator('#tecnologias video').evaluate(v=>v instanceof HTMLVideoElement&&({duration:v.duration,width:v.videoWidth,height:v.videoHeight,controls:v.controls,autoplay:v.autoplay}));
 assert.ok(hybrid&&hybrid.duration>97&&hybrid.duration<98&&hybrid.width===360&&hybrid.height===640&&hybrid.controls&&!hybrid.autoplay);
 results.push('Foto central ampliável, reprodução dos quatro vídeos e híbrido integral com '+hybrid.duration.toFixed(2)+' s em 360 × 640 px.');
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('.cv-motion').click();assert.equal(await page.locator('.cv-motion').getAttribute('aria-pressed'),'true');
 await page.locator('.motion-control').click();assert.equal(await page.locator('.motion-control').getAttribute('aria-pressed'),'true');
 results.push('Controles de pausa do banner e dos fabricantes.');
 const invalid=await page.locator('a[href]').evaluateAll(links=>links.map(a=>a.getAttribute('href')).filter(h=>!h||(h.startsWith('#')&&!document.getElementById(h.slice(1)))||(h.startsWith('https://wa.me')&&(!h.startsWith('https://wa.me/5522999185534?text=')||!(new URL(h)).searchParams.get('text')))));
 assert.deepEqual(invalid,[]);
 assert.ok(await page.locator('a[href="tel:+5522999185534"]').count());assert.ok(await page.locator('a[href="mailto:acsolar@terra.com.br"]').count());
 assert.ok(await page.locator('a[href="https://www.instagram.com/acs.energiasolar/"]').count());
 assert.ok(await page.locator('a[href="https://share.google/uHE1CXlo6vi3vCiaz"]').count());
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 results.push('Âncoras, links oficiais, mensagens de WhatsApp e contatos conferidos. Zero requisições externas antes do encaminhamento.');
 await page.locator('#form-orcamento button').click();
 assert.ok(await page.locator('#form-orcamento :invalid').count());
 await page.locator('[name=nome]').fill('Teste de revisão');await page.locator('[name=cidade]').fill('Rio de Janeiro');
 await page.locator('[name=telefone]').fill('22912345678');assert.equal(await page.locator('[name=telefone]').inputValue(),'(22) 91234-5678');
 await page.locator('[name=conta]').selectOption({index:2});await page.locator('[name=imovel]').selectOption({index:1});
 let message='';
 await page.route('https://wa.me/**',async route=>{message=new URL(route.request().url()).searchParams.get('text');await route.fulfill({body:'OK'});});
 await page.locator('#form-orcamento button').click();assert.match(message,/Teste de revisão/);assert.match(message,/Rio de Janeiro/);assert.match(message,/Residencial/);assert.match(message,/91234-5678/);
 results.push('Formulário obrigatório, máscara e mensagem com dados fictícios validados. Navegação ao WhatsApp interceptada localmente.');
 await page.goto(url+'/privacidade/');assert.match(await page.locator('h1').innerText(),/privacidade/);
 assert.deepEqual(errors,[]);
 results.push('Política de privacidade acessível. Nenhum erro de console, JavaScript ou resposta HTTP durante os testes.');
 await writeFile('docs/verificacao.json',JSON.stringify({data:new Date().toISOString(),navegador:await browser.version(),resultados:results},null,2));
 console.log(results.join('\n'));
}finally{await browser.close();}



