const form=document.querySelector('.filterBar'), params=new URLSearchParams(location.search);
for(const field of form.elements)if(field.name)field.value=params.get(field.name)||'';
const cards=[...document.querySelectorAll('[data-skill]')];
const count=document.querySelector('#matches');
fetch('/api/skills.json').then(r=>r.json()).then(({skills})=>{
 const index=new Map(skills.map(s=>[s.slug,s]));
 function apply(){
  const {q,tag,review,tier}=Object.fromEntries(new FormData(form));
  let n=0;
  for(const card of cards){
   const s=index.get(card.dataset.skill);
   const text=[s.name,s.title,s.summary,...s.domainTags,...s.badges,s.owner].join(' ').toLowerCase();
   const ok=text.includes(q.trim().toLowerCase())&&(!tag||s.domainTags.includes(tag))&&(!tier||s.moderationTier===tier)&&(!review||s.reviewStatus===review);
   card.hidden=!ok;if(ok)n++;
  }
  count.textContent=n===0?'No matches. Try removing a filter.':n+' of '+skills.length+' skills';
 }
 form.addEventListener('input',apply);
 form.addEventListener('submit',e=>{e.preventDefault();history.replaceState(null,'','/?'+new URLSearchParams(new FormData(form)));apply();count.scrollIntoView({block:'center'})});
 apply();if(params.size)form.scrollIntoView();
}).catch(()=>{count.textContent='Filters unavailable. Showing all skills.'});
