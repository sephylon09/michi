'use strict';

const app = document.getElementById('app');
const modal = document.getElementById('modal');
const toast = document.getElementById('toast');
const levels = ['Beginner 1','Beginner 2','Beginner 3','Intermediate 1','Intermediate 2','Intermediate 3'];
const languageOrder = ['ja','ko','zh','es','fr','it'];
const storageKey = 'michi.study.v1';
const esc = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plural = (n,word) => `${n} ${word}${n===1?'':'s'}`;
const shuffle = list => {
  const arr = [...list];
  for(let i=arr.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
};
let timer;
function notify(message){
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(timer);
  timer=setTimeout(()=>toast.classList.remove('show'),4200);
}
let data = {lang:'ja',profiles:{},days:{},goal:10,rate:0.88,auto:false};
let storageWarning=false;
try {
  const saved=JSON.parse(localStorage.getItem(storageKey));
  if(saved?.profiles && languageOrder.includes(saved.lang)) Object.assign(data,saved);
} catch { storageWarning=true; }
function save(){
  try { localStorage.setItem(storageKey,JSON.stringify(data)); }
  catch {
    if(!storageWarning) notify('Storage is unavailable. Progress will last only for this visit.');
    storageWarning=true;
  }
}
function dayKey(offset=0){
  const d=new Date();
  d.setDate(d.getDate()+offset);
  return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
}
function streak(){
  let n=0, i=data.days[dayKey()] ? 0 : -1;
  while(data.days[dayKey(i--)]>0) n++;
  return n;
}
function earn(){
  const key=dayKey();
  data.days[key]=(data.days[key]||0)+1;
  if(data.days[key]===data.goal) notify('Daily goal reached! Great work.');
}
let course, profile, lessons, cards, page='learn', active=null, origin='learn';
let practiceMode='mixed', lengthChoice=5, source='all';
function setCourse(code){
  data.lang=code;
  course=courses[code];
  profile=data.profiles[code]??={level:0,done:{},seen:[],runs:{},current:{},missed:[],attempts:0,hits:0};
  // An open first card is still a fresh lesson until the learner advances it.
  for(const [key,run] of Object.entries(profile.runs)){
    if(run.pos===0 && run.farthest===undefined && !run.questions) delete profile.runs[key];
  }
  lessons=course.levels.flat();
  cards={};
  lessons.forEach((lesson,n)=>{
    lesson.ids=lesson.items.map((item,i)=>{
      const id=n+'.'+i;
      cards[id]={id,item,n};
      return id;
    });
  });
  buildFieldbook(code);
  practiceMode='mixed';source='all';
  save();
}
function pickNext(l=profile.level){
  const last=profile.current[l];
  if(last!==undefined && profile.runs[last]) return last;
  const incomplete=lessons.findIndex((_,i)=>Math.floor(i/6)===l && !profile.done[i]);
  return incomplete<0?l*6:incomplete;
}
const countDone = l => Object.keys(profile.done).filter(k=>Math.floor(+k/6)===l).length;
const bar=(n,max)=>`<div class="track" role="progressbar" aria-label="Progress" aria-valuenow="${Math.min(n,max)}" aria-valuemin="0" aria-valuemax="${max}"><i style="width:${Math.min(100,n/max*100)}%"></i></div>`;
const titleCase = str=>str[0].toUpperCase()+str.slice(1);
const soundButton=(id,slow=false)=>`<button class="listen${slow?' slow':''}" data-do="say" data-id="${id}" data-slow="${+slow}" aria-label="${slow?'Play slowly':'Hear pronunciation'}">${icon('sound',slow?18:23)}${slow?'Slow':''}</button>`;
const minutes=lesson=>Math.max(2,Math.ceil(lesson.items.length*.55));
const levelBtn=()=>`<button class="levelBtn" data-do="levels" aria-haspopup="dialog">${icon('level',17)} ${levels[profile.level]} ${icon('down',16)}</button>`;
const navs = [['learn','book'],['explore','mark'],['practice','cards'],['progress','chart']];
function header(){
  return `<header><div class="wrap head">
    <button class="brand" data-do="learn"><img src="michi.svg" alt="" width="45" height="43">Michi</button>
    <nav aria-label="Main">${navs.map(([key,svg])=>`<button data-do="${key}" ${page===key?'aria-current="page"':''}>${icon(svg,21)}${titleCase(key)}</button>`).join('')}</nav>
    <div class="tools">
      <button class="language" data-do="languages" aria-haspopup="dialog">${flag(data.lang)} ${course.name} ${icon('down',16)}</button>
      <span class="divider"></span>
      <button class="streak" data-do="days" aria-label="${streak()} day streak">${icon('fire',24)}${streak()}</button>
      <button class="gear" data-do="settings" aria-label="Settings">${icon('settings',23)}</button>
    </div>
  </div></header>`;
}
function tagline(lesson){
  if(lesson===lessons[0]) return {
    ja:'Learn to read and pronounce the five Japanese vowels.',
    ko:'Read and pronounce your first six Hangul vowels.',
    zh:'Hear how changing the tone changes the meaning of ma.',
    es:'Learn the five vowel sounds of Spanish.',
    fr:'Get to know the six vowel letters of French.',
    it:'Learn the five vowel letters of Italian.'
  }[data.lang];
  const labels={letters:'characters',sounds:'sounds',words:'words',phrases:'phrases',typing:'examples',grammar:'sentences'};
  const lead={letters:'Read and pronounce',sounds:'Listen to and repeat',words:'Build your vocabulary with',phrases:'Practice saying',typing:'Practice typing',grammar:'Explore grammar through'};
  return `${lead[lesson.kind]} ${lesson.items.length} ${labels[lesson.kind]}.`;
}
function hero(n,complete){
  const lesson=lessons[n], paused=profile.runs[n];
  const another=complete && profile.level<5;
  const action=complete?(another?'advance':'practice'):'open';
  const cta=complete?(another?'Next level':'Practice now'):paused?'Resume lesson':'Start lesson';
  let copy=tagline(lesson);
  if(complete) copy=another?`Ready for ${levels[profile.level+1]}? Keep building your ${course.name} skills.`:'You’ve finished this level. Keep your skills fresh with a quiz.';
  else if(paused) copy=paused.questions?'Finish your lesson quiz. Your answers are saved.':`Pick up at card ${paused.pos+1} of ${lesson.items.length}.`;
  return `<section class="hero lang-${data.lang}">
    <div class="scenery" style="--row:${(languageOrder.indexOf(data.lang)-1)*25}%"></div>
    <div class="intro">
      <div class="lessonInfo">${levelBtn()}<span class="dot"></span>${complete?'6 lessons complete':`Lesson ${n%6+1} of 6`}</div>
      <h1 class="${lesson.title.length>21?'long':''}">${complete?'Level complete!':esc(lesson.title)}</h1>
      <p>${esc(copy)}</p>
      <div class="actions">
        <button class="primary" data-do="${action}" data-id="${n}">${cta} ${icon('arrow',21)}</button>
        ${complete?'':`<span class="time">${icon('clock',17)} ${minutes(lesson)} min</span>`}
      </div>
    </div>
  </section>`;
}
function tile(lesson){
  if(lesson.kind==='letters' || (lesson.kind==='sounds' && lesson.items[0][0].length<=2)) return esc(lesson.items[0][0]);
  return icon(({words:'book',phrases:'talk',grammar:'pen',typing:'keys',sounds:'sound'})[lesson.kind],27);
}
function pathRow(lesson,n,current){
  const done=profile.done[n],run=profile.runs[n];
  const type={letters:'characters',sounds:'sounds',words:'words',phrases:'phrases',grammar:'sentences',typing:'typing prompts'}[lesson.kind];
  const meta=run?(run.questions?'Quiz in progress':`Card ${run.pos+1} of ${lesson.items.length}`):done?'Completed':`${lesson.items.length} ${type}`;
  return `<li class="step ${current?'current':''} ${done?'done':''}">
    <div class="node" aria-hidden="true">${done?icon('check',15):n%6+1}</div>
    <button class="row" data-do="open" data-id="${n}">
      <span class="tile t${n%6}" lang="${course.locale}">${tile(lesson)}</span>
      <span class="description"><strong>${esc(lesson.title)}</strong>
        <span class="meta">${meta}<span class="dot"></span>${minutes(lesson)} min</span>
      </span>
      ${current?`<span class="play">${icon('play',17)}</span>`:icon('next',19)}
    </button>
  </li>`;
}
function week(){
  const offset=(new Date().getDay()+6)%7;
  return `<div class="week">${['M','T','W','T','F','S','S'].map((day,i)=>{
    const n=data.days[dayKey(i-offset)]||0;
    return `<div class="weekday ${i===offset?'today':''} ${n>=data.goal?'met':n?'some':''}" title="${plural(n,'card')}">${day}<span>${n>=data.goal?icon('check',14):''}</span></div>`;
  }).join('')}</div>`;
}
function goalPanel(){
  const n=data.days[dayKey()]||0;
  return `<section class="panel goal"><div class="sectionTitle"><h2>Daily goal</h2>
    <button data-do="goal" aria-label="Edit daily goal">${icon('pen',17)}</button></div>
    <div class="goalText"><strong>${n} <span>/ ${data.goal} cards</span></strong><b>${Math.min(100,Math.round(100*n/data.goal))}%</b></div>
    ${bar(n,data.goal)}${week()}</section>`;
}
function welcomeQuiz(){
  const paused=profile.runs.review;
  return `<section class="quick"><img src="fox.png" alt="" width="145" height="145">
    <h2>Quick quiz</h2>
    <p>${paused?'Pick up where you left off.':'Review what you’ve learned in a random quiz.'}</p>
    <button class="primary purple" data-do="quick">${icon('shuffle',18)} ${paused?'Resume quiz':'Start quiz'}</button>
  </section>`;
}
function home(){
  const level=profile.level,n=pickNext(),done=countDone(level);
  return `${hero(n,done===6 && !profile.runs[n])}
  <div class="homeGrid"><section class="path">
    <div class="sectionTitle"><h2>Learning path</h2><div class="counter">${bar(done,6)}${done} / 6 complete</div></div>
    <ol>${course.levels[level].map((lesson,i)=>pathRow(lesson,level*6+i,n===level*6+i && (done<6||!!profile.runs[n]))).join('')}</ol>
  </section><aside>${reviewPanel()}${welcomeQuiz()}${goalPanel()}</aside></div>`;
}

function picker(choices,selected,action){
  return `<div class="tags">${choices.map(([val,label])=>`<button data-do="${action}" data-id="${val}" aria-pressed="${selected===val}">${label}</button>`).join('')}</div>`;
}
const reviewPool=()=>source==='due'?Recall.due(profile):source==='missed'?profile.missed:profile.seen;
function practice(){
  const run=profile.runs.review;
  const count=profile.seen.length, pool=reviewPool().length;
  return `<div class="pageTitle"><h1>Practice</h1><p>Review your ${course.name} across all six levels.</p></div>
  ${conversations()}<div class="homeGrid practice">
  <section class="panel config">
    ${run?`<h2>Quiz in progress</h2><p>Question ${run.index+1} of ${run.questions.length} · ${run.hits} correct</p>
    ${bar(run.index,run.questions.length)}
    <div class="actions"><button class="primary purple" data-do="quick">Resume quiz ${icon('arrow')}</button><button class="flat" data-do="end">End quiz</button></div>`:
    !count?`<img class="emptyArt" src="fox.png" alt=""><h2>Your first review</h2><p>Study a few cards to build a personal quiz. Each new card joins your review pool as you learn.</p>
    <button class="primary" data-do="open" data-id="${pickNext()}">${profile.runs[pickNext()]?'Resume':'Start'} lesson ${icon('arrow')}</button>`:
    `<h2>Build a quiz</h2>
    <h3>Cards</h3>${picker([['all',`All studied (${count})`],['due',`Due now (${Recall.due(profile).length})`],['missed',`Mistakes (${profile.missed.length})`]],source,'source')}
    <h3>Question type</h3>${picker([['mixed','Mixed'],['choice','Multiple choice'],['listen','Listening'],['type','Typing']],practiceMode,'mode')}
    <h3>Questions</h3>${picker([5,10,20].map(n=>[n,n]),lengthChoice,'length')}
    <p>${pool?`${plural(Math.min(pool,lengthChoice),'card')} drawn at random. You can pause at any time.`:source==='due'?'No cards are due today.':'No mistakes to review yet.'}</p>
    <button class="primary purple" data-do="review" ${pool?'':'disabled'}>${icon('shuffle')} Start quiz</button>`}
  </section>
  <aside>${reviewPanel()}${count?`<section class="panel recap"><h2>Study cards</h2><p>Revisit the sounds, words and phrases you’ve learned.</p><button class="flat" data-do="notebook">See all ${count} cards ${icon('arrow',18)}</button></section>`:''}${goalPanel()}</aside>
  </div>`;
}
function progress(){
  const finished=Object.keys(profile.done).length;
  const metrics=[[finished+' / 36','Lessons complete'],[profile.seen.length,'Cards studied'],[profile.attempts?Math.round(profile.hits/profile.attempts*100)+'%':'—','Quiz accuracy']];
  return `<div class="pageTitle"><h1>Your progress</h1><p>${course.name} · Saved in this browser</p></div>
    <div class="summary">${metrics.map(([n,label])=>`<div class="panel"><b>${n}</b><span>${label}</span></div>`).join('')}</div>
    ${fieldProgress()}
    <div class="homeGrid progress"><section class="panel levels"><h2>Course progress</h2>
    ${levels.map((level,i)=>`<button class="levelRow" data-do="level" data-id="${i}"><strong>${level}</strong>${bar(countDone(i),6)}<span>${countDone(i)} / 6</span>${icon('next',18)}</button>`).join('')}
    </section><aside>${goalPanel()}${welcomeQuiz()}</aside></div>`;
}
function notebook(){
  return `<div class="pageTitle"><button class="flat" data-do="practice">${icon('back',17)} Practice</button><h1>Study cards</h1>
    <input id="find" type="search" placeholder="Search study cards" title="Search ${course.name}, pronunciation or English" aria-label="Search study cards"></div>
    <section class="panel shelf">
    ${[...profile.seen].reverse().map(id=>{
      const [native,meaning,guide]=cards[id].item;
      return `<div class="entry" data-search="${esc([native,meaning,guide].join(' ').toLowerCase())}"><div><b lang="${course.locale}">${esc(native)}</b> <span>${esc(guide)}</span><p>${esc(meaning)}</p><span class="recallTag">${Recall.label(profile,id)}</span></div>${soundButton(id)}</div>`;
    }).join('')}<p id="nothing" hidden>No matching cards.</p></section>`;
}
function render(scroll=false){
  const content={learn:home,progress,practice,notebook,explore:explorePage};
  app.innerHTML=active?study():`${header()}<main class="wrap">${content[page]()}</main>`;
  if(scroll) window.scrollTo(0,0);
}
function popup(title,body){
  modal.innerHTML=`<div class="sectionTitle"><h2 id="modal-heading">${title}</h2><button class="close" data-do="close" aria-label="Close">${icon('x',21)}</button></div>${body}`;
  if(!modal.open) modal.showModal();
}
function settings(){
  popup('Settings',`<h3>Daily goal</h3>${goalChoices()}
    <h3>Pronunciation speed</h3>${picker([[.68,'Slow'],[.88,'Normal'],[1.08,'Fast']],data.rate,'speed')}
    <h3>Play each new study card</h3>${picker([[true,'On'],[false,'Off']],data.auto,'auto')}
    <p>Audio uses the ${course.name} voices available on your device.</p>
    ${transferOptions()}
    <button class="primary wide" data-do="close">Done</button>`);
}
const goalChoices=()=>picker([5,10,15,20].map(n=>[n,n+' cards']),data.goal,'amount');
function chooseLanguage(){
  popup('Choose a language',`<div class="options">${languageOrder.map(code=>{
    const {name,native}=courses[code];
    return `<button data-do="language" data-id="${code}" aria-pressed="${data.lang===code}">${flag(code)}<strong>${name}</strong> <span lang="${code}">${native}</span>${data.lang===code?icon('check'):''}</button>`;
  }).join('')}</div><p>Your progress is saved separately for each language.</p>`);
}
function chooseLevel(){
  popup('Choose a level',`<div class="options">${levels.map((label,i)=>`<button data-do="level" data-id="${i}" aria-pressed="${profile.level===i}">
    ${icon('level',18)}<span><strong>${label}</strong><small>${esc(course.levels[i][0].title)} · ${countDone(i)}/6 complete</small></span>${profile.level===i?icon('check'):''}</button>`).join('')}</div>`);
}

// Speech is optional. With no matching voice the learner can use the written guide.
const synthesis=window.speechSynthesis;
function voice(){
  const voices=synthesis?.getVoices()||[];
  if(!synthesis || !window.SpeechSynthesisUtterance) return null;
  const match=voices.find(v=>v.lang.replace('_','-').toLowerCase()===course.locale.toLowerCase());
  if(match) return match;
  return voices.find(v=>v.lang.split(/[-_]/)[0]===data.lang && (data.lang!=='zh'|| !/HK|yue|Cantonese/i.test(v.lang+' '+v.name)));
}
function speak(id,slow=false){
  const [word,,reading,sound]=cards[id].item;
  const v=voice();
  const fallback=()=>notify(`Audio unavailable. ${reading?'Read “'+reading+'” or enable':'Enable'} a ${course.name} voice on your device.`);
  if(!synthesis || !window.SpeechSynthesisUtterance || (!v && synthesis.getVoices().length)) return fallback();
  synthesis.cancel();
  const u=new SpeechSynthesisUtterance(sound||word);
  if(v) u.voice=v;
  u.lang=course.locale;
  u.rate=slow?.57:data.rate;
  u.onerror=e=>{ if(!['interrupted','canceled'].includes(e.error)) fallback(); };
  synthesis.speak(u);
}
synthesis?.getVoices();

// A run contains a cursor and its original randomized questions, so even a
// paused quiz comes back with the same options and score after a refresh.
function questions(ids,mode='mixed'){
  const order=shuffle(ids);
  return order.map((id,i)=>{
    const {n,item}=cards[id];
    let kind=mode;
    if(mode==='mixed'){
      const step=lessons[n].kind==='typing'?['type','choice','type']:['choice','reverse','type','choice','listen'];
      kind=step[i%step.length];
    }
    if(kind==='listen' && mode!=='listen' && !voice()) kind='reverse';
    const local=lessons[n].ids.filter(other=>profile.seen.includes(other));
    const others=shuffle(local).concat(shuffle(profile.seen));
    const sameSound = other=>(item[2] && other[2]===item[2]) || (other[3]||other[0])===(item[3]||item[0]);
    const choices=[id];
    for(const other of others){
      if(choices.length===4) break;
      if(choices.includes(other)) continue;
      const candidate=cards[other].item;
      if(choices.some(key=>cards[key].item[0]===candidate[0]||cards[key].item[1]===candidate[1])) continue;
      if(kind==='listen' && sameSound(candidate)) continue;
      choices.push(other);
    }
    if(choices.length<2) kind='type';
    return {id,kind,options:shuffle(choices)};
  });
}
function begin(key,run){
  origin=page;
  if(Number.isInteger(key)) profile.current[profile.level]=key;
  active=profile.runs[key]??={key,...run,hits:0,index:0,wrong:[]};
  save();render(true);
  if(data.auto && !active.questions) speak(lessons[key].ids[active.pos]);
}
function startReview(pool=profile.seen,mode='mixed',count=5){
  if(profile.runs.review) return begin('review');
  if(!pool.length){
    popup('Build your first quiz',`<p>Study your first cards to add them to the quiz. You can pause the lesson and come back to practice at any time.</p>
    <button class="primary wide" data-do="open" data-id="${pickNext()}">${profile.runs[pickNext()]?'Resume':'Start'} ${esc(lessons[pickNext()].title)} ${icon('arrow')}</button>`);
    return;
  }
  begin('review',{questions:questions(shuffle(pool).slice(0,count),mode)});
}
function leave(){
  if(active.pos===0 && active.farthest===undefined && !active.questions) delete profile.runs[active.key];
  active=null;page=origin==='notebook'?'practice':origin;save();render(true);
}
function study(){
  const {key,pos,index,questions:quiz,result}=active;
  const lesson=lessons[key];
  const heading=lesson?lesson.title:'Review quiz';
  const step=result?'Summary':quiz?`Question ${index+1} of ${quiz.length}`:`Card ${pos+1} of ${lesson.items.length}`;
  const progress=quiz?index+Number(!!active.feedback):pos;
  return `<div class="study">
    <div class="studyHead"><button class="flat" data-do="pause">${icon('x')} ${result?'Close':'Save & exit'}</button>
      <span>${flag(data.lang)} ${course.name}</span></div>
    <main><div class="sectionTitle"><h2>${esc(heading)}</h2><span>${step}</span></div>
    ${bar(result?1:progress,result?1:quiz?.length||lesson.items.length)}
    ${result?summary():quiz?question(quiz[index]):studyCard(lesson,lesson.ids[pos])}
    </main></div>`;
}
// A new learner can repeat these sounds even before they learn to read a
// pronunciation guide. The tips follow the order of the first lesson.
const firstSounds={
  ja:[
    'Open your mouth and say a short “ah,” as in “father.” Give あ one even beat.',
    'Say “ee” as in “see,” with your lips slightly spread. Keep い as short as あ.',
    'Start with “oo” as in “food,” then relax your lips so they barely round. That is う.',
    'Say a short “eh,” close to the vowel in “bed.” Hold your jaw still as you say え.',
    'Round your lips for a short, steady “oh.” Now repeat あ い う え お, one beat each.'
  ],
  ko:[
    'Open your mouth for “ah.” A silent ㅇ holds the first spot in the syllable 아.',
    'For 어, start with the vowel in “sun” and relax your lips. The short stroke points left.',
    'Round your lips for a steady “oh” in 오. The short stroke points up.',
    'Say “oo” as in “food” with rounded lips. The short stroke in 우 points down.',
    'Start with “oo,” then gently spread your lips while keeping your tongue still. Listen to 으 again.',
    'Say “ee” as in “see.” Read 아 어 오 우 으 이 aloud. Each block starts with a silent ㅇ.'
  ],
  zh:[
    'The line over ā shows the pitch. Say “ma” on one high, steady note and trace a flat line with your hand.',
    'Start in the middle of your range and slide upward, like an English “huh?” The rising mark is á.',
    'Let your voice sink low, then rise a little. Trace the dip in ǎ while saying “ma” on its own.',
    'Start high and drop your voice sharply, like giving a firm command. The mark over à falls too.',
    'A neutral tone is light and brief. Try 好吗 (hǎo ma), meaning “Is that OK?” Give the last syllable less weight.'
  ],
  fr:[
    'Open your mouth for a short, clear “ah.” The symbols between slashes show how to say each sound.',
    'To say the letter name “euh,” relax your jaw and gently round your lips. E can sound different inside words.',
    'Say “ee” as in “see.” The letter I makes this sound in the French word ici, meaning “here.”',
    'Round your lips and hold one steady “oh” sound. Avoid sliding into a second vowel.',
    'Start with “ee” as in “see.” Keep your tongue still as you round your lips. That is the French u.',
    'The letter name i grec has two parts. Say “ee,” then “grek” with the French r.'
  ]
};
const latinVowels=[
  'Open your mouth and say a short “ah,” as in “father.” The symbols between slashes show how each sound is pronounced.',
  'Say a steady “eh,” with the tongue a little higher than in “bed.” Keep the sound short.',
  'Say “ee” as in “see” with slightly spread lips. Keep your tongue high.',
  'Round your lips and say a short “oh.” Keep your lips still so the sound stays steady.',
  'Say “oo” as in “food” with rounded lips. Now read A E I O U without sliding between sounds.'
];
function studyCard(lesson,id){
  const [word,meaning,guide]=cards[id].item;
  const tip=active.key===0?(firstSounds[data.lang]||latinVowels)[active.pos]:lesson.tip;
  const last=active.pos===lesson.items.length-1;
  return `<section class="panel flash enter">
    <div class="label">Listen &amp; repeat</div>
    <h1 lang="${course.locale}" class="${word.length>12?'sentence':word.length>3?'short':''}">${esc(word)}</h1>
    <div class="reading">${esc(guide)}</div>
    <h2>${esc(meaning)}</h2>
    <div class="sounds">${soundButton(id)} ${soundButton(id,true)}</div>
  </section>
  <p class="tip">${icon('hint',21)}<span>${esc(tip||lesson.tip)}</span></p>
  <div class="between">
    <button class="flat" data-do="previous" ${active.pos?'':'disabled'}>${icon('back',17)} Back</button>
    <button class="primary" data-do="forward">${last?'Start quiz':'Next card'} ${icon('arrow')}</button>
  </div>`;
}
function forward(){
  const lesson=lessons[active.key];
  const id=lesson.ids[active.pos];
  if(!profile.seen.includes(id)) profile.seen.push(id);
  if((active.farthest??-1)<active.pos){earn();active.farthest=active.pos;}
  if(active.pos<lesson.ids.length-1) active.pos++;
  else{
    const review=shuffle(profile.seen.filter(k=>cards[k].n!==active.key)).slice(0,2);
    active.questions=questions(lesson.ids).concat(questions(review));
  }
  save();render(true);
  if(!active.questions && data.auto) speak(lesson.ids[active.pos]);
}
function inputPanel(q){
  const code=data.lang;
  const item=cards[q.id].item;
  const tips={ja:'Use Japanese or romaji.',ko:'Use Hangul or romanized Korean.',zh:cards[q.id].n===0?'Use Chinese or pinyin with tone marks or numbers (1–5).':'Use Chinese or pinyin. You can type v for ü.'};
  if(!item[2] && tips[code]) tips[code]='Use the original script or the keys below.';
  const chars=typing.keys(code,item);
  if(tips[code]){
    if(!q.keys){
      const extras=q.options.flatMap(key=>[...cards[key].item[0]]);
      const clean=arr=>arr.filter(c=>/\p{L}|\p{N}/u.test(c));
      q.keys=shuffle([...new Set([...clean([...item[0]]),...shuffle(clean(extras)).slice(0,4)])]);
    }
    chars.push(...q.keys);
  }
  return `<form id="answerForm">
    <input id="answer" lang="${course.locale}" enterkeyhint="done" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="250" aria-label="Your answer" placeholder="Type your answer" value="${esc(active.draft||'')}">
    <div class="keys">${chars.map(char=>`<button type="button" data-do="key" data-id="${esc(char)}">${esc(char)}</button>`).join('')}
      <button type="button" class="erase" data-do="erase" aria-label="Backspace">⌫</button></div>
    <small>${tips[code]||'Include accents. Punctuation and capitalization are optional.'}</small>
    <button class="primary wide" type="submit">Check answer ${icon('arrow')}</button>
  </form>`;
}
function question(q){
  const [word,meaning,reading]=cards[q.id].item;
  const fb=active.feedback;
  const listening=q.kind==='listen';
  const reverse=q.kind==='reverse';
  const type=q.kind==='type';
  const cue=type?`Type in ${course.name}`:reverse?'What does this mean?':listening?'Which one do you hear?':'Choose the matching answer';
  const prompt=reverse?word:meaning;
  const optionList=q.options.map(id=>{
    const label=cards[id].item[reverse?1:0];
    const state=!fb?'':id===q.id?'right':fb.id===id?'wrong':'dim';
    return `<button class="choice ${state}" ${fb?'disabled':''} data-do="choose" data-id="${id}" lang="${reverse?'en':course.locale}">${esc(label)} ${['right','wrong'].includes(state)?icon(state==='right'?'check':'x',18):''}</button>`;
  }).join('');
  const longOptions=q.options.some(id=>cards[id].item[reverse?1:0].length>12);
  const answer=type?(fb?`<p class="submitted">Your answer · ${esc(fb.typed||'Skipped')}</p>`:inputPanel(q)):`<div class="choices${longOptions?' longOptions':''}">${optionList}</div>`;
  return `<section class="panel quiz">
    ${active.key!=='review' && active.key!==cards[q.id].n?'<div class="label">Earlier lesson</div>':''}
    <h2>${cue}</h2>
    ${listening?`<div class="sounds">${soundButton(q.id)}${soundButton(q.id,true)}</div>
      ${q.hint||fb?`<p>${esc(meaning)}${reading?' · '+esc(reading):''}</p>`:`<button class="flat" data-do="hint">Show written clue</button>`}`:
    `<div class="prompt" lang="${reverse?course.locale:'en'}">${esc(prompt)} ${reverse?soundButton(q.id):''}</div>`}
    ${answer}
  </section>
  ${fb?`<section class="feedback ${fb.correct?'good':'bad'}" role="status">
    <div><strong>${fb.correct?fb.reading?'Correct reading!':'Correct!':'Keep practicing'}</strong>
    <div><b lang="${course.locale}">${esc(word)}</b>${reading?' · '+esc(reading):''} · ${esc(meaning)}</div></div>${soundButton(q.id)}
    </section><button class="primary wide" data-do="continue">${active.index+1===active.questions.length?'See results':'Continue'} ${icon('arrow')}</button>`:
    `<div class="between"><button class="flat" data-do="skip">Show answer</button>${active.key==='review'?'<button class="flat" data-do="end">End quiz</button>':''}</div>`}`;
}
function grade(id,typed){
  if(active.feedback) return;
  const q=active.questions[active.index];
  const verdict=typed?typing.check(data.lang,cards[q.id].item,typed):id===q.id?'correct':'incorrect';
  const correct=verdict!=='incorrect';
  active.feedback={correct,reading:verdict==='reading',id,typed};
  delete active.draft;
  Recall.record(profile,q.id,correct,!!q.hint);
  profile.attempts++;
  if(correct){
    profile.hits++;active.hits++;
    profile.missed=profile.missed.filter(k=>k!==q.id);
  }else{
    active.wrong.push(q.id);
    if(!profile.missed.includes(q.id)) profile.missed.push(q.id);
  }
  earn();save();render();
  document.querySelector('[data-do="continue"]').focus({preventScroll:true});
  document.querySelector('.feedback').scrollIntoView({block:'nearest'});
}
function finish(){
  const {key,hits,index}=active;
  if(Number.isInteger(key)) profile.done[key]={hits,total:index};
  else if(key!=='review') (profile.wordDone??={})[key]={hits,total:index};
  delete profile.runs[key];
  active.result=true;
  save();render(true);
}
function summary(){
  const {hits,index,wrong,key}=active;
  const review=key==='review';
  const title=review?'Quiz finished':key%6===5 && countDone(profile.level)===6?'Level complete!':'Lesson complete!';
  return `<section class="panel results enter">
    <img src="fox.png" alt="" width="115" height="115">
    <h1>${title}</h1><p>${index?`You got <b>${hits} of ${index}</b> correct.`:'No questions answered yet.'} ${wrong.length?'Review the cards below.':index?'Great work!':''}</p>
    <div class="actions">${wrong.length?`<button class="flat" data-do="retry">${icon('refresh',17)} Retry missed</button>`:''}
    <button class="primary" data-do="pause">${review?'Done':Number.isInteger(key)?'Back to path':'Back to Explore'} ${icon('arrow')}</button></div>
    ${wrong.map(id=>`<div class="entry"><div><b>${esc(cards[id].item[0])}</b> · ${esc(cards[id].item[2])}<p>${esc(cards[id].item[1])}</p></div>${soundButton(id)}</div>`).join('')}
  </section>`;
}

function action(name,id,btn){
  if(name!=='say') synthesis?.cancel();
  if(modal.open && !['speed','auto','amount','voiceLine','reply'].includes(name)) modal.close();
  if(name==='explore'||name.startsWith('field')) return fieldAction(name,id);
  switch(name){
    case 'scene': case 'reply': case 'voiceLine': case 'sceneDone': return sceneAction(name,+id);
    case 'close': transferPending=transferUndo=null; render(); return;
    case 'saveProgress': return saveProgressFile();
    case 'loadProgress': {
      const file=document.getElementById('progressFile');file.value='';file.click();return;
    }
    case 'mergeProgress':return applyProgress();
    case 'undoProgress':return applyProgress(true);
    case 'learn': case 'practice': case 'progress': case 'notebook':
      page=name;render(true);return;
    case 'languages':return chooseLanguage();
    case 'language':setCourse(id);page='learn';render(true);return;
    case 'levels':return chooseLevel();
    case 'advance':return action('level',profile.level+1);
    case 'level':profile.level=+id;page='learn';save();render(true);return;
    case 'days':popup('Study streak',`<div class="bigStreak">${icon('fire',40)} ${plural(streak(),'day')}</div>${week()}<p>Study one card or answer one quiz question each day to keep your streak. All languages count.</p>`);return;
    case 'settings':return settings();
    case 'goal':popup('Daily goal',`<p>Each study card and quiz question counts toward your goal.</p>${goalChoices()}<button class="primary wide" data-do="close">Done</button>`);return;
    case 'amount':data.goal=+id;save();render();break;
    case 'speed':data.rate=+id;save();break;
    case 'auto':data.auto=id==='true';save();break;
    case 'mode':practiceMode=id;render();return;
    case 'length':lengthChoice=+id;render();return;
    case 'source':source=id;render();return;
    case 'review':return startReview(reviewPool(),practiceMode,lengthChoice);
    case 'due':return startReview(Recall.due(profile).slice(0,10),'mixed',10);
    case 'quick':return startReview();
    case 'open':return begin(+id,{pos:0});
    case 'say':return speak(id,btn.dataset.slow==='1');
    case 'pause':{
      const paused=!active.result && (active.farthest!==undefined || active.questions);
      leave(); if(paused) notify(storageWarning?'Paused for this visit.':'Progress saved. Come back anytime.');
      return;
    }
    case 'previous':active.pos--;save();render(true);return;
    case 'forward':return forward();
    case 'choose':return grade(id);
    case 'skip':return grade(null);
    case 'continue':
      active.index++;delete active.feedback;
      if(active.index>=active.questions.length) return finish();
      save();render(true);return;
    case 'end':
      if(!active) begin('review');
      if(active.feedback){active.index++;delete active.feedback;}
      return finish();
    case 'retry':{
      const {wrong,key}=active;
      begin(key,{questions:questions(wrong)});
      return;
    }
    case 'hint':active.questions[active.index].hint=true;save();render();return;
    case 'erase':case 'key':{
      const input=document.getElementById('answer');
      let start=input.selectionStart,end=input.selectionEnd;
      if(name==='erase'){
        id='';
        if(start===end&&start)start-=[...input.value.slice(0,start)].at(-1).length;
      }
      if(input.value.length-(end-start)+id.length>250)return;
      input.setRangeText(id,start,end,'end');
      if(!window.matchMedia?.('(pointer: coarse)').matches)input.focus();
      active.draft=input.value;save();return;
    }
  }
  if(btn?.parentElement.classList.contains('tags')){
    for(const option of btn.parentElement.children) option.setAttribute('aria-pressed',String(btn===option));
  }
}
document.addEventListener('click',event=>{
  const btn=event.target.closest('[data-do]');
  if(btn && !btn.disabled) action(btn.dataset.do,btn.dataset.id,btn);
  else if(event.target===modal){
    const r=modal.getBoundingClientRect();
    if(event.clientX<r.left||event.clientY<r.top||event.clientX>r.right||event.clientY>r.bottom)modal.close();
  }
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  if(event.target.id!=='answerForm') return;
  const input=document.getElementById('answer');
  if(!input.value.trim()){ input.focus();notify('Type your answer first.');return; }
  grade(null,input.value.trim());
});
document.addEventListener('change',event=>{
  if(event.target.id==='progressFile')previewProgress(event.target.files[0]);
});
document.addEventListener('input',event=>{
  const input=event.target;
  if(input.id==='fieldSearch')return updateFieldSearch(input.value);
  if(input.id==='answer'){active.draft=input.value;save();}
  if(input.id==='find'){
    let found=false;
    for(const entry of document.querySelectorAll('.entry')){
      entry.hidden=!entry.dataset.search.includes(input.value.toLowerCase().trim());
      if(!entry.hidden) found=true;
    }
    document.getElementById('nothing').hidden=found;
  }
});
document.addEventListener('keydown',event=>{
  if(event.isComposing||modal.open||!active||event.repeat) return;
  if(event.key==='Escape') action('pause');
  if(event.target===document.body && event.key==='Enter'){
    if(active.feedback) action('continue');
    else if(!active.questions) action('forward');
  }
});
window.addEventListener('pagehide',()=>synthesis?.cancel());
setCourse(data.lang);
render();
if(storageWarning)notify('Browser storage is unavailable. Progress might not persist.');
