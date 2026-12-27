// Broad phonemic transcriptions follow a central Spanish pronunciation.
(() => {
  const lesson = (title, kind, tip, items) => ({ title, kind, tip, items });
  const letters = (title, tip, rows) => lesson(title, 'letters', tip,
    rows.map(([letter, name, ipa]) => [letter, 'Letter called “' + name + '”', ipa, name]));

  window.courses.es = {
    name: 'Spanish', native: 'Español', locale: 'es-ES',
    levels: [
      [
        letters('The five vowels', 'Keep each vowel short and steady. The guides between slashes use IPA, with ˈ just before the stressed syllable.', [
          ['A', 'a', '/a/'],
          ['E', 'e', '/e/'],
          ['I', 'i', '/i/'],
          ['O', 'o', '/o/'],
          ['U', 'u', '/u/']
        ]),
        letters('From B to H', 'Listen for the vowel at the end of be, ce and de. Most of Spain uses the sound of “th” in “thin” for ce, while Latin America uses an s sound.', [
          ['B', 'be', '/be/'],
          ['C', 'ce', '/θe/'],
          ['D', 'de', '/de/'],
          ['F', 'efe', '/ˈefe/'],
          ['G', 'ge', '/xe/'],
          ['H', 'hache', '/ˈatʃe/']
        ]),
        letters('Meet the letter Ñ', 'The little wave over ñ makes it a separate letter. Say the middle sound in “canyon” to get close to ñ.', [
          ['J', 'jota', '/ˈxota/'],
          ['K', 'ka', '/ka/'],
          ['L', 'ele', '/ˈele/'],
          ['M', 'eme', '/ˈeme/'],
          ['N', 'ene', '/ˈene/'],
          ['Ñ', 'eñe', '/ˈeɲe/']
        ]),
        letters('From P to T', 'The name of Q rhymes with the vowel u. Try rolling your tongue against the ridge behind your upper teeth for erre.', [
          ['P', 'pe', '/pe/'],
          ['Q', 'cu', '/ku/'],
          ['R', 'erre', '/ˈere/'],
          ['S', 'ese', '/ˈese/'],
          ['T', 'te', '/te/']
        ]),
        letters('The final five', 'In words, b and v share a sound. You may also hear the name i griega for Y and doble u for W.', [
          ['V', 'uve', '/ˈube/'],
          ['W', 'uve doble', '/ˈube ˈdoble/'],
          ['X', 'equis', '/ˈekis/'],
          ['Y', 'ye', '/ʝe/'],
          ['Z', 'zeta', '/ˈθeta/']
        ]),
        lesson('C and Q in words', 'sounds', 'C sounds like k before a, o or u. Before e or i, use qu for the k sound and leave the u silent.', [
          ['casa', 'house', '/ˈkasa/'],
          ['coco', 'coconut', '/ˈkoko/'],
          ['cuna', 'cradle', '/ˈkuna/'],
          ['queso', 'cheese', '/ˈkeso/'],
          ['quince', 'fifteen', '/ˈkinθe/']
        ])
      ],
      [
        lesson('Tap or roll the R', 'sounds', 'Between vowels, tap once for r and trill for rr. Listen to the pairs and notice how one extra letter changes the meaning.', [
          ['pero', 'but', '/ˈpeɾo/'],
          ['perro', 'dog', '/ˈpero/'],
          ['caro', 'expensive', '/ˈkaɾo/'],
          ['carro', 'cart', '/ˈkaro/']
        ]),
        lesson('Meet and greet', 'phrases', 'Keep the h in hola silent. Use buenos días in the morning and buenas tardes in the afternoon.', [
          ['Hola', 'Hello', '/ˈola/'],
          ['Buenos días', 'Good morning', '/ˈbwenos ˈdias/'],
          ['Buenas tardes', 'Good afternoon', '/ˈbwenas ˈtaɾdes/'],
          ['Gracias', 'Thank you', '/ˈɡɾaθjas/'],
          ['Hasta luego', 'See you later', '/ˈasta ˈlweɡo/']
        ]),
        lesson('People at home', 'words', 'Learn each noun with its article. El and la both mean “the” and give you a clue to the gender of the noun.', [
          ['la madre', 'the mother', '/la ˈmadɾe/'],
          ['el padre', 'the father', '/el ˈpadɾe/'],
          ['la hermana', 'the sister', '/la eɾˈmana/'],
          ['el hermano', 'the brother', '/el eɾˈmano/'],
          ['la familia', 'the family', '/la faˈmilja/']
        ]),
        lesson('Count to six', 'words', 'Count out loud, then count backwards. Before a masculine noun, uno becomes un, as in un café.', [
          ['uno', 'one', '/ˈuno/'],
          ['dos', 'two', '/dos/'],
          ['tres', 'three', '/tɾes/'],
          ['cuatro', 'four', '/ˈkwatɾo/'],
          ['cinco', 'five', '/ˈθinko/'],
          ['seis', 'six', '/sejs/']
        ]),
        lesson('At the café', 'phrases', 'Con means “with” and sin means “without”. Put por favor at the end of an order to make it polite.', [
          ['Un café, por favor', 'A coffee, please', '/un kaˈfe poɾ faˈboɾ/'],
          ['Con leche', 'With milk', '/kon ˈletʃe/'],
          ['Sin azúcar', 'Without sugar', '/sin aˈθukaɾ/'],
          ['Dos vasos de agua', 'Two glasses of water', '/dos ˈbasos de ˈaɡwa/'],
          ['La cuenta, por favor', 'The bill, please', '/la ˈkwenta poɾ faˈboɾ/']
        ]),
        lesson('Type the accents', 'typing', 'On a phone, hold a vowel to choose an accent. The accent in café and menú puts the stress on the last syllable.', [
          ['café', 'coffee', '/kaˈfe/'],
          ['té', 'tea', '/te/'],
          ['más', 'more', '/mas/'],
          ['menú', 'menu', '/meˈnu/'],
          ['azúcar', 'sugar', '/aˈθukaɾ/']
        ])
      ],
      [
        lesson('Introduce yourself', 'phrases', 'Me llamo gives your name. Use soy for your identity or origin, and tengo for your age.', [
          ['Me llamo Ana', 'My name is Ana', '/me ˈʝamo ˈana/'],
          ['Soy de Madrid', 'I am from Madrid', '/soj de maˈdɾid/'],
          ['Soy estudiante', 'I am a student', '/soj estuˈdjante/'],
          ['Tengo veinte años', 'I am twenty years old', '/ˈtenɡo ˈbejnte ˈaɲos/'],
          ['Mucho gusto', 'Nice to meet you', '/ˈmutʃo ˈɡusto/']
        ]),
        lesson('How you feel', 'grammar', 'Use estar for a current state. For hunger, thirst and sleepiness, Spanish uses tener, literally “to have”.', [
          ['¿Cómo estás?', 'How are you? (informal)', '/ˈkomo esˈtas/'],
          ['Estoy bien', 'I am well', '/esˈtoj bjen/'],
          ['Estoy mejor', 'I feel better', '/esˈtoj meˈxoɾ/'],
          ['Tengo hambre', 'I am hungry', '/ˈtenɡo ˈambɾe/'],
          ['Tengo sed', 'I am thirsty', '/ˈtenɡo sed/'],
          ['Tengo sueño', 'I am sleepy', '/ˈtenɡo ˈsweɲo/']
        ]),
        lesson('Around town', 'words', 'Listen for the stress on the last syllable of estación and hospital. Only estación needs an accent because hospital ends in l.', [
          ['la estación', 'the station', '/la estaˈθjon/'],
          ['el hospital', 'the hospital', '/el ospiˈtal/'],
          ['el banco', 'the bank', '/el ˈbanko/'],
          ['la plaza', 'the square', '/la ˈplaθa/'],
          ['la tienda', 'the shop', '/la ˈtjenda/']
        ]),
        lesson('Find your way', 'phrases', 'Ask dónde está for a specific place. Ask hay for the existence of any place of that kind.', [
          ['¿Dónde está la estación?', 'Where is the station?', '/ˈdonde esˈta la estaˈθjon/'],
          ['¿Hay un banco cerca?', 'Is there a bank nearby?', '/aj un ˈbanko ˈθeɾka/'],
          ['A la derecha', 'On the right', '/a la deˈɾetʃa/'],
          ['A la izquierda', 'On the left', '/a la iθˈkjeɾda/'],
          ['Al lado del hospital', 'Next to the hospital', '/al ˈlado del ospiˈtal/']
        ]),
        lesson('A typical day', 'grammar', 'Spanish verb endings often tell you who is acting. In these sentences the verbs end in -o, so you can leave out yo.', [
          ['Me levanto a las siete', 'I get up at seven', '/me leˈbanto a las ˈsjete/'],
          ['Desayuno en casa', 'I have breakfast at home', '/desaˈʝuno en ˈkasa/'],
          ['Trabajo por la mañana', 'I work in the morning', '/tɾaˈbaxo poɾ la maˈɲana/'],
          ['Estudio por la tarde', 'I study in the afternoon', '/esˈtudjo poɾ la ˈtaɾde/'],
          ['Ceno a las nueve', 'I have dinner at nine', '/ˈθeno a las ˈnwebe/']
        ]),
        lesson('Type a question', 'typing', 'Open a direct question with ¿ and close it with ?. Question words such as qué, cómo and cuándo carry an accent.', [
          ['¿Qué es?', 'What is it?', '/ke es/'],
          ['¿Cómo te llamas?', 'What is your name? (informal)', '/ˈkomo te ˈʝamas/'],
          ['¿Dónde vives?', 'Where do you live? (informal)', '/ˈdonde ˈbibes/'],
          ['¿Cuánto cuesta?', 'How much does it cost?', '/ˈkwanto ˈkwesta/'],
          ['¿Cuándo abre?', 'When does it open?', '/ˈkwando ˈabɾe/']
        ])
      ],
      [
        lesson('Likes and dislikes', 'grammar', 'Use gusta with one thing or an activity. Use gustan when the things you like are plural.', [
          ['Me gusta leer', 'I like reading', '/me ˈɡusta leˈeɾ/'],
          ['Me gusta el mar', 'I like the sea', '/me ˈɡusta el maɾ/'],
          ['Me gustan los perros', 'I like dogs', '/me ˈɡustan los ˈperos/'],
          ['No me gusta correr', 'I dislike running', '/no me ˈɡusta koˈreɾ/'],
          ['¿Te gustan las películas?', 'Do you like movies?', '/te ˈɡustan las peˈlikulas/']
        ]),
        lesson('Make plans', 'grammar', 'Combine a form of ir with a and an infinitive for a plan. Change voy to vas or vamos when you change the person.', [
          ['Voy a cocinar', 'I am going to cook', '/boj a koθiˈnaɾ/'],
          ['¿Vas a venir?', 'Are you going to come?', '/bas a beˈniɾ/'],
          ['Vamos a salir', 'We are going to go out', '/ˈbamos a saˈliɾ/'],
          ['Van a viajar en tren', 'They are going to travel by train', '/ban a bjaˈxaɾ en tɾen/']
        ]),
        lesson('Polite requests', 'phrases', 'Podría softens a request. Use the form with -a when addressing one person formally and -as with a friend.', [
          ['¿Podría repetirlo?', 'Could you repeat that? (formal)', '/poˈdɾia repeˈtiɾlo/'],
          ['¿Podrías ayudarme?', 'Could you help me? (informal)', '/poˈdɾias aʝuˈdaɾme/'],
          ['¿Me trae agua?', 'Will you bring me water? (formal)', '/me ˈtɾae ˈaɡwa/'],
          ['Quisiera reservar una mesa', 'I would like to book a table', '/kiˈsjeɾa reseɾˈbaɾ ˈuna ˈmesa/']
        ]),
        lesson('In a clothes shop', 'phrases', 'Use una for a feminine noun like camisa. When you refer to it again, attach la to the infinitive in probármela.', [
          ['Busco una camisa', 'I am looking for a shirt', '/ˈbusko ˈuna kaˈmisa/'],
          ['¿Puedo probármela?', 'Can I try it on? (a shirt)', '/ˈpwedo pɾoˈbaɾmela/'],
          ['Me queda grande', 'It is too big for me', '/me ˈkeda ˈɡɾande/'],
          ['¿Tiene otra talla?', 'Do you have another size? (formal)', '/ˈtjene ˈotɾa ˈtaʝa/'],
          ['Me la llevo', 'I will take it (the shirt)', '/me la ˈʝebo/']
        ]),
        lesson('Tell the time', 'grammar', 'Use es la for one o’clock and son las for other hours. Menos counts back from the next hour.', [
          ['Es la una', 'It is one o’clock', '/es la ˈuna/'],
          ['Son las dos y cuarto', 'It is a quarter past two', '/son las dos i ˈkwaɾto/'],
          ['Son las seis y media', 'It is half past six', '/son las sejs i ˈmedja/'],
          ['Son las ocho menos diez', 'It is ten to eight', '/son las ˈotʃo ˈmenos djeθ/']
        ]),
        lesson('Text a friend', 'typing', 'Keep both question marks even in a short message. Type ñ in mañana and the accent in allí.', [
          ['¿Quedamos mañana?', 'Shall we meet tomorrow?', '/keˈdamos maˈɲana/'],
          ['¿A qué hora?', 'At what time?', '/a ke ˈoɾa/'],
          ['A las cinco está bien', 'Five o’clock is fine', '/a las ˈθinko esˈta bjen/'],
          ['Nos vemos allí', 'See you there', '/nos ˈbemos aˈʝi/']
        ])
      ],
      [
        lesson('What happened yesterday', 'grammar', 'For a finished past event, a regular -ar verb takes -é with yo. Regular -er and -ir verbs take -í.', [
          ['Ayer compré pan', 'Yesterday I bought bread', '/aˈʝeɾ komˈpɾe pan/'],
          ['Llamé a mi madre', 'I called my mother', '/ʝaˈme a mi ˈmadɾe/'],
          ['Comí con Luis', 'I had lunch with Luis', '/koˈmi kon lwis/'],
          ['Salí temprano', 'I left early', '/saˈli temˈpɾano/'],
          ['Volví a casa', 'I went back home', '/bolˈbi a ˈkasa/']
        ]),
        lesson('Childhood memories', 'grammar', 'Use the imperfect for past habits or background details. Listen for -aba with -ar verbs and -ía with -er and -ir verbs.', [
          ['Vivía en un pueblo', 'I used to live in a village', '/biˈbia en un ˈpweblo/'],
          ['Jugaba en la plaza', 'I used to play in the square', '/xuˈɡaba en la ˈplaθa/'],
          ['Leía todas las noches', 'I used to read every night', '/leˈia ˈtodas las ˈnotʃes/'],
          ['Mi escuela era pequeña', 'My school was small', '/mi esˈkwela ˈeɾa peˈkeɲa/']
        ]),
        lesson('Tell a story', 'phrases', 'An imperfect verb can set the scene before a completed event interrupts it. Read these lines in order as one story.', [
          ['Llovía mucho', 'It was raining heavily', '/ʝoˈbia ˈmutʃo/'],
          ['Esperaba el autobús', 'I was waiting for the bus', '/espeˈɾaba el awtoˈbus/'],
          ['De repente vi a Ana', 'Suddenly I saw Ana', '/de reˈpente bi a ˈana/'],
          ['Me ofreció su paraguas', 'She offered me her umbrella', '/me ofɾeˈθjo su paˈɾaɡwas/']
        ]),
        lesson('Recent experiences', 'grammar', 'A form of haber plus a participle links a past action to the present. He and has start with a silent h.', [
          ['Ya he comido', 'I have already eaten', '/ʝa e koˈmido/'],
          ['¿Has visto esta serie?', 'Have you seen this series?', '/as ˈbisto ˈesta ˈseɾje/'],
          ['Hemos perdido el tren', 'We have missed the train', '/ˈemos peɾˈdido el tɾen/'],
          ['Todavía no han llegado', 'They have not arrived yet', '/todaˈbia no an ʝeˈɡado/']
        ]),
        lesson('Compare your options', 'grammar', 'Use más or menos with que to compare two things. Use tan with como to express equality.', [
          ['El tren es más rápido', 'The train is faster', '/el tɾen es mas ˈrapido/'],
          ['Cuesta menos que el taxi', 'It costs less than the taxi', '/ˈkwesta ˈmenos ke el ˈtaksi/'],
          ['Es tan cómodo como el coche', 'It is as comfortable as the car', '/es tan ˈkomodo ˈkomo el ˈkotʃe/'],
          ['Es la mejor opción', 'It is the best option', '/es la meˈxoɾ opˈθjon/']
        ]),
        lesson('Explain a delay', 'typing', 'Check the accents in tráfico and llegaré. A final -é added to an infinitive gives the first-person future.', [
          ['Perdona el retraso', 'Sorry for the delay (informal)', '/peɾˈdona el reˈtɾaso/'],
          ['Hay mucho tráfico', 'There is a lot of traffic', '/aj ˈmutʃo ˈtɾafiko/'],
          ['Llegaré en diez minutos', 'I will arrive in ten minutes', '/ʝeɡaˈɾe en djeθ miˈnutos/'],
          ['Gracias por esperar', 'Thanks for waiting', '/ˈɡɾaθjas poɾ espeˈɾaɾ/']
        ])
      ],
      [
        lesson('Give directions', 'grammar', 'For an informal command, gira and cruza use the same form as él or ella in the present. Sigue has a vowel change and sal is irregular.', [
          ['Sigue todo recto', 'Go straight ahead', '/ˈsiɡe ˈtodo ˈrekto/'],
          ['Cruza la calle', 'Cross the street', '/ˈkɾuθa la ˈkaʝe/'],
          ['Gira en la esquina', 'Turn at the corner', '/ˈxiɾa en la esˈkina/'],
          ['Sal por la puerta azul', 'Go out through the blue door', '/sal poɾ la ˈpweɾta aˈθul/']
        ]),
        lesson('Shorten an answer', 'grammar', 'Lo, la, los and las replace things you have already mentioned. Match the gender and number, then put the pronoun before the conjugated verb.', [
          ['Lo tengo', 'I have it (the ticket)', '/lo ˈtenɡo/'],
          ['La encontré', 'I found it (the key)', '/la enkonˈtɾe/'],
          ['Los compré ayer', 'I bought them yesterday (the books)', '/los komˈpɾe aˈʝeɾ/'],
          ['Las dejé en casa', 'I left them at home (the bags)', '/las deˈxe en ˈkasa/']
        ]),
        lesson('Imagine a change', 'grammar', 'For a hypothetical situation, put an imperfect subjunctive after si. Use the conditional ending -ía in the result.', [
          ['Si tuviera más tiempo', 'If I had more time', '/si tuˈbjeɾa mas ˈtjempo/'],
          ['Aprendería a bailar', 'I would learn to dance', '/apɾendeˈɾia a bajˈlaɾ/'],
          ['Si pudiera elegir', 'If I could choose', '/si puˈdjeɾa eleˈxiɾ/'],
          ['Viviría junto al mar', 'I would live by the sea', '/bibiˈɾia ˈxunto al maɾ/']
        ]),
        lesson('Wishes and advice', 'grammar', 'When a wish or recommendation concerns another person, follow que with the subjunctive. Compare tienes with tengas and vienes with vengas.', [
          ['Espero que tengas suerte', 'I hope you have good luck', '/esˈpeɾo ke ˈtenɡas ˈsweɾte/'],
          ['Quiero que vengas', 'I want you to come', '/ˈkjeɾo ke ˈbenɡas/'],
          ['Te aconsejo que descanses', 'I advise you to rest', '/te akonˈsexo ke desˈkanses/'],
          ['Ojalá que salga bien', 'I hope it goes well', '/oxaˈla ke ˈsalɡa bjen/']
        ]),
        lesson('Discuss an idea', 'phrases', 'Start by acknowledging the other person’s view. Follow sin embargo with the concern you want to raise.', [
          ['Entiendo tu punto de vista', 'I understand your point of view', '/enˈtjendo tu ˈpunto de ˈbista/'],
          ['En parte estoy de acuerdo', 'I partly agree', '/en ˈpaɾte esˈtoj de aˈkweɾdo/'],
          ['Sin embargo, hay un riesgo', 'However, there is a risk', '/sin emˈbaɾɡo aj un ˈrjesɡo/'],
          ['¿Qué propones tú?', 'What do you suggest?', '/ke pɾoˈpones tu/']
        ]),
        lesson('Report a problem', 'typing', 'Write a short message to a hotel. Check the double c in calefacción and the accent on í in podrían.', [
          ['Hay un problema en mi habitación', 'There is a problem in my room', '/aj un pɾoˈblema en mi abitaˈθjon/'],
          ['La calefacción no funciona', 'The heating does not work', '/la kalefakˈθjon no funˈθjona/'],
          ['¿Podrían enviar a alguien?', 'Could you send someone? (plural)', '/poˈdɾian emˈbjaɾ a ˈalɡjen/'],
          ['Les agradezco la ayuda', 'I appreciate your help (plural)', '/les aɡɾaˈdeθko la aˈʝuda/']
        ])
      ]
    ]
  };
})();
