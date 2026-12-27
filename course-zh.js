(() => {
  const lesson = (kind, title, tip, items) => ({ kind, title, tip, items });

  window.courses.zh = {
    name: 'Mandarin', native: '中文', locale: 'zh-CN',
    levels: [
      // Beginner 1
      [
        lesson('sounds', 'Four tones and a fifth', 'Pinyin spells Mandarin sounds in Latin letters. Trace each pitch with your finger, then say the last ma lightly.', [
          ['妈', 'Mother · high and level', 'mā'],
          ['麻', 'Hemp · rising', 'má'],
          ['马', 'Horse · low, then rising', 'mǎ'],
          ['骂', 'To scold · falling', 'mà'],
          ['吗', 'Question particle · light', 'ma']
        ]),
        lesson('sounds', 'Vowels in pinyin', 'Listen to the vowel after each initial consonant. For ü, hold the tongue position of ee and round your lips.', [
          ['八', 'Eight · a', 'bā'],
          ['波', 'Wave · o', 'bō'],
          ['喝', 'To drink · e', 'hē'],
          ['米', 'Rice grains · i', 'mǐ'],
          ['路', 'Road · u', 'lù'],
          ['女', 'Female · ü', 'nǚ']
        ]),
        lesson('sounds', 'Puffs of air', 'Hold a hand in front of your mouth. In each pair, p, t and k should release more air than b, d and g.', [
          ['包', 'Bag', 'bāo'],
          ['抛', 'To toss', 'pāo'],
          ['到', 'To arrive', 'dào'],
          ['套', 'A set', 'tào'],
          ['搞', 'To do', 'gǎo'],
          ['烤', 'To roast', 'kǎo']
        ]),
        lesson('sounds', 'Tongue position', 'Keep your tongue tip near your lower teeth for j, q and x. Raise it slightly back for zh, ch and sh.', [
          ['鸡', 'Chicken', 'jī'],
          ['七', 'Seven', 'qī'],
          ['西', 'West', 'xī'],
          ['纸', 'Paper', 'zhǐ'],
          ['吃', 'To eat', 'chī'],
          ['十', 'Ten', 'shí']
        ]),
        lesson('letters', 'First characters', 'Write each character in an imaginary square. Work from top to bottom, and close the bottom of 口 last.', [
          ['一', 'One', 'yī'],
          ['二', 'Two', 'èr'],
          ['三', 'Three', 'sān'],
          ['人', 'Person', 'rén'],
          ['口', 'Mouth', 'kǒu'],
          ['山', 'Mountain', 'shān'],
          ['木', 'Wood', 'mù']
        ]),
        lesson('typing', 'Type with pinyin', 'With a Simplified Chinese pinyin keyboard, type the sounds without tone marks and choose the matching characters. Try shanshui for 山水.', [
          ['山水', 'Mountains and water', 'shānshuǐ'],
          ['人口', 'Population', 'rénkǒu'],
          ['木马', 'Wooden horse', 'mùmǎ'],
          ['马路', 'Street', 'mǎlù'],
          ['出口', 'Exit', 'chūkǒu']
        ])
      ],
      // Beginner 2
      [
        lesson('phrases', 'A friendly hello', 'In 你好 the first of two third tones sounds like a rising second tone. The pinyin keeps the original tone marks.', [
          ['你好', 'Hello', 'nǐ hǎo'],
          ['早上好', 'Good morning', 'zǎoshang hǎo'],
          ['谢谢', 'Thank you', 'xièxie'],
          ['不客气', 'You’re welcome', 'bú kèqi'],
          ['对不起', 'I’m sorry', 'duìbuqǐ'],
          ['没关系', 'It’s all right', 'méi guānxi'],
          ['再见', 'Goodbye', 'zàijiàn']
        ]),
        lesson('words', 'People around you', 'Add 们 after a personal pronoun to make it plural. Listen for the light second syllables in the family words.', [
          ['我', 'I or me', 'wǒ'],
          ['你', 'You · singular', 'nǐ'],
          ['我们', 'We or us', 'wǒmen'],
          ['你们', 'You · plural', 'nǐmen'],
          ['爸爸', 'Dad', 'bàba'],
          ['妈妈', 'Mom', 'māma'],
          ['朋友', 'Friend', 'péngyou'],
          ['老师', 'Teacher', 'lǎoshī']
        ]),
        lesson('words', 'Count to twenty', 'Put a digit after 十 for eleven to nineteen. Put a digit before 十 for multiples of ten.', [
          ['零', 'Zero', 'líng'],
          ['四', 'Four', 'sì'],
          ['五', 'Five', 'wǔ'],
          ['六', 'Six', 'liù'],
          ['九', 'Nine', 'jiǔ'],
          ['十一', 'Eleven', 'shíyī'],
          ['十五', 'Fifteen', 'shíwǔ'],
          ['二十', 'Twenty', 'èrshí']
        ]),
        lesson('words', 'At the table', 'Try pairing each food with 吃 and each drink with 喝. 水果 contains 水 but means fruit.', [
          ['水', 'Water', 'shuǐ'],
          ['茶', 'Tea', 'chá'],
          ['咖啡', 'Coffee', 'kāfēi'],
          ['牛奶', 'Milk', 'niúnǎi'],
          ['米饭', 'Cooked rice', 'mǐfàn'],
          ['面条', 'Noodles', 'miàntiáo'],
          ['水果', 'Fruit', 'shuǐguǒ']
        ]),
        lesson('words', 'Days and times', 'The final 天 in these first three words means day. Say the day first and the part of the day second.', [
          ['昨天', 'Yesterday', 'zuótiān'],
          ['今天', 'Today', 'jīntiān'],
          ['明天', 'Tomorrow', 'míngtiān'],
          ['上午', 'Morning · before noon', 'shàngwǔ'],
          ['中午', 'Noon', 'zhōngwǔ'],
          ['下午', 'Afternoon', 'xiàwǔ'],
          ['晚上', 'Evening', 'wǎnshang']
        ]),
        lesson('typing', 'Type a greeting', 'Type the whole phrase together so the keyboard can use context. For example, type ming tian jian without the spaces.', [
          ['大家好', 'Hello, everyone', 'dàjiā hǎo'],
          ['老师好', 'Hello, teacher', 'lǎoshī hǎo'],
          ['晚上好', 'Good evening', 'wǎnshang hǎo'],
          ['谢谢你', 'Thank you · addressed to you', 'xièxie nǐ'],
          ['明天见', 'See you tomorrow', 'míngtiān jiàn']
        ])
      ],
      // Beginner 3
      [
        lesson('phrases', 'Introduce yourself', 'Use 叫 before your name and 是 before a role. Replace 小林 with your own name as you speak.', [
          ['你叫什么名字？', 'What’s your name?', 'nǐ jiào shénme míngzi'],
          ['我叫小林。', 'My name is Xiaolin.', 'wǒ jiào Xiǎolín'],
          ['我是学生。', 'I’m a student.', 'wǒ shì xuésheng'],
          ['我来自新加坡。', 'I’m from Singapore.', 'wǒ láizì Xīnjiāpō'],
          ['很高兴认识你。', 'Nice to meet you.', 'hěn gāoxìng rènshi nǐ']
        ]),
        lesson('grammar', 'Ask with 吗', 'Add 吗 to a statement to turn it into a yes-or-no question. Repeat the verb to give a short answer.', [
          ['你是老师吗？', 'Are you a teacher?', 'nǐ shì lǎoshī ma'],
          ['我是。', 'Yes, I am.', 'wǒ shì'],
          ['我不是。', 'No, I’m not.', 'wǒ bú shì'],
          ['你喝茶吗？', 'Do you drink tea?', 'nǐ hē chá ma'],
          ['我不喝茶。', 'I don’t drink tea.', 'wǒ bù hē chá']
        ]),
        lesson('grammar', 'Count everyday things', 'Put a measure word between the number and noun. Use 两 for two before most measure words, and listen for how 一 changes tone.', [
          ['一杯水', 'A glass of water', 'yì bēi shuǐ'],
          ['两杯茶', 'Two cups of tea', 'liǎng bēi chá'],
          ['一碗面条', 'A bowl of noodles', 'yì wǎn miàntiáo'],
          ['三个苹果', 'Three apples', 'sān ge píngguǒ'],
          ['两本书', 'Two books', 'liǎng běn shū'],
          ['一张票', 'One ticket', 'yì zhāng piào']
        ]),
        lesson('phrases', 'Order at a café', 'Use 我想要 to say what you would like. Say 不 as bú before a fourth tone, as in 不要.', [
          ['请给我菜单。', 'Please give me the menu.', 'qǐng gěi wǒ càidān'],
          ['我想要一杯咖啡。', 'I’d like a coffee.', 'wǒ xiǎng yào yì bēi kāfēi'],
          ['不要糖。', 'No sugar, please.', 'bú yào táng'],
          ['可以打包吗？', 'Can I get it to go?', 'kěyǐ dǎbāo ma'],
          ['多少钱？', 'How much is it?', 'duōshao qián'],
          ['请买单。', 'The bill, please.', 'qǐng mǎidān']
        ]),
        lesson('phrases', 'Where is it?', 'Use 在 before a location. To ask where something is, keep the same order and replace the location with 哪里.', [
          ['你在哪里？', 'Where are you?', 'nǐ zài nǎli'],
          ['我在家。', 'I’m at home.', 'wǒ zài jiā'],
          ['洗手间在哪里？', 'Where’s the restroom?', 'xǐshǒujiān zài nǎli'],
          ['在那边。', 'It’s over there.', 'zài nàbian'],
          ['就在左边。', 'It’s just on the left.', 'jiù zài zuǒbian']
        ]),
        lesson('typing', 'Make a plan', 'Type the time before the action. Use 点 for o’clock and 半 for half past.', [
          ['现在几点？', 'What time is it now?', 'xiànzài jǐ diǎn'],
          ['下午两点。', 'Two in the afternoon.', 'xiàwǔ liǎng diǎn'],
          ['三点半见。', 'See you at half past three.', 'sān diǎn bàn jiàn'],
          ['明天有空吗？', 'Are you free tomorrow?', 'míngtiān yǒu kòng ma'],
          ['我们一起吃饭吧。', 'Let’s eat together.', 'wǒmen yìqǐ chīfàn ba']
        ])
      ],
      // Intermediate 1
      [
        lesson('grammar', 'Whose things?', 'Place 的 after the owner and before the thing owned. You can leave the thing out when both speakers know what it is.', [
          ['这是谁的包？', 'Whose bag is this?', 'zhè shì shéi de bāo'],
          ['这是我的。', 'This is mine.', 'zhè shì wǒ de'],
          ['那是你的手机吗？', 'Is that your phone?', 'nà shì nǐ de shǒujī ma'],
          ['我的手机在桌上。', 'My phone is on the table.', 'wǒ de shǒujī zài zhuō shang'],
          ['我找不到我的钥匙。', 'I can’t find my keys.', 'wǒ zhǎo bu dào wǒ de yàoshi']
        ]),
        lesson('phrases', 'A train journey', 'Ask how to go with 怎么走. Use 从 for the starting point and 到 for the destination.', [
          ['请问，车站怎么走？', 'Excuse me, how do I get to the station?', 'qǐngwèn chēzhàn zěnme zǒu'],
          ['一直往前走。', 'Go straight ahead.', 'yìzhí wǎng qián zǒu'],
          ['在路口右转。', 'Turn right at the intersection.', 'zài lùkǒu yòu zhuǎn'],
          ['从这里到机场要多久？', 'How long from here to the airport?', 'cóng zhèli dào jīchǎng yào duōjiǔ'],
          ['我在哪一站下车？', 'Which stop do I get off at?', 'wǒ zài nǎ yí zhàn xià chē']
        ]),
        lesson('grammar', 'What’s happening?', 'Place 在 or 正在 before a verb for an action in progress. Add 呢 at the end for a conversational tone.', [
          ['你在做什么？', 'What are you doing?', 'nǐ zài zuò shénme'],
          ['我在学中文。', 'I’m learning Chinese.', 'wǒ zài xué Zhōngwén'],
          ['妈妈正在做饭。', 'Mom is cooking right now.', 'māma zhèngzài zuòfàn'],
          ['孩子在睡觉呢。', 'The child is sleeping.', 'háizi zài shuìjiào ne'],
          ['外面在下雨。', 'It’s raining outside.', 'wàimian zài xiàyǔ']
        ]),
        lesson('grammar', 'Can and may', 'Use 会 for a learned skill, 能 for what circumstances allow, and 可以 to ask permission.', [
          ['你会游泳吗？', 'Can you swim?', 'nǐ huì yóuyǒng ma'],
          ['我会说一点中文。', 'I can speak a little Chinese.', 'wǒ huì shuō yìdiǎn Zhōngwén'],
          ['我今天不能来。', 'I can’t come today.', 'wǒ jīntiān bù néng lái'],
          ['这里可以拍照吗？', 'May I take photos here?', 'zhèli kěyǐ pāizhào ma'],
          ['我能帮你吗？', 'Can I help you?', 'wǒ néng bāng nǐ ma']
        ]),
        lesson('phrases', 'Keep talking', 'Use 请 to soften a request. Put 一遍 after the verb to ask for one complete repetition.', [
          ['我听不懂。', 'I can’t understand what I hear.', 'wǒ tīng bu dǒng'],
          ['请再说一遍。', 'Please say that again.', 'qǐng zài shuō yí biàn'],
          ['请说慢一点。', 'Please speak a little slower.', 'qǐng shuō màn yìdiǎn'],
          ['这个词是什么意思？', 'What does this word mean?', 'zhège cí shì shénme yìsi'],
          ['这个字怎么写？', 'How do you write this character?', 'zhège zì zěnme xiě']
        ]),
        lesson('typing', 'A change of plans', 'Try committing one phrase at a time. For 迟到, check that the keyboard has selected chí rather than chī.', [
          ['你到哪儿了？', 'How far along are you?', 'nǐ dào nǎr le'],
          ['我还在地铁上。', 'I’m still on the subway.', 'wǒ hái zài dìtiě shang'],
          ['我可能会迟到。', 'I might be late.', 'wǒ kěnéng huì chídào'],
          ['请等我十分钟。', 'Please wait ten minutes for me.', 'qǐng děng wǒ shí fēnzhōng'],
          ['没事，慢慢来。', 'No worries, take your time.', 'méi shì mànmàn lái']
        ])
      ],
      // Intermediate 2
      [
        lesson('grammar', 'Finished actions', 'After a verb, 了 can mark a completed action. Negate it with 没 or 没有 and drop that 了.', [
          ['我买了两张票。', 'I bought two tickets.', 'wǒ mǎi le liǎng zhāng piào'],
          ['你吃了什么？', 'What did you eat?', 'nǐ chī le shénme'],
          ['我喝了一杯茶。', 'I drank a cup of tea.', 'wǒ hē le yì bēi chá'],
          ['我没吃早饭。', 'I didn’t eat breakfast.', 'wǒ méi chī zǎofàn'],
          ['昨天我没有出门。', 'I didn’t go out yesterday.', 'zuótiān wǒ méiyǒu chūmén']
        ]),
        lesson('grammar', 'Life experiences', 'Add 过 after a verb to talk about having done something before. Keep 过 after 没 when something has never happened.', [
          ['你去过北京吗？', 'Have you been to Beijing?', 'nǐ qù guo Běijīng ma'],
          ['我去过两次。', 'I’ve been twice.', 'wǒ qù guo liǎng cì'],
          ['我没坐过飞机。', 'I’ve never flown on a plane.', 'wǒ méi zuò guo fēijī'],
          ['我们以前见过面。', 'We’ve met before.', 'wǒmen yǐqián jiàn guo miàn'],
          ['我从来没吃过这个。', 'I’ve never eaten this.', 'wǒ cónglái méi chī guo zhège']
        ]),
        lesson('grammar', 'Compare options', 'Insert 比 between two things and put the adjective last. Use 跟 and 一样 to say they are alike.', [
          ['今天比昨天冷。', 'Today is colder than yesterday.', 'jīntiān bǐ zuótiān lěng'],
          ['地铁比公交车快。', 'The subway is faster than the bus.', 'dìtiě bǐ gōngjiāochē kuài'],
          ['这个比那个便宜。', 'This one is cheaper than that one.', 'zhège bǐ nàge piányi'],
          ['我跟你一样高。', 'I’m as tall as you.', 'wǒ gēn nǐ yíyàng gāo'],
          ['这里没有家里安静。', 'It’s less quiet here than at home.', 'zhèli méiyǒu jiāli ānjìng']
        ]),
        lesson('grammar', 'Actions and results', 'Add a result after the action. 听 means to listen and 听懂 means to listen and understand.', [
          ['我听懂了。', 'I understood what I heard.', 'wǒ tīngdǒng le'],
          ['你看完了吗？', 'Have you finished reading it?', 'nǐ kànwán le ma'],
          ['我找到了。', 'I found it.', 'wǒ zhǎodào le'],
          ['我写错了。', 'I wrote it incorrectly.', 'wǒ xiěcuò le'],
          ['饭做好了。', 'The meal is ready.', 'fàn zuòhǎo le']
        ]),
        lesson('grammar', 'Move things with 把', 'Use 把 to put a specific object before the action. Include a detail about where it ends up or how it changes.', [
          ['请把门关上。', 'Please close the door.', 'qǐng bǎ mén guānshang'],
          ['把书放在这里。', 'Put the book here.', 'bǎ shū fàng zài zhèli'],
          ['我把手机忘在家了。', 'I left my phone at home.', 'wǒ bǎ shǒujī wàng zài jiā le'],
          ['我把衣服洗干净了。', 'I washed the clothes clean.', 'wǒ bǎ yīfu xǐ gānjìng le'],
          ['别把票弄丢了。', 'Don’t lose the tickets.', 'bié bǎ piào nòngdiū le']
        ]),
        lesson('typing', 'Report a problem', 'Check the final n in fangjian. 房间 means room, while 房价 means housing price.', [
          ['房间里没有热水。', 'There’s no hot water in the room.', 'fángjiān li méiyǒu rèshuǐ'],
          ['空调坏了。', 'The air conditioner broke.', 'kōngtiáo huài le'],
          ['能派人来看看吗？', 'Could you send someone to take a look?', 'néng pài rén lái kànkan ma'],
          ['我想换个房间。', 'I’d like to change rooms.', 'wǒ xiǎng huàn ge fángjiān'],
          ['问题已经解决了。', 'The problem has been resolved.', 'wèntí yǐjīng jiějué le']
        ])
      ],
      // Intermediate 3
      [
        lesson('grammar', 'Give a reason', 'Lead with 因为 to give the reason. You can introduce the result with 所以, even when both appear in one sentence.', [
          ['你为什么没来？', 'Why didn’t you come?', 'nǐ wèishénme méi lái'],
          ['因为我生病了。', 'Because I got sick.', 'yīnwèi wǒ shēngbìng le'],
          ['所以我留在家里。', 'So I stayed at home.', 'suǒyǐ wǒ liú zài jiāli'],
          ['因为堵车，所以我迟到了。', 'I was late because of traffic.', 'yīnwèi dǔchē suǒyǐ wǒ chídào le'],
          ['既然来了，就坐一会儿吧。', 'Since you’re here, sit for a while.', 'jìrán lái le jiù zuò yíhuìr ba']
        ]),
        lesson('grammar', 'If and when', 'Use 如果 for the condition and 就 for what follows. 只要 introduces a sufficient condition.', [
          ['如果下雨，我们就不去。', 'If it rains, we won’t go.', 'rúguǒ xiàyǔ wǒmen jiù bú qù'],
          ['如果有空，给我打电话。', 'If you’re free, call me.', 'rúguǒ yǒu kòng gěi wǒ dǎ diànhuà'],
          ['要是太贵，就算了。', 'If it’s too expensive, forget it.', 'yàoshi tài guì jiù suàn le'],
          ['只要你喜欢就好。', 'As long as you like it, that’s fine.', 'zhǐyào nǐ xǐhuan jiù hǎo'],
          ['等我到了就告诉你。', 'I’ll tell you as soon as I arrive.', 'děng wǒ dào le jiù gàosu nǐ']
        ]),
        lesson('phrases', 'Discuss a decision', 'Start with 我觉得 for a personal opinion. Pair 虽然 with 但是 to acknowledge a drawback and make a counterpoint.', [
          ['你觉得怎么样？', 'What do you think?', 'nǐ juéde zěnmeyàng'],
          ['我觉得值得一试。', 'I think it’s worth a try.', 'wǒ juéde zhíde yí shì'],
          ['我有点担心。', 'I’m a little worried.', 'wǒ yǒudiǎn dānxīn'],
          ['虽然很贵，但是质量好。', 'Although it’s pricey, the quality is good.', 'suīrán hěn guì dànshì zhìliàng hǎo'],
          ['让我再考虑一下。', 'Let me think it over a bit more.', 'ràng wǒ zài kǎolǜ yíxià']
        ]),
        lesson('grammar', 'Describe a change', '越来越 describes a gradual change. Repeat 越 before two related qualities to link the changes.', [
          ['天气越来越热了。', 'It’s getting hotter and hotter.', 'tiānqì yuèláiyuè rè le'],
          ['我越来越习惯了。', 'I’m getting more and more used to it.', 'wǒ yuèláiyuè xíguàn le'],
          ['越早越好。', 'The earlier, the better.', 'yuè zǎo yuè hǎo'],
          ['越练越熟。', 'The more you practice, the easier it gets.', 'yuè liàn yuè shú'],
          ['我越想越不明白。', 'The more I think, the less I understand.', 'wǒ yuè xiǎng yuè bù míngbai']
        ]),
        lesson('phrases', 'Polite requests', 'Use 您 for a respectful tone. Begin a request with 麻烦您 to recognize the effort you are asking for.', [
          ['不好意思，打扰一下。', 'Sorry to interrupt.', 'bù hǎoyìsi dǎrǎo yíxià'],
          ['您现在方便吗？', 'Is now a good time for you?', 'nín xiànzài fāngbiàn ma'],
          ['麻烦您帮我确认一下。', 'Could you please confirm this for me?', 'máfan nín bāng wǒ quèrèn yíxià'],
          ['能不能提前一点？', 'Could we make it a bit earlier?', 'néng bu néng tíqián yìdiǎn'],
          ['太感谢您了。', 'Thank you so very much.', 'tài gǎnxiè nín le']
        ]),
        lesson('typing', 'Reschedule by text', 'Build a message in order. Explain the conflict, offer an alternative, then confirm the new arrangement.', [
          ['我临时有事。', 'Something came up at the last minute.', 'wǒ línshí yǒu shì'],
          ['会议能改到周五吗？', 'Can we move the meeting to Friday?', 'huìyì néng gǎi dào zhōuwǔ ma'],
          ['上午十点对我来说最合适。', 'Ten in the morning works best for me.', 'shàngwǔ shí diǎn duì wǒ lái shuō zuì héshì'],
          ['地点还是一样吗？', 'Is the location still the same?', 'dìdiǎn háishi yíyàng ma'],
          ['好的，那就这么定了。', 'Great, then it’s settled.', 'hǎo de nà jiù zhème dìng le'],
          ['谢谢你的理解。', 'Thanks for understanding.', 'xièxie nǐ de lǐjiě']
        ])
      ]
    ]
  };
})();
