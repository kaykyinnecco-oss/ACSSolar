import http from 'node:http';
import sirv from 'sirv';
const port=Number(process.env.PORT||4173);
const serve=sirv('dist',{dev:true,brotli:true,extensions:['html']});
http.createServer((req,res)=>serve(req,res,()=>{res.writeHead(404);res.end('Página não encontrada.');})).listen(port,'127.0.0.1',()=>console.log('ACS Solar em http://127.0.0.1:'+port));


