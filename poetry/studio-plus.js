/* American Poetry Studio · autosave, progress and portfolio export (added for the GitHub edition) */
(function(){
'use strict';
const UNITS={'hurston.html':'Zora Neale Hurston · Halimuhfack','crow.html':'Zora Neale Hurston · Crow Dance','hughes.html':'Langston Hughes · The Weary Blues','holiday.html':'Billie Holiday · Strange Fruit','angelou.html':'Maya Angelou · On the Pulse of Morning','silverstein.html':'Shel Silverstein · Sick','bells.html':'Edgar Allan Poe · The Bells'};
const page=(location.pathname.split('/').pop()||'index.html');
const store={get(k,f){try{const v=localStorage.getItem(k);return v===null?f:JSON.parse(v)}catch{return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const KEY='aps-work';
const all=store.get(KEY,{});
const mine=all[page]||(all[page]={});
const save=()=>store.set(KEY,all);
const words=t=>(t||'').trim().split(/\s+/).filter(Boolean).length;

if(UNITS[page]){
  const areas=[...document.querySelectorAll('textarea[id]')];
  const status=document.getElementById('write-status');
  for(const ta of areas){
    if(mine[ta.id]){ta.value=mine[ta.id];ta.dispatchEvent(new Event('input'))}
    let t;ta.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>{mine[ta.id]=ta.value;mine.updated=Date.now();const ok=save();if(status&&ta.id==='draft')status.textContent=ok?'Saved in this browser.':'This browser is not saving. Download your draft before leaving.'},400)});
  }
  for(const p of document.querySelectorAll('p.small'))if(/stays on this page/.test(p.textContent))p.textContent='Your notes and draft are saved automatically in this browser. Download them to hand in or to keep a copy.';
  const found=document.getElementById('found');
  if(found){
    const total=Number((found.textContent.match(/of (\d+)/)||[])[1]||0);mine.total=total;
    const restore=mine.solved||0;
    if(restore)found.insertAdjacentHTML('afterend','<p class="small">Earlier in this browser you found '+restore+' of '+total+' clues.</p>');
    new MutationObserver(()=>{const n=Number((found.textContent.match(/^(\d+)/)||[])[1]||0);if(n>(mine.solved||0)){mine.solved=n;save()}}).observe(found,{childList:true,characterData:true,subtree:true});
  }
  const dl=document.getElementById('download');
  if(dl){
    const btn=document.createElement('button');btn.type='button';btn.textContent='Download all my work';btn.style.marginLeft='6px';
    const clear=document.createElement('button');clear.type='button';clear.textContent='Clear this unit';clear.style.marginLeft='6px';
    dl.after(btn,clear);
    btn.addEventListener('click',()=>{
      const label=s=>{const l=document.querySelector('label[for="'+s+'"]');return l?l.childNodes[0].textContent.trim():s};
      const out=['American Poetry Studio · '+UNITS[page],'Exported '+new Date().toLocaleString(),''];
      for(const ta of areas)out.push('## '+label(ta.id),ta.value.trim()||'(empty)','');
      if(mine.total)out.push('Clues found: '+(mine.solved||0)+' of '+mine.total);
      const url=URL.createObjectURL(new Blob([out.join('\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=page.replace('.html','')+'-portfolio.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
      if(status)status.textContent='Notes, evidence and draft downloaded.';
    });
    clear.addEventListener('click',()=>{if(!confirmClear())return;for(const ta of areas){ta.value='';ta.dispatchEvent(new Event('input'))}delete all[page];save();if(status)status.textContent='Cleared.'});
  }
}
function confirmClear(){const s=document.getElementById('write-status');if(s&&s.dataset.armed){delete s.dataset.armed;return true}if(s){s.dataset.armed='1';s.textContent='Press “Clear this unit” again to erase your notes and draft.'}return false}

if(page==='index.html'){
  for(const a of document.querySelectorAll('.card a[href]')){
    const f=a.getAttribute('href');if(!UNITS[f])continue;const w=all[f];if(!w)continue;
    const n=words(w.draft);const bits=[];if(w.total)bits.push((w.solved||0)+'/'+w.total+' clues');if(n)bits.push(n+' words drafted');
    if(!bits.length)continue;const p=document.createElement('p');p.className='pill';p.textContent='Your progress: '+bits.join(' · ');a.before(p);
  }
}
})();
