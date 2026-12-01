import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {dirname,resolve} from "node:path";
import {fileURLToPath} from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const routes=new Map([["/","index.html"],["/index.html","index.html"],["/brief.html","brief.html"],["/styles.css","styles.css"],["/favicon.ico","favicon.ico"],["/src/site.js","src/site.js"],["/src/brief.js","src/brief.js"]]);
const types={html:"text/html; charset=utf-8",css:"text/css; charset=utf-8",js:"text/javascript; charset=utf-8",ico:"image/x-icon"};
const server=createServer(async(req,res)=>{
 if(req.method!=="GET"&&req.method!=="HEAD"){res.writeHead(405,{Allow:"GET, HEAD"}).end();return;}
 const file=routes.get((req.url||"/").split("?")[0]);
 if(!file){res.writeHead(404,{"Content-Type":"text/plain"}).end("Not found");return;}
 try{const data=await readFile(resolve(root,file));res.writeHead(200,{"Content-Type":types[file.split(".").pop()],"X-Content-Type-Options":"nosniff","Cache-Control":"no-store"});res.end(req.method==="HEAD"?undefined:data);}
 catch{res.writeHead(500).end("Unable to read page");}
});
server.listen(4173,"127.0.0.1",()=>console.log("Northline preview: http://127.0.0.1:4173"));
