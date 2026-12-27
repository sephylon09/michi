'use strict';
// Consecutive turns alternate between a local speaker and the learner.
const scenes = {
  ja:[
    ['いらっしゃいませ。','コーヒーを一つお願いします。','ホットですか、アイスですか。','アイスでお願いします。'],
    ['どこまでですか。','駅までお願いします。','急いでいますか。','いいえ、大丈夫です。'],
    ['何かお探しですか。','このシャツの青はありますか。','はい。試着しますか。','はい、お願いします。'],
    ['明日、時間ある？','午後なら空いてるよ。','三時はどう？','いいよ。また明日！']
  ],
  ko:[
    ['어서 오세요.','커피 한 잔 주세요.','따뜻한 걸로 드릴까요, 아이스로 드릴까요?','아이스로 주세요.'],
    ['어디까지 가세요?','역까지 가 주세요.','급하세요?','아니요, 괜찮아요.'],
    ['뭐 찾으세요?','이 셔츠 파란색도 있어요?','네. 입어 보시겠어요?','네, 부탁드려요.'],
    ['내일 시간 있어?','오후에 시간 있어.','세 시 어때?','좋아. 내일 봐!']
  ],
  zh:[
    ['欢迎光临。','请给我一杯咖啡。','您要热的还是冰的？','请给我冰的。'],
    ['您去哪儿？','麻烦您去火车站。','您赶时间吗？','不，不着急。'],
    ['您在找什么？','这件衬衫有蓝色的吗？','有。您想试试吗？','好的，谢谢。'],
    ['你明天有空吗？','我下午有空。','三点怎么样？','好啊。明天见！']
  ],
  es:[
    ['¡Bienvenido!','Un café, por favor.','¿Caliente o con hielo?','Con hielo, por favor.'],
    ['¿Adónde va?','A la estación, por favor.','¿Tiene prisa?','No, no hay prisa.'],
    ['¿Busca algo en particular?','¿Tiene esta camisa en azul?','Sí. ¿Quiere probársela?','Sí, por favor.'],
    ['¿Tienes tiempo mañana?','Por la tarde estoy libre.','¿Qué tal a las tres?','Perfecto. ¡Hasta mañana!']
  ],
  fr:[
    ['Bienvenue !','Un café, s’il vous plaît.','Chaud ou glacé ?','Glacé, s’il vous plaît.'],
    ['Où allez-vous ?','À la gare, s’il vous plaît.','Vous êtes pressé ?','Non, j’ai le temps.'],
    ['Vous cherchez quelque chose ?','Vous avez cette chemise en bleu ?','Oui. Vous voulez l’essayer ?','Oui, s’il vous plaît.'],
    ['Tu es libre demain ?','Je suis libre l’après-midi.','Et à trois heures ?','Parfait. À demain !']
  ],
  it:[
    ['Benvenuto!','Un caffè, per favore.','Caldo o freddo?','Freddo, per favore.'],
    ['Dove va?','Alla stazione, per favore.','Ha fretta?','No, non ho fretta.'],
    ['Cerca qualcosa?','Avete questa camicia in blu?','Sì. Vuole provarla?','Sì, grazie.'],
    ['Hai tempo domani?','Sono libero nel pomeriggio.','Che ne dici delle tre?','Perfetto. A domani!']
  ]
};
const meanings=[
 ['Café','Welcome!','One coffee, please.','Hot or cold?','Cold, please.'],
 ['Taxi','Where are you going?','To the station, please.','Are you in a hurry?','No, I have time.'],
 ['Shopping','Are you looking for something?','Do you have this shirt in blue?','Yes. Would you like to try it on?','Yes, please.'],
 ['Making plans','Are you free tomorrow?','I’m free in the afternoon.','How about three?','Sounds good. See you tomorrow!']
];
function conversations(){
 const finished=profile.dialogues||{};
 return `<section class="panel scenes"><h2>Everyday conversations</h2><p>Choose a reply and listen to the whole exchange. Repeat each line aloud.</p><div class="sceneGrid">${meanings.map(([name],i)=>`<button data-do="scene" data-id="${i}"><b>${name}</b><span>${profile.scene?.index===i?'Resume':finished[i]!=null?'Best score '+finished[i]+'/2':'2 replies'} ${icon('arrow',15)}</span></button>`).join('')}</div></section>`;
}
function newTurn(i,step){
 const list=scenes[data.lang];
 return shuffle([i,...shuffle([0,1,2,3].filter(n=>n!==i)).slice(0,2)]).map(n=>list[n][step*2+1]);
}
function showScene(){
 const run=profile.scene;
 const {index:i,step,answers,score}=run;
 const lines=scenes[data.lang][i], en=meanings[i];
 const history=lines.slice(0,Math.min(4,step*2+1)).map((s,n)=>`<div class="line ${n%2?'mine':''}"><button class="listen" data-do="voiceLine" data-id="${n}" aria-label="Listen to line ${n+1}">${icon('sound',16)}</button><div><b lang="${course.locale}">${esc(s)}</b><small>${esc(en[n+1])}</small></div></div>`).join('');
 popup(en[0],`<div class="dialogLines">${history}</div>${step===2?`<h3>${score}/2 correct on the first try</h3><p>Tap a speaker to hear a line again.</p><button class="primary wide" data-do="sceneDone">Finish conversation</button>`:`<p>Say “${esc(en[step*2+2])}”</p>${answers.map((answer,n)=>`<button class="reply" lang="${course.locale}" data-do="reply" data-id="${n}" ${run.tried.includes(n)?'disabled':''}>${esc(answer)}</button>`).join('')}${run.tried.length?'<p role="status">That reply fits another situation. Try again.</p>':''}`}`);
 modal.scrollTop=0;
}
function sceneAction(name,id){
 if(name==='scene'){
   if(profile.scene?.index!==id){
     const old=profile.scene;
     if(old && old.step<2){
       profile.suspended??={};profile.suspended[old.index]=old;
     }
     profile.scene=profile.suspended?.[id]||{index:id,step:0,answers:newTurn(id,0),score:0,tried:[]};
     if(profile.suspended) delete profile.suspended[id];
   }
   save();return showScene();
 }
 const run=profile.scene;
 if(!run)return;
 if(name==='sceneDone'){ delete profile.scene;save();return render(); }
 const lines=scenes[data.lang][run.index];
 if(name==='voiceLine'){
   const text=lines[id];
   if(!synthesis||!window.SpeechSynthesisUtterance)return notify('Audio unavailable on this device.');
   const u=new SpeechSynthesisUtterance(text);
   const v=voice(); if(v)u.voice=v;
   u.lang=course.locale;u.rate=data.rate;
   u.onerror=()=>notify('Check the voices installed on this device.');
   synthesis.speak(u);return;
 }
 if(run.step>1||run.tried.includes(id))return;
 if(run.answers[id]===lines[run.step*2+1]){
   run.score+=Number(!run.tried.length);run.step++;run.tried=[];
   if(run.step<2)run.answers=newTurn(run.index,run.step);
   else{
     profile.dialogues??={};
     profile.dialogues[run.index]=Math.max(run.score,profile.dialogues[run.index]||0);
   }
 }else run.tried.push(id);
 save();render();showScene();
}
