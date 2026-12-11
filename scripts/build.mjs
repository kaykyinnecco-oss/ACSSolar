import {brotliCompressSync} from 'node:zlib';
import {cp,mkdir,readFile,writeFile,unlink} from 'node:fs/promises';
import {header,hero,stats} from '../src/home.mjs';
import {sections} from '../src/sections.mjs';
import {manufacturers,contactFooter,privacy} from '../src/conversion.mjs';
import {company,contacts} from '../src/data/company.mjs';

const site=process.env.SITE_URL?new URL(process.env.SITE_URL):null;
if(site&&(site.protocol!=='https:'||site.pathname!=='/'||site.search||site.hash||site.username||site.password))throw Error('SITE_URL deve ser a origem pública HTTPS.');
const origin=site?.origin;
await mkdir('dist/privacidade',{recursive:true});
await cp('public','dist',{recursive:true});
await mkdir('dist/fonts',{recursive:true});
for(const family of ['manrope','inter']){
  const pkg='node_modules/@fontsource-variable/'+family;
  await cp(pkg+'/files/'+family+'-latin-wght-normal.woff2','dist/fonts/'+family+'.woff2');
  await cp(pkg+'/LICENSE','dist/fonts/LICENSE-'+family+'.txt');
}
const css=await Promise.all(['base','sections','conversion'].map(key=>readFile('src/'+key+'.css','utf8')));
await writeFile('dist/site.css',css.join('\n'));
const title='ACS Solar | Energia Solar em Todo o Rio de Janeiro';
const desc='A ACS Solar oferece soluções em energia solar residencial, comercial, industrial e rural em todo o Rio de Janeiro. Especialistas em sistemas on-grid, híbridos e off-grid desde 2018.';
const provider={'@type':'Organization',name:company.name,foundingDate:String(company.since),taxID:company.cnpj,telephone:'+'+contacts.phone,email:contacts.email,sameAs:[contacts.instagram],...(origin?{url:origin,logo:origin+'/media/logo.webp'}:{})};
const schema={'@context':'https://schema.org','@graph':[provider,{'@type':'Service',name:'Instalação de energia solar no Rio de Janeiro',areaServed:{'@type':'State',name:'Rio de Janeiro'},provider}]};
function page(content,policy=false){
 const path=policy?'/privacidade/':'/',name=policy?'Política de privacidade | ACS Solar':title;
 const description=policy?'Entenda como a ACS Solar utiliza os dados informados ao solicitar um orçamento pelo WhatsApp.':desc;
 return `<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#17263f"><title>${name}</title><meta name="description" content="${description}"><meta property="og:locale" content="pt_BR"><meta property="og:type" content="website"><meta property="og:site_name" content="ACS Solar"><meta property="og:title" content="${name}"><meta property="og:description" content="${description}"><meta property="og:image" content="${origin||''}/media/hero-1440.webp">${origin?`<link rel="canonical" href="${origin+path}"><meta property="og:url" content="${origin+path}">`:''}<link rel="icon" href="/media/favicon.png"><link rel="preload" as="font" href="/fonts/manrope.woff2" type="font/woff2" crossorigin><link rel="stylesheet" href="/site.css">${policy?'':'<script type="application/ld+json">'+JSON.stringify(schema)+'</script>'}</head><body>${content}<script type="module" src="/conversion.js"></script>${policy?'':'<script type="module" src="/home.js"></script><script type="module" src="/sections.js"></script>'}</body></html>`;
}
await writeFile('dist/index.html',page(header()+'<main id="principal">'+hero()+stats()+manufacturers()+sections()+'</main>'+contactFooter()));
await writeFile('dist/privacidade/index.html',page(privacy(),true));
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':''));
if(origin){
 await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/privacidade/'].map(path=>'<url><loc>'+origin+path+'</loc></url>').join('')+'</urlset>');
}else{
 await unlink('dist/sitemap.xml').catch(err=>{if(err.code!=='ENOENT')throw err;});
}
for(const file of ['index.html','privacidade/index.html','site.css','sections.js','conversion.js','tracking-config.js','home.js']){
 await writeFile('dist/'+file+'.br',brotliCompressSync(await readFile('dist/'+file)));
}
console.log('Site estático gerado em dist/.');


