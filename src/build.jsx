import fs from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {SiteChrome} from './site-chrome';
import Home from './home';
import Detail from './detail';
import data from '../catalog.json';
const write=(file,body)=>fs.writeFileSync('docs/'+file,body);
const render=(path,title,body)=>write(path,'<!doctype html>'+renderToStaticMarkup(<html lang="en"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>{title + ' · Eir Skills'}</title><link rel="stylesheet" href="/style.css"/><link rel="icon" href="/brand/icon-dark.svg"/></head><body><SiteChrome>{body}</SiteChrome>{path==='index.html'&&<script defer src="/search.js"/>}</body></html>));
async function build(){
 const slugs=new Set();
 for(const skill of data.skills){
  const slug=skill.slug;
  if(skill.status!=='published'||!/^[a-z0-9-]+$/.test(slug)||slugs.has(slug))throw Error('Invalid public catalog');
  slugs.add(slug);
  render('skills/'+slug+'/index.html',skill.title,await Detail({params:{slug}}));
 }
 render('index.html','Healthcare skills',await Home({}));
 fs.mkdirSync('docs/submit',{recursive:true});
 render('submit/index.html','Submit a skill',<main className="frame"><section className="panel" style={{margin:'48px auto',maxWidth:760}}><h1>Submit a skill</h1><p>Share a public repository, the path to SKILL.md, and a short description of what the skill does. Include any clinical sources and known limitations.</p><p>GitHub issues are public. Leave out patient information, personal health details and credentials.</p><a className="button solid" href="https://github.com/Eir-Space/skills.eir.space/issues/new?title=Skill+submission%3A+">Suggest a skill on GitHub</a> <a className="button ghost" href="/">Back to the directory</a></section></main>);
 for(const file of ['api/skills','api/skills.json'])write(file,JSON.stringify({skills:data.skills,tags:data.tags,filters:data.filters}));
}
build().catch(e=>{console.error(e);process.exitCode=1});
