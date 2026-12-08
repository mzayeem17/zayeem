import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
const output=path.resolve(process.argv[2] || 'dist');
const base=process.argv[3] || '';
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?files(path.join(dir,entry.name)):[path.join(dir,entry.name)]);}
const allFiles=files(output), html=allFiles.filter(file=>file.endsWith('.html'));
let links=0;
function checkURL(url,file){
  if(!url.startsWith('/')||url.startsWith('//'))return;
  if(base && !url.startsWith(base+'/'))throw Error(`Unprefixed local URL ${url} in ${file}`);
  const [pathname,hash]=url.slice(base.length).split('#');
  const target=path.join(output,decodeURIComponent(pathname.split('?')[0]).replace(/^\//,''));
  const resolved=pathname.endsWith('/')?path.join(target,'index.html'):target;
  if(!existsSync(resolved))throw Error(`Broken local link ${url} in ${file}`);
  if(hash&&resolved.endsWith('.html')&&!readFileSync(resolved,'utf8').includes(`id="${hash}"`))throw Error(`Missing anchor ${url}`);
  links++;
}
for(const file of html){
  const content=readFileSync(file,'utf8');
  if((content.match(/<h1\b/g)||[]).length!==1)throw Error(`Expected one h1 in ${file}`);
  for(const [,url] of content.matchAll(/(?:href|src)="([^"]+)"/g))checkURL(url,file);
}
for(const file of allFiles.filter(file=>file.endsWith('.css'))){
  for(const [,url] of readFileSync(file,'utf8').matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g))checkURL(url,file);
}
for(const file of allFiles.filter(file=>file.endsWith('.js'))){
  for(const [,url] of readFileSync(file,'utf8').matchAll(/['"]((?:\.?\.?\/)[^'"\s]+\.js)['"]/g)){
    if(url.startsWith('/'))checkURL(url,file);
    else if(!existsSync(path.resolve(path.dirname(file),url)))throw Error(`Broken script import ${url}`);
  }
}
console.log(`Verified ${html.length} pages and ${links} internal assets, links, and anchors in ${path.basename(output)}.`);
