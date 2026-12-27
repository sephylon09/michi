'use strict';
// English gloss first. Each story has an opening, two actions and two outcomes.
// Each route asks one shared question and one about its own ending.
const tales=[
  {
    id:'train',title:'The last train',level:'Beginner',teaser:'One ticket, two ways across town.',
    lines:[
      ['It is ten at night. The last train has already left.','I take a taxi.','I call a friend.','The driver takes me to a hotel by the sea.','My friend comes by car. We go to my friend’s home.'],
      ['夜の十時です。終電はもう出ました。','タクシーに乗ります。','友達に電話します。','運転手さんが海辺のホテルまで送ってくれます。','友達が車で来ます。一緒に彼女の家へ行きます。'],
      ['밤 열 시예요. 막차는 벌써 떠났어요.','택시를 타요.','친구에게 전화해요.','기사님이 바닷가 호텔까지 데려다주세요.','친구가 차를 타고 와요. 같이 그 친구 집에 가요.'],
      ['晚上十点了。末班车已经开走了。','我坐出租车。','我给朋友打电话。','司机送我去海边的酒店。','朋友开车来了。我们一起去她家。'],
      ['Son las diez de la noche. El último tren ya ha salido.','Tomo un taxi.','Llamo a una amiga.','El conductor me lleva a un hotel junto al mar.','Mi amiga viene en coche. Vamos a su casa.'],
      ["Il est dix heures du soir. Le dernier train est déjà parti.",'Je prends un taxi.',"J'appelle une amie.","Le chauffeur m'emmène dans un hôtel au bord de la mer.",'Mon amie arrive en voiture. Nous allons chez elle.'],
      ["Sono le dieci di sera. L'ultimo treno è già partito.",'Prendo un taxi.',"Chiamo un'amica.",'Il tassista mi porta in un albergo vicino al mare.','La mia amica arriva in macchina. Andiamo a casa sua.']
    ],
    checks:[
      ['Why is the traveler still at the station?','The last train has gone.','The station is closed.','The train is late.'],
      ['Where is the hotel?','By the sea','Near the airport','In the mountains'],
      ['Where do the friends go?','To the friend’s home','To a cinema','To the station café']
    ]
  },
  {
    id:'cat',title:'A red collar',level:'Beginner',teaser:'Find a little cat before the rain starts.',
    lines:[
      ['A white cat is missing. It has a red collar.','I look in the garden.','I ask at the bakery.','There is a white cat under the tree. Its collar is blue.','The baker points to a basket. A white cat with a red collar is asleep inside.'],
      ['白い猫がいなくなりました。赤い首輪をしています。','庭を探します。','パン屋で聞きます。','木の下に白い猫がいます。首輪は青いです。','パン屋さんがかごを指さします。中で赤い首輪をした白い猫が寝ています。'],
      ['하얀 고양이가 사라졌어요. 빨간 목걸이를 하고 있어요.','정원을 찾아봐요.','빵집에서 물어봐요.','나무 아래에 하얀 고양이가 있어요. 목걸이는 파란색이에요.','제빵사가 바구니를 가리켜요. 안에서 빨간 목걸이를 한 하얀 고양이가 자고 있어요.'],
      ['一只白猫不见了。它戴着红色的项圈。','我去花园找。','我去面包店问问。','树下有一只白猫。它的项圈是蓝色的。','面包师指着一个篮子。一只戴着红项圈的白猫正在里面睡觉。'],
      ['Se ha perdido un gato blanco. Lleva un collar rojo.','Busco en el jardín.','Pregunto en la panadería.','Hay un gato blanco debajo del árbol. Su collar es azul.','El panadero señala una cesta. Dentro duerme un gato blanco con un collar rojo.'],
      ["Un chat blanc a disparu. Il porte un collier rouge.",'Je cherche dans le jardin.','Je me renseigne à la boulangerie.',"Il y a un chat blanc sous l'arbre. Son collier est bleu.","Le boulanger montre un panier. Un chat blanc avec un collier rouge dort dedans."],
      ['È scomparso un gatto bianco. Ha un collare rosso.','Cerco in giardino.','Chiedo in panetteria.',"C'è un gatto bianco sotto l'albero. Il suo collare è blu.",'Il fornaio indica un cesto. Dentro dorme un gatto bianco con un collare rosso.']
    ],
    checks:[
      ['What does the missing cat wear?','A red collar','A blue collar','A red hat'],
      ['What tells you this might be the wrong cat?','The collar is blue.','The fur is black.','There is no collar.'],
      ['Where is the sleeping cat?','In a basket','On a chair','Under a tree']
    ]
  },
  {
    id:'market',title:'A birthday surprise',level:'Intermediate',teaser:'Shop for a gift with only fifteen minutes to spare.',
    lines:[
      ['Tomorrow is my sister’s birthday. The market closes in fifteen minutes, so I have to hurry.','I buy yellow flowers.','I choose a small cake.','Because it is raining, the seller wraps the flowers in paper and lends me an umbrella.','The seller gives me two candles and asks me to put the cake in the fridge.'],
      ['明日は妹の誕生日です。あと十五分で市場が閉まるので、急がなければなりません。','黄色い花を買います。','小さいケーキを選びます。','雨が降っているので、店員さんが花を紙で包んで、傘を貸してくれます。','店員さんがろうそくを二本くれて、ケーキを冷蔵庫に入れるように言います。'],
      ['내일은 여동생의 생일이에요. 십오 분 후에 시장이 문을 닫으니까 서둘러야 해요.','노란 꽃을 사요.','작은 케이크를 골라요.','비가 와서 가게 주인이 꽃을 종이로 싸 주고 우산을 빌려줘요.','가게 주인이 초 두 개를 주면서 케이크를 냉장고에 넣으라고 해요.'],
      ['明天是妹妹的生日。市场还有十五分钟就关门了，所以我得抓紧时间。','我买黄色的花。','我选一个小蛋糕。','因为在下雨，店主用纸把花包起来，还借给我一把伞。','店主给我两根蜡烛，嘱咐我把蛋糕放进冰箱。'],
      ['Mañana es el cumpleaños de mi hermana. El mercado cierra en quince minutos, así que tengo que darme prisa.','Compro flores amarillas.','Elijo una tarta pequeña.','Como está lloviendo, el vendedor envuelve las flores en papel y me presta un paraguas.','El vendedor me da dos velas y me pide que guarde la tarta en la nevera.'],
      ["Demain, c'est l'anniversaire de ma sœur. Le marché ferme dans quinze minutes, alors je dois me dépêcher.","J'achète des fleurs jaunes.",'Je choisis un petit gâteau.',"Comme il pleut, le vendeur enveloppe les fleurs dans du papier et me prête un parapluie.","Le vendeur me donne deux bougies et me demande de mettre le gâteau au réfrigérateur."],
      ['Domani è il compleanno di mia sorella. Il mercato chiude tra quindici minuti, quindi devo sbrigarmi.','Compro dei fiori gialli.','Scelgo una torta piccola.',"Dato che piove, il venditore avvolge i fiori nella carta e mi presta un ombrello.",'Il venditore mi dà due candeline e mi chiede di mettere la torta in frigorifero.']
    ],
    checks:[
      ['Why is the shopper in a hurry?','The market closes in 15 minutes.','The party starts in 15 minutes.','The train leaves in 50 minutes.'],
      ['What does the seller lend the shopper?','An umbrella','A basket','A raincoat'],
      ['What should the shopper do at home?','Keep the cake cold.','Light the candles.','Wrap the gift in paper.']
    ]
  }
];

