'use strict';
// Store the local calendar day as an integer. Daylight saving changes never move a review.
const Recall = (() => {
  const spans=[0,1,3,7,14,30,60];
  function today(){
    const d=new Date();
    return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
  }
  function record(p,id,correct,usedHint,day=today()){
    p.recall??={};
    const old=p.recall[id]||{step:0,due:day,misses:0,tries:0};
    const next={...old,tries:old.tries+1};
    if(!correct){
      next.step=0; next.misses++; next.due=day;
    } else if(old.due<=day){
      next.step=usedHint ? 1 : Math.min(spans.length-1,old.step+1);
      next.due=day+spans[next.step];
    }
    p.recall[id]=next;
  }
  function due(p,day=today()){
    const info=id=>p.recall?.[id];
    return p.seen.filter(id=>(info(id)?.due??day)<=day).sort((a,b)=>
      (info(a)?.due??day)-(info(b)?.due??day) ||
      (info(b)?.misses??0)-(info(a)?.misses??0));
  }
  function label(p,id,day=today()){
    const card=p.recall?.[id];
    if(!card) return 'First review';
    const days=card.due-day;
    return days<=0 ? 'Due now' : days===1 ? 'Tomorrow' : 'In '+days+' days';
  }
  function plan(p,day=today()){
    const counts=Array(7).fill(0);
    for(const id of p.seen){
      const d=Math.max(0,(p.recall?.[id]?.due??day)-day);
      if(d<7) counts[d]++;
    }
    return counts;
  }
  return {today,due,record,label,plan};
})();
function reviewPanel(){
  if(!profile.seen.length) return '';
  const counts=Recall.plan(profile), peak=Math.max(1,...counts);
  const due=counts[0], paused=profile.runs.review;
  const titles=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const weekday=new Date().getDay();
  return `<section class="panel rhythm">
    <div class="rhythmLabel">${icon('refresh',16)} Spaced review</div>
    <h2>${due?plural(due,'card')+' due':'All caught up'}</h2>
    <div class="forecast" aria-label="Scheduled reviews over seven days">${counts.map((n,i)=>`<div><b>${n}</b><i style="height:${Math.max(2,n/peak*39)}px"></i><small>${i?titles[(weekday+i)%7]:'Now'}</small></div>`).join('')}</div>
    <p>${paused?'Finish your paused quiz first.':due?'Start with overdue cards. Missed answers stay in the queue.':'Correct answers gradually space out your next reviews.'}</p>
    ${paused||due?`<button class="primary wide" data-do="due">${paused?'Resume quiz':'Review '+Math.min(10,due)+' now'} ${icon('arrow',17)}</button>`:''}
  </section>`;
}
