// Run with "node checks.cjs". Exercises the actual page scripts and delegated
// event handlers without network, browser, packages or writes to user storage.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const scripts = [...read('index.html').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .map(([,attrs,body]) => {
    const file = /src=["']([^"']+)["']/.exec(attrs)?.[1]?.split('?')[0];
    return new vm.Script(file ? read(file) : body, {filename:file || 'index.html'});
  });
const locales = ['ja-JP','ko-KR','zh-CN','es-ES','fr-FR','it-IT'];
const unescapeHTML = s => s.replace(/&quot;/g,'"').replace(/&#39;/g,"'")
  .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');

// The fake DOM supports only the controls touched by these flows. Locate each
// action in the rendered markup so a broken or disabled button fails the test.
function load(storage = new Map(), audio = true) {
  const toast = {classList:{add(){},remove(){}}};
  const modal = {showModal(){this.open=true;},close(){this.open=false;}};
  const answer = {id:'answer', value:'', focus(){},
    setRangeText(s,start,end){
      this.value = this.value.slice(0,start) + s + this.value.slice(end);
      this.selectionStart = this.selectionEnd = start+s.length;
    }};
  const app = {
    set innerHTML(html) {
      this.html=html;
      answer.value=unescapeHTML(/<input id="answer"[^>]*value="([^"]*)"/.exec(html)?.[1] ?? '');
      answer.selectionStart=answer.selectionEnd=answer.value.length;
    },
    get innerHTML(){ return this.html; }
  };
  const events = {}, spoken = [];
  const document = {
    body:{},
    addEventListener(name, fn){ events[name]=fn; },
    getElementById(id){ return {app,modal,toast,answer}[id]; },
    querySelector(){ return {focus(){},scrollIntoView(){}}; }
  };
  const context = vm.createContext({
    document, addEventListener(){}, scrollTo(){}, setTimeout(){}, clearTimeout(){},
    Date:class extends Date { constructor(){ super(2026,0,7,12); } },
    localStorage:{getItem:k=>storage.get(k) ?? null, setItem:(k,v)=>storage.set(k,v)},
    speechSynthesis:audio ? {
      cancel(){}, speak(u){ spoken.push(u); },
      getVoices(){ return locales.map(lang=>({lang,name:lang})); }
    } : undefined,
    SpeechSynthesisUtterance:class { constructor(text){ this.text=text; } }
  });
  context.window=context;
  let seed=8192;
  // Deterministic Fisher-Yates draws, including when a saved session is reloaded.
  vm.runInContext('Math',context).random = () => (seed=(seed*16807)%2147483647)/2147483647;
  for (const script of scripts) script.runInContext(context);
  const state = vm.runInContext(`({
    get active(){return active}, get data(){return data}, get profile(){return profile},
    get lessons(){return lessons}, get cards(){return cards}, get course(){return course},
    get q(){return active.questions[active.index]}, get today(){return data.days[dayKey()]||0},
    get page(){return page}, courses, typing
  })`,context);

  function click(action, id, slow) {
    const html = modal.open ? modal.innerHTML : app.innerHTML;
    for (const [tag] of html.matchAll(/<button\b[^>]*>/g)) {
      if (!tag.includes('data-do="'+action+'"') || /\bdisabled\b/.test(tag)) continue;
      const dataset = Object.fromEntries([...tag.matchAll(/data-(\w+)="([^"]*)"/g)]
        .map(([,key,value])=>[key,unescapeHTML(value)]));
      if (id!=null && dataset.id!==String(id)) continue;
      if (slow!=null && dataset.slow!==String(slow)) continue;
      events.click({target:{closest:()=>({dataset,parentElement:{classList:{contains:()=>false}}})}});
      return;
    }
    assert.fail('Missing enabled '+action+' '+(id??'')+' on '+state.data.lang+' '+state.page);
  }
  function input(value){
    assert.match(app.innerHTML,/id="answer"/);
    answer.value = value;
    answer.selectionStart = answer.selectionEnd = value.length;
    events.input({target:answer});
  }
  function submit(value){
    if (value!==undefined) input(value);
    events.submit({target:{id:'answerForm'},preventDefault(){}});
  }
  function solve(){
    const {kind,id} = state.q;
    const before = state.profile.attempts;
    if(kind==='type') submit(state.cards[id].item[0]);
    else click('choose',id);
    assert.equal(state.profile.attempts,before+1);
    assert.equal(state.active.feedback.correct,true,state.data.lang+' '+id);
    click('continue');
  }
  return Object.assign(state,{app,toast,spoken,click,input,submit,solve,
    reload:()=>load(storage,audio),
    key:(key,isComposing=false)=>events.keydown({target:document.body,key,isComposing})});
}

