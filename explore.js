'use strict';
// Supplemental cards live alongside the base course without renumbering its 36 lessons.
// The browser supplies names for real places, currencies and languages locally.
const worldTopics=[
  ['Asia','region','SG MY ID TH VN PH KH LA MM BN TL CN HK MO TW JP KR KP MN IN LK NP BD PK BT MV AF IR IQ TR SY LB IL JO SA AE QA BH KW OM YE AM AZ GE KZ UZ KG TJ TM CY'],
  ['Europe','region','FR ES IT PT DE GB IE BE NL LU CH AT DK NO SE FI IS EE LV LT PL CZ SK HU RO BG GR HR RS BA SI ME MK AL MD UA BY RU LI AD SM MC MT VA'],
  ['The Americas','region','CA US MX GT BZ SV HN NI CR PA CU DO HT JM BS BB TT GD LC AG DM VC KN BR CO AR CL PE VE EC BO PY UY GY SR'],
  ['Africa','region','EG MA TN DZ LY SD SS ET KE UG TZ RW BI SO DJ ER ZA NA BW ZW ZM MZ AO MW LS SZ MG MU SC KM GH NG SN ML GM GN GW SL LR CI BF TG BJ NE TD CM CF CD CG GA GQ ST CV MR'],
  ['Oceania','region','AU NZ PG FJ SB VU WS TO KI TV FM MH PW NR'],
  ['Languages','language','en zh ms ta ja ko es fr it de ru ar hi th vi id fil pt tr nl he sv fi da no is ca eu gl el ga cy pl ro hu cs sk sl bg hr sr uk et lv lt ka hy fa ur bn ne pa gu mr kn te ml si my km lo mn sw af zu am ha yo ig'],
  ['Currencies','currency','SGD USD EUR GBP AUD JPY CNY HKD KRW TWD MYR THB IDR PHP VND INR NZD CAD CHF AED BND PKR LKR BDT KHR LAK MMK NPR MOP SAR QAR KWD BHD OMR JOD ILS TRY ZAR KES NGN EGP MAD NOK DKK SEK HUF PLN RON CZK ISK UAH RUB BRL MXN CLP COP ARS PEN']
];
function worldWords(code){
  if(!Intl.DisplayNames) return [];
  const groups=worldTopics.map(([title,type,labels])=>{
    const display=(lang)=>new Intl.DisplayNames([lang],{type,fallback:'none'});
    const a=display('en'),b=display(code);
    // Keep stable identifiers even when a browser lacks a particular label.
    return [title,labels.split(' ').map(k=>[b.of(k)||k,a.of(k)||k,'',null,k])];
  });
  for(const [title,part,n] of [['Weekdays','weekday',7],['Months','month',12]]){
    const name=(lang)=>new Intl.DateTimeFormat(lang,{[part]:'long',timeZone:'UTC'});
    const a=name('en'), b=name(code);
    groups.push([title,Array.from({length:n},(_,i)=>{
      const day=part==='weekday'?Date.UTC(2024,0,1+i):Date.UTC(2024,i,1);
      return [b.format(day),a.format(day),'',null,String(i)];
    })]);
  }
  return groups;
}
let grouped, fieldTab='topics', chosenTopic='', chapter='', fieldQuery='';
function buildFieldbook(code){
  const column=languageOrder.indexOf(code)+1;
  const practical=everydayWords.trim().split('#').slice(1).map(block=>{
    const [title,...lines]=block.trim().split(/\r?\n/);
    const values=lines.map(l=>l.split('|'));
    return [title,values[0].map((cue,i)=>[values[column][i],cue,''])];
  });
  grouped={topics:[],world:[]};
  for(const [kind,groups] of [['topics',practical],['world',worldWords(code)]]){
    for(const [title,items] of groups){
      const slug=title.toLowerCase().replace(/[^a-z]+/g,'-');
      const topic={slug,title,items,batches:[]};
      for(let start=0;start<items.length;start+=5){
        const n='w-'+slug+'-'+start, slice=items.slice(start,start+5);
        const ids=slice.map(item=>{
          const id='w-'+slug+'-'+(item[4]||item[1].toLowerCase().replace(/[^a-z]+/g,'-'));
          cards[id]={id,item,n};
          return id;
        });
        const tip=kind==='world'?'Listen, repeat, then point out the word in a timetable, map or travel guide.':
          ['es','fr','it'].includes(code)?'Include the article when shown. Say the entire expression before you type.':
          'Say it aloud, then trace the characters. In the quiz, type the written form or use the onscreen keys.';
        lessons[n]={title:title+' · Set '+(1+start/5),items:slice,ids,kind:'words',tip};
        topic.batches.push(n);
      }
      grouped[kind].push(topic);
    }
  }
  fieldQuery=chosenTopic=chapter='';fieldTab='topics';
}
function fieldProgress(){
  const sets=Object.keys(profile.wordDone||{}).length;
  const grammarDone=Object.keys(profile.badges||{}).filter(k=>!isStory(k)).length;
  const ends=tales.reduce((sum,t)=>sum+(profile.badges?.[t.id]?.ends?.length||0),0);
  return `<div class="fieldSummary"><h2>Explore</h2><span>${plural(sets,'set')} complete</span><span>${grammarDone} / ${grammar[data.lang].length} grammar patterns</span><span>${ends} / ${tales.length*2} story endings</span>
    <button class="flat" data-do="explore">Continue ${icon('arrow',16)}</button></div>`;
}
const fieldTabs=[['topics','Vocabulary'],['stories','Stories'],['grammar','Grammar'],['world','Travel guide']];
const fieldBack=label=>`<button class="flat" data-do="fieldBack">${icon('back',17)} ${esc(label)}</button>`;
const fieldTopic=()=>grouped[fieldTab]?.find(t=>t.slug===chosenTopic);
function fieldSets(topic){
  const {title,batches}=topic;
  return `<div class="pageTitle">${fieldBack(fieldTab==='world'?'Travel guide':'Vocabulary')}<h1>${esc(title)}</h1>
    <p>Each set adds its cards to Practice as you study. Finish with a short quiz.</p></div>
    <div class="fieldGrid">${batches.map((n,i)=>{
      const lesson=lessons[n],run=profile.runs[n],done=profile.wordDone?.[n];
      return `<button class="fieldTile" data-do="fieldStart" data-id="${n}">
        <span class="fieldMeta">Set ${i+1} · ${run?'Resume':done?done.hits+'/'+done.total+' correct':plural(lesson.items.length,'card')}</span>
        <strong lang="${course.locale}">${esc(lesson.items[0][0])}</strong><span>${lesson.items.map(k=>esc(k[1])).join(' · ')}</span>
        <b>${run?'Continue':done?'Study again':'Start set'} ${icon('arrow',16)}</b></button>`;
    }).join('')}</div>`;
}
const searchKey=value=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').trim();
function updateFieldSearch(value){
  fieldQuery=value;
  document.getElementById('fieldMatches').innerHTML=fieldMatches();
}
function fieldMatches(){
  const query=searchKey(fieldQuery);
  if(!query)return topicTiles();
  const sets=grouped[fieldTab].flatMap(t=>t.batches);
  const hits=[];
  for(const key of sets){
    const l=lessons[key];
    const items=l.items.filter(([word,cue])=>searchKey(word).includes(query)||searchKey(cue).includes(query));
    if(items.length||searchKey(l.title).includes(query))hits.push([key,l.title,items.length?items:l.items]);
  }
  if(!hits.length)return '<p class="fieldCaption" role="status">No matches. Try a shorter word or another topic.</p>';
  // Each result starts the original set so that no duplicate cards enter the queue.
  return `<p class="fieldCaption" role="status">${plural(hits.length,'matching set')}</p>
    <div class="fieldGrid">${hits.map(([key,title,items])=>`
      <button class="fieldTile" data-do="fieldStart" data-id="${key}">
      <span class="fieldMeta">${esc(title)}</span>
      ${items.map(([word,cue])=>`<span><b lang="${course.locale}">${esc(word)}</b> · ${esc(cue)}</span>`).join('')}
      <b>${profile.runs[key]?'Resume':'Study this set'} ${icon('arrow',16)}</b></button>`).join('')}</div>`;
}
function fieldTopics(){
  return `<input type="search" id="fieldSearch" maxlength="80" autocomplete="off" aria-label="Search topics or vocabulary"
    placeholder="Find a topic or word" title="Search in ${course.name} or English" value="${esc(fieldQuery)}">
    <div id="fieldMatches">${fieldMatches()}</div>`;
}
function topicTiles(){
  const topics=grouped[fieldTab];
  if(!topics.length) return '<p>Travel names need a browser with language name support. Vocabulary also works offline.</p>';
  const count=topics.reduce((n,t)=>n+t.items.length,0);
  const seen=new Set(profile.seen);
  return `<p class="fieldCaption">${count} ${fieldTab==='world'?'place, language, currency and calendar names from your browser':'cards in '+topics.length+' everyday topics'}. Study five at a time.</p>
    <div class="fieldGrid">${topics.map(t=>{
      const studied=t.batches.flatMap(n=>lessons[n].ids).filter(id=>seen.has(id)).length;
      const paused=t.batches.some(n=>profile.runs[n]);
      return `<button class="fieldTile" data-id="${t.slug}" data-do="fieldTopic">
        <span class="fieldMeta">${paused?'In progress · ':''}${studied} / ${t.items.length} studied</span>
        <strong>${esc(t.title)}</strong><span lang="${course.locale}">${t.items.slice(0,3).map(k=>esc(k[0])).join(' · ')}</span>
        ${bar(studied,t.items.length)}</button>`;
    }).join('')}</div>`;
}
function explorePage(){
  if(chapter) return expeditionPage(chapter);
  if(fieldTopic()) return fieldSets(fieldTopic());
  const pending=Object.keys(profile.runs).filter(x=>x.startsWith('w-')&&lessons[x]);
  return `<section class="fieldBanner"><div><div class="label">${course.name} · Explore</div>
    <h1>Beyond the lessons</h1><p>Build a word list, finish a story or try a grammar puzzle.</p></div>
    <img src="fox.png" alt="" width="160" height="160"></section>
    ${pending.length?`<div class="resumeLine">${pending.map(n=>`<button data-do="fieldStart" data-id="${n}">${icon('play',15)} Resume ${esc(lessons[n].title)}</button>`).join('')}</div>`:''}
    <div class="fieldNav">${picker(fieldTabs,fieldTab,'fieldTab')}</div>
    ${grouped[fieldTab]?fieldTopics():expeditionList(fieldTab)}`;
}
function fieldAction(name,id){
  if(name==='fieldStart') return begin(id,{pos:0});
  if(name==='explore'||name==='fieldBack'){page='explore';fieldQuery=chosenTopic=chapter='';}
  else if(name==='fieldTab'){fieldTab=id;fieldQuery=chosenTopic=chapter='';}
  else if(name==='fieldTopic')chosenTopic=id;
  else return expeditionAction(name,id);
  render(name!=='fieldTab');
}
