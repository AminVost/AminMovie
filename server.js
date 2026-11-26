import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import handler from './api/catalog.js';
const port=Number(process.env.PORT||3000);createServer(async(req,res)=>{const path=new URL(req.url,'http://localhost').pathname;if(path==='/api/catalog')return handler(req,res);if(path==='/'||path==='/index.html'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(await readFile(new URL('./public/index.html',import.meta.url)));}res.statusCode=404;res.end('Not found');}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
