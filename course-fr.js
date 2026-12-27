// Broad phonemic guides use a metropolitan French pronunciation.
(() => {
  const lesson = (title, kind, tip, items) => ({ title, kind, tip, items });
  const letters = (title, tip, rows) => lesson(title, 'letters', tip,
    rows.map(([letter, name, ipa]) => [letter, 'Letter called “' + name + '”', ipa, name]));

  window.courses.fr = {
    name: 'French', native: 'Français', locale: 'fr-FR',
    levels: [
      [
        letters('The six vowel letters', 'The guides between slashes use IPA. For the French u sound /y/, start with the vowel in “see” and round your lips without moving your tongue.', [
          ['A', 'a', '/a/'],
          ['E', 'euh', '/ə/'],
          ['I', 'i', '/i/'],
          ['O', 'o', '/o/'],
          ['U', 'u', '/y/'],
          ['Y', 'i grec', '/i ɡʁɛk/']
        ]),
        letters('From B to H', 'The names of B, C, D and G end in the same clear é sound. Make it short, without the glide at the end of English “day”.', [
          ['B', 'bé', '/be/'],
          ['C', 'cé', '/se/'],
          ['D', 'dé', '/de/'],
          ['F', 'effe', '/ɛf/'],
          ['G', 'gé', '/ʒe/'],
          ['H', 'hache', '/aʃ/']
        ]),
        letters('From J to N', 'French J sounds like the middle of “vision” followed by the vowel in “see”. Practise switching between gé and ji.', [
          ['J', 'ji', '/ʒi/'],
          ['K', 'ka', '/ka/'],
          ['L', 'elle', '/ɛl/'],
          ['M', 'emme', '/ɛm/'],
          ['N', 'enne', '/ɛn/']
        ]),
        letters('From P to T', 'For erre, let air pass through a narrow gap at the back of your mouth. Keep your tongue tip relaxed.', [
          ['P', 'pé', '/pe/'],
          ['Q', 'ku', '/ky/'],
          ['R', 'erre', '/ɛʁ/'],
          ['S', 'esse', '/ɛs/'],
          ['T', 'té', '/te/']
        ]),
        letters('The final consonants', 'The name of W literally means “double V”. In zède you can hear the final d sound clearly.', [
          ['V', 'vé', '/ve/'],
          ['W', 'double vé', '/dublə ve/'],
          ['X', 'ixe', '/iks/'],
          ['Z', 'zède', '/zɛd/']
        ]),
        lesson('Nasal vowels', 'sounds', 'Let some air flow through your nose as you say the vowel. In each word below the n helps form the vowel and stays silent itself.', [
          ['pain', 'bread', '/pɛ̃/'],
          ['vin', 'wine', '/vɛ̃/'],
          ['vent', 'wind', '/vɑ̃/'],
          ['pont', 'bridge', '/pɔ̃/'],
          ['bon', 'good (masculine)', '/bɔ̃/']
        ])
      ],
      [
        lesson('U or OU?', 'sounds', 'Both sounds use round lips. Keep your tongue forward for u and draw it back for ou.', [
          ['rue', 'street', '/ʁy/'],
          ['roue', 'wheel', '/ʁu/'],
          ['tu', 'you (informal singular)', '/ty/'],
          ['tout', 'everything', '/tu/'],
          ['vu', 'seen (masculine)', '/vy/'],
          ['vous', 'you (formal or plural)', '/vu/']
        ]),
        lesson('Say hello', 'phrases', 'Use bonjour during the day and bonsoir in the evening. Salut works as a casual hello or goodbye among friends.', [
          ['Bonjour', 'Hello (daytime)', '/bɔ̃ʒuʁ/'],
          ['Bonsoir', 'Good evening', '/bɔ̃swaʁ/'],
          ['Salut', 'Hi (casual)', '/saly/'],
          ['Merci', 'Thank you', '/mɛʁsi/'],
          ['À bientôt', 'See you soon', '/a bjɛ̃to/'],
          ['Au revoir', 'Goodbye', '/o ʁəvwaʁ/']
        ]),
        lesson('People at home', 'words', 'Learn each noun with its article. Le goes with masculine singular nouns and la with feminine singular nouns before most consonants.', [
          ['la mère', 'the mother', '/la mɛʁ/'],
          ['le père', 'the father', '/lə pɛʁ/'],
          ['la sœur', 'the sister', '/la sœʁ/'],
          ['le frère', 'the brother', '/lə fʁɛʁ/'],
          ['la famille', 'the family', '/la famij/']
        ]),
        lesson('Count to six', 'words', 'Read the numbers one by one, then count backwards. The x in six sounds like an s when you say the number on its own.', [
          ['un', 'one', '/œ̃/'],
          ['deux', 'two', '/dø/'],
          ['trois', 'three', '/tʁwa/'],
          ['quatre', 'four', '/katʁ/'],
          ['cinq', 'five', '/sɛ̃k/'],
          ['six', 'six', '/sis/']
        ]),
        lesson('At the bakery', 'phrases', 'Start with bonjour and add s’il vous plaît to a request. The final s on croissants marks the plural in writing and stays silent here.', [
          ["Une baguette, s'il vous plaît", 'A baguette, please', '/yn baɡɛt sil vu plɛ/'],
          ['Deux croissants', 'Two croissants', '/dø kʁwasɑ̃/'],
          ['Un café au lait', 'A coffee with milk', '/œ̃ kafe o lɛ/'],
          ['À emporter', 'To take away', '/a ɑ̃pɔʁte/'],
          ["C'est tout, merci", 'That is all, thank you', '/sɛ tu mɛʁsi/']
        ]),
        lesson('Type the accents', 'typing', 'Hold a letter on a phone keyboard to find its accented forms. The cedilla in ç keeps an s sound before a, o or u.', [
          ['café', 'coffee', '/kafe/'],
          ['thé', 'tea', '/te/'],
          ['crème', 'cream', '/kʁɛm/'],
          ['gâteau', 'cake', '/ɡɑto/'],
          ['garçon', 'boy', '/ɡaʁsɔ̃/']
        ])
      ],
      [
        lesson('Introduce yourself', 'phrases', 'Je becomes j’ before a vowel sound. To give your age, use avoir, literally “to have”.', [
          ["Je m'appelle Léa", 'My name is Léa', '/ʒə mapɛl lea/'],
          ["J'habite à Paris", 'I live in Paris', '/ʒabit a paʁi/'],
          ['Je viens de Lyon', 'I come from Lyon', '/ʒə vjɛ̃ də ljɔ̃/'],
          ["J'ai vingt ans", 'I am twenty years old', '/ʒe vɛ̃ tɑ̃/'],
          ['Je suis étudiante', 'I am a student (female)', '/ʒə sɥi zetydjɑ̃t/']
        ]),
        lesson('How you feel', 'grammar', 'Use aller for how things are going. Use avoir for hunger, thirst and the feeling of being cold or hot.', [
          ['Comment ça va ?', 'How is it going?', '/kɔmɑ̃ sa va/'],
          ['Je vais bien', 'I am doing well', '/ʒə vɛ bjɛ̃/'],
          ["J'ai faim", 'I am hungry', '/ʒe fɛ̃/'],
          ["J'ai soif", 'I am thirsty', '/ʒe swaf/'],
          ["J'ai froid", 'I am cold', '/ʒe fʁwa/'],
          ["J'ai chaud", 'I am hot', '/ʒe ʃo/']
        ]),
        lesson('Around town', 'words', 'Before a vowel or a silent h, both le and la become l’. Keep the apostrophe against the following word when you type.', [
          ['la gare', 'the train station', '/la ɡaʁ/'],
          ["l'hôtel", 'the hotel', '/lotɛl/'],
          ["l'école", 'the school', '/lekɔl/'],
          ['le marché', 'the market', '/lə maʁʃe/'],
          ['la pharmacie', 'the pharmacy', '/la faʁmasi/']
        ]),
        lesson('Find the station', 'phrases', 'Où with an accent means “where”. Without the accent, ou means “or”, and both words sound the same.', [
          ['Où est la gare ?', 'Where is the train station?', '/u ɛ la ɡaʁ/'],
          ["C'est loin ?", 'Is it far?', '/sɛ lwɛ̃/'],
          ['Tout droit', 'Straight ahead', '/tu dʁwa/'],
          ['À droite', 'On the right', '/a dʁwat/'],
          ['À gauche', 'On the left', '/a ɡoʃ/'],
          ["En face de l'hôtel", 'Opposite the hotel', '/ɑ̃ fas də lotɛl/']
        ]),
        lesson('A typical day', 'grammar', 'For a routine you perform on yourself, put me before the verb with je. Use the same pattern for getting up and going to bed.', [
          ['Je me lève à sept heures', 'I get up at seven', '/ʒə mə lɛv a sɛt œʁ/'],
          ['Je prends le métro', 'I take the metro', '/ʒə pʁɑ̃ lə metʁo/'],
          ['Je travaille le matin', 'I work in the morning', '/ʒə tʁavaj lə matɛ̃/'],
          ['Je dîne à la maison', 'I have dinner at home', '/ʒə din a la mɛzɔ̃/'],
          ['Je me couche tôt', 'I go to bed early', '/ʒə mə kuʃ to/']
        ]),
        lesson('Type a question', 'typing', 'For casual questions, keep the word order and raise your voice at the end. In French typography a space usually comes before the question mark.', [
          ["Tu t'appelles comment ?", 'What is your name? (informal)', '/ty tapɛl kɔmɑ̃/'],
          ['Tu habites où ?', 'Where do you live? (informal)', '/ty abit u/'],
          ['Tu pars quand ?', 'When do you leave? (informal)', '/ty paʁ kɑ̃/'],
          ['Ça coûte combien ?', 'How much does it cost?', '/sa kut kɔ̃bjɛ̃/'],
          ["C'est quoi ?", 'What is it? (casual)', '/sɛ kwa/']
        ])
      ],
      [
        lesson('Likes and dislikes', 'grammar', 'Use a definite article when you talk about liking something in general. For an activity, use an infinitive right after aimer.', [
          ["J'aime la musique", 'I like music', '/ʒɛm la myzik/'],
          ["J'adore les livres", 'I love books', '/ʒadɔʁ le livʁ/'],
          ["J'aime nager", 'I like swimming', '/ʒɛm naʒe/'],
          ["Je n'aime pas courir", 'I dislike running', '/ʒə nɛm pa kuʁiʁ/'],
          ['Tu aimes le cinéma ?', 'Do you like cinema?', '/ty ɛm lə sinema/']
        ]),
        lesson('Make plans', 'grammar', 'Use a form of aller followed directly by an infinitive to describe a plan. Change only aller to match the person.', [
          ['Je vais cuisiner', 'I am going to cook', '/ʒə vɛ kɥizine/'],
          ['Tu vas venir ?', 'Are you going to come?', '/ty va vəniʁ/'],
          ['On va sortir', 'We are going to go out (casual)', '/ɔ̃ va sɔʁtiʁ/'],
          ['Ils vont voyager en train', 'They are going to travel by train', '/il vɔ̃ vwajaʒe ɑ̃ tʁɛ̃/']
        ]),
        lesson('Order lunch', 'phrases', 'Je voudrais makes a polite request. Use du or de la for an unspecified quantity, and de l’ before a vowel sound.', [
          ['Je voudrais du poulet', 'I would like some chicken', '/ʒə vudʁɛ dy pulɛ/'],
          ['Avec de la salade', 'With some salad', '/avɛk də la salad/'],
          ["De l'eau, s'il vous plaît", 'Some water, please', '/də lo sil vu plɛ/'],
          ['Sans glaçons', 'Without ice cubes', '/sɑ̃ ɡlasɔ̃/'],
          ["L'addition, s'il vous plaît", 'The bill, please', '/ladisjɔ̃ sil vu plɛ/']
        ]),
        lesson('In a clothes shop', 'phrases', 'Chemise is feminine, so use elle or la to refer back to it. La becomes l’ before essayer.', [
          ['Je cherche une chemise', 'I am looking for a shirt', '/ʒə ʃɛʁʃ yn ʃəmiz/'],
          ["Je peux l'essayer ?", 'Can I try it on?', '/ʒə pø leseje/'],
          ['Elle est trop grande', 'It is too big (the shirt)', '/ɛl ɛ tʁo ɡʁɑ̃d/'],
          ['Vous avez une taille en dessous ?', 'Do you have a size smaller?', '/vu zave yn taj ɑ̃ dəsu/'],
          ['Je la prends', 'I will take it (the shirt)', '/ʒə la pʁɑ̃/']
        ]),
        lesson('Tell the time', 'grammar', 'Keep il est for every hour. Listen for the linking z in deux heures and the t sound in huit heures.', [
          ['Il est une heure', 'It is one o’clock', '/il ɛ yn œʁ/'],
          ['Il est deux heures et quart', 'It is a quarter past two', '/il ɛ dø zœʁ e kaʁ/'],
          ['Il est six heures et demie', 'It is half past six', '/il ɛ si zœʁ e dəmi/'],
          ['Il est huit heures moins dix', 'It is ten to eight', '/il ɛ ɥit œʁ mwɛ̃ dis/']
        ]),
        lesson('Text a friend', 'typing', 'On often stands for “we” in everyday French and takes the same verb form as il. Remember the accent on à when writing a time.', [
          ['On se voit demain ?', 'Shall we meet tomorrow?', '/ɔ̃ sə vwa dəmɛ̃/'],
          ['À quelle heure ?', 'At what time?', '/a kɛl œʁ/'],
          ['À cinq heures, ça va', 'Five o’clock works for me', '/a sɛ̃k œʁ sa va/'],
          ['On se retrouve devant la gare', 'We will meet in front of the station', '/ɔ̃ sə ʁətʁuv dəvɑ̃ la ɡaʁ/']
        ])
      ],
      [
        lesson('Past events with avoir', 'grammar', 'For many finished actions, use avoir in the present and a past participle. Regular verbs ending in -er change to -é in the participle.', [
          ["Hier, j'ai acheté du pain", 'Yesterday I bought some bread', '/jɛʁ ʒe aʃte dy pɛ̃/'],
          ["J'ai appelé ma mère", 'I called my mother', '/ʒe aple ma mɛʁ/'],
          ['Nous avons fini le travail', 'We finished the work', '/nu zavɔ̃ fini lə tʁavaj/'],
          ['Tu as vu ce film ?', 'Have you seen this film?', '/ty a vy sə film/'],
          ['Il a pris un taxi', 'He took a taxi', '/il a pʁi œ̃ taksi/']
        ]),
        lesson('Past events with être', 'grammar', 'Some verbs of movement use être in the past. Match the participle to the subject by adding -e for feminine and -s for plural, even when they are silent.', [
          ['Il est parti tôt', 'He left early', '/il ɛ paʁti to/'],
          ['Elle est arrivée hier', 'She arrived yesterday', '/ɛl ɛ taʁive jɛʁ/'],
          ['Ils sont allés au parc', 'They went to the park (masculine)', '/il sɔ̃ tale o paʁk/'],
          ['Elles sont rentrées tard', 'They came home late (feminine)', '/ɛl sɔ̃ ʁɑ̃tʁe taʁ/']
        ]),
        lesson('Childhood memories', 'grammar', 'Use the imparfait for past habits and background details. The endings -ais, -ait and -aient all sound like /ɛ/.', [
          ["J'habitais à la campagne", 'I used to live in the countryside', '/ʒabitɛ a la kɑ̃paɲ/'],
          ['Tu jouais dehors', 'You used to play outside', '/ty ʒwɛ dəɔʁ/'],
          ['Ma sœur lisait beaucoup', 'My sister used to read a lot', '/ma sœʁ lizɛ boku/'],
          ['Mes amis venaient souvent', 'My friends used to come often', '/me zami vənɛ suvɑ̃/']
        ]),
        lesson('Tell a story', 'phrases', 'Use the imparfait to set the scene, then switch to the passé composé when something happens. Read the four lines as one story.', [
          ['Il pleuvait fort', 'It was raining heavily', '/il pløvɛ fɔʁ/'],
          ["J'attendais le bus", 'I was waiting for the bus', '/ʒatɑ̃dɛ lə bys/'],
          ["Soudain, j'ai vu Léa", 'Suddenly I saw Léa', '/sudɛ̃ ʒe vy lea/'],
          ["Elle m'a prêté son parapluie", 'She lent me her umbrella', '/ɛl ma pʁete sɔ̃ paʁaplɥi/']
        ]),
        lesson('Compare your options', 'grammar', 'Put plus, moins or aussi before an adjective. Add que to introduce the second thing in the comparison.', [
          ['Le train est plus rapide', 'The train is faster', '/lə tʁɛ̃ ɛ ply ʁapid/'],
          ['Il coûte moins cher que le taxi', 'It costs less than the taxi', '/il kut mwɛ̃ ʃɛʁ kə lə taksi/'],
          ['Il est aussi confortable que la voiture', 'It is as comfortable as the car', '/il ɛ tosi kɔ̃fɔʁtabl kə la vwatyʁ/'],
          ["C'est le meilleur choix", 'It is the best choice', '/sɛ lə mɛjœʁ ʃwa/']
        ]),
        lesson('Explain a delay', 'typing', 'Use dans with a length of time to say how long until something happens. Keep the apostrophe in j’arrive.', [
          ['Je suis en retard', 'I am running late', '/ʒə sɥi zɑ̃ ʁətaʁ/'],
          ['Il y a des bouchons', 'There are traffic jams', '/il j a de buʃɔ̃/'],
          ["J'arrive dans dix minutes", 'I will be there in ten minutes', '/ʒaʁiv dɑ̃ di minyt/'],
          ["Merci de m'attendre", 'Thanks for waiting for me', '/mɛʁsi də matɑ̃dʁ/']
        ])
      ],
      [
        lesson('Give directions', 'grammar', 'For a polite command, take the vous form and leave out the subject. Listen for the /e/ sound at the end of -ez.', [
          ['Continuez tout droit', 'Keep going straight', '/kɔ̃tinɥe tu dʁwa/'],
          ['Traversez la rue', 'Cross the street', '/tʁavɛʁse la ʁy/'],
          ['Tournez au feu', 'Turn at the traffic light', '/tuʁne o fø/'],
          ['Prenez la deuxième rue à gauche', 'Take the second street on the left', '/pʁəne la døzjɛm ʁy a ɡoʃ/']
        ]),
        lesson('Shorten an answer', 'grammar', 'Put le, la or les before the conjugated verb to replace a direct object. Use y for a place and en for a quantity.', [
          ['Je le connais', 'I know him', '/ʒə lə kɔnɛ/'],
          ['Je la vois', 'I see her', '/ʒə la vwa/'],
          ['Je les cherche', 'I am looking for them', '/ʒə le ʃɛʁʃ/'],
          ["J'y vais souvent", 'I go there often', '/ʒi vɛ suvɑ̃/'],
          ["J'en prends deux", 'I will take two of them', '/ʒɑ̃ pʁɑ̃ dø/']
        ]),
        lesson('Imagine a change', 'grammar', 'For a hypothetical situation, use the imperfect after si and the conditional for the result. Pair each si clause with the line that follows.', [
          ["Si j'avais plus de temps", 'If I had more time', '/si ʒavɛ ply də tɑ̃/'],
          ["J'apprendrais à danser", 'I would learn to dance', '/ʒapʁɑ̃dʁɛ a dɑ̃se/'],
          ['Si je pouvais choisir', 'If I could choose', '/si ʒə puvɛ ʃwaziʁ/'],
          ['Je vivrais près de la mer', 'I would live by the sea', '/ʒə vivʁɛ pʁɛ də la mɛʁ/']
        ]),
        lesson('Wishes and needs', 'grammar', 'Use the subjunctive after il faut que and je veux que. Listen to how tu viens changes to tu viennes.', [
          ['Je veux que tu viennes', 'I want you to come', '/ʒə vø kə ty vjɛn/'],
          ['Il faut que je parte', 'I have to leave', '/il fo kə ʒə paʁt/'],
          ['Il faut que tu sois là', 'You have to be there', '/il fo kə ty swa la/'],
          ["Je voudrais qu'on fasse une pause", 'I would like us to take a break', '/ʒə vudʁɛ kɔ̃ fas yn poz/']
        ]),
        lesson('Discuss an idea', 'phrases', 'Acknowledge the other person’s view first. Use pourtant to introduce a point that goes against what you just heard.', [
          ['Je comprends ton point de vue', 'I understand your point of view', '/ʒə kɔ̃pʁɑ̃ tɔ̃ pwɛ̃ də vy/'],
          ["Je suis en partie d'accord", 'I partly agree', '/ʒə sɥi zɑ̃ paʁti dakɔʁ/'],
          ['Pourtant, il y a un risque', 'Yet there is a risk', '/puʁtɑ̃ il j a œ̃ ʁisk/'],
          ['Que proposes-tu ?', 'What do you suggest?', '/kə pʁɔpoz ty/']
        ]),
        lesson('Report a problem', 'typing', 'Write a short message to a hotel. Use a hyphen between the verb and the pronoun in pourriez-vous and an apostrophe in quelqu’un.', [
          ['Il y a un problème dans ma chambre', 'There is a problem in my room', '/il j a œ̃ pʁɔblɛm dɑ̃ ma ʃɑ̃bʁ/'],
          ['Le chauffage ne marche pas', 'The heating does not work', '/lə ʃofaʒ nə maʁʃ pa/'],
          ["Pourriez-vous envoyer quelqu'un ?", 'Could you send someone?', '/puʁje vu ɑ̃vwaje kɛlkœ̃/'],
          ['Merci pour votre aide', 'Thank you for your help', '/mɛʁsi puʁ vɔtʁ ɛd/']
        ])
      ]
    ]
  };
})();
