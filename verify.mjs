import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>fs.readFileSync('docs/'+f,'utf8');
const data=JSON.parse(read('api/skills'));
assert.deepEqual(data,JSON.parse(read('api/skills.json')));
assert.equal((read('index.html').match(/data-skill=/g)||[]).length,data.skills.length);
for(const s of data.skills){
 assert.equal(s.status,'published');
 assert(read('skills/'+s.slug+'/skill.md').length>100);
 assert(read('skills/'+s.slug+'/index.html').includes('/skills/'+s.slug+'/skill.md'));
}
for(const f of fs.readdirSync('docs',{recursive:true}).filter(x=>x.endsWith('.html'))){
 const html=read(f);
 assert(/<title>[^<]+<\/title>/.test(html));
 for(const [,path] of html.matchAll(/(?:href|src)="(\/[^"?]*)/g))assert(fs.existsSync('docs'+path),path);
}
console.log(data.skills.length,'public skills verified');
