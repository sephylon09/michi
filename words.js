'use strict';
// Aligned rows in en, ja, ko, zh, es, fr, it order. Persist by topic and English cue,
// never by display order. Keep cues stable across releases.
const everydayWords = `
#Fruit
apple|pear|peach|plum|apricot|cherry|strawberry|raspberry|blueberry|grape|watermelon|melon|orange|lemon|lime|banana|pineapple|mango|coconut|avocado
りんご|梨|桃|すもも|あんず|さくらんぼ|いちご|ラズベリー|ブルーベリー|ぶどう|すいか|メロン|オレンジ|レモン|ライム|バナナ|パイナップル|マンゴー|ココナッツ|アボカド
사과|배|복숭아|자두|살구|체리|딸기|산딸기|블루베리|포도|수박|멜론|오렌지|레몬|라임|바나나|파인애플|망고|코코넛|아보카도
苹果|梨|桃子|李子|杏子|樱桃|草莓|覆盆子|蓝莓|葡萄|西瓜|甜瓜|橙子|柠檬|青柠|香蕉|菠萝|芒果|椰子|牛油果
la manzana|la pera|el melocotón|la ciruela|el albaricoque|la cereza|la fresa|la frambuesa|el arándano|la uva|la sandía|el melón|la naranja|el limón|la lima|el plátano|la piña|el mango|el coco|el aguacate
la pomme|la poire|la pêche|la prune|l'abricot|la cerise|la fraise|la framboise|la myrtille|le raisin|la pastèque|le melon|l'orange|le citron|le citron vert|la banane|l'ananas|la mangue|la noix de coco|l'avocat
la mela|la pera|la pesca|la prugna|l'albicocca|la ciliegia|la fragola|il lampone|il mirtillo|l'uva|l'anguria|il melone|l'arancia|il limone|il lime|la banana|l'ananas|il mango|il cocco|l'avocado
#Vegetables
carrot|potato|sweet potato|onion|garlic|ginger|tomato|cucumber|lettuce|cabbage|spinach|broccoli|cauliflower|eggplant|pumpkin|corn|mushroom|pea|chili pepper|bell pepper
にんじん|じゃがいも|さつまいも|玉ねぎ|にんにく|生姜|トマト|きゅうり|レタス|キャベツ|ほうれん草|ブロッコリー|カリフラワー|なす|かぼちゃ|とうもろこし|きのこ|えんどう豆|唐辛子|パプリカ
당근|감자|고구마|양파|마늘|생강|토마토|오이|상추|양배추|시금치|브로콜리|콜리플라워|가지|호박|옥수수|버섯|완두콩|고추|파프리카
胡萝卜|土豆|红薯|洋葱|大蒜|生姜|西红柿|黄瓜|生菜|卷心菜|菠菜|西兰花|菜花|茄子|南瓜|玉米|蘑菇|豌豆|辣椒|甜椒
la zanahoria|la patata|el boniato|la cebolla|el ajo|el jengibre|el tomate|el pepino|la lechuga|la col|la espinaca|el brócoli|la coliflor|la berenjena|la calabaza|el maíz|la seta|el guisante|la guindilla|el pimiento
la carotte|la pomme de terre|la patate douce|l'oignon|l'ail|le gingembre|la tomate|le concombre|la laitue|le chou|les épinards|le brocoli|le chou-fleur|l'aubergine|la citrouille|le maïs|le champignon|le petit pois|le piment|le poivron
la carota|la patata|la patata dolce|la cipolla|l'aglio|lo zenzero|il pomodoro|il cetriolo|la lattuga|il cavolo|gli spinaci|il broccolo|il cavolfiore|la melanzana|la zucca|il mais|il fungo|il pisello|il peperoncino|il peperone
#Pantry
salt|sugar|flour|butter|cheese|egg|yogurt|honey|jam|vinegar|olive oil|soy sauce|black pepper|cinnamon|mustard|cream|chocolate|vanilla|peanut|almond
塩|砂糖|小麦粉|バター|チーズ|卵|ヨーグルト|はちみつ|ジャム|酢|オリーブオイル|醤油|黒こしょう|シナモン|マスタード|クリーム|チョコレート|バニラ|ピーナッツ|アーモンド
소금|설탕|밀가루|버터|치즈|달걀|요구르트|꿀|잼|식초|올리브유|간장|후추|계피|겨자|크림|초콜릿|바닐라|땅콩|아몬드
盐|糖|面粉|黄油|奶酪|鸡蛋|酸奶|蜂蜜|果酱|醋|橄榄油|酱油|黑胡椒|肉桂|芥末|奶油|巧克力|香草|花生|杏仁
la sal|el azúcar|la harina|la mantequilla|el queso|el huevo|el yogur|la miel|la mermelada|el vinagre|el aceite de oliva|la salsa de soja|la pimienta negra|la canela|la mostaza|la nata|el chocolate|la vainilla|el cacahuete|la almendra
le sel|le sucre|la farine|le beurre|le fromage|l'œuf|le yaourt|le miel|la confiture|le vinaigre|l'huile d'olive|la sauce soja|le poivre noir|la cannelle|la moutarde|la crème|le chocolat|la vanille|la cacahuète|l'amande
il sale|lo zucchero|la farina|il burro|il formaggio|l'uovo|lo yogurt|il miele|la marmellata|l'aceto|l'olio d'oliva|la salsa di soia|il pepe nero|la cannella|la senape|la panna|il cioccolato|la vaniglia|l'arachide|la mandorla
#Dining out
breakfast|lunch|dinner|dessert|menu|reservation|starter|main course|salad|steak|beef|pork|chicken meat|fish|shrimp|crab|salmon|tuna|tofu|ice cream
朝食|昼食|夕食|デザート|メニュー|予約|前菜|メイン料理|サラダ|ステーキ|牛肉|豚肉|鶏肉|魚|エビ|カニ|サーモン|マグロ|豆腐|アイスクリーム
아침 식사|점심 식사|저녁 식사|디저트|메뉴|예약|전채 요리|메인 요리|샐러드|스테이크|소고기|돼지고기|닭고기|생선|새우|게|연어|참치|두부|아이스크림
早餐|午餐|晚餐|甜点|菜单|预订|前菜|主菜|沙拉|牛排|牛肉|猪肉|鸡肉|鱼|虾|螃蟹|三文鱼|金枪鱼|豆腐|冰淇淋
el desayuno|el almuerzo|la cena|el postre|el menú|la reserva|el entrante|el plato principal|la ensalada|el filete|la carne de vacuno|la carne de cerdo|la carne de pollo|el pescado|la gamba|el cangrejo|el salmón|el atún|el tofu|el helado
le petit déjeuner|le déjeuner|le dîner|le dessert|le menu|la réservation|l'entrée|le plat principal|la salade|le steak|le bœuf|le porc|le poulet|le poisson|la crevette|le crabe|le saumon|le thon|le tofu|la glace
la colazione|il pranzo|la cena|il dolce|il menù|la prenotazione|l'antipasto|il piatto principale|l'insalata|la bistecca|il manzo|la carne di maiale|la carne di pollo|il pesce|il gambero|il granchio|il salmone|il tonno|il tofu|il gelato
#Kitchen
plate|bowl|spoon|fork|knife|chopsticks|drinking glass|cup|bottle|pot|frying pan|kettle|lid|cutting board|sink|oven|microwave|refrigerator|freezer|dishwasher
皿|お椀|スプーン|フォーク|ナイフ|箸|コップ|カップ|瓶|鍋|フライパン|やかん|ふた|まな板|流し台|オーブン|電子レンジ|冷蔵庫|冷凍庫|食器洗い機
접시|그릇|숟가락|포크|칼|젓가락|유리잔|컵|병|냄비|프라이팬|주전자|뚜껑|도마|싱크대|오븐|전자레인지|냉장고|냉동고|식기세척기
盘子|碗|勺子|叉子|刀|筷子|玻璃杯|杯子|瓶子|锅|平底锅|水壶|盖子|砧板|水槽|烤箱|微波炉|冰箱|冰柜|洗碗机
el plato|el cuenco|la cuchara|el tenedor|el cuchillo|los palillos|el vaso|la taza|la botella|la olla|la sartén|el hervidor|la tapa|la tabla de cortar|el fregadero|el horno|el microondas|el frigorífico|el congelador|el lavavajillas
l'assiette|le bol|la cuillère|la fourchette|le couteau|les baguettes|le verre|la tasse|la bouteille|la casserole|la poêle|la bouilloire|le couvercle|la planche à découper|l'évier|le four|le micro-ondes|le réfrigérateur|le congélateur|le lave-vaisselle
il piatto|la ciotola|il cucchiaio|la forchetta|il coltello|le bacchette|il bicchiere|la tazza|la bottiglia|la pentola|la padella|il bollitore|il coperchio|il tagliere|il lavello|il forno|il microonde|il frigorifero|il congelatore|la lavastoviglie
#At home
apartment|living room|bedroom|kitchen|bathroom|balcony|garden|garage|stairs|roof|wall|floor|ceiling|window|door|key|lock|elevator|hallway|basement
アパート|居間|寝室|台所|浴室|バルコニー|庭|車庫|階段|屋根|壁|床|天井|窓|ドア|鍵|錠前|エレベーター|廊下|地下室
아파트|거실|침실|부엌|욕실|발코니|정원|차고|계단|지붕|벽|바닥|천장|창문|문|열쇠|자물쇠|엘리베이터|복도|지하실
公寓|客厅|卧室|厨房|浴室|阳台|花园|车库|楼梯|屋顶|墙壁|地板|天花板|窗户|门|钥匙|锁|电梯|走廊|地下室
el apartamento|el salón|el dormitorio|la cocina|el cuarto de baño|el balcón|el jardín|el garaje|las escaleras|el tejado|la pared|el suelo|el techo|la ventana|la puerta|la llave|la cerradura|el ascensor|el pasillo|el sótano
l'appartement|le salon|la chambre|la cuisine|la salle de bains|le balcon|le jardin|le garage|l'escalier|le toit|le mur|le sol|le plafond|la fenêtre|la porte|la clé|la serrure|l'ascenseur|le couloir|le sous-sol
l'appartamento|il soggiorno|la camera da letto|la cucina|il bagno|il balcone|il giardino|il garage|le scale|il tetto|la parete|il pavimento|il soffitto|la finestra|la porta|la chiave|la serratura|l'ascensore|il corridoio|la cantina
#Furniture
table|chair|desk|sofa|armchair|shelf|bookcase|drawer|wardrobe|bed|mattress|pillow|blanket|sheet|curtain|carpet|mirror|lamp|clock|cushion
テーブル|椅子|机|ソファ|肘掛け椅子|棚|本棚|引き出し|洋服だんす|ベッド|マットレス|枕|毛布|シーツ|カーテン|じゅうたん|鏡|ランプ|時計|クッション
탁자|의자|책상|소파|안락의자|선반|책장|서랍|옷장|침대|매트리스|베개|담요|침대 시트|커튼|카펫|거울|램프|시계|쿠션
桌子|椅子|书桌|沙发|扶手椅|架子|书架|抽屉|衣柜|床|床垫|枕头|毯子|床单|窗帘|地毯|镜子|台灯|钟|靠垫
la mesa|la silla|el escritorio|el sofá|el sillón|el estante|la estantería|el cajón|el armario|la cama|el colchón|la almohada|la manta|la sábana|la cortina|la alfombra|el espejo|la lámpara|el reloj|el cojín
la table|la chaise|le bureau|le canapé|le fauteuil|l'étagère|la bibliothèque|le tiroir|l'armoire|le lit|le matelas|l'oreiller|la couverture|le drap|le rideau|le tapis|le miroir|la lampe|l'horloge|le coussin
il tavolo|la sedia|la scrivania|il divano|la poltrona|lo scaffale|la libreria|il cassetto|l'armadio|il letto|il materasso|il cuscino|la coperta|il lenzuolo|la tenda|il tappeto|lo specchio|la lampada|l'orologio|il cuscino decorativo
#Clothes
shirt|T-shirt|sweater|jacket|coat|dress|skirt|trousers|jeans|shorts|socks|shoes|boots|sandals|hat|scarf|gloves|belt|tie|swimsuit
シャツ|Tシャツ|セーター|ジャケット|コート|ワンピース|スカート|ズボン|ジーンズ|半ズボン|靴下|靴|ブーツ|サンダル|帽子|マフラー|手袋|ベルト|ネクタイ|水着
셔츠|티셔츠|스웨터|재킷|코트|원피스|치마|바지|청바지|반바지|양말|신발|부츠|샌들|모자|목도리|장갑|허리띠|넥타이|수영복
衬衫|T恤|毛衣|夹克|大衣|连衣裙|裙子|裤子|牛仔裤|短裤|袜子|鞋子|靴子|凉鞋|帽子|围巾|手套|腰带|领带|泳衣
la camisa|la camiseta|el jersey|la chaqueta|el abrigo|el vestido|la falda|los pantalones|los vaqueros|los pantalones cortos|los calcetines|los zapatos|las botas|las sandalias|el sombrero|la bufanda|los guantes|el cinturón|la corbata|el bañador
la chemise|le tee-shirt|le pull|la veste|le manteau|la robe|la jupe|le pantalon|le jean|le short|les chaussettes|les chaussures|les bottes|les sandales|le chapeau|l'écharpe|les gants|la ceinture|la cravate|le maillot de bain
la camicia|la maglietta|il maglione|la giacca|il cappotto|il vestito|la gonna|i pantaloni|i jeans|i pantaloncini|i calzini|le scarpe|gli stivali|i sandali|il cappello|la sciarpa|i guanti|la cintura|la cravatta|il costume da bagno
#Body
head|face|hair|forehead|eye|ear|nose|mouth|lip|tooth|tongue|neck|shoulder|arm|elbow|hand|finger|knee|foot|back
頭|顔|髪|おでこ|目|耳|鼻|口|唇|歯|舌|首|肩|腕|ひじ|手|指|ひざ|足|背中
머리|얼굴|머리카락|이마|눈|귀|코|입|입술|이|혀|목|어깨|팔|팔꿈치|손|손가락|무릎|발|등
头|脸|头发|额头|眼睛|耳朵|鼻子|嘴|嘴唇|牙齿|舌头|脖子|肩膀|手臂|胳膊肘|手|手指|膝盖|脚|背部
la cabeza|la cara|el pelo|la frente|el ojo|la oreja|la nariz|la boca|el labio|el diente|la lengua|el cuello|el hombro|el brazo|el codo|la mano|el dedo|la rodilla|el pie|la espalda
la tête|le visage|les cheveux|le front|l'œil|l'oreille|le nez|la bouche|la lèvre|la dent|la langue|le cou|l'épaule|le bras|le coude|la main|le doigt|le genou|le pied|le dos
la testa|il viso|i capelli|la fronte|l'occhio|l'orecchio|il naso|la bocca|il labbro|il dente|la lingua|il collo|la spalla|il braccio|il gomito|la mano|il dito|il ginocchio|il piede|la schiena
#Health
heart|lung|stomach|brain|blood|bone|muscle|skin|health|pain|headache|fever|cough|cold (illness)|allergy|medicine|prescription|bandage|thermometer|ambulance
心臓|肺|胃|脳|血液|骨|筋肉|肌|健康|痛み|頭痛|発熱|せき|風邪|アレルギー|薬|処方箋|包帯|体温計|救急車
심장|폐|위|뇌|피|뼈|근육|피부|건강|통증|두통|발열|기침|감기|알레르기|약|처방전|붕대|체온계|구급차
心脏|肺|胃|大脑|血液|骨头|肌肉|皮肤|健康|疼痛|头痛|发烧|咳嗽|感冒|过敏|药|处方|绷带|体温计|救护车
el corazón|el pulmón|el estómago|el cerebro|la sangre|el hueso|el músculo|la piel|la salud|el dolor|el dolor de cabeza|la fiebre|la tos|el resfriado|la alergia|el medicamento|la receta médica|la venda|el termómetro|la ambulancia
le cœur|le poumon|l'estomac|le cerveau|le sang|l'os|le muscle|la peau|la santé|la douleur|le mal de tête|la fièvre|la toux|le rhume|l'allergie|le médicament|l'ordonnance|le bandage|le thermomètre|l'ambulance
il cuore|il polmone|lo stomaco|il cervello|il sangue|l'osso|il muscolo|la pelle|la salute|il dolore|il mal di testa|la febbre|la tosse|il raffreddore|l'allergia|la medicina|la ricetta medica|la benda|il termometro|l'ambulanza
#Animals
dog|cat|rabbit|hamster|horse|cow|pig|sheep|goat|duck|rooster|bird|mouse|squirrel|fox|wolf|bear|deer|monkey|elephant
犬|猫|うさぎ|ハムスター|馬|牛|豚|羊|ヤギ|アヒル|雄鶏|鳥|ネズミ|リス|キツネ|オオカミ|クマ|鹿|猿|ゾウ
개|고양이|토끼|햄스터|말|소|돼지|양|염소|오리|수탉|새|쥐|다람쥐|여우|늑대|곰|사슴|원숭이|코끼리
狗|猫|兔子|仓鼠|马|牛|猪|绵羊|山羊|鸭子|公鸡|鸟|老鼠|松鼠|狐狸|狼|熊|鹿|猴子|大象
el perro|el gato|el conejo|el hámster|el caballo|la vaca|el cerdo|la oveja|la cabra|el pato|el gallo|el pájaro|el ratón|la ardilla|el zorro|el lobo|el oso|el ciervo|el mono|el elefante
le chien|le chat|le lapin|le hamster|le cheval|la vache|le cochon|le mouton|la chèvre|le canard|le coq|l'oiseau|la souris|l'écureuil|le renard|le loup|l'ours|le cerf|le singe|l'éléphant
il cane|il gatto|il coniglio|il criceto|il cavallo|la mucca|il maiale|la pecora|la capra|l'anatra|il gallo|l'uccello|il topo|lo scoiattolo|la volpe|il lupo|l'orso|il cervo|la scimmia|l'elefante
#Wildlife
tiger|lion|giraffe|zebra|panda|kangaroo|whale|dolphin|shark|octopus|jellyfish|turtle|frog|snake|lizard|butterfly|bee|ant|mosquito|spider
トラ|ライオン|キリン|シマウマ|パンダ|カンガルー|クジラ|イルカ|サメ|タコ|クラゲ|カメ|カエル|ヘビ|トカゲ|チョウ|ハチ|アリ|蚊|クモ
호랑이|사자|기린|얼룩말|판다|캥거루|고래|돌고래|상어|문어|해파리|거북이|개구리|뱀|도마뱀|나비|벌|개미|모기|거미
老虎|狮子|长颈鹿|斑马|熊猫|袋鼠|鲸鱼|海豚|鲨鱼|章鱼|水母|乌龟|青蛙|蛇|蜥蜴|蝴蝶|蜜蜂|蚂蚁|蚊子|蜘蛛
el tigre|el león|la jirafa|la cebra|el panda|el canguro|la ballena|el delfín|el tiburón|el pulpo|la medusa|la tortuga|la rana|la serpiente|el lagarto|la mariposa|la abeja|la hormiga|el mosquito|la araña
le tigre|le lion|la girafe|le zèbre|le panda|le kangourou|la baleine|le dauphin|le requin|la pieuvre|la méduse|la tortue|la grenouille|le serpent|le lézard|le papillon|l'abeille|la fourmi|le moustique|l'araignée
la tigre|il leone|la giraffa|la zebra|il panda|il canguro|la balena|il delfino|lo squalo|il polpo|la medusa|la tartaruga|la rana|il serpente|la lucertola|la farfalla|l'ape|la formica|la zanzara|il ragno
#Landscape
mountain|hill|valley|forest|jungle|desert|beach|island|sea|ocean|river|lake|waterfall|pond|cave|volcano|rock|sand|soil|wave
山|丘|谷|森|ジャングル|砂漠|砂浜|島|海|大洋|川|湖|滝|池|洞窟|火山|岩|砂|土|波
산|언덕|계곡|숲|정글|사막|해변|섬|바다|대양|강|호수|폭포|연못|동굴|화산|바위|모래|흙|파도
山|小山|山谷|森林|丛林|沙漠|海滩|岛屿|海|海洋|河流|湖泊|瀑布|池塘|洞穴|火山|岩石|沙子|土壤|海浪
la montaña|la colina|el valle|el bosque|la selva|el desierto|la playa|la isla|el mar|el océano|el río|el lago|la cascada|el estanque|la cueva|el volcán|la roca|la arena|el suelo|la ola
la montagne|la colline|la vallée|la forêt|la jungle|le désert|la plage|l'île|la mer|l'océan|la rivière|le lac|la cascade|l'étang|la grotte|le volcan|le rocher|le sable|le sol|la vague
la montagna|la collina|la valle|la foresta|la giungla|il deserto|la spiaggia|l'isola|il mare|l'oceano|il fiume|il lago|la cascata|lo stagno|la grotta|il vulcano|la roccia|la sabbia|il suolo|l'onda
#Sky and weather
weather|sky|sun|moon|star|cloud|rain|snow|wind|storm|thunder|lightning|fog|rainbow|temperature|humidity|spring|summer|autumn|winter
天気|空|太陽|月|星|雲|雨|雪|風|嵐|雷鳴|稲妻|霧|虹|気温|湿度|春|夏|秋|冬
날씨|하늘|태양|달|별|구름|비|눈|바람|폭풍|천둥|번개|안개|무지개|기온|습도|봄|여름|가을|겨울
天气|天空|太阳|月亮|星星|云|雨|雪|风|暴风雨|雷声|闪电|雾|彩虹|气温|湿度|春天|夏天|秋天|冬天
el tiempo|el cielo|el sol|la luna|la estrella|la nube|la lluvia|la nieve|el viento|la tormenta|el trueno|el relámpago|la niebla|el arcoíris|la temperatura|la humedad|la primavera|el verano|el otoño|el invierno
le temps|le ciel|le soleil|la lune|l'étoile|le nuage|la pluie|la neige|le vent|la tempête|le tonnerre|l'éclair|le brouillard|l'arc-en-ciel|la température|l'humidité|le printemps|l'été|l'automne|l'hiver
il tempo|il cielo|il sole|la luna|la stella|la nuvola|la pioggia|la neve|il vento|la tempesta|il tuono|il fulmine|la nebbia|l'arcobaleno|la temperatura|l'umidità|la primavera|l'estate|l'autunno|l'inverno
#In town
city|village|neighborhood|park|square (plaza)|bridge|tower|castle|museum|theater|cinema|stadium|zoo|university|hospital|pharmacy|bank|post office|police station|town hall
都市|村|近所|公園|広場|橋|塔|城|博物館|劇場|映画館|スタジアム|動物園|大学|病院|薬局|銀行|郵便局|警察署|市役所
도시|마을|동네|공원|광장|다리|탑|성|박물관|극장|영화관|경기장|동물원|대학교|병원|약국|은행|우체국|경찰서|시청
城市|村庄|街区|公园|广场|桥|塔|城堡|博物馆|剧院|电影院|体育场|动物园|大学|医院|药店|银行|邮局|警察局|市政厅
la ciudad|el pueblo|el barrio|el parque|la plaza|el puente|la torre|el castillo|el museo|el teatro|el cine|el estadio|el zoológico|la universidad|el hospital|la farmacia|el banco|la oficina de correos|la comisaría|el ayuntamiento
la ville|le village|le quartier|le parc|la place|le pont|la tour|le château|le musée|le théâtre|le cinéma|le stade|le zoo|l'université|l'hôpital|la pharmacie|la banque|la poste|le commissariat|la mairie
la città|il villaggio|il quartiere|il parco|la piazza|il ponte|la torre|il castello|il museo|il teatro|il cinema|lo stadio|lo zoo|l'università|l'ospedale|la farmacia|la banca|l'ufficio postale|la stazione di polizia|il municipio
#On the road
car|bus|bicycle|motorcycle|truck|taxi|subway|tram|train|ferry|airplane|boat|road|highway|intersection|crosswalk|traffic light|sidewalk|parking lot|traffic jam
車|バス|自転車|オートバイ|トラック|タクシー|地下鉄|路面電車|電車|フェリー|飛行機|ボート|道路|高速道路|交差点|横断歩道|信号機|歩道|駐車場|渋滞
자동차|버스|자전거|오토바이|트럭|택시|지하철|노면전차|기차|페리|비행기|배|도로|고속도로|교차로|횡단보도|신호등|인도|주차장|교통 체증
汽车|公交车|自行车|摩托车|卡车|出租车|地铁|有轨电车|火车|渡轮|飞机|小船|道路|高速公路|十字路口|人行横道|红绿灯|人行道|停车场|堵车
el coche|el autobús|la bicicleta|la moto|el camión|el taxi|el metro|el tranvía|el tren|el ferri|el avión|el barco|la carretera|la autopista|el cruce|el paso de peatones|el semáforo|la acera|el aparcamiento|el atasco
la voiture|le bus|le vélo|la moto|le camion|le taxi|le métro|le tramway|le train|le ferry|l'avion|le bateau|la route|l'autoroute|le carrefour|le passage piéton|le feu de circulation|le trottoir|le parking|l'embouteillage
l'auto|l'autobus|la bicicletta|la moto|il camion|il taxi|la metropolitana|il tram|il treno|il traghetto|l'aereo|la barca|la strada|l'autostrada|l'incrocio|le strisce pedonali|il semaforo|il marciapiede|il parcheggio|l'ingorgo
#Travel essentials
airport|passport|visa|suitcase|luggage|backpack|flight|boarding pass|boarding gate|seat|departure|arrival|delay|platform|timetable|map|hotel|single room|double room|reception desk
空港|パスポート|ビザ|スーツケース|荷物|リュック|フライト|搭乗券|搭乗口|座席|出発|到着|遅延|ホーム|時刻表|地図|ホテル|シングルルーム|ダブルルーム|フロント
공항|여권|비자|여행 가방|짐|배낭|항공편|탑승권|탑승구|좌석|출발|도착|지연|승강장|시간표|지도|호텔|싱글룸|더블룸|안내 데스크
机场|护照|签证|行李箱|行李|背包|航班|登机牌|登机口|座位|出发|到达|延误|站台|时刻表|地图|酒店|单人间|双人间|前台
el aeropuerto|el pasaporte|el visado|la maleta|el equipaje|la mochila|el vuelo|la tarjeta de embarque|la puerta de embarque|el asiento|la salida|la llegada|el retraso|el andén|el horario|el mapa|el hotel|la habitación individual|la habitación doble|la recepción
l'aéroport|le passeport|le visa|la valise|les bagages|le sac à dos|le vol|la carte d'embarquement|la porte d'embarquement|le siège|le départ|l'arrivée|le retard|le quai|l'horaire|la carte|l'hôtel|la chambre simple|la chambre double|la réception
l'aeroporto|il passaporto|il visto|la valigia|il bagaglio|lo zaino|il volo|la carta d'imbarco|il gate|il posto|la partenza|l'arrivo|il ritardo|il binario|l'orario|la mappa|l'albergo|la camera singola|la camera doppia|la reception
#Shopping
market|supermarket|bakery|bookstore|shopping mall|department store|shop window|fitting room|checkout|basket|shopping cart|price|discount|size|brand|price tag|receipt|refund|warranty|gift
市場|スーパー|パン屋|書店|ショッピングモール|デパート|ショーウィンドウ|試着室|レジ|かご|ショッピングカート|値段|割引|サイズ|ブランド|値札|レシート|返金|保証|贈り物
시장|슈퍼마켓|빵집|서점|쇼핑몰|백화점|쇼윈도|탈의실|계산대|바구니|쇼핑 카트|가격|할인|사이즈|브랜드|가격표|영수증|환불|보증|선물
市场|超市|面包店|书店|购物中心|百货商店|橱窗|试衣间|收银台|篮子|购物车|价格|折扣|尺码|品牌|价签|收据|退款|保修|礼物
el mercado|el supermercado|la panadería|la librería|el centro comercial|los grandes almacenes|el escaparate|el probador|la caja|la cesta|el carrito de la compra|el precio|el descuento|la talla|la marca|la etiqueta del precio|el recibo|el reembolso|la garantía|el regalo
le marché|le supermarché|la boulangerie|la librairie|le centre commercial|le grand magasin|la vitrine|la cabine d'essayage|la caisse|le panier|le chariot|le prix|la réduction|la taille|la marque|l'étiquette de prix|le reçu|le remboursement|la garantie|le cadeau
il mercato|il supermercato|il panificio|la libreria|il centro commerciale|i grandi magazzini|la vetrina|il camerino|la cassa|il cestino|il carrello della spesa|il prezzo|lo sconto|la taglia|la marca|il cartellino del prezzo|la ricevuta|il rimborso|la garanzia|il regalo
#Money
wallet|cash|coin|banknote|credit card|bank account|balance (account)|bank transfer|exchange rate|withdrawal|savings|loan|interest rate|budget|salary|income|expense|rent|tax|insurance
財布|現金|硬貨|紙幣|クレジットカード|銀行口座|残高|銀行振込|為替レート|現金の引き出し|貯金|ローン|金利|予算|給料|収入|支出|家賃|税金|保険
지갑|현금|동전|지폐|신용카드|은행 계좌|잔액|계좌 이체|환율|인출|저축|대출|금리|예산|월급|수입|지출|월세|세금|보험
钱包|现金|硬币|纸币|信用卡|银行账户|余额|银行转账|汇率|取款|储蓄|贷款|利率|预算|工资|收入|支出|房租|税款|保险
la cartera|el efectivo|la moneda|el billete|la tarjeta de crédito|la cuenta bancaria|el saldo|la transferencia bancaria|el tipo de cambio|la retirada de efectivo|los ahorros|el préstamo|el tipo de interés|el presupuesto|el salario|los ingresos|el gasto|el alquiler|el impuesto|el seguro
le portefeuille|les espèces|la pièce de monnaie|le billet de banque|la carte de crédit|le compte bancaire|le solde|le virement bancaire|le taux de change|le retrait|l'épargne|le prêt|le taux d'intérêt|le budget|le salaire|le revenu|la dépense|le loyer|l'impôt|l'assurance
il portafoglio|i contanti|la moneta|la banconota|la carta di credito|il conto bancario|il saldo|il bonifico bancario|il tasso di cambio|il prelievo|i risparmi|il prestito|il tasso di interesse|il bilancio preventivo|lo stipendio|il reddito|la spesa|l'affitto|la tassa|l'assicurazione
#At work
company|team|colleague|customer|project|meeting|presentation|report|contract|signature|deadline|schedule|appointment|task|break|overtime|vacation|job interview|résumé|training
会社|チーム|同僚|顧客|プロジェクト|会議|プレゼンテーション|報告書|契約|署名|締め切り|スケジュール|約束|作業|休憩|残業|休暇|就職面接|履歴書|研修
회사|팀|동료|고객|프로젝트|회의|발표|보고서|계약|서명|마감일|일정|약속|과제|휴식|초과 근무|휴가|채용 면접|이력서|연수
公司|团队|同事|顾客|项目|会议|演示|报告|合同|签名|截止日期|日程|预约|任务|休息|加班|假期|求职面试|简历|培训
la empresa|el equipo|el compañero de trabajo|el cliente|el proyecto|la reunión|la presentación|el informe|el contrato|la firma|la fecha límite|la agenda|la cita|la tarea|el descanso|las horas extra|las vacaciones|la entrevista de trabajo|el currículum|la formación
l'entreprise|l'équipe|le collègue|le client|le projet|la réunion|la présentation|le rapport|le contrat|la signature|la date limite|le planning|le rendez-vous|la tâche|la pause|les heures supplémentaires|les vacances|l'entretien d'embauche|le CV|la formation
l'azienda|la squadra|il collega|il cliente|il progetto|la riunione|la presentazione|il rapporto|il contratto|la firma|la scadenza|il programma|l'appuntamento|il compito|la pausa|gli straordinari|le ferie|il colloquio di lavoro|il curriculum|la formazione
#Digital life
computer|laptop|screen|keyboard|computer mouse|printer|charger|battery|headphones|smartphone|password|website|browser|file|folder|software|network|connection|download|backup
コンピューター|ノートパソコン|画面|キーボード|マウス|プリンター|充電器|電池|ヘッドホン|スマートフォン|パスワード|ウェブサイト|ブラウザー|ファイル|フォルダー|ソフトウェア|ネットワーク|接続|ダウンロード|バックアップ
컴퓨터|노트북|화면|키보드|마우스|프린터|충전기|배터리|헤드폰|스마트폰|비밀번호|웹사이트|브라우저|파일|폴더|소프트웨어|네트워크|연결|다운로드|백업
电脑|笔记本电脑|屏幕|键盘|鼠标|打印机|充电器|电池|耳机|智能手机|密码|网站|浏览器|文件|文件夹|软件|网络|连接|下载|备份
el ordenador|el portátil|la pantalla|el teclado|el ratón de ordenador|la impresora|el cargador|la batería|los auriculares|el teléfono inteligente|la contraseña|el sitio web|el navegador|el archivo|la carpeta|el programa informático|la red|la conexión|la descarga|la copia de seguridad
l'ordinateur|l'ordinateur portable|l'écran|le clavier|la souris d'ordinateur|l'imprimante|le chargeur|la batterie|le casque audio|le smartphone|le mot de passe|le site web|le navigateur|le fichier|le dossier|le logiciel|le réseau|la connexion|le téléchargement|la sauvegarde
il computer|il portatile|lo schermo|la tastiera|il mouse|la stampante|il caricabatterie|la batteria|le cuffie|lo smartphone|la password|il sito web|il browser|il file|la cartella|il software|la rete|la connessione|il download|la copia di sicurezza
#School supplies
pencil|pen|eraser|ruler|scissors|glue|paper|notebook|textbook|dictionary|whiteboard|chalk|calculator|envelope|postcard|bookmark|page|chapter|title|illustration
鉛筆|ペン|消しゴム|定規|はさみ|のり|紙|ノート|教科書|辞書|ホワイトボード|チョーク|電卓|封筒|はがき|しおり|ページ|章|題名|挿絵
연필|펜|지우개|자|가위|풀|종이|공책|교과서|사전|화이트보드|분필|계산기|봉투|엽서|책갈피|페이지|장|제목|삽화
铅笔|钢笔|橡皮|尺子|剪刀|胶水|纸|笔记本|课本|词典|白板|粉笔|计算器|信封|明信片|书签|页|章节|标题|插图
el lápiz|el bolígrafo|la goma de borrar|la regla|las tijeras|el pegamento|el papel|el cuaderno|el libro de texto|el diccionario|la pizarra blanca|la tiza|la calculadora|el sobre|la postal|el marcapáginas|la página|el capítulo|el título|la ilustración
le crayon|le stylo|la gomme|la règle|les ciseaux|la colle|le papier|le cahier|le manuel scolaire|le dictionnaire|le tableau blanc|la craie|la calculatrice|l'enveloppe|la carte postale|le marque-page|la page|le chapitre|le titre|l'illustration
la matita|la penna|la gomma da cancellare|il righello|le forbici|la colla|la carta|il quaderno|il libro di testo|il dizionario|la lavagna bianca|il gesso|la calcolatrice|la busta|la cartolina|il segnalibro|la pagina|il capitolo|il titolo|l'illustrazione
#Language
language|word|sentence|letter (alphabet)|vowel|consonant|syllable|pronunciation|accent|meaning|translation|grammar|noun|verb|adjective|adverb|question|answer|mistake|example
言語|単語|文|文字|母音|子音|音節|発音|アクセント|意味|翻訳|文法|名詞|動詞|形容詞|副詞|質問|答え|間違い|例
언어|단어|문장|글자|모음|자음|음절|발음|억양|의미|번역|문법|명사|동사|형용사|부사|질문|대답|실수|예
语言|单词|句子|字母|元音|辅音|音节|发音|口音|意思|翻译|语法|名词|动词|形容词|副词|问题|答案|错误|例子
el idioma|la palabra|la oración|la letra|la vocal|la consonante|la sílaba|la pronunciación|el acento|el significado|la traducción|la gramática|el sustantivo|el verbo|el adjetivo|el adverbio|la pregunta|la respuesta|el error|el ejemplo
la langue|le mot|la phrase|la lettre|la voyelle|la consonne|la syllabe|la prononciation|l'accent|le sens|la traduction|la grammaire|le nom|le verbe|l'adjectif|l'adverbe|la question|la réponse|l'erreur|l'exemple
la lingua|la parola|la frase|la lettera|la vocale|la consonante|la sillaba|la pronuncia|l'accento|il significato|la traduzione|la grammatica|il sostantivo|il verbo|l'aggettivo|l'avverbio|la domanda|la risposta|l'errore|l'esempio
#Sports
soccer|basketball|tennis|badminton|volleyball|baseball|table tennis|swimming|running|cycling|hiking|skiing|boxing|yoga|gym|swimming pool|ball|racket|match|medal
サッカー|バスケットボール|テニス|バドミントン|バレーボール|野球|卓球|水泳|ランニング|サイクリング|ハイキング|スキー|ボクシング|ヨガ|ジム|プール|ボール|ラケット|試合|メダル
축구|농구|테니스|배드민턴|배구|야구|탁구|수영|달리기|자전거 타기|하이킹|스키|복싱|요가|헬스장|수영장|공|라켓|경기|메달
足球|篮球|网球|羽毛球|排球|棒球|乒乓球|游泳|跑步|骑自行车|徒步旅行|滑雪|拳击|瑜伽|健身房|游泳池|球|球拍|比赛|奖牌
el fútbol|el baloncesto|el tenis|el bádminton|el voleibol|el béisbol|el tenis de mesa|la natación|la carrera a pie|el ciclismo|el senderismo|el esquí|el boxeo|el yoga|el gimnasio|la piscina|la pelota|la raqueta|el partido|la medalla
le football|le basket-ball|le tennis|le badminton|le volley-ball|le baseball|le tennis de table|la natation|la course à pied|le cyclisme|la randonnée|le ski|la boxe|le yoga|la salle de sport|la piscine|le ballon|la raquette|le match|la médaille
il calcio|la pallacanestro|il tennis|il badminton|la pallavolo|il baseball|il tennis da tavolo|il nuoto|la corsa|il ciclismo|l'escursionismo|lo sci|il pugilato|lo yoga|la palestra|la piscina|la palla|la racchetta|la partita|la medaglia
#Art and music
art|painting|drawing|sculpture|portrait|exhibition|artist|paintbrush|color|music|song|singer|concert|piano|guitar|violin|flute|drums|orchestra|stage
芸術|絵画|デッサン|彫刻|肖像画|展覧会|芸術家|絵筆|色|音楽|歌|歌手|コンサート|ピアノ|ギター|バイオリン|フルート|ドラム|オーケストラ|舞台
예술|회화 작품|그림|조각|초상화|전시회|예술가|붓|색깔|음악|노래|가수|콘서트|피아노|기타|바이올린|플루트|드럼|오케스트라|무대
艺术|绘画|素描|雕塑|肖像画|展览|艺术家|画笔|颜色|音乐|歌曲|歌手|音乐会|钢琴|吉他|小提琴|长笛|鼓|管弦乐团|舞台
el arte|la pintura|el dibujo|la escultura|el retrato|la exposición|el artista|el pincel|el color|la música|la canción|el cantante|el concierto|el piano|la guitarra|el violín|la flauta|la batería|la orquesta|el escenario
l'art|la peinture|le dessin|la sculpture|le portrait|l'exposition|l'artiste|le pinceau|la couleur|la musique|la chanson|le chanteur|le concert|le piano|la guitare|le violon|la flûte|la batterie|l'orchestre|la scène
l'arte|il dipinto|il disegno|la scultura|il ritratto|la mostra|l'artista|il pennello|il colore|la musica|la canzone|il cantante|il concerto|il pianoforte|la chitarra|il violino|il flauto|la batteria|l'orchestra|il palco
#Moving around
to go|to come|to return home|to arrive|to depart|to walk|to run|to jump|to swim|to fly|to drive|to enter|to exit|to climb|to descend|to cross|to turn|to stop|to follow|to travel
行く|来る|帰る|着く|出発する|歩く|走る|跳ぶ|泳ぐ|飛ぶ|運転する|入る|出る|登る|下りる|渡る|曲がる|止まる|ついて行く|旅行する
가다|오다|귀가하다|도착하다|출발하다|걷다|달리다|뛰어오르다|수영하다|날다|운전하다|들어가다|나가다|오르다|내려가다|건너다|돌다|멈추다|따라가다|여행하다
去|来|回家|到达|出发|走路|跑|跳|游泳|飞|开车|进入|出去|爬|下去|穿过|转弯|停下|跟随|旅行
ir|venir|volver a casa|llegar|partir|caminar|correr|saltar|nadar|volar|conducir|entrar|salir|subir|bajar|cruzar|girar|parar|seguir|viajar
aller|venir|rentrer chez soi|arriver|partir|marcher|courir|sauter|nager|voler|conduire|entrer|sortir|monter|descendre|traverser|tourner|s'arrêter|suivre|voyager
andare|venire|tornare a casa|arrivare|partire|camminare|correre|saltare|nuotare|volare|guidare|entrare|uscire|salire|scendere|attraversare|girare|fermarsi|seguire|viaggiare
#Daily routines
to wake up|to get up|to wash|to brush your teeth|to shower|to get dressed|to eat|to drink|to cook|to clean|to tidy up|to work|to rest|to sleep|to dream|to sit down|to stand up|to wait|to start|to finish
目を覚ます|起きる|洗う|歯を磨く|シャワーを浴びる|服を着る|食べる|飲む|料理する|掃除する|片付ける|働く|休む|寝る|夢を見る|座る|立つ|待つ|始める|終える
잠에서 깨다|일어나다|씻다|이를 닦다|샤워하다|옷을 입다|먹다|마시다|요리하다|청소하다|정리하다|일하다|쉬다|자다|꿈꾸다|앉다|일어서다|기다리다|시작하다|끝내다
醒来|起床|洗|刷牙|洗澡|穿衣服|吃|喝|做饭|打扫|整理|工作|休息|睡觉|做梦|坐下|站起来|等待|开始|结束
despertarse|levantarse|lavar|cepillarse los dientes|ducharse|vestirse|comer|beber|cocinar|limpiar|ordenar|trabajar|descansar|dormir|soñar|sentarse|ponerse de pie|esperar|empezar|terminar
se réveiller|se lever|laver|se brosser les dents|se doucher|s'habiller|manger|boire|cuisiner|nettoyer|ranger|travailler|se reposer|dormir|rêver|s'asseoir|se mettre debout|attendre|commencer|finir
svegliarsi|alzarsi|lavare|lavarsi i denti|fare la doccia|vestirsi|mangiare|bere|cucinare|pulire|riordinare|lavorare|riposarsi|dormire|sognare|sedersi|mettersi in piedi|aspettare|iniziare|finire
#Communication
to speak|to say|to ask|to answer|to listen|to call by phone|to send|to receive|to explain|to repeat|to tell a story|to describe|to promise|to thank|to apologize|to invite|to greet|to introduce|to agree|to refuse
話す|言う|質問する|答える|耳を傾ける|電話する|送る|受け取る|説明する|繰り返す|物語を語る|描写する|約束する|感謝する|謝る|招待する|挨拶する|紹介する|賛成する|断る
말하다|이야기하다|질문하다|대답하다|듣다|전화하다|보내다|받다|설명하다|반복하다|이야기를 들려주다|묘사하다|약속하다|감사하다|사과하다|초대하다|인사하다|소개하다|동의하다|거절하다
说话|说|提问|回答|听|打电话|发送|收到|解释|重复|讲故事|描述|承诺|感谢|道歉|邀请|打招呼|介绍|同意|拒绝
hablar|decir|preguntar|responder|escuchar|llamar por teléfono|enviar|recibir|explicar|repetir|contar una historia|describir|prometer|agradecer|disculparse|invitar|saludar|presentar|estar de acuerdo|rechazar
parler|dire|demander|répondre|écouter|téléphoner|envoyer|recevoir|expliquer|répéter|raconter une histoire|décrire|promettre|remercier|s'excuser|inviter|saluer|présenter|être d'accord|refuser
parlare|dire|chiedere|rispondere|ascoltare|telefonare|inviare|ricevere|spiegare|ripetere|raccontare una storia|descrivere|promettere|ringraziare|scusarsi|invitare|salutare|presentare|essere d'accordo|rifiutare
#Study skills
to study|to learn|to teach|to read|to write|to draw|to practice|to count|to calculate|to measure|to understand|to memorize|to forget|to remember|to think|to believe|to decide|to choose|to compare|to check
勉強する|学ぶ|教える|読む|書く|描く|練習する|数える|計算する|測る|理解する|暗記する|忘れる|思い出す|考える|信じる|決める|選ぶ|比べる|確認する
공부하다|배우다|가르치다|읽다|쓰다|그리다|연습하다|세다|계산하다|재다|이해하다|외우다|잊다|기억하다|생각하다|믿다|결정하다|고르다|비교하다|확인하다
学习|学|教|读|写|画|练习|数数|计算|测量|理解|背诵|忘记|记住|思考|相信|决定|选择|比较|检查
estudiar|aprender|enseñar|leer|escribir|dibujar|practicar|contar|calcular|medir|entender|memorizar|olvidar|recordar|pensar|creer|decidir|elegir|comparar|comprobar
étudier|apprendre|enseigner|lire|écrire|dessiner|s'entraîner|compter|calculer|mesurer|comprendre|mémoriser|oublier|se souvenir|penser|croire|décider|choisir|comparer|vérifier
studiare|imparare|insegnare|leggere|scrivere|disegnare|esercitarsi|contare|calcolare|misurare|capire|memorizzare|dimenticare|ricordare|pensare|credere|decidere|scegliere|confrontare|controllare
#Hands at work
to open|to close|to push|to pull|to hold|to lift|to carry|to put down|to pick up|to throw|to catch|to touch|to cut|to fold|to tie|to build|to repair|to break|to turn on|to turn off
開ける|閉める|押す|引く|持つ|持ち上げる|運ぶ|置く|拾う|投げる|捕まえる|触る|切る|折る|結ぶ|建てる|修理する|壊す|つける|消す
열다|닫다|밀다|당기다|쥐다|들어 올리다|나르다|내려놓다|줍다|던지다|잡다|만지다|자르다|접다|묶다|짓다|수리하다|부수다|켜다|끄다
打开|关上|推|拉|握住|举起|搬运|放下|捡起|扔|接住|触摸|切|折叠|绑|建造|修理|打破|开启|关闭
abrir|cerrar|empujar|tirar de|sujetar|levantar|llevar|dejar en el suelo|recoger|lanzar|atrapar|tocar|cortar|doblar|atar|construir|reparar|romper|encender|apagar
ouvrir|fermer|pousser|tirer|tenir|soulever|porter|poser|ramasser|lancer|attraper|toucher|couper|plier|attacher|construire|réparer|casser|allumer|éteindre
aprire|chiudere|spingere|tirare|tenere|sollevare|trasportare|posare|raccogliere|lanciare|afferrare|toccare|tagliare|piegare|legare|costruire|riparare|rompere|accendere|spegnere
#Out and about
to buy|to sell|to pay|to spend money|to save money|to borrow|to lend|to give|to share|to exchange|to order food|to book|to cancel|to look for|to find|to lose|to meet|to visit|to help|to show
買う|売る|払う|お金を使う|貯金する|借りる|貸す|あげる|分け合う|交換する|料理を注文する|予約する|取り消す|探す|見つける|なくす|会う|訪ねる|手伝う|見せる
사다|팔다|지불하다|돈을 쓰다|저축하다|빌리다|빌려주다|주다|나누다|교환하다|음식을 주문하다|예약하다|취소하다|찾다|발견하다|잃어버리다|만나다|방문하다|돕다|보여 주다
买|卖|付款|花钱|存钱|借入|借出|给|分享|交换|点菜|预订|取消|寻找|找到|丢失|见面|拜访|帮助|展示
comprar|vender|pagar|gastar dinero|ahorrar dinero|pedir prestado|prestar|dar|compartir|intercambiar|pedir comida|reservar|cancelar|buscar|encontrar|perder|quedar con alguien|visitar|ayudar|mostrar
acheter|vendre|payer|dépenser de l'argent|économiser de l'argent|emprunter|prêter|donner|partager|échanger|commander à manger|réserver|annuler|chercher|trouver|perdre|rencontrer|rendre visite|aider|montrer
comprare|vendere|pagare|spendere soldi|risparmiare denaro|prendere in prestito|prestare|dare|condividere|scambiare|ordinare da mangiare|prenotare|annullare|cercare|trovare|perdere|incontrare|andare a trovare|aiutare|mostrare
#Opposites
big|small|long|short (length)|wide|narrow|heavy|light (weight)|fast|slow|new|old (object)|clean|dirty|easy|difficult|expensive|cheap|near|far
大きい|小さい|長い|短い|広い|狭い|重い|軽い|速い|遅い|新しい|古い|清潔な|汚い|簡単な|難しい|高い|安い|近い|遠い
크다|작다|길다|짧다|넓다|좁다|무겁다|가볍다|빠르다|느리다|새롭다|오래되다|깨끗하다|더럽다|쉽다|어렵다|비싸다|싸다|가깝다|멀다
大|小|长|短|宽|窄|重|轻|快|慢|新|旧|干净|脏|容易|难|贵|便宜|近|远
grande|pequeño|largo|corto|ancho|estrecho|pesado|ligero|rápido|lento|nuevo|viejo|limpio|sucio|fácil|difícil|caro|barato|cerca|lejos
grand|petit|long|court|large|étroit|lourd|léger|rapide|lent|nouveau|vieux|propre|sale|facile|difficile|cher|bon marché|près|loin
grande|piccolo|lungo|corto|largo|stretto|pesante|leggero|veloce|lento|nuovo|vecchio|pulito|sporco|facile|difficile|caro|economico|vicino|lontano
#Feelings
joy|sadness|anger|fear|surprise|hope|worry|relief|happiness|loneliness|love|friendship|trust|courage|patience|curiosity|pride|jealousy|gratitude|disappointment
喜び|悲しみ|怒り|恐怖|驚き|希望|心配|安心|幸せ|孤独|愛|友情|信頼|勇気|忍耐|好奇心|誇り|嫉妬|感謝|失望
기쁨|슬픔|분노|두려움|놀라움|희망|걱정|안도|행복|외로움|사랑|우정|신뢰|용기|인내|호기심|자부심|질투|감사|실망
喜悦|悲伤|愤怒|恐惧|惊讶|希望|担心|宽慰|幸福|孤独|爱|友谊|信任|勇气|耐心|好奇心|自豪|嫉妒|感激|失望
la alegría|la tristeza|la ira|el miedo|la sorpresa|la esperanza|la preocupación|el alivio|la felicidad|la soledad|el amor|la amistad|la confianza|el valor|la paciencia|la curiosidad|el orgullo|los celos|la gratitud|la decepción
la joie|la tristesse|la colère|la peur|la surprise|l'espoir|l'inquiétude|le soulagement|le bonheur|la solitude|l'amour|l'amitié|la confiance|le courage|la patience|la curiosité|la fierté|la jalousie|la gratitude|la déception
la gioia|la tristezza|la rabbia|la paura|la sorpresa|la speranza|la preoccupazione|il sollievo|la felicità|la solitudine|l'amore|l'amicizia|la fiducia|il coraggio|la pazienza|la curiosità|l'orgoglio|la gelosia|la gratitudine|la delusione
#Family
family|parents|mother|father|child|baby|son|daughter|husband|wife|grandfather|grandmother|grandson|granddaughter|twins|couple|relatives|marriage|generation|ancestor
家族|両親|母|父|子供|赤ちゃん|息子|娘|夫|妻|祖父|祖母|男の孫|女の孫|双子|カップル|親戚|結婚|世代|先祖
가족|부모님|어머니|아버지|아이|아기|아들|딸|남편|아내|할아버지|할머니|손자|손녀|쌍둥이|커플|친척|결혼|세대|조상
家庭|父母|母亲|父亲|孩子|婴儿|儿子|女儿|丈夫|妻子|爷爷|奶奶|孙子|孙女|双胞胎|情侣|亲戚|婚姻|一代人|祖先
la familia|los padres|la madre|el padre|el niño|el bebé|el hijo|la hija|el marido|la esposa|el abuelo|la abuela|el nieto|la nieta|los gemelos|la pareja|los parientes|el matrimonio|la generación|el antepasado
la famille|les parents|la mère|le père|l'enfant|le bébé|le fils|la fille|le mari|la femme|le grand-père|la grand-mère|le petit-fils|la petite-fille|les jumeaux|le couple|les proches|le mariage|la génération|l'ancêtre
la famiglia|i genitori|la madre|il padre|il bambino|il neonato|il figlio|la figlia|il marito|la moglie|il nonno|la nonna|il nipote|la nipote|i gemelli|la coppia|i parenti|il matrimonio|la generazione|l'antenato
#Professions
doctor|nurse|dentist|pharmacist|lawyer|engineer|architect|programmer|journalist|photographer|writer|farmer|baker|cook|waiter|driver|pilot|police officer|firefighter|electrician
医者|看護師|歯科医|薬剤師|弁護士|技術者|建築家|プログラマー|記者|写真家|作家|農家|パン職人|料理人|ウェイター|運転手|パイロット|警察官|消防士|電気技師
의사|간호사|치과 의사|약사|변호사|엔지니어|건축가|프로그래머|기자|사진작가|작가|농부|제빵사|요리사|웨이터|운전기사|조종사|경찰관|소방관|전기 기사
医生|护士|牙医|药剂师|律师|工程师|建筑师|程序员|记者|摄影师|作家|农民|面包师|厨师|服务员|司机|飞行员|警察|消防员|电工
el médico|la enfermera|el dentista|el farmacéutico|el abogado|el ingeniero|el arquitecto|el programador|el periodista|el fotógrafo|el escritor|el agricultor|el panadero|el cocinero|el camarero|el conductor|el piloto|el policía|el bombero|el electricista
le médecin|l'infirmière|le dentiste|le pharmacien|l'avocat|l'ingénieur|l'architecte|le programmeur|le journaliste|le photographe|l'écrivain|l'agriculteur|le boulanger|le cuisinier|le serveur|le chauffeur|le pilote|le policier|le pompier|l'électricien
il medico|l'infermiera|il dentista|il farmacista|l'avvocato|l'ingegnere|l'architetto|il programmatore|il giornalista|il fotografo|lo scrittore|l'agricoltore|il panettiere|il cuoco|il cameriere|l'autista|il pilota|il poliziotto|il pompiere|l'elettricista
#Personality
kind|honest|polite|friendly|shy|brave|patient|generous|careful|clever|curious|funny|serious|calm|strict|stubborn|lazy|hardworking|creative|responsible
親切な|正直な|礼儀正しい|人懐っこい|恥ずかしがりの|勇敢な|辛抱強い|気前のいい|慎重な|賢い|好奇心の強い|面白い|真面目な|穏やかな|厳しい|頑固な|怠け者の|勤勉な|創造的な|責任感のある
친절하다|정직하다|예의 바르다|다정하다|수줍다|용감하다|인내심이 있다|관대하다|신중하다|똑똑하다|호기심이 많다|재미있다|진지하다|차분하다|엄격하다|고집이 세다|게으르다|부지런하다|창의적이다|책임감이 있다
善良|诚实|有礼貌|友好|害羞|勇敢|有耐心|慷慨|细心|聪明|好奇|幽默|认真|冷静|严格|固执|懒惰|勤奋|有创意|有责任心
amable|honesto|educado|simpático|tímido|valiente|paciente|generoso|cuidadoso|inteligente|curioso|gracioso|serio|tranquilo|estricto|terco|perezoso|trabajador|creativo|responsable
gentil|honnête|poli|amical|timide|courageux|patient|généreux|prudent|intelligent|curieux|drôle|sérieux|calme|strict|têtu|paresseux|travailleur|créatif|responsable
gentile|onesto|educato|amichevole|timido|coraggioso|paziente|generoso|attento|intelligente|curioso|divertente|serio|calmo|severo|testardo|pigro|laborioso|creativo|responsabile
#Describing things
soft|hard (material)|smooth|rough|thick|thin (material)|deep|shallow|bright|dark|dry|wet|full|empty|strong|weak|round|flat|sharp|dull (blade)
柔らかい|硬い|滑らかな|ざらざらした|厚い|薄い|深い|浅い|明るい|暗い|乾いた|ぬれた|いっぱいの|空っぽの|強い|弱い|丸い|平らな|鋭い|切れ味の悪い
부드럽다|단단하다|매끄럽다|거칠다|두껍다|얇다|깊다|얕다|밝다|어둡다|건조하다|젖다|가득하다|비어 있다|강하다|약하다|둥글다|평평하다|날카롭다|무디다
柔软|坚硬|光滑|粗糙|厚|薄|深|浅|明亮|黑暗|干燥|湿|满|空|强|弱|圆|平坦|锋利|钝
blando|duro|liso|áspero|grueso|fino|profundo|poco profundo|luminoso|oscuro|seco|mojado|lleno|vacío|fuerte|débil|redondo|plano|afilado|desafilado
mou|dur|lisse|rugueux|épais|mince|profond|peu profond|lumineux|sombre|sec|mouillé|plein|vide|fort|faible|rond|plat|tranchant|émoussé
morbido|duro|liscio|ruvido|spesso|sottile|profondo|poco profondo|luminoso|buio|asciutto|bagnato|pieno|vuoto|forte|debole|rotondo|piatto|affilato|spuntato
#Time and frequency
dawn|morning|noon|afternoon|evening|night|midnight|yesterday|today|tomorrow|now|later|soon|already|still|always|often|sometimes|rarely|every day
夜明け|朝|正午|午後|夕方|夜|真夜中|昨日|今日|明日|今|後で|もうすぐ|すでに|まだ|いつも|よく|時々|まれに|毎日
새벽|아침|정오|오후|저녁|밤|자정|어제|오늘|내일|지금|나중에|곧|이미|아직|항상|자주|가끔|드물게|매일
黎明|早上|中午|下午|傍晚|夜晚|午夜|昨天|今天|明天|现在|稍后|很快|已经|仍然|总是|经常|有时候|很少|每天
el amanecer|la mañana|el mediodía|la tarde|el atardecer|la noche|la medianoche|ayer|hoy|mañana|ahora|más tarde|pronto|ya|todavía|siempre|a menudo|a veces|rara vez|cada día
l'aube|le matin|midi|l'après-midi|le soir|la nuit|minuit|hier|aujourd'hui|demain|maintenant|plus tard|bientôt|déjà|encore|toujours|souvent|parfois|rarement|tous les jours
l'alba|la mattina|mezzogiorno|il pomeriggio|la sera|la notte|mezzanotte|ieri|oggi|domani|adesso|più tardi|presto|già|ancora|sempre|spesso|a volte|raramente|ogni giorno
#Where things are
here|there|everywhere|somewhere|inside|outside|above|below|in front of|behind|next to|between|opposite|in the middle|at the edge|upstairs|downstairs|on the left|on the right|nearby
ここ|そこ|至る所|どこか|中|外|上|下|前|後ろ|隣|間|向かい|真ん中|端に|上の階|下の階|左側に|右側に|近くに
여기|거기|어디에나|어딘가|안|밖|위|아래|앞|뒤|옆|사이|맞은편|가운데|가장자리에|위층|아래층|왼쪽에|오른쪽에|근처에
这里|那里|到处|某处|里面|外面|上方|下方|前面|后面|旁边|之间|对面|中间|在边缘|楼上|楼下|在左边|在右边|附近
aquí|allí|en todas partes|en algún lugar|dentro|fuera|encima|debajo|delante de|detrás de|al lado de|entre|enfrente de|en medio|en el borde|en el piso de arriba|en el piso de abajo|a la izquierda|a la derecha|por aquí cerca
ici|là|partout|quelque part|à l'intérieur|à l'extérieur|au-dessus|au-dessous|devant|derrière|à côté de|entre|en face de|au milieu|au bord|à l'étage|en bas|à gauche|à droite|à proximité
qui|lì|ovunque|da qualche parte|dentro|fuori|sopra|sotto|davanti a|dietro|accanto a|tra|di fronte a|in mezzo|al bordo|al piano di sopra|al piano di sotto|a sinistra|a destra|nelle vicinanze
#Amounts
all|half|quarter (fraction)|third (fraction)|double|triple|a little|a lot|enough|too much|more|less|almost|exactly|approximately|at least|at most|several|another one|quantity
全部|半分|四分の一|三分の一|二倍|三倍|少し|たくさん|十分に|多すぎる|もっと|より少なく|ほとんど|ちょうど|約|少なくとも|多くても|いくつか|もう一つ|量
전부|절반|사분의 일|삼분의 일|두 배|세 배|조금|많이|충분히|너무 많이|더|덜|거의|정확히|약|적어도|많아야|여러 개|하나 더|수량
全部|一半|四分之一|三分之一|两倍|三倍|一点儿|很多|足够|太多|更多|更少|几乎|正好|大约|至少|最多|好几个|再来一个|数量
todo|la mitad|un cuarto|un tercio|el doble|el triple|un poco|mucho|suficiente|demasiado|más|menos|casi|exactamente|aproximadamente|al menos|como máximo|varios|otro más|la cantidad
tout|la moitié|un quart|un tiers|le double|le triple|un peu|beaucoup|assez|trop|plus|moins|presque|exactement|environ|au moins|au maximum|plusieurs|encore un|la quantité
tutto|la metà|un quarto|un terzo|il doppio|il triplo|un po'|molto|abbastanza|troppo|più|meno|quasi|esattamente|circa|almeno|al massimo|diversi|un altro|la quantità
#Celebrations
birthday|wedding|anniversary|party|festival|parade|ceremony|invitation|guest|bride|groom|bouquet|candle|balloon|decoration|fireworks|toast (celebration)|greeting card|costume|mask
誕生日|結婚式|記念日|パーティー|祭り|パレード|式典|招待状|招待客|花嫁|花婿|花束|ろうそく|風船|飾り|花火|乾杯|グリーティングカード|衣装|仮面
생일|결혼식|기념일|파티|축제|행진|의식|초대장|손님|신부|신랑|꽃다발|양초|풍선|장식|불꽃놀이|건배|축하 카드|의상|가면
生日|婚礼|周年纪念日|派对|节日|游行|仪式|请柬|客人|新娘|新郎|花束|蜡烛|气球|装饰|烟花|祝酒|贺卡|戏服|面具
el cumpleaños|la boda|el aniversario|la fiesta|el festival|el desfile|la ceremonia|la invitación|el invitado|la novia|el novio|el ramo|la vela|el globo|la decoración|los fuegos artificiales|el brindis|la tarjeta de felicitación|el disfraz|la máscara
l'anniversaire|le mariage|la date anniversaire|la fête|le festival|le défilé|la cérémonie|l'invitation|l'invité|la mariée|le marié|le bouquet|la bougie|le ballon de baudruche|la décoration|le feu d'artifice|le toast|la carte de vœux|le déguisement|le masque
il compleanno|le nozze|l'anniversario|la festa|il festival|la sfilata|la cerimonia|l'invito|l'ospite|la sposa|lo sposo|il mazzo di fiori|la candela|il palloncino|la decorazione|i fuochi d'artificio|il brindisi|il biglietto di auguri|il costume|la maschera
#Hobbies
hobby|reading|photography|gardening|camping|fishing|knitting|sewing|pottery|dancing|singing|chess|board game|video game|jigsaw puzzle|crossword|playing cards|kite|picnic|collection
趣味|読書|写真撮影|園芸|キャンプ|釣り|編み物|裁縫|陶芸|ダンス|歌唱|チェス|ボードゲーム|テレビゲーム|ジグソーパズル|クロスワード|トランプ|たこ|ピクニック|コレクション
취미|독서|사진 촬영|정원 가꾸기|캠핑|낚시|뜨개질|바느질|도예|춤|노래 부르기|체스|보드게임|비디오 게임|직소 퍼즐|십자말풀이|트럼프 카드|연|소풍|수집품
爱好|阅读|摄影|园艺|露营|钓鱼|编织|缝纫|陶艺|跳舞|唱歌|国际象棋|桌游|电子游戏|拼图|填字游戏|扑克牌|风筝|野餐|收藏品
la afición|la lectura|la fotografía|la jardinería|la acampada|la pesca|el tejido de punto|la costura|la alfarería|el baile|el canto|el ajedrez|el juego de mesa|el videojuego|el rompecabezas|el crucigrama|los naipes|la cometa|el pícnic|la colección
le loisir|la lecture|la photographie|le jardinage|le camping|la pêche|le tricot|la couture|la poterie|la danse|le chant|les échecs|le jeu de société|le jeu vidéo|le puzzle|les mots croisés|les cartes à jouer|le cerf-volant|le pique-nique|la collection
il passatempo|la lettura|la fotografia|il giardinaggio|il campeggio|la pesca|il lavoro a maglia|il cucito|la ceramica|la danza|il canto|gli scacchi|il gioco da tavolo|il videogioco|il puzzle|il cruciverba|le carte da gioco|l'aquilone|il picnic|la collezione
#Finding the way
north|south|east|west|northeast|northwest|southeast|southwest|direction|compass|destination|distance|route|shortcut|detour|entrance|exit|corner|dead end|roundabout
北|南|東|西|北東|北西|南東|南西|方向|方位磁針|目的地|距離|経路|近道|遠回り|入口|出口|曲がり角|行き止まり|環状交差点
북쪽|남쪽|동쪽|서쪽|북동쪽|북서쪽|남동쪽|남서쪽|방향|나침반|목적지|거리|경로|지름길|우회로|입구|출구|모퉁이|막다른 길|회전교차로
北方|南方|东方|西方|东北|西北|东南|西南|方向|指南针|目的地|距离|路线|捷径|绕行路线|入口|出口|拐角|死胡同|环形交叉路口
el norte|el sur|el este|el oeste|el noreste|el noroeste|el sureste|el suroeste|la dirección|la brújula|el destino|la distancia|la ruta|el atajo|el desvío|la entrada|la salida|la esquina|el callejón sin salida|la rotonda
le nord|le sud|l'est|l'ouest|le nord-est|le nord-ouest|le sud-est|le sud-ouest|la direction|la boussole|la destination|la distance|l'itinéraire|le raccourci|le détour|l'entrée|la sortie|le coin|l'impasse|le rond-point
il nord|il sud|l'est|l'ovest|il nord-est|il nord-ovest|il sud-est|il sud-ovest|la direzione|la bussola|la destinazione|la distanza|il percorso|la scorciatoia|la deviazione|l'entrata|l'uscita|l'angolo|il vicolo cieco|la rotatoria
#Climate and nature
climate|weather forecast|sunrise|sunset|shade|sunlight|breeze|dew|frost|hail|drizzle|downpour|typhoon|tornado|drought|flood|earthquake|landslide|wildfire|heat wave
気候|天気予報|日の出|日没|日陰|日光|そよ風|露|霜|ひょう|霧雨|土砂降り|台風|竜巻|干ばつ|洪水|地震|地滑り|山火事|熱波
기후|일기 예보|일출|일몰|그늘|햇빛|산들바람|이슬|서리|우박|이슬비|폭우|태풍|토네이도|가뭄|홍수|지진|산사태|산불|폭염
气候|天气预报|日出|日落|阴凉处|阳光|微风|露水|霜|冰雹|毛毛雨|倾盆大雨|台风|龙卷风|干旱|洪水|地震|山体滑坡|森林火灾|热浪
el clima|el pronóstico del tiempo|la salida del sol|la puesta de sol|la sombra|la luz del sol|la brisa|el rocío|la escarcha|el granizo|la llovizna|el aguacero|el tifón|el tornado|la sequía|la inundación|el terremoto|el deslizamiento de tierra|el incendio forestal|la ola de calor
le climat|les prévisions météo|le lever du soleil|le coucher du soleil|l'ombre|la lumière du soleil|la brise|la rosée|le givre|la grêle|la bruine|l'averse|le typhon|la tornade|la sécheresse|l'inondation|le tremblement de terre|le glissement de terrain|le feu de forêt|la vague de chaleur
il clima|le previsioni del tempo|il sorgere del sole|il tramonto|l'ombra|la luce del sole|la brezza|la rugiada|la brina|la grandine|la pioggerella|l'acquazzone|il tifone|il tornado|la siccità|l'inondazione|il terremoto|la frana|l'incendio boschivo|l'ondata di caldo
#Tools
hammer|nail (hardware)|screw|screwdriver|wrench|pliers|saw|drill|ladder|tape measure|toolbox|paint roller|sandpaper|shovel|rake|rope|chain|flashlight|padlock|wheelbarrow
金づち|くぎ|ねじ|ドライバー|レンチ|ペンチ|のこぎり|ドリル|はしご|巻き尺|工具箱|塗装ローラー|紙やすり|シャベル|熊手|ロープ|鎖|懐中電灯|南京錠|一輪手押し車
망치|못|나사|드라이버|렌치|펜치|톱|드릴|사다리|줄자|공구함|페인트 롤러|사포|삽|갈퀴|밧줄|사슬|손전등|자물쇠|외바퀴 손수레
锤子|钉子|螺丝|螺丝刀|扳手|钳子|锯子|电钻|梯子|卷尺|工具箱|滚筒刷|砂纸|铲子|耙子|绳子|链条|手电筒|挂锁|独轮手推车
el martillo|el clavo|el tornillo|el destornillador|la llave inglesa|los alicates|la sierra|el taladro|la escalera de mano|la cinta métrica|la caja de herramientas|el rodillo de pintura|el papel de lija|la pala|el rastrillo|la cuerda|la cadena|la linterna|el candado|la carretilla
le marteau|le clou|la vis|le tournevis|la clé anglaise|la pince|la scie|la perceuse|l'échelle|le mètre ruban|la boîte à outils|le rouleau à peinture|le papier de verre|la pelle|le râteau|la corde|la chaîne|la lampe de poche|le cadenas|la brouette
il martello|il chiodo|la vite|il cacciavite|la chiave inglese|le pinze|la sega|il trapano|la scala a pioli|il metro a nastro|la cassetta degli attrezzi|il rullo da pittura|la carta vetrata|la pala|il rastrello|la corda|la catena|la torcia|il lucchetto|la carriola
#Cooking verbs
to peel|to chop finely|to slice|to grate|to mix|to stir|to knead|to pour|to add|to season|to boil water|to steam|to deep-fry|to bake|to grill|to heat up|to cool down|to freeze food|to taste|to serve food
皮をむく|みじん切りにする|薄切りにする|すりおろす|混ぜる|かき混ぜる|こねる|注ぐ|加える|味付けする|お湯を沸かす|蒸す|揚げる|オーブンで焼く|網で焼く|温める|冷ます|冷凍する|味見する|料理を出す
껍질을 벗기다|잘게 다지다|얇게 썰다|강판에 갈다|섞다|젓다|반죽하다|붓다|넣다|간을 하다|물을 끓이다|찌다|튀기다|오븐에 굽다|석쇠에 굽다|데우다|식히다|냉동하다|맛보다|음식을 내다
削皮|切碎|切片|擦丝|混合|搅拌|揉面|倒入|加入|调味|烧水|蒸|油炸|烘烤|烧烤|加热|放凉|冷冻食物|品尝|上菜
pelar|picar fino|cortar en rodajas|rallar|mezclar|remover|amasar|verter|añadir|sazonar|hervir agua|cocinar al vapor|freír en abundante aceite|hornear|asar a la parrilla|calentar|enfriar|congelar alimentos|probar|servir la comida
éplucher|hacher finement|couper en tranches|râper|mélanger|remuer|pétrir|verser|ajouter|assaisonner|faire bouillir de l'eau|cuire à la vapeur|faire frire|cuire au four|griller|réchauffer|refroidir|congeler des aliments|goûter|servir le repas
sbucciare|tritare finemente|affettare|grattugiare|mescolare|rimestare|impastare|versare|aggiungere|condire|far bollire l'acqua|cuocere al vapore|friggere in olio profondo|cuocere al forno|grigliare|riscaldare|raffreddare|congelare gli alimenti|assaggiare|servire il pasto
#Textiles
fabric|cotton|wool|silk|linen|denim|velvet|lace|thread|needle|button|zipper|pocket|sleeve|collar (shirt)|seam|ribbon|stripe|pattern|sewing machine
布|綿|羊毛|絹|麻布|デニム|ベルベット|レース|糸|針|ボタン|ファスナー|ポケット|袖|襟|縫い目|リボン|しま模様|柄|ミシン
직물|면|양모|비단|리넨|데님|벨벳|레이스|실|바늘|단추|지퍼|주머니|소매|옷깃|솔기|리본|줄무늬|무늬|재봉틀
布料|棉花|羊毛|丝绸|亚麻布|牛仔布|天鹅绒|蕾丝|线|针|纽扣|拉链|口袋|袖子|衣领|接缝|丝带|条纹|图案|缝纫机
la tela|el algodón|la lana|la seda|el lino|la tela vaquera|el terciopelo|el encaje|el hilo|la aguja|el botón|la cremallera|el bolsillo|la manga|el cuello de la camisa|la costura|la cinta|la raya|el estampado|la máquina de coser
le tissu|le coton|la laine|la soie|le lin|le denim|le velours|la dentelle|le fil|l'aiguille|le bouton|la fermeture éclair|la poche|la manche|le col|la couture|le ruban|la rayure|le motif|la machine à coudre
il tessuto|il cotone|la lana|la seta|il lino|il denim|il velluto|il pizzo|il filo|l'ago|il bottone|la cerniera|la tasca|la manica|il colletto|la cucitura|il nastro|la riga|il motivo|la macchina da cucire
#Personal care
soap|shampoo|conditioner (hair)|toothbrush|toothpaste|dental floss|towel|comb|hairbrush|hair dryer|razor|sunscreen|moisturizer|lipstick|perfume|deodorant|nail clippers|contact lenses|eyeglasses|tissue
石けん|シャンプー|コンディショナー|歯ブラシ|歯磨き粉|デンタルフロス|タオル|くし|ヘアブラシ|ドライヤー|かみそり|日焼け止め|保湿クリーム|口紅|香水|デオドラント|爪切り|コンタクトレンズ|眼鏡|ティッシュ
비누|샴푸|린스|칫솔|치약|치실|수건|빗|헤어브러시|헤어드라이어|면도기|자외선 차단제|보습제|립스틱|향수|데오도란트|손톱깎이|콘택트렌즈|안경|화장지
肥皂|洗发水|护发素|牙刷|牙膏|牙线|毛巾|梳子|发刷|吹风机|剃须刀|防晒霜|保湿霜|口红|香水|除臭剂|指甲刀|隐形眼镜|眼镜|纸巾
el jabón|el champú|el acondicionador|el cepillo de dientes|la pasta de dientes|el hilo dental|la toalla|el peine|el cepillo de pelo|el secador de pelo|la maquinilla de afeitar|el protector solar|la crema hidratante|el pintalabios|el perfume|el desodorante|el cortauñas|las lentillas|las gafas|el pañuelo de papel
le savon|le shampoing|l'après-shampoing|la brosse à dents|le dentifrice|le fil dentaire|la serviette|le peigne|la brosse à cheveux|le sèche-cheveux|le rasoir|la crème solaire|la crème hydratante|le rouge à lèvres|le parfum|le déodorant|le coupe-ongles|les lentilles de contact|les lunettes|le mouchoir en papier
il sapone|lo shampoo|il balsamo|lo spazzolino da denti|il dentifricio|il filo interdentale|l'asciugamano|il pettine|la spazzola per capelli|l'asciugacapelli|il rasoio|la crema solare|la crema idratante|il rossetto|il profumo|il deodorante|il tagliaunghie|le lenti a contatto|gli occhiali|il fazzoletto di carta
#Office supplies
stapler|staple|paper clip|pushpin|sticky note|adhesive tape|marker pen|highlighter|ink|stamp pad|binder|name tag|business card|calendar|clipboard|photocopier|scanner|projector|shredder|wastebasket
ホッチキス|ホッチキスの針|クリップ|画びょう|付箋|粘着テープ|マーカー|蛍光ペン|インク|スタンプ台|バインダー|名札|名刺|カレンダー|クリップボード|コピー機|スキャナー|プロジェクター|シュレッダー|ごみ箱
스테이플러|스테이플러 심|클립|압정|점착 메모지|접착테이프|마커 펜|형광펜|잉크|인주|바인더|명찰|명함|달력|클립보드|복사기|스캐너|프로젝터|문서 세단기|휴지통
订书机|订书钉|回形针|图钉|便利贴|胶带|记号笔|荧光笔|墨水|印台|活页夹|名牌|名片|日历|写字夹板|复印机|扫描仪|投影仪|碎纸机|废纸篓
la grapadora|la grapa|el clip|la chincheta|la nota adhesiva|la cinta adhesiva|el rotulador|el subrayador|la tinta|la almohadilla para sellos|el archivador|la tarjeta identificativa|la tarjeta de visita|el calendario|el portapapeles|la fotocopiadora|el escáner|el proyector|la destructora de papel|la papelera
l'agrafeuse|l'agrafe|le trombone|la punaise|la note adhésive|le ruban adhésif|le marqueur|le surligneur|l'encre|le tampon encreur|le classeur|le badge nominatif|la carte de visite|le calendrier|le porte-bloc|la photocopieuse|le scanner|le projecteur|le destructeur de documents|la corbeille à papier
la spillatrice|il punto metallico|la graffetta|la puntina|il foglietto adesivo|il nastro adesivo|il pennarello|l'evidenziatore|l'inchiostro|il tampone per timbri|il raccoglitore|il cartellino identificativo|il biglietto da visita|il calendario|la cartellina con pinza|la fotocopiatrice|lo scanner|il proiettore|il distruggidocumenti|il cestino
#Beverages
drinking water|mineral water|sparkling water|tap water|lemonade|orange juice|apple juice|coconut water|smoothie|milkshake|soy milk|oat milk|green tea|black tea|herbal tea|iced tea|hot chocolate|espresso|cappuccino|iced coffee
飲料水|ミネラルウォーター|炭酸水|水道水|レモネード|オレンジジュース|りんごジュース|ココナッツウォーター|スムージー|ミルクシェイク|豆乳|オーツミルク|緑茶|紅茶|ハーブティー|アイスティー|ホットチョコレート|エスプレッソ|カプチーノ|アイスコーヒー
식수|생수|탄산수|수돗물|레모네이드|오렌지 주스|사과 주스|코코넛 워터|스무디|밀크셰이크|두유|귀리 우유|녹차|홍차|허브차|아이스티|핫초코|에스프레소|카푸치노|아이스커피
饮用水|矿泉水|气泡水|自来水|柠檬水|橙汁|苹果汁|椰子水|果蔬昔|奶昔|豆浆|燕麦奶|绿茶|红茶|花草茶|冰茶|热巧克力|浓缩咖啡|卡布奇诺|冰咖啡
el agua potable|el agua mineral|el agua con gas|el agua del grifo|la limonada|el zumo de naranja|el zumo de manzana|el agua de coco|el batido de frutas|el batido de leche|la leche de soja|la leche de avena|el té verde|el té negro|la infusión|el té helado|el chocolate caliente|el café expreso|el capuchino|el café con hielo
l'eau potable|l'eau minérale|l'eau gazeuse|l'eau du robinet|la citronnade|le jus d'orange|le jus de pomme|l'eau de coco|le smoothie|le milk-shake|le lait de soja|le lait d'avoine|le thé vert|le thé noir|la tisane|le thé glacé|le chocolat chaud|l'expresso|le cappuccino|le café glacé
l'acqua potabile|l'acqua minerale|l'acqua frizzante|l'acqua del rubinetto|la limonata|il succo d'arancia|il succo di mela|l'acqua di cocco|il frullato|il frappè|il latte di soia|il latte d'avena|il tè verde|il tè nero|la tisana|il tè freddo|la cioccolata calda|l'espresso|il cappuccino|il caffè freddo
#Housekeeping
broom|dustpan|mop|bucket|vacuum cleaner|sponge|cleaning cloth|detergent|garbage bag|dust|dirt|stain|laundry|washing machine|clothes dryer|clothesline|hanger|iron (appliance)|ironing board|laundry basket
ほうき|ちりとり|モップ|バケツ|掃除機|スポンジ|雑巾|洗剤|ごみ袋|ほこり|汚れ|しみ|洗濯物|洗濯機|衣類乾燥機|物干しひも|ハンガー|アイロン|アイロン台|洗濯かご
빗자루|쓰레받기|대걸레|양동이|진공청소기|스펀지|걸레|세제|쓰레기봉투|먼지|때|얼룩|빨래|세탁기|의류 건조기|빨랫줄|옷걸이|다리미|다리미판|빨래 바구니
扫帚|簸箕|拖把|水桶|吸尘器|海绵|抹布|洗涤剂|垃圾袋|灰尘|污垢|污渍|待洗衣物|洗衣机|干衣机|晾衣绳|衣架|熨斗|熨衣板|洗衣篮
la escoba|el recogedor|la fregona|el cubo|la aspiradora|la esponja|el trapo|el detergente|la bolsa de basura|el polvo|la suciedad|la mancha|la colada|la lavadora|la secadora|el tendedero|la percha|la plancha|la tabla de planchar|el cesto de la ropa
le balai|la pelle à poussière|la serpillière|le seau|l'aspirateur|l'éponge|le chiffon|le détergent|le sac-poubelle|la poussière|la saleté|la tache|le linge|la machine à laver|le sèche-linge|la corde à linge|le cintre|le fer à repasser|la table à repasser|le panier à linge
la scopa|la paletta|il mocio|il secchio|l'aspirapolvere|la spugna|lo straccio|il detersivo|il sacco della spazzatura|la polvere|lo sporco|la macchia|il bucato|la lavatrice|l'asciugatrice|il filo per stendere|la gruccia|il ferro da stiro|l'asse da stiro|il cesto della biancheria
#Body details
eyebrow|eyelash|cheek|chin|beard|mustache|throat|chest|waist|hip|wrist|palm (hand)|thumb|fingernail|leg|thigh|ankle|heel|toe|joint
眉毛|まつ毛|頬|あご|あごひげ|口ひげ|喉|胸|ウエスト|腰|手首|手のひら|親指|手の爪|脚|太もも|足首|かかと|足の指|関節
눈썹|속눈썹|볼|턱|턱수염|콧수염|목구멍|가슴|허리|엉덩이|손목|손바닥|엄지손가락|손톱|다리|허벅지|발목|발뒤꿈치|발가락|관절
眉毛|睫毛|脸颊|下巴|络腮胡|小胡子|喉咙|胸部|腰|髋部|手腕|手掌|拇指|手指甲|腿|大腿|脚踝|脚后跟|脚趾|关节
la ceja|la pestaña|la mejilla|la barbilla|la barba|el bigote|la garganta|el pecho|la cintura|la cadera|la muñeca|la palma de la mano|el pulgar|la uña de la mano|la pierna|el muslo|el tobillo|el talón|el dedo del pie|la articulación
le sourcil|le cil|la joue|le menton|la barbe|la moustache|la gorge|la poitrine|la taille|la hanche|le poignet|la paume|le pouce|l'ongle de la main|la jambe|la cuisse|la cheville|le talon|l'orteil|l'articulation
il sopracciglio|il ciglio|la guancia|il mento|la barba|i baffi|la gola|il petto|la vita|l'anca|il polso|il palmo della mano|il pollice|l'unghia della mano|la gamba|la coscia|la caviglia|il tallone|il dito del piede|l'articolazione
#School subjects
mathematics|physics|chemistry|biology|history|geography|literature|philosophy|psychology|economics|sociology|political science|linguistics|computer science|physical education|engineering|medicine (field)|law|accounting|statistics
数学|物理学|化学|生物学|歴史|地理学|文学|哲学|心理学|経済学|社会学|政治学|言語学|コンピューター科学|体育|工学|医学|法学|会計学|統計学
수학|물리학|화학|생물학|역사|지리학|문학|철학|심리학|경제학|사회학|정치학|언어학|컴퓨터 과학|체육|공학|의학|법학|회계학|통계학
数学|物理学|化学|生物学|历史|地理学|文学|哲学|心理学|经济学|社会学|政治学|语言学|计算机科学|体育|工程学|医学|法学|会计学|统计学
las matemáticas|la física|la química|la biología|la historia|la geografía|la literatura|la filosofía|la psicología|la economía|la sociología|las ciencias políticas|la lingüística|la informática|la educación física|la ingeniería|la medicina|el derecho|la contabilidad|la estadística
les mathématiques|la physique|la chimie|la biologie|l'histoire|la géographie|la littérature|la philosophie|la psychologie|l'économie|la sociologie|la science politique|la linguistique|l'informatique|l'éducation physique|l'ingénierie|la médecine|le droit|la comptabilité|les statistiques
la matematica|la fisica|la chimica|la biologia|la storia|la geografia|la letteratura|la filosofia|la psicologia|l'economia|la sociologia|le scienze politiche|la linguistica|l'informatica|l'educazione fisica|l'ingegneria|la medicina|il diritto|la contabilità|la statistica
#Mail and delivery
mailbox|parcel|letter (mail)|address|postal code|sender|recipient|postage|delivery|courier|tracking number|package label|cardboard box|bubble wrap|shipping fee|registered mail|airmail|customs|warehouse|return address
郵便受け|小包|手紙|住所|郵便番号|差出人|受取人|郵便料金|配達|配達員|追跡番号|送り状|段ボール箱|気泡緩衝材|送料|書留郵便|航空便|税関|倉庫|差出人住所
우편함|소포|편지|주소|우편번호|보내는 사람|받는 사람|우편 요금|배달|택배 기사|운송장 번호|배송 라벨|골판지 상자|에어캡|배송비|등기 우편|항공 우편|세관|창고|반송 주소
信箱|包裹|信件|地址|邮政编码|寄件人|收件人|邮资|配送|快递员|快递单号|包裹标签|纸箱|气泡膜|运费|挂号信|航空邮件|海关|仓库|退件地址
el buzón|el paquete|la carta|la dirección|el código postal|el remitente|el destinatario|el franqueo|la entrega|el mensajero|el número de seguimiento|la etiqueta del paquete|la caja de cartón|el plástico de burbujas|los gastos de envío|el correo certificado|el correo aéreo|la aduana|el almacén|la dirección del remitente
la boîte aux lettres|le colis|la lettre|l'adresse|le code postal|l'expéditeur|le destinataire|l'affranchissement|la livraison|le coursier|le numéro de suivi|l'étiquette du colis|la boîte en carton|le papier bulle|les frais de port|le courrier recommandé|le courrier aérien|la douane|l'entrepôt|l'adresse de retour
la cassetta delle lettere|il pacco|la lettera|l'indirizzo|il codice postale|il mittente|il destinatario|l'affrancatura|la consegna|il corriere|il numero di tracciamento|l'etichetta del pacco|la scatola di cartone|il pluriball|le spese di spedizione|la raccomandata|la posta aerea|la dogana|il magazzino|l'indirizzo del mittente
#Color palette
red|blue|green|yellow|black|white|orange (color)|pink|purple|gray|brown|beige|navy blue|sky blue|turquoise|lavender (color)|golden|silvery|transparent|multicolored
赤|青|緑|黄色|黒|白|オレンジ色|ピンク|紫|灰色|茶色|ベージュ|紺色|空色|青緑色|薄紫色|金色の|銀色の|透明な|色とりどりの
빨간색|파란색|초록색|노란색|검은색|흰색|주황색|분홍색|보라색|회색|갈색|베이지색|남색|하늘색|청록색|연보라색|금빛의|은빛의|투명하다|형형색색의
红色|蓝色|绿色|黄色|黑色|白色|橙色|粉红色|紫色|灰色|棕色|米色|藏蓝色|天蓝色|青绿色|淡紫色|金色的|银色的|透明的|五颜六色的
rojo|azul|verde|amarillo|negro|blanco|naranja|rosa|morado|gris|marrón|beige|azul marino|azul cielo|turquesa|lavanda|dorado|plateado|transparente|multicolor
rouge|bleu|vert|jaune|noir|blanc|orange|rose|violet|gris|marron|beige|bleu marine|bleu ciel|turquoise|lavande|doré|argenté|transparent|multicolore
rosso|blu|verde|giallo|nero|bianco|arancione|rosa|viola|grigio|marrone|beige|blu marino|azzurro|turchese|lavanda|dorato|argentato|trasparente|multicolore
#Numbers and operations
number|digit|total|average|difference|addition|subtraction|multiplication|division|remainder|fraction|numerator|denominator|percentage|decimal point|equation|formula|even number|odd number|negative number
数|数字|合計|平均|差|足し算|引き算|掛け算|割り算|余り|分数|分子|分母|百分率|小数点|方程式|公式|偶数|奇数|負の数
수|숫자|합계|평균|차이|덧셈|뺄셈|곱셈|나눗셈|나머지|분수|분자|분모|백분율|소수점|방정식|공식|짝수|홀수|음수
数|数字|总数|平均值|差|加法|减法|乘法|除法|余数|分数|分子|分母|百分比|小数点|方程|公式|偶数|奇数|负数
el número|la cifra|el total|la media|la diferencia|la suma|la resta|la multiplicación|la división|el resto|la fracción|el numerador|el denominador|el porcentaje|el separador decimal|la ecuación|la fórmula|el número par|el número impar|el número negativo
le nombre|le chiffre|le total|la moyenne|la différence|l'addition|la soustraction|la multiplication|la division|le reste|la fraction|le numérateur|le dénominateur|le pourcentage|la virgule décimale|l'équation|la formule|le nombre pair|le nombre impair|le nombre négatif
il numero|la cifra|il totale|la media|la differenza|l'addizione|la sottrazione|la moltiplicazione|la divisione|il resto|la frazione|il numeratore|il denominatore|la percentuale|la virgola decimale|l'equazione|la formula|il numero pari|il numero dispari|il numero negativo
#Taste and smell
sweet|salty|sour|bitter|spicy|delicious|fresh|ripe|raw|cooked|crispy|juicy|creamy|greasy|fragrant|smell|flavor|aroma|appetite|thirst
甘い|塩辛い|酸っぱい|苦い|辛い|おいしい|新鮮な|熟した|生の|調理済みの|サクサクした|みずみずしい|クリーミーな|脂っこい|香りのよい|におい|味|香り|食欲|喉の渇き
달다|짜다|시다|쓰다|맵다|맛있다|신선하다|잘 익다|날것의|조리된|바삭하다|과즙이 많다|크림처럼 부드럽다|기름지다|향기롭다|냄새|맛|향기|식욕|갈증
甜|咸|酸|苦|辣|美味|新鲜|成熟|生的|煮熟的|酥脆|多汁|奶香浓郁|油腻|芳香|气味|味道|香气|食欲|口渴
dulce|salado|ácido|amargo|picante|delicioso|fresco|maduro|crudo|cocido|crujiente|jugoso|cremoso|grasiento|fragante|el olor|el sabor|el aroma|el apetito|la sed
sucré|salé|acide|amer|épicé|délicieux|frais|mûr|cru|cuit|croustillant|juteux|crémeux|gras|parfumé|l'odeur|la saveur|l'arôme|l'appétit|la soif
dolce|salato|aspro|amaro|piccante|delizioso|fresco|maturo|crudo|cotto|croccante|succoso|cremoso|unto|profumato|l'odore|il sapore|l'aroma|l'appetito|la sete
#Sound and recording
sound|noise|silence|voice|whisper|shout|laughter|echo|volume|microphone|loudspeaker|radio|podcast|recording|studio|rhythm|melody|harmony|applause|audience
音|騒音|静寂|声|ささやき声|叫び声|笑い声|こだま|音量|マイク|スピーカー|ラジオ|ポッドキャスト|録音|スタジオ|リズム|メロディー|ハーモニー|拍手|観客
소리|소음|침묵|목소리|속삭임|외침|웃음소리|메아리|음량|마이크|스피커|라디오|팟캐스트|녹음|스튜디오|리듬|멜로디|화음|박수|관객
声音|噪音|寂静|嗓音|耳语|喊声|笑声|回声|音量|麦克风|扬声器|收音机|播客|录音|录音室|节奏|旋律|和声|掌声|观众
el sonido|el ruido|el silencio|la voz|el susurro|el grito|la risa|el eco|el volumen|el micrófono|el altavoz|la radio|el pódcast|la grabación|el estudio|el ritmo|la melodía|la armonía|el aplauso|el público
le son|le bruit|le silence|la voix|le murmure|le cri|le rire|l'écho|le volume|le microphone|le haut-parleur|la radio|le podcast|l'enregistrement|le studio|le rythme|la mélodie|l'harmonie|les applaudissements|le public
il suono|il rumore|il silenzio|la voce|il sussurro|il grido|la risata|l'eco|il volume|il microfono|l'altoparlante|la radio|il podcast|la registrazione|lo studio|il ritmo|la melodia|l'armonia|l'applauso|il pubblico
#Tableware and utensils
tray|saucer|teapot|pitcher|napkin|tablecloth|ladle|spatula|whisk|tongs|grater|peeler|colander|sieve|rolling pin|can opener|bottle opener|measuring cup|funnel|toaster
お盆|受け皿|ティーポット|水差し|ナプキン|テーブルクロス|おたま|へら|泡立て器|トング|おろし金|皮むき器|水切りざる|ふるい|めん棒|缶切り|栓抜き|計量カップ|じょうご|トースター
쟁반|받침 접시|찻주전자|물병|냅킨|식탁보|국자|뒤집개|거품기|집게|강판|껍질 벗기는 칼|소쿠리|체|밀대|깡통따개|병따개|계량컵|깔때기|토스터
托盘|茶碟|茶壶|水罐|餐巾|桌布|汤勺|锅铲|打蛋器|食品夹|擦丝器|削皮器|沥水篮|筛子|擀面杖|开罐器|开瓶器|量杯|漏斗|烤面包机
la bandeja|el platillo|la tetera|la jarra|la servilleta|el mantel|el cucharón|la espátula|el batidor de varillas|las pinzas de cocina|el rallador|el pelador|el escurridor|el tamiz|el rodillo|el abrelatas|el abrebotellas|la taza medidora|el embudo|la tostadora
le plateau|la soucoupe|la théière|le pichet|la serviette de table|la nappe|la louche|la spatule|le fouet|la pince de cuisine|la râpe|l'éplucheur|la passoire|le tamis|le rouleau à pâtisserie|l'ouvre-boîte|le décapsuleur|le verre doseur|l'entonnoir|le grille-pain
il vassoio|il piattino|la teiera|la brocca|il tovagliolo|la tovaglia|il mestolo|la spatola|la frusta|le pinze da cucina|la grattugia|il pelapatate|lo scolapasta|il setaccio|il mattarello|l'apriscatole|l'apribottiglie|il misurino|l'imbuto|il tostapane
#Community
community|neighbor|resident|volunteer|member|group|club|charity|donation|event|community center|public library|playground|fire station|recycling|waste|environment|pollution|public service|citizen
地域社会|隣人|住民|ボランティア|会員|グループ|クラブ|慈善団体|寄付|行事|公民館|公共図書館|遊び場|消防署|リサイクル|廃棄物|環境|汚染|公共サービス|市民
지역 사회|이웃|주민|자원봉사자|회원|그룹|동아리|자선 단체|기부|행사|주민 센터|공공 도서관|놀이터|소방서|재활용|폐기물|환경|오염|공공 서비스|시민
社区|邻居|居民|志愿者|成员|小组|俱乐部|慈善机构|捐款|活动|社区中心|公共图书馆|游乐场|消防站|回收利用|废弃物|环境|污染|公共服务|公民
la comunidad|el vecino|el residente|el voluntario|el miembro|el grupo|el club|la organización benéfica|la donación|el evento|el centro comunitario|la biblioteca pública|el parque infantil|el parque de bomberos|el reciclaje|los residuos|el medio ambiente|la contaminación|el servicio público|el ciudadano
la communauté|le voisin|le résident|le bénévole|le membre|le groupe|le club|l'association caritative|le don|l'événement|le centre communautaire|la bibliothèque publique|l'aire de jeux|la caserne de pompiers|le recyclage|les déchets|l'environnement|la pollution|le service public|le citoyen
la comunità|il vicino|il residente|il volontario|il membro|il gruppo|il club|l'ente di beneficenza|la donazione|l'evento|il centro civico|la biblioteca pubblica|il parco giochi|la caserma dei pompieri|il riciclaggio|i rifiuti|l'ambiente|l'inquinamento|il servizio pubblico|il cittadino
#Public transport
bus stop|bus terminal|train station|subway line|ticket machine|ticket office|one-way ticket|return ticket|monthly pass|fare|transfer (transport)|ticket gate|priority seat|passenger|conductor|railway|carriage|rush hour|lost property office|escalator
バス停|バスターミナル|鉄道駅|地下鉄路線|券売機|切符売り場|片道切符|往復切符|一か月定期券|運賃|乗り換え|改札口|優先席|乗客|車掌|鉄道|車両|ラッシュアワー|遺失物取扱所|エスカレーター
버스 정류장|버스 터미널|기차역|지하철 노선|자동 발매기|매표소|편도 승차권|왕복 승차권|한 달 정기권|요금|환승|개찰구|교통약자석|승객|차장|철도|객차|출퇴근 시간|분실물 센터|에스컬레이터
公交车站|客运站|火车站|地铁线路|自动售票机|售票处|单程票|往返票|月票|车费|换乘|检票口|优先座位|乘客|列车员|铁路|车厢|高峰时段|失物招领处|自动扶梯
la parada de autobús|la estación de autobuses|la estación de tren|la línea de metro|la máquina de billetes|la taquilla|el billete de ida|el billete de ida y vuelta|el abono mensual|la tarifa|el transbordo|el torno de acceso|el asiento reservado|el pasajero|el revisor|el ferrocarril|el vagón|la hora punta|la oficina de objetos perdidos|la escalera mecánica
l'arrêt de bus|la gare routière|la gare ferroviaire|la ligne de métro|le distributeur de billets|le guichet|l'aller simple|l'aller-retour|l'abonnement mensuel|le tarif|la correspondance|le portillon d'accès|la place prioritaire|le passager|le contrôleur|le chemin de fer|la voiture de train|l'heure de pointe|le bureau des objets trouvés|l'escalier mécanique
la fermata dell'autobus|l'autostazione|la stazione ferroviaria|la linea della metropolitana|la biglietteria automatica|la biglietteria|il biglietto di sola andata|il biglietto di andata e ritorno|l'abbonamento mensile|la tariffa|il cambio|il tornello|il posto riservato|il passeggero|il controllore|la ferrovia|il vagone|l'ora di punta|l'ufficio oggetti smarriti|la scala mobile
#Documents and forms
document|identity card|driver’s license|birth certificate|application form|permit|copy|original document|proof of address|date of birth|place of birth|nationality|surname|given name|phone number|email address|occupation|marital status|expiry date|issuing authority
書類|身分証明書|運転免許証|出生証明書|申請書|許可証|写し|原本|住所証明書|生年月日|出生地|国籍|姓|名|電話番号|メールアドレス|職業|婚姻状況|有効期限|発行機関
문서|신분증|운전면허증|출생증명서|신청서|허가증|사본|원본|주소 증명서|생년월일|출생지|국적|성|이름|전화번호|이메일 주소|직업|혼인 여부|만료일|발급 기관
文件|身份证|驾驶证|出生证明|申请表|许可证|复印件|原件|地址证明|出生日期|出生地|国籍|姓氏|名字|电话号码|电子邮箱地址|职业|婚姻状况|到期日|签发机关
el documento|el documento de identidad|el permiso de conducir|el certificado de nacimiento|el formulario de solicitud|el permiso|la copia|el documento original|el justificante de domicilio|la fecha de nacimiento|el lugar de nacimiento|la nacionalidad|el apellido|el nombre de pila|el número de teléfono|la dirección de correo electrónico|la profesión|el estado civil|la fecha de caducidad|la autoridad emisora
le document|la carte d'identité|le permis de conduire|l'acte de naissance|le formulaire de demande|l'autorisation|la copie|le document original|le justificatif de domicile|la date de naissance|le lieu de naissance|la nationalité|le nom de famille|le prénom|le numéro de téléphone|l'adresse électronique|la profession|l'état civil|la date d'expiration|l'autorité de délivrance
il documento|la carta d'identità|la patente di guida|il certificato di nascita|il modulo di domanda|il permesso|la copia|il documento originale|la prova di residenza|la data di nascita|il luogo di nascita|la nazionalità|il cognome|il nome di battesimo|il numero di telefono|l'indirizzo email|la professione|lo stato civile|la data di scadenza|l'autorità di rilascio
#Everyday connections
and|but|or|because|so (therefore)|although|if|when|before|after|during|while|then|finally|first of all|for example|also|however|perhaps|of course
そして|でも|または|なぜなら|だから|けれども|もし|…とき|…の前に|…の後で|…の間|…ながら|それから|最後に|まず|例えば|…も|しかし|たぶん|もちろん
그리고|하지만|또는|왜냐하면|그래서|비록|만약|…할 때|…하기 전에|…한 후에|…동안|…하면서|그다음에|마지막으로|우선|예를 들어|또한|그러나|아마도|물론
和|但是|或者|因为|所以|虽然|如果|当…的时候|之前|之后|期间|一边…一边…|然后|最后|首先|例如|也|然而|也许|当然
y|pero|o|porque|por eso|aunque|si|cuando|antes de|después de|durante|mientras|entonces|finalmente|en primer lugar|por ejemplo|también|sin embargo|quizá|por supuesto
et|mais|ou|parce que|donc|bien que|si|quand|avant|après|pendant|pendant que|ensuite|enfin|tout d'abord|par exemple|aussi|cependant|peut-être|bien sûr
e|ma|o|perché|quindi|anche se|se|quando|prima di|dopo|durante|mentre|poi|infine|prima di tutto|per esempio|anche|tuttavia|forse|certo
#Time planning
second (time)|minute|hour|week|weekend|weekday|month|year|decade|century|last week|next week|last month|next month|last year|next year|the day before yesterday|the day after tomorrow|tonight|this morning
秒|分|時間|週|週末|平日|月|年|十年間|世紀|先週|来週|先月|来月|去年|来年|一昨日|明後日|今夜|今朝
초|분|시간|주|주말|평일|달|년|십 년|세기|지난주|다음 주|지난달|다음 달|작년|내년|그저께|모레|오늘 밤|오늘 아침
秒|分钟|小时|星期|周末|工作日|月份|年|十年|世纪|上周|下周|上个月|下个月|去年|明年|前天|后天|今晚|今天早上
el segundo|el minuto|la hora|la semana|el fin de semana|el día entre semana|el mes|el año|la década|el siglo|la semana pasada|la próxima semana|el mes pasado|el próximo mes|el año pasado|el próximo año|anteayer|pasado mañana|esta noche|esta mañana
la seconde|la minute|l'heure|la semaine|le week-end|le jour de semaine|le mois|l'année|la décennie|le siècle|la semaine dernière|la semaine prochaine|le mois dernier|le mois prochain|l'année dernière|l'année prochaine|avant-hier|après-demain|ce soir|ce matin
il secondo|il minuto|l'ora|la settimana|il fine settimana|il giorno feriale|il mese|l'anno|il decennio|il secolo|la settimana scorsa|la prossima settimana|il mese scorso|il prossimo mese|l'anno scorso|l'anno prossimo|l'altro ieri|dopodomani|stasera|stamattina
#Birds
sparrow|pigeon|crow|eagle|falcon|owl|parrot|penguin|peacock|swan|goose|flamingo|woodpecker|swallow (bird)|hummingbird|ostrich|pelican|stork|heron|kingfisher
スズメ|ハト|カラス|ワシ|ハヤブサ|フクロウ|オウム|ペンギン|クジャク|ハクチョウ|ガチョウ|フラミンゴ|キツツキ|ツバメ|ハチドリ|ダチョウ|ペリカン|コウノトリ|サギ|カワセミ
참새|비둘기|까마귀|독수리|매|올빼미|앵무새|펭귄|공작새|백조|거위|홍학|딱따구리|제비|벌새|타조|펠리컨|황새|왜가리|물총새
麻雀|鸽子|乌鸦|鹰|隼|猫头鹰|鹦鹉|企鹅|孔雀|天鹅|鹅|火烈鸟|啄木鸟|燕子|蜂鸟|鸵鸟|鹈鹕|鹳|鹭鸟|翠鸟
el gorrión|la paloma|la corneja|el águila|el halcón|el búho|el loro|el pingüino|el pavo real|el cisne|el ganso|el flamenco|el pájaro carpintero|la golondrina|el colibrí|el avestruz|el pelícano|la cigüeña|la garza|el martín pescador
le moineau|le pigeon|la corneille|l'aigle|le faucon|le hibou|le perroquet|le manchot|le paon|le cygne|l'oie|le flamant rose|le pic|l'hirondelle|le colibri|l'autruche|le pélican|la cigogne|le héron|le martin-pêcheur
il passero|il piccione|la cornacchia|l'aquila|il falco|il gufo|il pappagallo|il pinguino|il pavone|il cigno|l'oca|il fenicottero|il picchio|la rondine|il colibrì|lo struzzo|il pellicano|la cicogna|l'airone|il martin pescatore
#Underwater life
seahorse|starfish|sea urchin|sea cucumber|sea anemone|coral|seaweed|oyster|mussel|scallop|squid|lobster (clawed)|eel|sardine|clownfish|swordfish|stingray|seal (animal)|walrus|otter
タツノオトシゴ|ヒトデ|ウニ|ナマコ|イソギンチャク|サンゴ|海藻|カキ|ムール貝|ホタテガイ|イカ|ロブスター|ウナギ|イワシ|クマノミ|メカジキ|アカエイ|アザラシ|セイウチ|カワウソ
해마|불가사리|성게|해삼|말미잘|산호|해조류|굴|홍합|가리비|오징어|바닷가재|장어|정어리|흰동가리|황새치|색가오리|물범|바다코끼리|수달
海马|海星|海胆|海参|海葵|珊瑚|海藻|牡蛎|贻贝|扇贝|鱿鱼|螯龙虾|鳗鱼|沙丁鱼|小丑鱼|剑鱼|魟鱼|海豹|海象|水獭
el caballito de mar|la estrella de mar|el erizo de mar|el pepino de mar|la anémona de mar|el coral|las algas marinas|la ostra|el mejillón|la vieira|el calamar|el bogavante|la anguila|la sardina|el pez payaso|el pez espada|la raya látigo|la foca|la morsa|la nutria
l'hippocampe|l'étoile de mer|l'oursin|le concombre de mer|l'anémone de mer|le corail|les algues marines|l'huître|la moule|la coquille Saint-Jacques|le calmar|le homard|l'anguille|la sardine|le poisson-clown|l'espadon|la pastenague|le phoque|le morse|la loutre
il cavalluccio marino|la stella marina|il riccio di mare|il cetriolo di mare|l'anemone di mare|il corallo|le alghe marine|l'ostrica|la cozza|la capasanta|il calamaro|l'astice|l'anguilla|la sardina|il pesce pagliaccio|il pesce spada|la pastinaca|la foca|il tricheco|la lontra
#Small creatures
ladybug|dragonfly|grasshopper|cricket (insect)|cicada|beetle|firefly|hornet|housefly|moth|caterpillar|silkworm|praying mantis|cockroach|termite|flea|snail|slug|earthworm|scorpion
テントウムシ|トンボ|バッタ|コオロギ|セミ|甲虫|ホタル|スズメバチ|イエバエ|ガ|イモムシ|カイコ|カマキリ|ゴキブリ|シロアリ|ノミ|カタツムリ|ナメクジ|ミミズ|サソリ
무당벌레|잠자리|메뚜기|귀뚜라미|매미|딱정벌레|반딧불이|말벌|집파리|나방|애벌레|누에|사마귀|바퀴벌레|흰개미|벼룩|달팽이|민달팽이|지렁이|전갈
瓢虫|蜻蜓|蚱蜢|蟋蟀|蝉|甲虫|萤火虫|胡蜂|家蝇|飞蛾|毛毛虫|蚕|螳螂|蟑螂|白蚁|跳蚤|蜗牛|蛞蝓|蚯蚓|蝎子
la mariquita|la libélula|el saltamontes|el grillo|la cigarra|el escarabajo|la luciérnaga|el avispón|la mosca doméstica|la polilla|la oruga|el gusano de seda|la mantis religiosa|la cucaracha|la termita|la pulga|el caracol|la babosa|la lombriz de tierra|el escorpión
la coccinelle|la libellule|la sauterelle|le grillon|la cigale|le scarabée|la luciole|le frelon|la mouche domestique|le papillon de nuit|la chenille|le ver à soie|la mante religieuse|le cafard|le termite|la puce|l'escargot|la limace|le ver de terre|le scorpion
la coccinella|la libellula|la cavalletta|il grillo|la cicala|lo scarabeo|la lucciola|il calabrone|la mosca domestica|la falena|il bruco|il baco da seta|la mantide religiosa|lo scarafaggio|la termite|la pulce|la chiocciola|la lumaca senza guscio|il lombrico|lo scorpione
#Trees and flowers
pine tree|oak tree|maple tree|birch tree|willow tree|palm tree|olive tree|bamboo|cactus|rose|sunflower|tulip|orchid|lily|lotus|dandelion|daisy|lavender|jasmine|chrysanthemum
松の木|オーク|カエデ|カバノキ|柳|ヤシの木|オリーブの木|竹|サボテン|バラ|ヒマワリ|チューリップ|ラン|ユリ|ハス|タンポポ|ヒナギク|ラベンダー|ジャスミン|キク
소나무|참나무|단풍나무|자작나무|버드나무|야자나무|올리브나무|대나무|선인장|장미|해바라기|튤립|난초|백합|연꽃|민들레|데이지|라벤더|재스민|국화
松树|橡树|枫树|桦树|柳树|棕榈树|橄榄树|竹子|仙人掌|玫瑰|向日葵|郁金香|兰花|百合花|荷花|蒲公英|雏菊|薰衣草|茉莉花|菊花
el pino|el roble|el arce|el abedul|el sauce|la palmera|el olivo|el bambú|el cactus|la rosa|el girasol|el tulipán|la orquídea|el lirio|el loto|el diente de león|la margarita|la lavanda|el jazmín|el crisantemo
le pin|le chêne|l'érable|le bouleau|le saule|le palmier|l'olivier|le bambou|le cactus|la rose|le tournesol|la tulipe|l'orchidée|le lys|le lotus|le pissenlit|la pâquerette|la lavande|le jasmin|le chrysanthème
il pino|la quercia|l'acero|la betulla|il salice|la palma|l'olivo|il bambù|il cactus|la rosa|il girasole|il tulipano|l'orchidea|il giglio|il loto|il dente di leone|la margherita|la lavanda|il gelsomino|il crisantemo
#Plant parts
root|stem (plant)|tree trunk|bark (tree)|branch|twig|leaf|leaf vein|flower bud|petal|pollen|nectar|seed|seedling|thorn|pine cone|acorn|sap|bulb (plant)|tree stump
根|茎|幹|樹皮|枝|小枝|葉|葉脈|つぼみ|花びら|花粉|花の蜜|種|苗|とげ|松ぼっくり|どんぐり|樹液|球根|切り株
뿌리|줄기|나무줄기|나무껍질|나뭇가지|잔가지|잎|잎맥|꽃봉오리|꽃잎|꽃가루|꽃꿀|씨앗|모종|가시|솔방울|도토리|수액|구근|나무 그루터기
根|茎|树干|树皮|树枝|细枝|叶子|叶脉|花蕾|花瓣|花粉|花蜜|种子|幼苗|刺|松果|橡子|树液|鳞茎|树桩
la raíz|el tallo|el tronco|la corteza|la rama|la ramita|la hoja|la nervadura de la hoja|el botón floral|el pétalo|el polen|el néctar|la semilla|la plántula|la espina|la piña de pino|la bellota|la savia|el bulbo|el tocón
la racine|la tige|le tronc|l'écorce|la branche|la brindille|la feuille|la nervure de la feuille|le bouton de fleur|le pétale|le pollen|le nectar|la graine|la plantule|l'épine|la pomme de pin|le gland|la sève|le bulbe|la souche
la radice|il fusto|il tronco|la corteccia|il ramo|il ramoscello|la foglia|la nervatura della foglia|il bocciolo|il petalo|il polline|il nettare|il seme|la piantina|la spina|la pigna|la ghianda|la linfa|il bulbo|il ceppo
#Animal features
wing|feather|beak|tail|paw|claw|hoof|horn (animal)|antlers|mane|whiskers (cat)|elephant trunk|tusk|fin (fish)|gills|fish scale|turtle shell|tentacle|antennae (insect)|stinger (bee)
翼|羽根|くちばし|しっぽ|動物の足|かぎ爪|ひづめ|角|鹿の角|たてがみ|猫のひげ|ゾウの鼻|牙|ひれ|えら|うろこ|カメの甲羅|触手|触角|ハチの針
날개|깃털|부리|꼬리|동물의 발|발톱|발굽|뿔|사슴뿔|갈기|고양이 수염|코끼리 코|엄니|지느러미|아가미|비늘|거북 등딱지|촉수|더듬이|벌침
翅膀|羽毛|鸟喙|尾巴|兽爪|利爪|蹄子|兽角|鹿角|鬃毛|猫须|象鼻|长牙|鱼鳍|鱼鳃|鱼鳞|龟甲|触手|触角|蜂刺
el ala|la pluma|el pico|la cola|la pata|la garra|el casco|el cuerno|la cornamenta|la crin|los bigotes del gato|la trompa del elefante|el colmillo|la aleta|las branquias|la escama|el caparazón de la tortuga|el tentáculo|las antenas|el aguijón de la abeja
l'aile|la plume|le bec|la queue|la patte|la griffe|le sabot|la corne|les bois|la crinière|les moustaches du chat|la trompe de l'éléphant|la défense|la nageoire|les branchies|l'écaille|la carapace de la tortue|le tentacule|les antennes|le dard de l'abeille
l'ala|la piuma|il becco|la coda|la zampa|l'artiglio|lo zoccolo|il corno|le corna del cervo|la criniera|i baffi del gatto|la proboscide dell'elefante|la zanna|la pinna|le branchie|la squama|il guscio della tartaruga|il tentacolo|le antenne|il pungiglione dell'ape
#Space
outer space|universe|galaxy|Milky Way|solar system|planet|constellation|comet|asteroid|meteorite|shooting star|solar eclipse|lunar eclipse|orbit|gravity|black hole|artificial satellite|rocket|space station|telescope
宇宙空間|宇宙|銀河|天の川|太陽系|惑星|星座|彗星|小惑星|隕石|流れ星|日食|月食|軌道|重力|ブラックホール|人工衛星|ロケット|宇宙ステーション|望遠鏡
우주 공간|우주|은하|은하수|태양계|행성|별자리|혜성|소행성|운석|별똥별|일식|월식|궤도|중력|블랙홀|인공위성|로켓|우주 정거장|망원경
外太空|宇宙|星系|银河|太阳系|行星|星座|彗星|小行星|陨石|流星|日食|月食|轨道|重力|黑洞|人造卫星|火箭|空间站|望远镜
el espacio exterior|el universo|la galaxia|la Vía Láctea|el sistema solar|el planeta|la constelación|el cometa|el asteroide|el meteorito|la estrella fugaz|el eclipse solar|el eclipse lunar|la órbita|la gravedad|el agujero negro|el satélite artificial|el cohete|la estación espacial|el telescopio
l'espace|l'univers|la galaxie|la Voie lactée|le système solaire|la planète|la constellation|la comète|l'astéroïde|la météorite|l'étoile filante|l'éclipse solaire|l'éclipse lunaire|l'orbite|la gravité|le trou noir|le satellite artificiel|la fusée|la station spatiale|le télescope
lo spazio cosmico|l'universo|la galassia|la Via Lattea|il sistema solare|il pianeta|la costellazione|la cometa|l'asteroide|il meteorite|la stella cadente|l'eclissi solare|l'eclissi lunare|l'orbita|la gravità|il buco nero|il satellite artificiale|il razzo|la stazione spaziale|il telescopio
#Geometry
point (geometry)|straight line|curve|angle|right angle|triangle|square (shape)|rectangle|pentagon|hexagon|circle|ellipse|radius|diameter|diagonal|cube|sphere|cylinder|cone|pyramid (solid)
点|直線|曲線|角度|直角|三角形|正方形|長方形|五角形|六角形|円|楕円|半径|直径|対角線|立方体|球体|円柱|円錐|角錐
점|직선|곡선|각도|직각|삼각형|정사각형|직사각형|오각형|육각형|원|타원|반지름|지름|대각선|정육면체|구체|원기둥|원뿔|각뿔
点|直线|曲线|角度|直角|三角形|正方形|长方形|五边形|六边形|圆|椭圆|半径|直径|对角线|立方体|球体|圆柱体|圆锥体|棱锥
el punto|la recta|la curva|el ángulo|el ángulo recto|el triángulo|el cuadrado|el rectángulo|el pentágono|el hexágono|el círculo|la elipse|el radio|el diámetro|la diagonal|el cubo|la esfera|el cilindro|el cono|la pirámide
le point|la droite|la courbe|l'angle|l'angle droit|le triangle|le carré|le rectangle|le pentagone|l'hexagone|le cercle|l'ellipse|le rayon|le diamètre|la diagonale|le cube|la sphère|le cylindre|le cône|la pyramide
il punto|la retta|la curva|l'angolo|l'angolo retto|il triangolo|il quadrato|il rettangolo|il pentagono|l'esagono|il cerchio|l'ellisse|il raggio|il diametro|la diagonale|il cubo|la sfera|il cilindro|il cono|la piramide
#Raw materials
iron|steel|copper|aluminum|gold (metal)|silver (metal)|nickel (metal)|lead (metal)|zinc|bronze|brass|coal|crude oil|natural gas|rubber (material)|wood (material)|clay|marble (stone)|granite|limestone
鉄|鋼鉄|銅|アルミニウム|金|銀|ニッケル|鉛|亜鉛|青銅|真鍮|石炭|原油|天然ガス|ゴム|木材|粘土|大理石|花崗岩|石灰岩
철|강철|구리|알루미늄|금|은|니켈|납|아연|청동|황동|석탄|원유|천연가스|고무|목재|점토|대리석|화강암|석회암
铁|钢|铜|铝|黄金|白银|镍|铅|锌|青铜|黄铜|煤炭|原油|天然气|橡胶|木材|黏土|大理石|花岗岩|石灰岩
el hierro|el acero|el cobre|el aluminio|el oro|la plata|el níquel|el plomo|el zinc|el bronce|el latón|el carbón mineral|el petróleo crudo|el gas natural|el caucho|la madera|la arcilla|el mármol|el granito|la piedra caliza
le fer|l'acier|le cuivre|l'aluminium|l'or|l'argent|le nickel|le plomb|le zinc|le bronze|le laiton|le charbon|le pétrole brut|le gaz naturel|le caoutchouc|le bois|l'argile|le marbre|le granit|le calcaire
il ferro|l'acciaio|il rame|l'alluminio|l'oro|l'argento|il nichel|il piombo|lo zinco|il bronzo|l'ottone|il carbone|il petrolio greggio|il gas naturale|la gomma|il legno|l'argilla|il marmo|il granito|il calcare
#Musical instruments
cello|viola|double bass|harp|mandolin|banjo|piccolo|trumpet|trombone|tuba|French horn|saxophone|clarinet|oboe|bassoon|harmonica|accordion|xylophone|tambourine|cymbals
チェロ|ビオラ|コントラバス|ハープ|マンドリン|バンジョー|ピッコロ|トランペット|トロンボーン|チューバ|ホルン|サクソフォン|クラリネット|オーボエ|ファゴット|ハーモニカ|アコーディオン|木琴|タンバリン|シンバル
첼로|비올라|콘트라베이스|하프|만돌린|밴조|피콜로|트럼펫|트롬본|튜바|호른|색소폰|클라리넷|오보에|바순|하모니카|아코디언|실로폰|탬버린|심벌즈
大提琴|中提琴|低音提琴|竖琴|曼陀林|班卓琴|短笛|小号|长号|大号|圆号|萨克斯管|单簧管|双簧管|巴松管|口琴|手风琴|木琴|铃鼓|铙钹
el violonchelo|la viola|el contrabajo|el arpa|la mandolina|el banjo|el flautín|la trompeta|el trombón|la tuba|la trompa|el saxofón|el clarinete|el oboe|el fagot|la armónica|el acordeón|el xilófono|la pandereta|los platillos
le violoncelle|l'alto|la contrebasse|la harpe|la mandoline|le banjo|le piccolo|la trompette|le trombone|le tuba|le cor d'harmonie|le saxophone|la clarinette|le hautbois|le basson|l'harmonica|l'accordéon|le xylophone|le tambourin|les cymbales
il violoncello|la viola|il contrabbasso|l'arpa|il mandolino|il banjo|l'ottavino|la tromba|il trombone|la tuba|il corno francese|il sassofono|il clarinetto|l'oboe|il fagotto|l'armonica a bocca|la fisarmonica|lo xilofono|il tamburello|i piatti
#Bakery counter
bread|whole wheat bread|rye bread|sourdough bread|baguette|croissant|bread roll|slice of bread|bread crust|breadcrumbs|dough|yeast|puff pastry|cookie|sponge cake|cheesecake|fruit tart|cream puff|waffle|meringue
パン|全粒粉パン|ライ麦パン|サワードウブレッド|バゲット|クロワッサン|丸パン|パン一枚|パンの皮|パン粉|パン生地|イースト|折り込みパイ生地|クッキー|スポンジケーキ|チーズケーキ|フルーツタルト|シュークリーム|ワッフル|メレンゲ
빵|통밀빵|호밀빵|사워도우 빵|바게트|크루아상|모닝빵|빵 한 조각|빵 껍질|빵가루|빵 반죽|효모|퍼프 페이스트리|쿠키|스펀지케이크|치즈케이크|과일 타르트|크림 슈|와플|머랭
面包|全麦面包|黑麦面包|酸种面包|法棍面包|羊角面包|小圆面包|一片面包|面包外皮|面包糠|面团|酵母|千层酥皮|饼干|海绵蛋糕|芝士蛋糕|水果挞|奶油泡芙|华夫饼|蛋白霜
el pan|el pan integral|el pan de centeno|el pan de masa madre|la baguette|el cruasán|el panecillo|la rebanada de pan|la corteza del pan|el pan rallado|la masa de pan|la levadura|el hojaldre|la galleta|el bizcocho|la tarta de queso|la tarta de frutas|el profiterol|el gofre|el merengue
le pain|le pain complet|le pain de seigle|le pain au levain|la baguette|le croissant|le petit pain|la tranche de pain|la croûte du pain|la chapelure|la pâte à pain|la levure|la pâte feuilletée|le biscuit|la génoise|le gâteau au fromage|la tarte aux fruits|le chou à la crème|la gaufre|la meringue
il pane|il pane integrale|il pane di segale|il pane a lievitazione naturale|la baguette|il croissant|il panino|la fetta di pane|la crosta del pane|il pangrattato|l'impasto per il pane|il lievito|la pasta sfoglia|il biscotto|il pan di Spagna|la cheesecake|la crostata di frutta|il bignè alla crema|il waffle|la meringa
#Herbs and spices
basil|parsley|cilantro|mint|rosemary|thyme|oregano|sage (herb)|dill|bay leaf|chives|lemongrass|cumin|turmeric|saffron|nutmeg|clove (spice)|cardamom|star anise|paprika powder
バジル|パセリ|パクチー|ミント|ローズマリー|タイム|オレガノ|セージ|ディル|月桂樹の葉|チャイブ|レモングラス|クミン|ウコン|サフラン|ナツメグ|クローブ|カルダモン|八角|パプリカパウダー
바질|파슬리|고수|민트|로즈메리|타임|오레가노|세이지|딜|월계수 잎|차이브|레몬그라스|커민|강황|사프란|육두구|정향|카다멈|팔각|파프리카 가루
罗勒|欧芹|香菜|薄荷|迷迭香|百里香|牛至|鼠尾草|莳萝|月桂叶|细香葱|柠檬草|孜然|姜黄|藏红花|肉豆蔻|丁香|小豆蔻|八角|红甜椒粉
la albahaca|el perejil|el cilantro|la menta|el romero|el tomillo|el orégano|la salvia|el eneldo|la hoja de laurel|el cebollino|la hierba limón|el comino|la cúrcuma|el azafrán|la nuez moscada|el clavo de olor|el cardamomo|el anís estrellado|el pimentón
le basilic|le persil|la coriandre|la menthe|le romarin|le thym|l'origan|la sauge|l'aneth|la feuille de laurier|la ciboulette|la citronnelle|le cumin|le curcuma|le safran|la noix de muscade|le clou de girofle|la cardamome|la badiane|le paprika
il basilico|il prezzemolo|il coriandolo|la menta|il rosmarino|il timo|l'origano|la salvia|l'aneto|la foglia di alloro|l'erba cipollina|la citronella|il cumino|la curcuma|lo zafferano|la noce moscata|il chiodo di garofano|il cardamomo|l'anice stellato|la paprica
#Car parts
steering wheel|dashboard (car)|speedometer|odometer|gear lever|accelerator pedal|brake pedal|clutch|seat belt|airbag|windshield|windshield wiper|rearview mirror|headlight|turn signal|bumper|license plate|tire|engine|car trunk
ハンドル|ダッシュボード|速度計|走行距離計|シフトレバー|アクセルペダル|ブレーキペダル|クラッチ|シートベルト|エアバッグ|フロントガラス|ワイパー|ルームミラー|ヘッドライト|ウインカー|バンパー|ナンバープレート|タイヤ|エンジン|トランク
운전대|대시보드|속도계|주행 거리계|기어 레버|가속 페달|브레이크 페달|클러치|안전벨트|에어백|앞 유리|와이퍼|룸미러|전조등|방향 지시등|범퍼|번호판|타이어|엔진|트렁크
方向盘|仪表台|车速表|里程表|换挡杆|油门踏板|刹车踏板|离合器|安全带|安全气囊|挡风玻璃|雨刮器|车内后视镜|车前灯|转向灯|保险杠|车牌|轮胎|发动机|后备厢
el volante|el salpicadero|el velocímetro|el cuentakilómetros|la palanca de cambios|el pedal del acelerador|el pedal del freno|el embrague|el cinturón de seguridad|el airbag|el parabrisas|el limpiaparabrisas|el espejo retrovisor|el faro delantero|el intermitente|el parachoques|la matrícula|el neumático|el motor|el maletero
le volant|le tableau de bord|le compteur de vitesse|le compteur kilométrique|le levier de vitesses|la pédale d'accélérateur|la pédale de frein|l'embrayage|la ceinture de sécurité|l'airbag|le pare-brise|l'essuie-glace|le rétroviseur intérieur|le phare avant|le clignotant|le pare-chocs|la plaque d'immatriculation|le pneu|le moteur|le coffre
il volante|il cruscotto|il tachimetro|il contachilometri|la leva del cambio|il pedale dell'acceleratore|il pedale del freno|la frizione|la cintura di sicurezza|l'airbag|il parabrezza|il tergicristallo|lo specchietto retrovisore|il faro anteriore|la freccia|il paraurti|la targa|lo pneumatico|il motore|il bagagliaio
#Ports and sailing
harbor|marina|quay|lighthouse|breakwater|buoy|anchor|sail|mainmast|rudder|deck (ship)|hull|bow (ship)|stern (ship)|cabin (ship)|lifeboat|life jacket|fishing boat|cargo ship|sailboat
港|マリーナ|港の岸壁|灯台|防波堤|ブイ|いかり|帆|メインマスト|舵|甲板|船体|船首|船尾|船室|救命ボート|救命胴衣|漁船|貨物船|帆船
항구|마리나|부두|등대|방파제|부표|닻|돛|큰돛대|배의 키|갑판|선체|뱃머리|선미|선실|구명정|구명조끼|어선|화물선|돛단배
港口|游艇码头|码头|灯塔|防波堤|浮标|船锚|船帆|主桅杆|船舵|甲板|船体|船头|船尾|船舱|救生艇|救生衣|渔船|货船|帆船
el puerto|el puerto deportivo|el muelle|el faro|el rompeolas|la boya|el ancla|la vela|el palo mayor|el timón|la cubierta|el casco del barco|la proa|la popa|el camarote|el bote salvavidas|el chaleco salvavidas|el barco pesquero|el buque de carga|el velero
le port|le port de plaisance|le quai du port|le phare|le brise-lames|la bouée|l'ancre|la voile|le grand mât|le gouvernail|le pont du navire|la coque|la proue|la poupe|la cabine du navire|le canot de sauvetage|le gilet de sauvetage|le bateau de pêche|le cargo|le voilier
il porto|il porto turistico|la banchina del porto|il faro|la diga foranea|la boa|l'ancora|la vela|l'albero maestro|il timone|il ponte della nave|lo scafo|la prua|la poppa|la cabina della nave|la scialuppa di salvataggio|il giubbotto di salvataggio|il peschereccio|la nave da carico|la barca a vela
#Hotel services
hotel lobby|room number|key card|hotel check-in|hotel check-out|room service|wake-up call|luggage storage|laundry service|room cleaning|airport shuttle|breakfast buffet|extra bed|hotel suite|connecting rooms|non-smoking room|sea view|minibar|room safe|nightly rate
ホテルのロビー|部屋番号|カードキー|チェックイン|チェックアウト|ルームサービス|モーニングコール|荷物預かり|ランドリーサービス|客室清掃|空港送迎バス|朝食ビュッフェ|エキストラベッド|スイートルーム|コネクティングルーム|禁煙室|海の眺め|ミニバー|客室の金庫|一泊の料金
호텔 로비|객실 번호|카드 키|체크인|체크아웃|룸서비스|모닝콜|짐 보관|세탁 서비스|객실 청소|공항 셔틀버스|조식 뷔페|추가 침대|스위트룸|커넥팅 룸|금연실|바다 전망|미니바|객실 금고|1박 요금
酒店大堂|房间号|房卡|入住登记|退房|客房送餐服务|叫醒电话|行李寄存|洗衣服务|客房清洁|机场接驳巴士|自助早餐|加床|酒店套房|连通房|无烟房|海景|迷你吧|客房保险箱|每晚房价
el vestíbulo del hotel|el número de habitación|la tarjeta llave|el registro de entrada|la salida del hotel|el servicio de habitaciones|la llamada despertador|la consigna de equipaje|el servicio de lavandería|la limpieza de la habitación|el autobús de enlace al aeropuerto|el desayuno bufé|la cama supletoria|la suite del hotel|las habitaciones comunicadas|la habitación para no fumadores|la vista al mar|el minibar|la caja fuerte de la habitación|la tarifa por noche
le hall de l'hôtel|le numéro de chambre|la carte-clé|l'enregistrement à l'hôtel|le départ de l'hôtel|le service en chambre|le réveil téléphonique|la consigne à bagages|le service de blanchisserie|le nettoyage de la chambre|la navette aéroport|le petit-déjeuner buffet|le lit supplémentaire|la suite de l'hôtel|les chambres communicantes|la chambre non-fumeur|la vue sur la mer|le minibar|le coffre-fort de la chambre|le tarif par nuit
la hall dell'albergo|il numero della camera|la chiave elettronica|il check-in|il check-out|il servizio in camera|la sveglia telefonica|il deposito bagagli|il servizio di lavanderia|la pulizia della camera|la navetta per l'aeroporto|la colazione a buffet|il letto supplementare|la suite dell'albergo|le camere comunicanti|la camera per non fumatori|la vista sul mare|il minibar|la cassaforte della camera|la tariffa a notte
#Architecture
building|skyscraper|palace|cathedral|temple|mosque|monument|fountain|courtyard|facade|column (architecture)|arch|dome|chimney|attic|terrace|railing|ramp|skylight|brick
建物|超高層ビル|宮殿|大聖堂|寺院|モスク|記念碑|噴水|中庭|ファサード|柱|アーチ|ドーム|煙突|屋根裏部屋|テラス|手すり|スロープ|天窓|レンガ
건물|마천루|궁전|대성당|사원|모스크|기념비|분수대|안뜰|건물 정면|기둥|아치|돔|굴뚝|다락방|테라스|난간|경사로|천창|벽돌
建筑物|摩天大楼|宫殿|大教堂|寺庙|清真寺|纪念碑|喷泉|庭院|建筑立面|柱子|拱门|穹顶|烟囱|阁楼|露台|栏杆|坡道|天窗|砖
el edificio|el rascacielos|el palacio|la catedral|el templo|la mezquita|el monumento|la fuente|el patio interior|la fachada|la columna|el arco|la cúpula|la chimenea|el desván|la terraza|la barandilla|la rampa|la claraboya|el ladrillo
le bâtiment|le gratte-ciel|le palais|la cathédrale|le temple|la mosquée|le monument|la fontaine|la cour intérieure|la façade|la colonne|l'arc|la coupole|la cheminée|le grenier|la terrasse|la balustrade|la rampe|la fenêtre de toit|la brique
l'edificio|il grattacielo|il palazzo reale|la cattedrale|il tempio|la moschea|il monumento|la fontana|il cortile|la facciata|la colonna|l'arco|la cupola|il camino|la soffitta|la terrazza|la ringhiera|la rampa|il lucernario|il mattone
#Film and television
movie|TV series|episode|documentary|comedy|horror movie|action movie|animated film|short film|movie trailer|subtitles|dubbing|soundtrack|screenplay|scene (film)|close-up|special effects|end credits|TV channel|commercial (TV)
映画|テレビシリーズ|エピソード|ドキュメンタリー|コメディー|ホラー映画|アクション映画|アニメ映画|短編映画|映画の予告編|字幕|吹き替え|サウンドトラック|脚本|映画の場面|クローズアップ|特殊効果|エンドロール|テレビチャンネル|テレビCM
영화|TV 시리즈|에피소드|다큐멘터리|코미디|공포 영화|액션 영화|애니메이션 영화|단편 영화|영화 예고편|자막|더빙|사운드트랙|시나리오|영화 장면|클로즈업|특수 효과|엔딩 크레딧|TV 채널|TV 광고
电影|电视剧集|单集|纪录片|喜剧|恐怖片|动作片|动画片|短片|电影预告片|字幕|配音|电影原声带|电影剧本|电影场景|特写镜头|特效|片尾字幕|电视频道|电视广告
la película|la serie de televisión|el episodio|el documental|la comedia|la película de terror|la película de acción|la película de animación|el cortometraje|el tráiler|los subtítulos|el doblaje|la banda sonora|el guion|la escena de la película|el primer plano|los efectos especiales|los créditos finales|el canal de televisión|el anuncio de televisión
le film|la série télévisée|l'épisode|le documentaire|la comédie|le film d'horreur|le film d'action|le film d'animation|le court métrage|la bande-annonce|les sous-titres|le doublage|la bande originale|le scénario|la scène du film|le gros plan|les effets spéciaux|le générique de fin|la chaîne de télévision|la publicité télévisée
il film|la serie televisiva|l'episodio|il documentario|la commedia|il film horror|il film d'azione|il film d'animazione|il cortometraggio|il trailer|i sottotitoli|il doppiaggio|la colonna sonora|la sceneggiatura|la scena del film|il primo piano|gli effetti speciali|i titoli di coda|il canale televisivo|lo spot televisivo
#Books and stories
novel|short story|fairy tale|fable|legend (story)|myth|poem|biography|autobiography|comic book|picture book|audiobook|book cover|table of contents|preface|plot (story)|main character|dialogue|ending (story)|sequel
小説|短編小説|おとぎ話|寓話|伝説|神話|詩|伝記|自伝|漫画本|絵本|オーディオブック|本の表紙|目次|序文|あらすじ|主人公|対話|結末|続編
소설|단편 소설|동화|우화|전설|신화|시|전기|자서전|만화책|그림책|오디오북|책 표지|목차|서문|줄거리|주인공|대화|결말|속편
小说|短篇小说|童话|寓言|传说|神话|诗|传记|自传|漫画书|绘本|有声书|书封面|目录|序言|故事情节|主角|对话|结局|续集
la novela|el cuento|el cuento de hadas|la fábula|la leyenda|el mito|el poema|la biografía|la autobiografía|el cómic|el libro ilustrado|el audiolibro|la cubierta del libro|el índice de contenidos|el prefacio|la trama|el protagonista|el diálogo|el desenlace|la secuela
le roman|la nouvelle|le conte de fées|la fable|la légende|le mythe|le poème|la biographie|l'autobiographie|la bande dessinée|l'album illustré|le livre audio|la couverture du livre|la table des matières|la préface|l'intrigue|le personnage principal|le dialogue|le dénouement|la suite
il romanzo|il racconto|la fiaba|la favola|la leggenda|il mito|la poesia|la biografia|l'autobiografia|il fumetto|il libro illustrato|l'audiolibro|la copertina del libro|l'indice|la prefazione|la trama|il protagonista|il dialogo|il finale|il seguito
#Investing basics
stock exchange|shareholder|dividend|bond|investment fund|portfolio|broker|commission|transaction|profit|financial loss|risk|return on investment|volatility|liquidity|inflation|market capitalisation|share price|trading volume|maturity date
証券取引所|株主|配当金|債券|投資ファンド|ポートフォリオ|仲介業者|手数料|取引|利益|損失|リスク|投資収益率|ボラティリティ|流動性|インフレ|時価総額|株価|出来高|満期日
증권 거래소|주주|배당금|채권|투자 펀드|포트폴리오|중개인|수수료|거래|이익|손실|위험|투자 수익률|변동성|유동성|인플레이션|시가총액|주가|거래량|만기일
证券交易所|股东|股息|债券|投资基金|投资组合|经纪人|佣金|交易|利润|亏损|风险|投资回报率|波动性|流动性|通货膨胀|市值|股价|成交量|到期日
la bolsa de valores|el accionista|el dividendo|el bono|el fondo de inversión|la cartera de inversiones|el corredor de bolsa|la comisión|la transacción|la ganancia|la pérdida financiera|el riesgo|el retorno de la inversión|la volatilidad|la liquidez|la inflación|la capitalización bursátil|el precio de la acción|el volumen de negociación|la fecha de vencimiento
la bourse des valeurs|l'actionnaire|le dividende|l'obligation|le fonds d'investissement|le portefeuille|le courtier|la commission|la transaction|le bénéfice|la perte financière|le risque|le retour sur investissement|la volatilité|la liquidité|l'inflation|la capitalisation boursière|le cours de l'action|le volume des échanges|la date d'échéance
la borsa valori|l'azionista|il dividendo|l'obbligazione|il fondo d'investimento|il portafoglio|il mediatore|la commissione|la transazione|il profitto|la perdita finanziaria|il rischio|il rendimento dell'investimento|la volatilità|la liquidità|l'inflazione|la capitalizzazione di mercato|il prezzo dell'azione|il volume degli scambi|la data di scadenza
#Computer hardware
processor|graphics card|motherboard|hard drive|memory card|USB flash drive|webcam|router|modem|touchscreen|power supply|cooling fan|heat sink|power cable|USB port|circuit board|semiconductor|sensor|touchpad|desktop computer
プロセッサー|グラフィックボード|マザーボード|ハードディスク|メモリーカード|USBメモリー|ウェブカメラ|ルーター|モデム|タッチスクリーン|電源ユニット|冷却ファン|ヒートシンク|電源ケーブル|USBポート|回路基板|半導体|センサー|タッチパッド|デスクトップパソコン
프로세서|그래픽 카드|메인보드|하드 디스크|메모리 카드|USB 메모리|웹캠|라우터|모뎀|터치스크린|전원 공급 장치|냉각 팬|방열판|전원 케이블|USB 포트|회로 기판|반도체|센서|터치패드|데스크톱 컴퓨터
处理器|显卡|主板|硬盘|存储卡|U盘|网络摄像头|路由器|调制解调器|触摸屏|电源供应器|散热风扇|散热片|电源线|USB接口|电路板|半导体|传感器|触控板|台式电脑
el procesador|la tarjeta gráfica|la placa base|el disco duro|la tarjeta de memoria|la memoria USB|la cámara web|el enrutador|el módem|la pantalla táctil|la fuente de alimentación|el ventilador de refrigeración|el disipador de calor|el cable de alimentación|el puerto USB|la placa de circuito|el semiconductor|el sensor|el panel táctil|el ordenador de sobremesa
le processeur|la carte graphique|la carte mère|le disque dur|la carte mémoire|la clé USB|la webcam|le routeur|le modem|l'écran tactile|le bloc d'alimentation|le ventilateur de refroidissement|le dissipateur thermique|le câble d'alimentation|le port USB|le circuit imprimé|le semi-conducteur|le capteur|le pavé tactile|l'ordinateur de bureau
il processore|la scheda grafica|la scheda madre|il disco rigido|la scheda di memoria|la chiavetta USB|la webcam|il router|il modem|lo schermo tattile|l'alimentatore|la ventola di raffreddamento|il dissipatore di calore|il cavo di alimentazione|la porta USB|il circuito stampato|il semiconduttore|il sensore|il touchpad|il computer fisso
#Developing software
source code|programming language|algorithm|variable|function (programming)|loop|condition|database|server|user interface|operating system|compiler|software bug|error message|software update|version number|default setting|search engine|keyboard shortcut|notification
ソースコード|プログラミング言語|アルゴリズム|変数|関数|ループ|条件|データベース|サーバー|ユーザーインターフェース|オペレーティングシステム|コンパイラー|バグ|エラーメッセージ|ソフトウェアの更新|バージョン番号|初期設定|検索エンジン|キーボードショートカット|通知
소스 코드|프로그래밍 언어|알고리즘|변수|함수|반복문|조건|데이터베이스|서버|사용자 인터페이스|운영 체제|컴파일러|버그|오류 메시지|소프트웨어 업데이트|버전 번호|기본 설정|검색 엔진|단축키|알림
源代码|编程语言|算法|变量|函数|循环|条件|数据库|服务器|用户界面|操作系统|编译器|程序缺陷|错误信息|软件更新|版本号|默认设置|搜索引擎|快捷键|通知
el código fuente|el lenguaje de programación|el algoritmo|la variable|la función|el bucle|la condición|la base de datos|el servidor|la interfaz de usuario|el sistema operativo|el compilador|el fallo de software|el mensaje de error|la actualización de software|el número de versión|la configuración predeterminada|el motor de búsqueda|el atajo de teclado|la notificación
le code source|le langage de programmation|l'algorithme|la variable|la fonction|la boucle|la condition|la base de données|le serveur|l'interface utilisateur|le système d'exploitation|le compilateur|le bogue|le message d'erreur|la mise à jour logicielle|le numéro de version|le réglage par défaut|le moteur de recherche|le raccourci clavier|la notification
il codice sorgente|il linguaggio di programmazione|l'algoritmo|la variabile|la funzione|il ciclo|la condizione|il database|il server|l'interfaccia utente|il sistema operativo|il compilatore|il bug|il messaggio di errore|l'aggiornamento del software|il numero di versione|l'impostazione predefinita|il motore di ricerca|la scorciatoia da tastiera|la notifica
#Project planning
objective|priority|milestone|requirement|proposal|estimate|workload|progress|change of plan|approval|feedback|prototype|trial period|quality control|meeting minutes|agenda|stakeholder|supplier|project manager|delivery date
目標|優先順位|節目|要件|提案|見積もり|仕事量|進捗|計画変更|承認|フィードバック|試作品|試用期間|品質管理|議事録|議題|利害関係者|供給業者|プロジェクトマネージャー|納品日
목표|우선순위|이정표|요구 사항|제안|견적|업무량|진행 상황|계획 변경|승인|피드백|시제품|시험 사용 기간|품질 관리|회의록|의제|이해관계자|공급업체|프로젝트 관리자|납품일
目标|优先级|里程碑|需求|提案|估算|工作量|进度|计划变更|批准|反馈|原型|试用期|质量控制|会议记录|议程|利益相关者|供应商|项目经理|交付日期
el objetivo|la prioridad|el hito|el requisito|la propuesta|la estimación|la carga de trabajo|el progreso|el cambio de planes|la aprobación|los comentarios|el prototipo|el período de prueba|el control de calidad|el acta de la reunión|el orden del día|la parte interesada|el proveedor|el jefe de proyecto|la fecha de entrega
l'objectif|la priorité|le jalon|l'exigence|la proposition|l'estimation|la charge de travail|l'avancement|le changement de programme|l'approbation|le retour d'information|le prototype|la période d'essai|le contrôle qualité|le compte rendu de réunion|l'ordre du jour|la partie prenante|le fournisseur|le chef de projet|la date de livraison
l'obiettivo|la priorità|il traguardo|il requisito|la proposta|la stima|il carico di lavoro|l'avanzamento|il cambio di programma|l'approvazione|il riscontro|il prototipo|il periodo di prova|il controllo qualità|il verbale della riunione|l'ordine del giorno|la parte interessata|il fornitore|il responsabile di progetto|la data di consegna
`;
