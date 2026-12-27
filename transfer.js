'use strict';
// Only completed activity moves between devices. Never read or execute arbitrary
// render state, unfinished answers, user preferences or markup from a file.
const StudyTransfer=(()=>{
  const limit=4*1024*1024;
  const format='michi.progress.v1';
  function check(ok){if(!ok)throw new Error('Invalid study record');}
  function integer(value,max=100000000){
    check(Number.isSafeInteger(value)&&value>=0&&value<=max);return value;
  }
  function pairs(value){
    check(value&&typeof value==='object'&&!Array.isArray(value));
    return Object.entries(value);
  }
  function fields(value,names){
    const entries=pairs(value);
    check(entries.length===names.length && entries.every(([k])=>names.includes(k)));
  }
  function encode(state){
    const profiles={};
    for(const [lang,p] of pairs(state.profiles)){
      const {level,done,seen,missed,hits,attempts,wordDone={},recall={},dialogues={},badges={}}=p;
      profiles[lang]={level,done,seen,missed,hits,attempts,wordDone,recall,dialogues,badges};
    }
    return JSON.stringify({format,profiles,days:state.days});
  }
  function decode(text){
    check(typeof text==='string'&&text.length>0&&text.length<=limit);
    const value=JSON.parse(text);
    fields(value,['format','profiles','days']);check(value.format===format);
    const extraIds=new Set(Object.keys(cards).filter(k=>k.startsWith('w-')));
    for(const [day,n] of pairs(value.days)){
      check(/^20\d\d-\d{1,2}-\d{1,2}$/.test(day));
      const [y,m,d]=day.split('-').map(Number);
      const dt=new Date(Date.UTC(y,m-1,d));
      check(dt.getUTCFullYear()===y&&dt.getUTCMonth()+1===m&&dt.getUTCDate()===d&&[y,m,d].join('-')===day);
      integer(n);
    }
    for(const [lang,p] of pairs(value.profiles)){
      check(languageOrder.includes(lang));
      fields(p,['level','done','seen','missed','hits','attempts','wordDone','recall','dialogues','badges']);
      integer(p.level,5);integer(p.attempts);integer(p.hits,p.attempts);
      const ids=new Set(extraIds);
      courses[lang].levels.flat().forEach((lesson,n)=>lesson.items.forEach((_,i)=>ids.add(n+'.'+i)));
      check(Array.isArray(p.seen)&&p.seen.length<=ids.size&&p.seen.every(id=>ids.has(id)));
      const seen=new Set(p.seen);check(seen.size===p.seen.length);
      check(Array.isArray(p.missed)&&p.missed.length<=seen.size&&p.missed.every(id=>seen.has(id)));
      check(new Set(p.missed).size===p.missed.length);
      for(const [key,v] of pairs(p.done)){
        check(/^(?:[0-9]|[12][0-9]|3[0-5])$/.test(key));
        fields(v,['hits','total']);integer(v.total,100);integer(v.hits,v.total);check(v.total>0);
      }
      for(const [key,v] of pairs(p.wordDone)){
        check(key.startsWith('w-')&&Object.hasOwn(lessons,key));
        fields(v,['hits','total']);integer(v.total,7);integer(v.hits,v.total);check(v.total>0);
      }
      for(const [id,v] of pairs(p.recall)){
        check(seen.has(id));fields(v,['tries','misses','step','due']);
        integer(v.tries);integer(v.misses,v.tries);integer(v.step,6);integer(v.due,48000);
      }
      for(const [key,score] of pairs(p.dialogues)){
        check(/^[0-3]$/.test(key));integer(score,2);
      }
      for(const [key,b] of pairs(p.badges)){
        const story=tales.some(t=>t.id===key);
        check(story||/^g[0-3]$/.test(key));fields(b,['best','ends']);
        integer(b.best,story?2:3);
        check(Array.isArray(b.ends)&&b.ends.length<=(story?2:0)&&b.ends.every(n=>n===1||n===2));
        check(new Set(b.ends).size===b.ends.length);
      }
    }
    check(Object.keys(value.profiles).length>0);
    return value;
  }
  const union=(a,b)=>[...new Set([...a,...b])];
  function merge(state,incoming){
    const out=JSON.parse(JSON.stringify(state));
    // The source may be an earlier export of this same device. Maxima and
    // unions make re-importing a file idempotent and avoid duplicate streaks.
    for(const [day,n] of pairs(incoming.days))out.days[day]=Math.max(out.days[day]||0,n);
    for(const [lang,src] of pairs(incoming.profiles)){
      const dst=out.profiles[lang]??={level:src.level,done:{},seen:[],runs:{},current:{},missed:[],attempts:0,hits:0};
      if(!dst.seen.length&&!Object.keys(dst.runs).length)dst.level=Math.max(src.level,dst.level);
      const localSeen=new Set(dst.seen);
      dst.seen=union(dst.seen,src.seen);
      dst.missed=union(dst.missed,src.missed.filter(id=>!localSeen.has(id)));
      if(src.attempts>dst.attempts){dst.attempts=src.attempts;dst.hits=src.hits;}
      for(const key of ['wordDone','recall','dialogues','badges'])dst[key]??={};
      for(const key of ['done','wordDone'])for(const [k,score] of pairs(src[key])){
        const old=dst[key][k];
        if(!old||old.hits/old.total<score.hits/score.total)dst[key][k]={...score};
      }
      for(const [id,r] of pairs(src.recall))if(!localSeen.has(id)||!dst.recall[id])dst.recall[id]={...r};
      for(const [k,n] of pairs(src.dialogues))dst.dialogues[k]=Math.max(n,dst.dialogues[k]||0);
      for(const [k,b] of pairs(src.badges)){
        const old=dst.badges[k]||{best:0,ends:[]};
        dst.badges[k]={best:Math.max(old.best,b.best),ends:union(old.ends,b.ends)};
      }
    }
    return out;
  }
  return {encode,decode,merge,limit};
})();
let transferPending=null,transferUndo=null;
function transferOptions(){
  return `<h3>Move progress between devices</h3>
  <p class="transferNote">Save a private file, then open it in Michi on your other device. Completed activities and reviews travel with you. Settings, drafts and paused sessions stay here.</p>
  <div class="transferButtons"><button data-do="saveProgress">Save file</button><button data-do="loadProgress">Load file</button></div>`;
}
function saveProgressFile(){
  try{
    const text=StudyTransfer.encode(data);
    StudyTransfer.decode(text);
    const file=new Blob([text],{type:'application/json'});
    if(file.size>StudyTransfer.limit)throw Error();
    const url=URL.createObjectURL(file);
    const a=document.createElement('a');a.href=url;a.download='Michi-'+dayKey()+'.json';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    notify('Keep the progress file private. On iPhone, check Files → Downloads.');
  }catch{notify('Could not create a progress file on this device. Your records are unchanged.');}
}
async function previewProgress(file){
  transferPending=null;
  if(!file)return;
  try{
    if(!file.size||file.size>StudyTransfer.limit)throw Error();
    const next=StudyTransfer.decode(await file.text());
    if(active||modal.open)return;
    const before=JSON.stringify(data);
    if(localStorage.getItem(storageKey)!==before){
      notify('Save any work in your other tab and reload this page before importing.');return;
    }
    transferPending={before,next};
    const lines=Object.entries(next.profiles).map(([lang,p])=>
      `<p><strong>${esc(courses[lang].name)}</strong> · ${plural(p.seen.length,'card')} · ${plural(Object.keys(p.done).length,'lesson')}</p>`).join('');
    popup('Review progress',`<div class="transferPreview">${lines}</div>
      <p>Combine this file with records on this device? Existing settings and paused sessions stay here. Shared records use the better score or the larger count.</p>
      <div class="transferButtons"><button data-do="close">Cancel</button><button data-do="mergeProgress">Combine progress</button></div>`);
  }catch{notify('Use a valid Michi progress file under 4 MB. Nothing was imported.');}
}
function applyProgress(undo=false){
  const op=undo?transferUndo:transferPending;
  transferPending=transferUndo=null;
  if(!op)return;
  try{
    if(active||JSON.stringify(data)!==op.before||localStorage.getItem(storageKey)!==op.before){
      notify('Progress changed during the preview. Please reload and try again.');return;
    }
    const next=undo?JSON.parse(op.original):StudyTransfer.merge(data,op.next);
    const json=JSON.stringify(next);
    // Only change the running app once the browser has accepted the entire record.
    localStorage.setItem(storageKey,json);
    data=next;setCourse(data.lang);page='progress';render(true);
    if(undo)return notify('This device’s earlier progress has been restored.');
    transferUndo={before:JSON.stringify(data),original:op.before};
    popup('Progress combined',`<p>Choose a language to see its progress. You can undo this import now.</p>
      <div class="transferButtons"><button data-do="undoProgress">Undo import</button><button data-do="close">Done</button></div>`);
  }catch{notify('Could not save the import. Check browser storage and try again.');}
}