// A rule, three complete examples with a blank, the missing fragment, then two distractors.
const grammar={
  ja:[
    ['Particles for places','Use で where an action happens. Use に for a destination or the location of something that exists.',
      ['図書館＿本を読みます。','I read books at the library.','で','を','に'],
      ['駅＿行きます。','I go to the station.','に','で','が'],
      ['庭＿猫がいます。','There is a cat in the garden.','に','で','を']],
    ['Connecting nouns','Put the owner first and use の before the thing they own. と links nouns as “and”.',
      ['これは先生＿本です。','This is the teacher’s book.','の','を','へ'],
      ['パン＿スープをください。','Bread and soup, please.','と','で','が'],
      ['友達＿家へ行きます。','I go to my friend’s house.','の','を','で']],
    ['Polite past','Replace ます with ました for a completed action, or ませんでした for its negative.',
      ['昨日、映画を見＿。','I watched a film yesterday.','ました','ます','ません'],
      ['昨夜はお茶を飲み＿。','I did not drink tea last night.','ませんでした','ました','ません'],
      ['今朝、七時に起き＿。','I got up at seven this morning.','ました','ます','ませんでした']],
    ['Describing nouns','An い adjective attaches directly to the noun. A な adjective needs な before the noun.',
      ['静か＿町です。','It is a quiet town.','な','い','に'],
      ['新し＿車です。','It is a new car.','い','な','の'],
      ['便利＿駅です。','It is a convenient station.','な','い','に']]
  ],
  ko:[
    ['Mark the object','Use 을 after a final consonant and 를 after a vowel to mark the object of a verb.',
      ['책＿ 읽어요.','I read a book.','을','를','에'],
      ['커피＿ 마셔요.','I drink coffee.','를','을','에'],
      ['밥＿ 먹어요.','I eat rice.','을','를','에서']],
    ['Mark the topic','Use 은 after a final consonant and 는 after a vowel to mark what the sentence is about.',
      ['저＿ 학생이에요.','I am a student.','는','은','을'],
      ['오늘＿ 바빠요.','Today I am busy.','은','는','를'],
      ['친구＿ 집에 있어요.','My friend is at home.','는','은','을']],
    ['Where things happen','Use 에 for a destination or where someone is. Use 에서 where an activity happens.',
      ['학교＿ 가요.','I go to school.','에','에서','가'],
      ['카페＿ 공부해요.','I study at a café.','에서','에','가'],
      ['방＿ 있어요.','I am in the room.','에','에서','이']],
    ['Polite descriptions','Use 이에요 after a final consonant and 예요 after a vowel to say what something is.',
      ['이건 책＿.','This is a book.','이에요','예요','를'],
      ['저는 의사＿.','I am a doctor.','예요','이에요','가'],
      ['여기는 도서관＿.','This is the library.','이에요','예요','을']]
  ],
  zh:[
    ['Measure words','Place a measure word between the number and the noun. Use 本 for books, 杯 for cups and 张 for sheets.',
      ['我有三＿书。','I have three books.','本','杯','张'],
      ['请给我两＿茶。','Two cups of tea, please.','杯','本','张'],
      ['桌上有一＿纸。','There is a sheet of paper on the table.','张','杯','本']],
    ['Making negatives','Use 没 for the absence of something or a past action that did not happen. Use 不 for a habit or preference.',
      ['我＿有车。','I do not have a car.','没','不','吗'],
      ['他＿喜欢咖啡。','He does not like coffee.','不','吗','了'],
      ['她昨天＿去学校。','She did not go to school yesterday.','没','吗','了']],
    ['Making questions','Use 吗 at the end of a yes-or-no question. Words like 谁 and 哪儿 replace the missing information.',
      ['你喜欢茶＿？','Do you like tea?','吗','谁','哪儿'],
      ['他是＿？','Who is he?','谁','吗','了'],
      ['你住在＿？','Where do you live?','哪儿','谁','吗']],
    ['Time and aspect','Use 正在 for a current action, 过 for experience and 了 for a completed event.',
      ['我＿看书。','I am reading right now.','正在','过','的'],
      ['我从来没去＿北京。','I have never been to Beijing.','过','正在','吗'],
      ['昨天我买＿两张票。','I bought two tickets yesterday.','了','吗','正在']]
  ],
  es:[
    ['Choosing the article','Match the definite article to the gender and number of the noun. Use el or la for one, los or las for more.',
      ['＿ mesa es nueva.','The table is new.','La','El','Las'],
      ['Me gustan ＿ libros.','I like the books.','los','las','el'],
      ['¿Dónde están ＿ llaves?','Where are the keys?','las','los','la']],
    ['Ser or estar','Use ser for identity or origin. Use estar for location or a temporary state.',
      ['Yo ＿ de Chile.','I am from Chile.','soy','estoy','es'],
      ['La tienda ＿ aquí.','The shop is here.','está','es','estoy'],
      ['Nosotros ＿ cansados.','We are tired.','estamos','somos','están']],
    ['Present tense','For regular verbs ending in -ar, use -o for yo, -as for tú and -amos for nosotros.',
      ['Yo habl＿ español.','I speak Spanish.','o','as','amos'],
      ['Tú compr＿ fruta.','You buy fruit.','as','o','amos'],
      ['Nosotros cant＿.','We sing.','amos','o','as']],
    ['Plans with ir','Use a form of ir, then a and an infinitive to talk about what someone is going to do.',
      ['Yo ＿ a viajar.','I am going to travel.','voy','vas','vamos'],
      ['¿Tú vas ＿ salir?','Are you going to go out?','a','de','en'],
      ['Ellos van a ＿.','They are going to eat.','comer','comen','como']]
  ],
  fr:[
    ['Choosing the article','Use le or la for a single noun and les for plural nouns. Before a vowel sound, the singular article often becomes l’.',
      ['＿ maison est ici.','The house is here.','La','Le','Les'],
      ['Je vois ＿ oiseaux.','I see the birds.','les','la','le'],
      ['＿ami de Luc arrive.','Luc’s friend arrives.',"L'","Le ","Les "]],
    ['Être in the present','Match the form of être to the subject. Je suis, tu es, nous sommes.',
      ['Je ＿ ici.','I am here.','suis','es','sommes'],
      ['Tu ＿ prêt.','You are ready.','es','suis','sommes'],
      ['Nous ＿ en ville.','We are in town.','sommes','suis','es']],
    ['Making negatives','Surround the verb with ne and pas. Before a vowel, ne becomes n’.',
      ['Je ＿ parle pas italien.','I do not speak Italian.','ne','pas','de'],
      ['Il ne travaille ＿.','He does not work.','pas','ne','de'],
      ['Elle ＿aime pas le thé.','She does not like tea.',"n'","ne ","pas "]],
    ['À for places','Use au for à + le and aux for à + les. Keep à la for a feminine singular noun beginning with a consonant.',
      ['Je vais ＿ marché.','I go to the market.','au','aux','à la'],
      ['Nous allons ＿ plage.','We go to the beach.','à la','au','aux'],
      ['Elle va ＿ États-Unis.','She goes to the United States.','aux','à la','au']]
  ],
  it:[
    ['Choosing the article','In the singular, use il for most masculine nouns starting with consonants, lo before z or s plus a consonant and la for feminine nouns starting with a consonant.',
      ['＿ libro è qui.','The book is here.','Il','Lo','La'],
      ['＿ zaino è rosso.','The backpack is red.','Lo','Il','La'],
      ['＿ porta è aperta.','The door is open.','La','Lo','Il']],
    ['Essere in the present','Match essere to the subject. Io sono, tu sei, noi siamo.',
      ['Io ＿ a casa.','I am at home.','sono','sei','siamo'],
      ['Tu ＿ gentile.','You are kind.','sei','sono','siamo'],
      ['Noi ＿ pronti.','We are ready.','siamo','sei','sono']],
    ['Present tense','For regular verbs ending in -are, use -o for io, -i for tu and -iamo for noi.',
      ['Io parl＿ italiano.','I speak Italian.','o','i','iamo'],
      ['Tu compr＿ il pane.','You buy the bread.','i','iamo','o'],
      ['Noi cant＿.','We sing.','iamo','o','i']],
    ['A or in','Use a with city names, in with most countries and regions.',
      ['Abito ＿ Roma.','I live in Rome.','a','in','da'],
      ['Vado ＿ Italia.','I am going to Italy.','in','a','di'],
      ['Vivo ＿ Toscana.','I live in Tuscany.','in','a','di']]
  ]
};

