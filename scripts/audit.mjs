import {launch} from 'chrome-launcher';
import lighthouse from 'lighthouse';
import {writeFile} from 'node:fs/promises';
const chrome=await launch({chromeFlags:['--headless=new','--disable-gpu']});
try{
 const result=await lighthouse(process.env.TEST_URL||'http://127.0.0.1:4173',{port:chrome.port,output:'html',onlyCategories:['performance','accessibility','seo'],logLevel:'error'});
 const {lhr,report}=result;
 await writeFile('docs/lighthouse.html',Array.isArray(report)?report[0]:report);
 const data={data:lhr.fetchTime,versao:lhr.lighthouseVersion,modo:lhr.configSettings.formFactor,categorias:Object.fromEntries(Object.entries(lhr.categories).map(([id,c])=>[id,Math.round(c.score*100)])),lcpMs:lhr.audits['largest-contentful-paint'].numericValue,cls:lhr.audits['cumulative-layout-shift'].numericValue,tbtMs:lhr.audits['total-blocking-time'].numericValue,pendencias:Object.entries(lhr.audits).filter(([,v])=>v.score!==null&&v.score<1&&v.scoreDisplayMode==='binary').map(([id])=>id)};
 await writeFile('docs/lighthouse.json',JSON.stringify(data,null,2));console.log(data);
}finally{await chrome.kill();}

