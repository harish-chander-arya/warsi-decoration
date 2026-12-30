import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const dist=path.resolve('dist');
const media=JSON.parse(fs.readFileSync('src/media.json','utf8'));
const files=['index.html','about/index.html','services/index.html','gallery/index.html','contact/index.html'];
const toPath=(url)=>{
 const pathname=decodeURIComponent(url.split(/[?#]/)[0]);
 let p=path.join(dist,pathname);
 if(fs.existsSync(p)&&fs.statSync(p).isDirectory())p=path.join(p,'index.html');
 return p;
};
for(const f of files){
 const source=fs.readFileSync(path.join(dist,f),'utf8');
 assert(source.includes('<main id="main">'),f+' main');
 assert(source.includes('viewport'),f+' viewport');
 for(const match of source.matchAll(/(?:href|src|poster|data-src)="([^"]+)"/g)){
  const url=match[1];if(!url.startsWith('/')||url.startsWith('//'))continue;
  assert(fs.existsSync(toPath(url)),f+' missing '+url);
  if(url.includes('#')){
    const [p,id]=url.split('#');assert(fs.readFileSync(toPath(p),'utf8').includes('id="'+id+'"'),f+' missing fragment '+url);
  }
 }
 console.log('PASS',f);
}
for(const item of media){
 assert(fs.existsSync(toPath(item.src)),item.src);
 if(item.poster)assert(fs.existsSync(toPath(item.poster)),item.poster);
}
assert(media.filter(x=>x.type==='photo').length===78);
assert(media.filter(x=>x.type==='video').length===19);
for(const css of fs.readdirSync(path.join(dist,'assets')).filter(n=>n.endsWith('.css'))){
 const source=fs.readFileSync(path.join(dist,'assets',css),'utf8');
 for(const match of source.matchAll(/url\(["']?(\/[^)"']+)["']?\)/g))assert(fs.existsSync(toPath(match[1])),match[1]);
}
console.log('PASS 78 images, 19 video files and posters; 5 page routes; local asset references and internal service fragments');
