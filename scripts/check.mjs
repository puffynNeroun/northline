import assert from "node:assert/strict";
import {readFile,stat} from "node:fs/promises";
import {dirname,resolve} from "node:path";
import {fileURLToPath} from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const pages=["index.html","brief.html"];
for(const page of pages){
 const html=await readFile(resolve(root,page),"utf8");
 assert.match(html,/<!doctype html>/i);
 assert.match(html,/<html lang="en">/);
 assert.match(html,/<meta name="viewport"/);
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,page+": h1");
 assert.match(html,/<main\b/);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
 assert.equal(new Set(ids).size,ids.length,page+": duplicate ID");
 for(const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  const [file,fragment]=m[1].split("#");
  if(file)assert.ok((await stat(resolve(root,file))).isFile(),file);
  if(fragment){const target=file?await readFile(resolve(root,file),"utf8"):html;assert.ok(target.includes('id="'+fragment+'"'),m[1]);}
 }
 for(const m of html.matchAll(/\b(?:for|aria-describedby)="([^"]+)"/g))for(const id of m[1].split(/\s+/))assert.ok(ids.includes(id),page+": "+id);
 if(page==="brief.html"){
  assert.ok(html.includes("form-action 'none'"));
  assert.match(html, /<form id="brief-form" method="post"/);
  assert.match(html, /<fieldset id="brief-fields" disabled>/);
 }
 console.log("PASS",page);
}
console.log("Static validation complete; no browser rendering performed.");