function typingTests({courses,typing}){
  for(const [code,course] of Object.entries(courses)){
    assert.equal(course.levels.length,6);
    for(const level of course.levels){
      assert.equal(level.length,6);
      for(const lesson of level){
        assert.ok(lesson.title && lesson.tip && lesson.items.length>=4);
        for(const item of lesson.items){
          assert.ok(item.length>=3 && item.every(text=>text.trim()));
          assert.equal(typing.check(code,item,item[0]),'correct',code+' '+item[0]);
          assert.equal(typing.check(code,item,'?!'),'incorrect');
          if(['ja','ko','zh'].includes(code)){
            for(const reading of item[2].split('/'))
              assert.equal(typing.check(code,item,reading),'reading',code+' '+reading);
          }
        }
      }
    }
  }
  for(const [code,word,answers,errors] of [
    ['ja','し',['shi','si'],['su']],
    ['ja','こんにちは',['konnichiha','konnichiwa'],['konbanwa']],
    ['ja','おばあさん',['obaasan','obāsan'],['obasan']],
    ['ko','ㄹ',['r','l'],['n']],
    ['ko','안녕하세요',['Annyeong haseyo','안녕하세요!'],['안녕']],
    ['zh','马',['ma3','mǎ'],['ma','ma1','mà']],
    ['zh','吗',['ma','ma5'],['ma3']],
    ['zh','你好',['ni3 hao3','ni3hao3','nihao'],['ni2hao4']],
    ['zh','女',['nv3','nü','nǚ'],['nu','nv2']],
    ['es','café',['CAFE\u0301!'],['cafe']],
    ['fr','café',['Café.'],['cafe']],
    ['it','caffè',[' Caffè! '],['caffe','caffé']]
  ]){
    const item=courses[code].levels.flat().flatMap(l=>l.items).find(i=>i[0]===word);
    assert.ok(item,'Missing typing fixture for '+word);
    for(const text of answers) assert.notEqual(typing.check(code,item,text),'incorrect',text);
    for(const text of errors) assert.equal(typing.check(code,item,text),'incorrect',text);
  }
}

function completeCourses(){
  let s=load();
  typingTests(s);
  let total=0,questions=0;
  for(const locale of locales){
    const code=locale.slice(0,2);
    s.click('languages'); s.click('language',code);
    assert.equal(s.course.locale,locale);
    assert.equal(s.profile.seen.length,0);
    const kinds=new Set();
    for(let n=0;n<36;n++){
      const lesson=s.lessons[n];
      if(n && n%6===0) s.click('advance');
      assert.equal(s.profile.level,Math.floor(n/6));
      s.click('open',n);
      for(const [i,item] of lesson.items.entries()){
        assert.equal(s.active.pos,i);
        const id=n+'.'+i;
        s.click('say',id,0);
        const u=s.spoken.at(-1);
        assert.equal(u.lang,locale);
        assert.equal(u.voice.lang,locale);
        assert.equal(u.text,item[3]||item[0]);
        if(i===0){
          s.click('say',id,1);
          assert.ok(s.spoken.at(-1).rate<u.rate);
        }
        s.click('forward');
        total++;
      }
      const quiz=s.active.questions;
      assert.equal(quiz.length,lesson.items.length+(n?2:0));
      assert.equal(new Set(quiz.map(q=>q.id)).size,quiz.length);
      assert.equal(quiz.filter(q=>s.cards[q.id].n===n).length,lesson.items.length);
      for(const q of quiz){
        assert.equal(s.q,q);
        kinds.add(q.kind);
        assert.ok(q.options.includes(q.id));
        assert.ok(q.options.every(id=>s.profile.seen.includes(id)));
        if(q.kind==='listen'){
          const sound=id=>s.cards[id].item[3] || s.cards[id].item[0];
          for(const other of q.options.filter(id=>id!==q.id)){
            assert.notEqual(sound(other),sound(q.id));
            assert.notEqual(s.cards[other].item[2],s.cards[q.id].item[2]);
          }
        }
        for(const col of [0,1]){
          const labels=q.options.map(id=>s.cards[id].item[col]);
          assert.equal(new Set(labels).size,labels.length);
        }
        s.solve();
        questions++;
      }
      assert.ok(s.active.result);
      assert.equal(s.active.hits,quiz.length);
      assert.equal(s.profile.done[n].total,quiz.length);
      s.click('pause');
      assert.equal(s.active,null);
    }
    assert.deepEqual(kinds,new Set(['choice','reverse','type','listen']));
    const count=s.lessons.reduce((sum,l)=>sum+l.items.length,0);
    s=s.reload();
    assert.equal(s.data.lang,code);
    assert.equal(s.profile.level,5);
    assert.equal(s.profile.seen.length,count);
    assert.equal(new Set(s.profile.seen).size,count);
    assert.equal(s.profile.hits,s.profile.attempts);
    assert.equal(s.profile.missed.length,0);
    assert.equal(Object.keys(s.profile.done).length,36);
    s.click('progress'); assert.match(s.app.innerHTML,/36 \/ 36/);
    s.click('practice'); s.click('notebook');
    assert.equal((s.app.innerHTML.match(/data-search=/g)||[]).length,count);
    s.click('learn');
    console.log('PASS',s.course.name,36,'lessons,' ,count,'cards');
  }
  assert.equal(Object.keys(s.data.profiles).length,6);
  assert.equal(s.today,total+questions);
  console.log('PASS 216 lessons,',total,'cards,',questions,'graded questions');
}