function expeditionList(type){
  const stories=type==='stories';
  const entries=stories?tales.map(t=>[t.id,t.title,t.teaser,t.level]):grammar[data.lang].map(([title,tip],i)=>['g'+i,title,tip,'Pattern '+(i+1)]);
  return `<p class="fieldCaption">${stories?'Make a choice that changes the ending. Read or listen, then check what you understood.':'Complete three sentences with each pattern. A hint is available if you get stuck.'}</p>
    <div class="fieldGrid adventures">${entries.map(([id,title,blurb,kicker])=>{
      const pending=profile.trails?.[id], best=profile.badges?.[id];
      return `<button class="fieldTile" data-do="fieldLaunch" data-id="${id}">
        <span class="fieldMeta">${esc(kicker)} · ${best?stories?best.ends.length+'/2 endings':'Best '+best.best+'/3':stories?'2 endings':'3 questions'}</span>
        <strong>${esc(title)}</strong><span>${esc(blurb)}</span><b>${pending?'Resume':best?'Try again':'Start'} ${icon('arrow',16)}</b></button>`;
    }).join('')}</div>`;
}
const isStory=id=>!id.startsWith('g');
function expeditionData(id){
  const run=profile.trails[id];
  if(isStory(id)){
    const tale=tales.find(t=>t.id===id);
    return {run,title:tale.title,stories:true,lines:tale.lines[languageOrder.indexOf(data.lang)+1],gloss:tale.lines[0],
      task:tale.checks[run.branch||0],total:2};
  }
  const [title,rule,...tasks]=grammar[data.lang][+id.slice(1)];
  const [sentence,translation,...options]=tasks[run.step];
  return {run,title,rule,translation,task:[sentence,...options],total:tasks.length};
}
function expeditionPage(id){
  const {run,title,stories,lines,gloss,rule,translation,task,total}=expeditionData(id);
  const tip=stories?'See English':'See the rule', label=stories?'Stories':'Grammar';
  const answered=run.correct, done=answered&&run.step===total-1;
  const passage=stories?[0,...(run.branch?[run.branch,run.branch+2]:[])].map(i=>`
    <div class="storyLine ${i===run.branch?'learnerLine':''}">
      <button class="listen" data-do="fieldHear" data-id="${i}" aria-label="Listen to line">${icon('sound',20)}</button>
      <div><span lang="${course.locale}">${esc(lines[i])}</span>${run.hint||done||i===0&&run.branch?`<small>${esc(gloss[i])}</small>`:''}</div>
    </div>`).join(''):`<p>${esc(translation)}</p>`;
  const heading=stories?task[0]:answered?task[0].replace('＿',task[1]):task[0].replace('＿',' ___ ');
  const choices=run.order.map(i=>`<button class="choice ${answered&&i===1?'right':run.tried.includes(i)?'wrong':''}"
    lang="${stories?'en':course.locale}" data-do="fieldAnswer" data-id="${i}" ${(answered||run.tried.includes(i))?'disabled':''}>${esc(task[i])}</button>`).join('');
  const resolved=done?`<div class="trailFinish" role="status"><b>${run.score} / ${total} correct without help</b>
    <p>${stories?'Try the other choice to see how the story changes.':'Try the pattern in your own sentence.'}</p>
    <button class="primary" data-do="fieldFinish">Finish ${stories?'story':'practice'} ${icon('check')}</button></div>`:
    stories?`<h3>What will you do?</h3><div class="trailChoices">${[1,2].map(i=>`<button class="choice" data-do="fieldRoute" lang="${course.locale}" data-id="${i}">${esc(lines[i])}${run.hint?'<small lang="en">'+esc(gloss[i])+'</small>':''}</button>`).join('')}</div>
      ${!run.hint?'<button class="flat" data-do="fieldHint">Translate choices</button>':''}`:
      '<button class="primary wide" data-do="fieldNext">Next sentence '+icon('arrow')+'</button>';
  return `<div class="trailPage">
    <div class="between">${fieldBack(label)}<span>${run.step+1} / ${total}</span></div>${bar(run.step+Number(answered),total)}
    <section class="panel"><div class="label">${stories?'Read & choose':'Fill the gap'}</div><h1>${esc(title)}</h1>
      <div class="passage">${passage}</div>
      <h2 lang="${stories?'en':course.locale}">${esc(heading)}</h2>
      <div class="trailChoices">${choices}</div>
      ${(!stories&&(run.hint||answered||run.tried.length))?`<p class="rule">${esc(rule)}</p>`:''}
      ${answered?resolved:`${run.tried.length?'<p class="retryLine" role="status">Try another answer. You can still finish.</p>':''}
      ${!run.hint?'<button class="flat" data-do="fieldHint">'+icon('hint',16)+' '+tip+'</button>':''}`}
    </section></div>`;
}
function expeditionAction(name,id){
  function resetTurn(r){
    r.tried=[];r.hint=false;r.correct=false;r.order=shuffle([1,2,3]);
  }
  if(name==='fieldLaunch'){
    chapter=id;
    profile.trails??={};
    if(!profile.trails[id]){
      const run=profile.trails[id]={step:0,score:0};
      resetTurn(run);
    }
  }else{
    const {run,stories,lines,total}=expeditionData(chapter);
    if(name==='fieldHear'&&stories){
      if(!synthesis||!window.SpeechSynthesisUtterance) return notify('Audio unavailable on this device.');
      const utterance=new SpeechSynthesisUtterance(lines[+id]);
      utterance.lang=course.locale;utterance.rate=data.rate;
      const v=voice();if(v)utterance.voice=v;
      utterance.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))notify('Enable a voice for this language.');};
      return synthesis.speak(utterance);
    }
    if(name==='fieldHint')run.hint=true;
    if(name==='fieldAnswer'&&!run.correct&&!run.tried.includes(+id)){
      if(+id===1){
        run.correct=true;run.score+=Number(!run.tried.length&&!run.hint);earn();
        if(run.step+1===total){
          profile.badges??={};
          const badge=profile.badges[chapter]??={best:0,ends:[]};
          badge.best=Math.max(badge.best,run.score);
          if(stories&&!badge.ends.includes(run.branch))badge.ends.push(run.branch);
        }
      }else run.tried.push(+id);
    }
    if(run.correct){
      if(name==='fieldFinish'&&run.step+1===total){delete profile.trails[chapter];chapter='';}
      if((name==='fieldNext'||name==='fieldRoute')&&run.step+1<total){
        if(stories) run.branch=+id;
        run.step++;resetTurn(run);
      }
    }
  }
  save();render(['fieldLaunch','fieldFinish','fieldRoute','fieldNext'].includes(name));
}
