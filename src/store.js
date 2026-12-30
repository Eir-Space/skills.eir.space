import fs from 'node:fs';
import data from '../catalog.json';
export const readStore=()=>({skills:data.skills,submissions:[]});
export const listSkills=()=>data.skills;
export const getFilterOptions=()=>data.filters;
export const getSkillBySlug=slug=>data.skills.find(s=>s.slug===slug);
export const getSkillDocument=s=>({source:'local',path:s.skillPath,markdown:fs.readFileSync('docs/skills/'+s.slug+'/skill.md','utf8')});