function persistence(){
  let s=load();
  s.click('quick'); s.click('close');
  s.click('settings'); s.click('amount',15); s.click('auto','true'); s.click('speed',0.68); s.click('close');
  s.click('levels'); s.click('level',2); s.click('open',12);
  assert.equal(s.spoken.at(-1).rate,0.68);
  s.key('Enter',true); assert.equal(s.active.pos,0);
  s.key('Enter'); s.click('previous'); s.click('forward');
  assert.equal(s.today,1);
  s.key('Escape');
  s=s.reload();
  assert.equal(s.data.goal,15);
  assert.equal(s.profile.level,2);
  s.click('open',12); assert.equal(s.active.pos,1);
  while(!s.active.questions) s.click('forward');
  while(s.q.kind!=='type') s.solve();
  s.input('');
  s.submit(); assert.ok(!s.active.feedback);
  const word=s.cards[s.q.id].item[0];
  s.click('key',[...word][0]);
  assert.equal(s.active.draft,[...word][0]);
  s.input(word);
  const before=JSON.stringify(s.active);
  s=s.reload(); s.click('open',12);
  assert.equal(JSON.stringify(s.active),before);
  assert.ok(s.app.innerHTML.includes('value="'+word+'"'));
  s.submit();
  const attempts=s.profile.attempts;
  s.click('pause'); s=s.reload(); s.click('open',12);
  assert.equal(s.active.feedback.correct,true);
  s.key('Enter');
  assert.equal(s.profile.attempts,attempts);
  while(!s.active.result) s.solve();
  console.log('PASS settings, navigation, reloads, typing drafts and feedback');
}

function practice(){
  let s=load();
  s.click('open',0);
  while(!s.active.questions) s.click('forward');
  while(!s.active.result) s.solve();
  s.click('pause');
  s.click('open',1);
  while(!s.active.questions) s.click('forward');
  s.click('pause');
  s.click('practice'); s.click('mode','mixed'); s.click('length',10); s.click('review');
  const old=JSON.stringify(s.active.questions);
  assert.equal(s.active.questions.length,10);
  assert.equal(new Set(s.active.questions.map(q=>q.id)).size,10);
  const missed=s.q.id;
  s.click('choose',s.q.options.find(id=>id!==missed));
  s.click('continue'); s.click('pause');
  s=s.reload(); s.click('quick');
  assert.equal(JSON.stringify(s.active.questions),old);
  assert.equal(s.active.index,1);
  s.solve(); s.click('end');
  assert.equal(s.active.hits,1);
  assert.equal(s.active.index,2);
  s.click('pause'); s.click('practice'); s.click('source','missed'); s.click('review');
  assert.equal(s.active.questions.length,1);
  assert.equal(s.q.id,missed);
  s.click('skip'); s.click('continue'); s.click('retry');
  s.solve(); assert.equal(s.profile.missed.length,0);
  s.click('pause'); s.click('source','all');
  for(const mode of ['choice','listen','type']){
    s.click('mode',mode); s.click('length',20); s.click('review');
    assert.equal(s.active.questions.length,10);
    assert.ok(s.active.questions.every(q=>q.kind===mode));
    assert.notEqual(JSON.stringify(s.active.questions.map(q=>q.id)),JSON.stringify(JSON.parse(old).map(q=>q.id)));
    if(mode==='listen') s.click('hint');
    if(mode==='type'){
      s.submit('definitely wrong'); assert.equal(s.active.feedback.correct,false);
      s.click('continue');
    }
    while(!s.active.result) s.solve();
    s.click('pause');
  }
  assert.ok(s.profile.runs[1],'Reviewing must preserve a paused lesson');
  s.click('mode','choice'); s.click('review');
  s.click('choose',s.q.id); s.click('pause'); s.click('end');
  assert.match(s.app.innerHTML,/1 of 1/,'An answer paused on feedback must count toward the final score');
  console.log('PASS practice modes, paused reviews, mistakes, retry and early finish');
}

function fallbacks(){
  const s=load(new Map(),false);
  s.click('open',0);s.click('pause');
  assert.match(s.app.innerHTML,/Start lesson/);
  assert.equal(s.profile.seen.length,0);
  s.click('open',0); s.click('say','0.0');
  assert.ok(s.toast.textContent);
  while(!s.active.questions) s.click('forward');
  assert.ok(s.active.questions.every(q=>q.kind!=='listen'));
  while(!s.active.result) s.solve();
  const single=load();
  single.click('open',0); single.click('forward'); single.click('pause'); single.click('quick');
  assert.equal(single.active.questions.length,1);
  assert.equal(single.q.kind,'type');
  single.solve(); single.click('pause'); single.click('open',0);
  assert.equal(single.active.pos,1);
  const ephemeral=load({get(){throw Error('blocked');},set(){throw Error('blocked');}});
  ephemeral.click('open',0); ephemeral.click('forward'); ephemeral.click('pause');
  ephemeral.click('open',0); assert.equal(ephemeral.active.pos,1);
  console.log('PASS unavailable speech and storage');
}

completeCourses();
persistence();
fallbacks();
practice();
