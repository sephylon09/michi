// Broad IPA by word. Connected-speech changes and vowel length are omitted.
(() => {
  const lesson = (kind, title, tip, items) => ({ kind, title, tip, items });
  const letters = (title, tip, rows) => lesson('letters', title, tip,
    rows.map(([letter, name, ipa]) => [letter, 'Letter called “' + name + '”', ipa, name]));

  window.courses.it = {
    name: 'Italian', native: 'Italiano', locale: 'it-IT',
    levels: [
      // Beginner 1
      [
        letters('The five vowels', 'Say each vowel without sliding into another sound. The guides use IPA, with ˈ before a stressed syllable.', [
          ['A', 'a', '/a/'],
          ['E', 'e', '/e/'],
          ['I', 'i', '/i/'],
          ['O', 'o', '/o/'],
          ['U', 'u', '/u/']
        ]),
        letters('From B to H', 'C and G have soft sounds in their names, like ch in cheese and j in jam. H is silent in Italian words.', [
          ['B', 'bi', '/bi/'],
          ['C', 'ci', '/tʃi/'],
          ['D', 'di', '/di/'],
          ['F', 'effe', '/ˈɛffe/'],
          ['G', 'gi', '/dʒi/'],
          ['H', 'acca', '/ˈakka/']
        ]),
        letters('From L to R', 'Let your tongue tap the ridge just behind your upper teeth for r. Hold the double consonants in these letter names a little longer.', [
          ['L', 'elle', '/ˈɛlle/'],
          ['M', 'emme', '/ˈɛmme/'],
          ['N', 'enne', '/ˈɛnne/'],
          ['P', 'pi', '/pi/'],
          ['Q', 'cu', '/ku/'],
          ['R', 'erre', '/ˈɛrre/']
        ]),
        letters('S to Z and loanwords', 'S, T, V and Z complete the 21 traditional letters. You’ll also see J, K, W, X and Y in names and borrowed words.', [
          ['S', 'esse', '/ˈɛsse/'],
          ['T', 'ti', '/ti/'],
          ['V', 'vu', '/vu/'],
          ['Z', 'zeta', '/ˈdzɛta/'],
          ['J', 'i lunga', '/i ˈluŋɡa/'],
          ['K', 'cappa', '/ˈkappa/'],
          ['W', 'doppia vu', '/ˈdɔppja vu/'],
          ['X', 'ics', '/iks/'],
          ['Y', 'ipsilon', '/ˈipsilon/']
        ]),
        lesson('sounds', 'Hard and soft sounds', 'Before e and i, c and g usually soften. Add h to keep them hard, as in chi and ghi.', [
          ['casa', 'House', '/ˈkaza/'],
          ['cena', 'Dinner', '/ˈtʃena/'],
          ['chiave', 'Key', '/ˈkjave/'],
          ['gatto', 'Cat', '/ˈɡatto/'],
          ['gelato', 'Ice cream', '/dʒeˈlato/'],
          ['ghiaccio', 'Ice', '/ˈɡjattʃo/']
        ]),
        lesson('typing', 'Type what you hear', 'Type sc for the sh sound before e or i, gn for the middle sound of canyon, and gli for the soft sound in famiglia.', [
          ['pesce', 'Fish', '/ˈpeʃʃe/'],
          ['scimmia', 'Monkey', '/ˈʃimmja/'],
          ['bagno', 'Bathroom', '/ˈbaɲɲo/'],
          ['sogno', 'Dream', '/ˈsoɲɲo/'],
          ['famiglia', 'Family', '/faˈmiʎʎa/'],
          ['figlio', 'Son', '/ˈfiʎʎo/']
        ])
      ],
      // Beginner 2
      [
        lesson('phrases', 'Hello and goodbye', 'Use ciao with friends for both hello and goodbye. Buongiorno and buonasera are good choices with people you’ve just met.', [
          ['Ciao!', 'Hi! · informal', '/ˈtʃao/'],
          ['Buongiorno!', 'Good morning!', '/bwɔnˈdʒorno/'],
          ['Buonasera!', 'Good evening!', '/bwɔnaˈsera/'],
          ['Buonanotte!', 'Good night!', '/bwɔnaˈnɔtte/'],
          ['A presto!', 'See you soon!', '/a ˈprɛsto/'],
          ['Arrivederci!', 'Goodbye!', '/arriveˈdertʃi/']
        ]),
        lesson('words', 'Count to ten', 'Count on your fingers as you listen. Hold the double consonant sounds in quattro, sette and otto.', [
          ['uno', 'One', '/ˈuno/'],
          ['due', 'Two', '/ˈdue/'],
          ['tre', 'Three', '/tre/'],
          ['quattro', 'Four', '/ˈkwattro/'],
          ['cinque', 'Five', '/ˈtʃiŋkwe/'],
          ['sei', 'Six', '/sɛi/'],
          ['sette', 'Seven', '/ˈsɛtte/'],
          ['otto', 'Eight', '/ˈɔtto/'],
          ['nove', 'Nine', '/ˈnɔve/'],
          ['dieci', 'Ten', '/ˈdjɛtʃi/']
        ]),
        lesson('words', 'Food and drink', 'Learn each noun with its article. Many masculine nouns use il, many feminine nouns use la, and both can use l’ before a vowel.', [
          ['il pane', 'The bread', '/il ˈpane/'],
          ['il latte', 'The milk', '/il ˈlatte/'],
          ['la pasta', 'The pasta', '/la ˈpasta/'],
          ['la pizza', 'The pizza', '/la ˈpittsa/'],
          ["l'acqua", 'The water', '/ˈlakkwa/'],
          ["l'arancia", 'The orange · fruit', '/laˈrantʃa/'],
          ['il tè', 'The tea', '/il tɛ/']
        ]),
        lesson('words', 'People you know', 'Listen for the endings. In these pairs, the masculine form ends in o and the feminine form ends in a.', [
          ['amico', 'Male friend', '/aˈmiko/'],
          ['amica', 'Female friend', '/aˈmika/'],
          ['fratello', 'Brother', '/fraˈtɛllo/'],
          ['sorella', 'Sister', '/soˈrɛlla/'],
          ['nonno', 'Grandfather', '/ˈnɔnno/'],
          ['nonna', 'Grandmother', '/ˈnɔnna/']
        ]),
        lesson('sounds', 'Double consonants', 'A longer consonant can change the meaning. Pause briefly on tt and hold the middle l or n in each second word.', [
          ['pala', 'Shovel', '/ˈpala/'],
          ['palla', 'Ball', '/ˈpalla/'],
          ['pena', 'Penalty', '/ˈpena/'],
          ['penna', 'Pen', '/ˈpenna/'],
          ['fato', 'Fate', '/ˈfato/'],
          ['fatto', 'Fact', '/ˈfatto/']
        ]),
        lesson('typing', 'The final accent', 'When the last syllable of a longer word carries the stress, write the accent. Compare è in caffè with é in perché.', [
          ['caffè', 'Coffee', '/kafˈfɛ/'],
          ['città', 'City', '/tʃitˈta/'],
          ['perché', 'Why or because', '/perˈke/'],
          ['università', 'University', '/universiˈta/'],
          ['menù', 'Menu', '/meˈnu/'],
          ['così', 'Like this', '/koˈzi/']
        ])
      ],
      // Beginner 3
      [
        lesson('phrases', 'Meet someone', 'The verb ending usually tells you who is speaking. Try replacing Luca and Roma with your own name and city.', [
          ['Come ti chiami?', 'What’s your name? · informal', '/ˈkome ti ˈkjami/'],
          ['Mi chiamo Luca.', 'My name is Luca.', '/mi ˈkjamo ˈluka/'],
          ['Piacere!', 'Nice to meet you!', '/pjaˈtʃere/'],
          ['Di dove sei?', 'Where are you from?', '/di ˈdove sɛi/'],
          ['Sono di Roma.', 'I’m from Rome.', '/ˈsono di ˈroma/'],
          ['Come stai?', 'How are you? · informal', '/ˈkome stai/'],
          ['Bene, grazie.', 'Fine, thanks.', '/ˈbɛne ˈɡrattsje/']
        ]),
        lesson('grammar', 'Essere and avere', 'Use essere for identity and location. Use avere to say how old you are and to express hunger or thirst.', [
          ['Sono a casa.', 'I’m at home.', '/ˈsono a ˈkaza/'],
          ['Sei qui?', 'Are you here?', '/sɛi kwi/'],
          ['Siamo amici.', 'We’re friends.', '/ˈsjamo aˈmitʃi/'],
          ["Ho vent'anni.", 'I’m twenty years old.', '/ɔ venˈtanni/'],
          ['Hai fame?', 'Are you hungry?', '/ai ˈfame/'],
          ['Abbiamo sete.', 'We’re thirsty.', '/abˈbjamo ˈsete/']
        ]),
        lesson('grammar', 'More than one', 'For these regular nouns, change o or e to i in the plural, and a to e. Remember to change the article too.', [
          ['il libro', 'The book', '/il ˈlibro/'],
          ['i libri', 'The books', '/i ˈlibri/'],
          ['la mela', 'The apple', '/la ˈmela/'],
          ['le mele', 'The apples', '/le ˈmele/'],
          ['lo studente', 'The student · male', '/lo stuˈdɛnte/'],
          ['gli studenti', 'The students · mixed group', '/ʎi stuˈdɛnti/']
        ]),
        lesson('phrases', 'At a café', 'Vorrei softens an order. Use per favore to add please and prego to respond to thanks.', [
          ['Vorrei un caffè.', 'I’d like a coffee.', '/vorˈrɛi un kafˈfɛ/'],
          ['Un cornetto, per favore.', 'A croissant, please.', '/un korˈnetto per faˈvore/'],
          ['Altro?', 'Anything else?', '/ˈaltro/'],
          ['No, grazie.', 'No, thank you.', '/nɔ ˈɡrattsje/'],
          ['Quanto costa?', 'How much is it?', '/ˈkwanto ˈkɔsta/'],
          ['Il conto, per favore.', 'The bill, please.', '/il ˈkonto per faˈvore/'],
          ['Prego!', 'You’re welcome!', '/ˈprɛɡo/']
        ]),
        lesson('phrases', 'Find your way', 'Dove and è combine to form dov’è. Ask for directions with dov’è followed by the place you need.', [
          ['Mi scusi.', 'Excuse me. · formal', '/mi ˈskuzi/'],
          ["Dov'è la stazione?", 'Where is the station?', '/doˈvɛ la statˈtsjone/'],
          ['È lontano?', 'Is it far?', '/ɛ lonˈtano/'],
          ['Sempre dritto.', 'Straight ahead.', '/ˈsɛmpre ˈdritto/'],
          ['A destra.', 'To the right.', '/a ˈdɛstra/'],
          ['A sinistra.', 'To the left.', '/a siˈnistra/']
        ]),
        lesson('typing', 'Meet at the right time', 'Use è with one o’clock and sono with other hours. Write all’una for at one and alle due for at two.', [
          ['Che ore sono?', 'What time is it?', '/ke ˈore ˈsono/'],
          ["È l'una.", 'It’s one o’clock.', '/ɛ ˈluna/'],
          ['Sono le due.', 'It’s two o’clock.', '/ˈsono le ˈdue/'],
          ['A che ora?', 'At what time?', '/a ke ˈora/'],
          ["Ci vediamo all'una.", 'See you at one.', '/tʃi veˈdjamo alˈluna/'],
          ['Alle tre e mezza.', 'At half past three.', '/ˈalle tre e ˈmɛddza/']
        ])
      ],
      // Intermediate 1
      [
        lesson('grammar', 'A daily routine', 'With reflexive verbs, match the little word before the verb to the person doing the action. Use mi for I and ti for you.', [
          ['Mi sveglio presto.', 'I wake up early.', '/mi ˈzveʎʎo ˈprɛsto/'],
          ['Ti alzi alle sette?', 'Do you get up at seven?', '/ti ˈaltsi ˈalle ˈsɛtte/'],
          ['Si prepara in fretta.', 'She gets ready in a hurry.', '/si preˈpara in ˈfretta/'],
          ['Ci laviamo le mani.', 'We wash our hands.', '/tʃi laˈvjamo le ˈmani/'],
          ['A che ora vi svegliate?', 'What time do you all wake up?', '/a ke ˈora vi zveʎˈʎate/']
        ]),
        lesson('grammar', 'A place for everything', 'Prepositions often join the article. Combine a and il to get al, or in and la to get nella.', [
          ['Vado al lavoro.', 'I’m going to work.', '/ˈvado al laˈvoro/'],
          ['Vengo dalla banca.', 'I’m coming from the bank.', '/ˈvɛŋɡo ˈdalla ˈbaŋka/'],
          ['È nella borsa.', 'It’s in the bag.', '/ɛ ˈnella ˈborsa/'],
          ['Le chiavi sono sul tavolo.', 'The keys are on the table.', '/le ˈkjavi ˈsono sul ˈtavolo/'],
          ['Il nome del museo.', 'The name of the museum.', '/il ˈnome del muˈzɛo/']
        ]),
        lesson('grammar', 'Can, must and want', 'Conjugate potere, dovere or volere for the speaker. Keep the action that follows in its infinitive form.', [
          ['Posso entrare?', 'May I come in?', '/ˈpɔsso enˈtrare/'],
          ['Puoi aiutarmi?', 'Can you help me?', '/pwɔi ajuˈtarmi/'],
          ['Devo partire.', 'I have to leave.', '/ˈdɛvo parˈtire/'],
          ['Dobbiamo aspettare.', 'We have to wait.', '/dobˈbjamo aspetˈtare/'],
          ['Vogliamo mangiare qui.', 'We want to eat here.', '/voʎˈʎamo manˈdʒare kwi/']
        ]),
        lesson('phrases', 'Catch a train', 'Use per to name a train’s destination. For a return trip, ask for andata e ritorno.', [
          ['Un biglietto per Milano.', 'A ticket to Milan.', '/un biʎˈʎetto per miˈlano/'],
          ['Solo andata?', 'One way only?', '/ˈsolo anˈdata/'],
          ['Andata e ritorno.', 'A round trip.', '/anˈdata e riˈtorno/'],
          ['Da quale binario parte?', 'Which platform does it leave from?', '/da ˈkwale biˈnarjo ˈparte/'],
          ['Il treno è in ritardo.', 'The train is late.', '/il ˈtrɛno ɛ in riˈtardo/']
        ]),
        lesson('grammar', 'Likes and dislikes', 'With piacere, the thing you like controls the verb. Use piace for one thing or an activity and piacciono for several things.', [
          ['Mi piace il mare.', 'I like the sea.', '/mi ˈpjatʃe il ˈmare/'],
          ['Ti piace leggere?', 'Do you like reading?', '/ti ˈpjatʃe ˈlɛddʒere/'],
          ['Mi piacciono i gatti.', 'I like cats.', '/mi ˈpjattʃono i ˈɡatti/'],
          ['Non ci piace correre.', 'We don’t like running.', '/non tʃi ˈpjatʃe ˈkorrere/'],
          ['Vi piacciono questi libri?', 'Do you all like these books?', '/vi ˈpjattʃono ˈkwesti ˈlibri/']
        ]),
        lesson('typing', 'Text a friend', 'Use the present tense with a time word to arrange something in the near future. Keep an eye on apostrophes and accents.', [
          ['Che fai stasera?', 'What are you doing tonight?', '/ke fai staˈsera/'],
          ['Andiamo al cinema?', 'Shall we go to the cinema?', '/anˈdjamo al ˈtʃinema/'],
          ["È un'ottima idea!", 'It’s an excellent idea!', '/ɛ uˈnɔttima iˈdɛa/'],
          ['Ci vediamo lì alle otto.', 'See you there at eight.', '/tʃi veˈdjamo li ˈalle ˈɔtto/'],
          ['A più tardi!', 'See you later!', '/a pju ˈtardi/']
        ])
      ],
      // Intermediate 2
      [
        lesson('grammar', 'A day in the past', 'For many completed actions, use a present form of avere with a past participle. Watch for irregular forms like fatto and preso.', [
          ['Ho lavorato ieri.', 'I worked yesterday.', '/ɔ lavoˈrato ˈjɛri/'],
          ['Hai dormito bene?', 'Did you sleep well?', '/ai dorˈmito ˈbɛne/'],
          ['Abbiamo visto un film.', 'We watched a film.', '/abˈbjamo ˈvisto un film/'],
          ['Che cosa hai fatto?', 'What did you do?', '/ke ˈkɔza ai ˈfatto/'],
          ['Ho preso il treno.', 'I took the train.', '/ɔ ˈprezo il ˈtrɛno/']
        ]),
        lesson('grammar', 'Arrivals and departures', 'With essere in the past tense, match the ending of the participle to the subject. Listen for o, a, i and e.', [
          ['Marco è arrivato.', 'Marco arrived.', '/ˈmarko ɛ arriˈvato/'],
          ['Anna è partita.', 'Anna left.', '/ˈanna ɛ parˈtita/'],
          ['Siamo andati a Roma.', 'We went to Rome. · mixed group', '/ˈsjamo anˈdati a ˈroma/'],
          ['Le ragazze sono tornate.', 'The girls returned.', '/le raˈɡattse ˈsono torˈnate/'],
          ['Maria si è svegliata.', 'Maria woke up.', '/maˈria si ɛ zveʎˈʎata/']
        ]),
        lesson('grammar', 'Set the scene', 'Use the imperfetto for past routines, descriptions and ongoing events. Contrast it with a completed event such as the phone ringing.', [
          ['Da piccolo giocavo qui.', 'I used to play here as a boy.', '/da ˈpikkolo dʒoˈkavo kwi/'],
          ['Era una bella giornata.', 'It was a beautiful day.', '/ˈɛra ˈuna ˈbɛlla dʒorˈnata/'],
          ['Pioveva molto.', 'It was raining heavily.', '/pjoˈveva ˈmolto/'],
          ['Stavo leggendo.', 'I was reading.', '/ˈstavo ledˈdʒɛndo/'],
          ['Poi è suonato il telefono.', 'Then the phone rang.', '/pɔi ɛ swoˈnato il teˈlɛfono/']
        ]),
        lesson('grammar', 'Replace a noun', 'Put lo, la, li or le before the verb to replace a direct object. Match its gender and number to the noun.', [
          ['Lo conosco.', 'I know him.', '/lo koˈnosko/'],
          ['La vedo spesso.', 'I see her often.', '/la ˈvedo ˈspesso/'],
          ['Li compro oggi.', 'I’m buying them today. · masculine', '/li ˈkompro ˈɔddʒi/'],
          ['Le porto domani.', 'I’ll bring them tomorrow. · feminine', '/le ˈpɔrto doˈmani/'],
          ['Non lo so.', 'I don’t know.', '/non lo sɔ/']
        ]),
        lesson('phrases', 'Try it on', 'Use più and meno before an adjective to compare sizes and prices. Use di before the second item in a comparison.', [
          ['Posso provarlo?', 'Can I try it on? · masculine', '/ˈpɔsso proˈvarlo/'],
          ['È troppo stretto.', 'It’s too tight. · masculine', '/ɛ ˈtrɔppo ˈstretto/'],
          ['Avete una taglia più grande?', 'Do you have a larger size?', '/aˈvete ˈuna ˈtaʎʎa pju ˈɡrande/'],
          ['Questo costa meno di quello.', 'This costs less than that one.', '/ˈkwesto ˈkɔsta ˈmeno di ˈkwello/'],
          ['Lo prendo.', 'I’ll take it. · masculine', '/lo ˈprɛndo/']
        ]),
        lesson('typing', 'Send a travel update', 'Pay attention to the helper verb in each past tense. The writer here is a woman traveling alone.', [
          ['Sono arrivata a Firenze.', 'I arrived in Florence. · female speaker', '/ˈsono arriˈvata a fiˈrɛntse/'],
          ['Ho trovato un albergo.', 'I found a hotel.', '/ɔ troˈvato un alˈbɛrɡo/'],
          ['La camera era pulita.', 'The room was clean.', '/la ˈkamera ˈɛra puˈlita/'],
          ['Ho fatto tante foto.', 'I took lots of pictures.', '/ɔ ˈfatto ˈtante ˈfɔto/'],
          ['Mi sono divertita molto.', 'I had a lot of fun. · female speaker', '/mi ˈsono diverˈtita ˈmolto/']
        ])
      ],
      // Intermediate 3
      [
        lesson('grammar', 'Look ahead', 'Listen for the stressed final vowel in parlerò and sarà. Some future forms shorten their stems, as in andrò from andare.', [
          ['Ne parlerò domani.', 'I’ll talk about it tomorrow.', '/ne parleˈrɔ doˈmani/'],
          ['Quando partirai?', 'When will you leave?', '/ˈkwando partiˈrai/'],
          ['Sarà una sorpresa.', 'It’ll be a surprise.', '/saˈra ˈuna sorˈpreza/'],
          ['Andrò in Italia.', 'I’ll go to Italy.', '/anˈdrɔ in iˈtalja/'],
          ['Ci vedremo presto.', 'We’ll see each other soon.', '/tʃi veˈdremo ˈprɛsto/']
        ]),
        lesson('phrases', 'Polite requests', 'The conditional softens a request or suggestion. Use potrebbe for a polite question to someone you address as Lei.', [
          ['Vorrei prenotare un tavolo.', 'I’d like to book a table.', '/vorˈrɛi prenoˈtare un ˈtavolo/'],
          ['Potrebbe ripetere?', 'Could you repeat that? · formal', '/poˈtrɛbbe riˈpɛtere/'],
          ['Mi darebbe una mano?', 'Would you give me a hand? · formal', '/mi daˈrɛbbe ˈuna ˈmano/'],
          ['Sarebbe possibile domani?', 'Would tomorrow be possible?', '/saˈrɛbbe posˈsibile doˈmani/'],
          ['Preferirei la sera.', 'I’d prefer the evening.', '/preferiˈrɛi la ˈsera/']
        ]),
        lesson('grammar', 'Use ci and ne', 'Use ci for a place you have mentioned. Use ne to refer back to a quantity or to replace a phrase beginning with di.', [
          ['Ci vado spesso.', 'I go there often.', '/tʃi ˈvado ˈspesso/'],
          ['Ci siamo già stati.', 'We’ve already been there. · mixed group', '/tʃi ˈsjamo dʒa ˈstati/'],
          ['Quanti ne vuoi?', 'How many of them do you want? · masculine', '/ˈkwanti ne vwɔi/'],
          ['Ne prendo due.', 'I’ll take two of them.', '/ne ˈprɛndo ˈdue/'],
          ['Che ne pensi?', 'What do you think of it?', '/ke ne ˈpɛnsi/']
        ]),
        lesson('grammar', 'Express uncertainty', 'After penso che or spero che, try the subjunctive. Familiar verbs can look different, such as essere becoming sia.', [
          ['Penso che sia vero.', 'I think it’s true.', '/ˈpɛnso ke ˈsia ˈvero/'],
          ['Spero che tu stia bene.', 'I hope you’re well.', '/ˈspɛro ke tu ˈstia ˈbɛne/'],
          ['Credo che abbiano ragione.', 'I believe they’re right.', '/ˈkredo ke ˈabbjano raˈdʒone/'],
          ['È possibile che piova.', 'It might rain.', '/ɛ posˈsibile ke ˈpjɔva/'],
          ['Dubito che venga.', 'I doubt he’ll come.', '/ˈdubito ke ˈvɛŋɡa/']
        ]),
        lesson('grammar', 'Imagine a different day', 'For an imagined situation, pair se and an imperfect subjunctive with a conditional result. Notice the double s in avessi and fossi.', [
          ['Se avessi tempo, viaggerei.', 'If I had time, I’d travel.', '/se aˈvessi ˈtɛmpo vjaddʒeˈrɛi/'],
          ['Se fossi in te, aspetterei.', 'If I were you, I’d wait.', '/se ˈfossi in te aspetteˈrɛi/'],
          ['Se potessi, verrei.', 'If I could, I’d come.', '/se poˈtessi verˈrɛi/'],
          ['Cosa faresti al mio posto?', 'What would you do in my place?', '/ˈkɔza faˈresti al ˈmio ˈposto/'],
          ['Mi piacerebbe provarci.', 'I’d love to give it a try.', '/mi pjatʃeˈrɛbbe proˈvartʃi/']
        ]),
        lesson('typing', 'Rearrange a meeting', 'Build a polite message by explaining the problem and suggesting a new time. Check the accents on ù, è and ì.', [
          ['Purtroppo ho un impegno.', 'Unfortunately, I have a commitment.', '/purˈtrɔppo ɔ un imˈpeɲɲo/'],
          ['Possiamo spostare la riunione?', 'Can we move the meeting?', '/posˈsjamo spoˈstare la riuˈnjone/'],
          ['Per me è meglio lunedì.', 'Monday is better for me.', '/per me ɛ ˈmɛʎʎo luneˈdi/'],
          ['Le andrebbe bene più tardi?', 'Would later work for you? · formal', '/le anˈdrɛbbe ˈbɛne pju ˈtardi/'],
          ['Grazie per la disponibilità.', 'Thank you for accommodating me.', '/ˈɡrattsje per la disponibiliˈta/']
        ])
      ]
    ]
  };
})();
