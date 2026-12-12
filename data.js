// 26 個詞彙的資料。圖片與音檔都用 file 這個名稱，例如 images/a-ambition.jpg。
const WORDS = [
  {
    "letter": "A",
    "word": "Ambition",
    "meaning": "n. 野心、抱負",
    "quote": [
      "I have no spur",
      "To prick the sides of my intent, but only",
      "Vaulting ambition, which o'erleaps itself",
      "And falls on th' other."
    ],
    "translation": "我沒有馬刺可以催促自己的決心，只有一躍過高的野心，跳過了頭，反而摔到另一邊。",
    "speaker": "Macbeth",
    "play": "Macbeth",
    "scene": "1.7",
    "playZh": "馬克白",
    "file": "a-ambition",
    "artist": "Claude Monet",
    "painting": "Cliff Walk at Pourville",
    "year": "1882",
    "source": "https://www.artic.edu/artworks/14620"
  },
  {
    "letter": "B",
    "word": "Brevity",
    "meaning": "n. 簡潔",
    "quote": [
      "Therefore, since brevity is the soul of wit,",
      "And tediousness the limbs and outward flourishes,",
      "I will be brief."
    ],
    "translation": "既然簡潔是智慧的靈魂，冗長只是枝節和裝飾，那我就長話短說。",
    "speaker": "Polonius",
    "play": "Hamlet",
    "scene": "2.2",
    "playZh": "哈姆雷特",
    "file": "b-brevity",
    "artist": "Édouard Manet",
    "painting": "Woman Reading",
    "year": "1880–82",
    "source": "https://www.artic.edu/artworks/14591"
  },
  {
    "letter": "C",
    "word": "Conscience",
    "meaning": "n. 良知；（此處）思慮",
    "quote": [
      "Thus conscience does make cowards of us all."
    ],
    "translation": "於是思慮讓我們全都成了懦夫。",
    "speaker": "Hamlet",
    "play": "Hamlet",
    "scene": "3.1",
    "playZh": "哈姆雷特",
    "file": "c-conscience",
    "artist": "Frédéric Bazille",
    "painting": "Self-Portrait",
    "year": "1865–66",
    "source": "https://www.artic.edu/artworks/110661"
  },
  {
    "letter": "D",
    "word": "Dream",
    "meaning": "n. 夢",
    "quote": [
      "We are such stuff",
      "As dreams are made on, and our little life",
      "Is rounded with a sleep."
    ],
    "translation": "我們的本質就和夢一樣，短短一生，前後都被睡眠環繞。",
    "speaker": "Prospero",
    "play": "The Tempest",
    "scene": "4.1",
    "playZh": "暴風雨",
    "file": "d-dream",
    "artist": "Claude Monet",
    "painting": "Water Lily Pond",
    "year": "1900",
    "source": "https://www.artic.edu/artworks/87088"
  },
  {
    "letter": "E",
    "word": "Eyes",
    "meaning": "n. 眼睛",
    "quote": [
      "Love looks not with the eyes, but with the mind;",
      "And therefore is wing'd Cupid painted blind."
    ],
    "translation": "愛情不用眼睛看，而是用心看，所以長翅膀的邱比特才被畫成盲目的。",
    "speaker": "Helena",
    "play": "A Midsummer Night's Dream",
    "scene": "1.1",
    "playZh": "仲夏夜之夢",
    "file": "e-eyes",
    "artist": "Pierre-Auguste Renoir",
    "painting": "Two Sisters (On the Terrace)",
    "year": "1881",
    "source": "https://www.artic.edu/artworks/14655"
  },
  {
    "letter": "F",
    "word": "Fortune",
    "meaning": "n. 命運、運氣",
    "quote": [
      "O, I am fortune's fool!"
    ],
    "translation": "唉，我被命運耍弄了！",
    "speaker": "Romeo",
    "play": "Romeo and Juliet",
    "scene": "3.1",
    "playZh": "羅密歐與茱麗葉",
    "file": "f-fortune",
    "artist": "Pierre-Auguste Renoir",
    "painting": "Seascape",
    "year": "1879",
    "source": "https://www.artic.edu/artworks/81557"
  },
  {
    "letter": "G",
    "word": "Greatness",
    "meaning": "n. 偉大、顯貴",
    "quote": [
      "Some are born great, some achieve greatness, and some have greatness thrust upon 'em."
    ],
    "translation": "有人生來顯貴，有人努力得來，也有人是顯貴自己找上門。",
    "speaker": "Malvolio（讀信）",
    "play": "Twelfth Night",
    "scene": "2.5",
    "playZh": "第十二夜",
    "file": "g-greatness",
    "artist": "Claude Monet",
    "painting": "Houses of Parliament, London",
    "year": "1900–1",
    "source": "https://www.artic.edu/artworks/16584"
  },
  {
    "letter": "H",
    "word": "Horse",
    "meaning": "n. 馬",
    "quote": [
      "A horse! A horse! My kingdom for a horse!"
    ],
    "translation": "一匹馬！一匹馬！我願用王國換一匹馬！",
    "speaker": "King Richard",
    "play": "Richard III",
    "scene": "5.4",
    "playZh": "理查三世",
    "file": "h-horse",
    "artist": "Édouard Manet",
    "painting": "The Races at Longchamp",
    "year": "1866",
    "source": "https://www.artic.edu/artworks/81533"
  },
  {
    "letter": "I",
    "word": "Ides",
    "meaning": "n. 古羅馬曆的月中日（三月十五日）",
    "quote": [
      "Beware the Ides of March."
    ],
    "translation": "小心三月十五日。",
    "speaker": "Soothsayer",
    "play": "Julius Caesar",
    "scene": "1.2",
    "playZh": "凱撒大帝",
    "file": "i-ides",
    "artist": "Claude Monet",
    "painting": "Waterloo Bridge, Gray Weather",
    "year": "1900",
    "source": "https://www.artic.edu/artworks/103139"
  },
  {
    "letter": "J",
    "word": "Jealousy",
    "meaning": "n. 嫉妒",
    "quote": [
      "O, beware, my lord, of jealousy;",
      "It is the green-ey'd monster which doth mock",
      "The meat it feeds on."
    ],
    "translation": "大人，請提防嫉妒，它是綠眼的怪物，玩弄著自己吞食的獵物。",
    "speaker": "Iago",
    "play": "Othello",
    "scene": "3.3",
    "playZh": "奧賽羅",
    "file": "j-jealousy",
    "artist": "Berthe Morisot",
    "painting": "Forêt de Compiègne",
    "year": "1885",
    "source": "https://www.artic.edu/artworks/53058"
  },
  {
    "letter": "K",
    "word": "Kindness",
    "meaning": "n. 仁慈",
    "quote": [
      "Yet do I fear thy nature;",
      "It is too full o' th' milk of human kindness",
      "To catch the nearest way."
    ],
    "translation": "可是我擔心你的天性，裡面有太多人情的乳汁，不會去走最近的那條路。",
    "speaker": "Lady Macbeth",
    "play": "Macbeth",
    "scene": "1.5",
    "playZh": "馬克白",
    "file": "k-kindness",
    "artist": "Mary Cassatt",
    "painting": "The Child's Bath",
    "year": "1893",
    "source": "https://www.artic.edu/artworks/111442"
  },
  {
    "letter": "L",
    "word": "Love",
    "meaning": "n. 愛",
    "quote": [
      "The course of true love never did run smooth."
    ],
    "translation": "真愛的路從來不平順。",
    "speaker": "Lysander",
    "play": "A Midsummer Night's Dream",
    "scene": "1.1",
    "playZh": "仲夏夜之夢",
    "file": "l-love",
    "artist": "Pierre-Auguste Renoir",
    "painting": "Near the Lake",
    "year": "1879–80",
    "source": "https://www.artic.edu/artworks/95654"
  },
  {
    "letter": "M",
    "word": "Mercy",
    "meaning": "n. 慈悲、寬恕",
    "quote": [
      "The quality of mercy is not strain'd,",
      "It droppeth as the gentle rain from heaven",
      "Upon the place beneath."
    ],
    "translation": "慈悲不能勉強，它像溫柔的雨，從天上落到大地。",
    "speaker": "Portia",
    "play": "The Merchant of Venice",
    "scene": "4.1",
    "playZh": "威尼斯商人",
    "file": "m-mercy",
    "artist": "Gustave Caillebotte",
    "painting": "Paris Street; Rainy Day",
    "year": "1877",
    "source": "https://www.artic.edu/artworks/20684"
  },
  {
    "letter": "N",
    "word": "Name",
    "meaning": "n. 名字",
    "quote": [
      "What's in a name? That which we call a rose",
      "By any other name would smell as sweet."
    ],
    "translation": "名字算什麼呢？我們叫作玫瑰的花，換個名字還是一樣香。",
    "speaker": "Juliet",
    "play": "Romeo and Juliet",
    "scene": "2.2",
    "playZh": "羅密歐與茱麗葉",
    "file": "n-name",
    "artist": "Pierre-Auguste Renoir",
    "painting": "Chrysanthemums",
    "year": "1881–82",
    "source": "https://www.artic.edu/artworks/16617"
  },
  {
    "letter": "O",
    "word": "Oyster",
    "meaning": "n. 牡蠣；（喻）任人取得的機會",
    "quote": [
      "Why then, the world's mine oyster,",
      "Which I with sword will open."
    ],
    "translation": "那麼，世界就是我的牡蠣，我要用劍把它撬開。",
    "speaker": "Pistol",
    "play": "The Merry Wives of Windsor",
    "scene": "2.2",
    "playZh": "溫莎的風流婦人",
    "file": "o-oyster",
    "artist": "Claude Monet",
    "painting": "The Beach at Sainte-Adresse",
    "year": "1867",
    "source": "https://www.artic.edu/artworks/14598"
  },
  {
    "letter": "P",
    "word": "Parting",
    "meaning": "n. 離別",
    "quote": [
      "Good night, good night. Parting is such sweet sorrow",
      "That I shall say good night till it be morrow."
    ],
    "translation": "晚安，晚安。離別是這樣甜蜜的憂傷，我要說晚安說到天亮。",
    "speaker": "Juliet",
    "play": "Romeo and Juliet",
    "scene": "2.2",
    "playZh": "羅密歐與茱麗葉",
    "file": "p-parting",
    "artist": "Claude Monet",
    "painting": "Arrival of the Normandy Train, Gare Saint-Lazare",
    "year": "1877",
    "source": "https://www.artic.edu/artworks/16571"
  },
  {
    "letter": "Q",
    "word": "Question",
    "meaning": "n. 問題",
    "quote": [
      "To be, or not to be, that is the question."
    ],
    "translation": "要活著，還是不要活著，這就是問題所在。",
    "speaker": "Hamlet",
    "play": "Hamlet",
    "scene": "3.1",
    "playZh": "哈姆雷特",
    "file": "q-question",
    "artist": "Claude Monet",
    "painting": "Branch of the Seine near Giverny (Mist)",
    "year": "1897",
    "source": "https://www.artic.edu/artworks/16564"
  },
  {
    "letter": "R",
    "word": "Remembrance",
    "meaning": "n. 記憶、紀念",
    "quote": [
      "There's rosemary, that's for remembrance; pray love, remember."
    ],
    "translation": "這是迷迭香，代表記憶。親愛的，請你記得。",
    "speaker": "Ophelia",
    "play": "Hamlet",
    "scene": "4.5",
    "playZh": "哈姆雷特",
    "file": "r-remembrance",
    "artist": "Claude Monet",
    "painting": "Poppy Field (Giverny)",
    "year": "1890–91",
    "source": "https://www.artic.edu/artworks/4783"
  },
  {
    "letter": "S",
    "word": "Stage",
    "meaning": "n. 舞台",
    "quote": [
      "All the world's a stage,",
      "And all the men and women merely players."
    ],
    "translation": "全世界是一座舞台，所有男女不過是演員。",
    "speaker": "Jaques",
    "play": "As You Like It",
    "scene": "2.7",
    "playZh": "皆大歡喜",
    "file": "s-stage",
    "artist": "Edgar Degas",
    "painting": "Yellow Dancers (In the Wings)",
    "year": "1874–76",
    "source": "https://www.artic.edu/artworks/18951"
  },
  {
    "letter": "T",
    "word": "Tomorrow",
    "meaning": "n./adv. 明天",
    "quote": [
      "Tomorrow, and tomorrow, and tomorrow,",
      "Creeps in this petty pace from day to day,",
      "To the last syllable of recorded time."
    ],
    "translation": "明天，明天，又一個明天，一天一天踩著細碎的腳步，直到時間的最後一個音節。",
    "speaker": "Macbeth",
    "play": "Macbeth",
    "scene": "5.5",
    "playZh": "馬克白",
    "file": "t-tomorrow",
    "artist": "Claude Monet",
    "painting": "Stacks of Wheat (End of Day, Autumn)",
    "year": "1890–91",
    "source": "https://www.artic.edu/artworks/14624"
  },
  {
    "letter": "U",
    "word": "Uneasy",
    "meaning": "adj. 不安的",
    "quote": [
      "Uneasy lies the head that wears a crown."
    ],
    "translation": "戴著王冠的頭，睡不安穩。",
    "speaker": "King Henry",
    "play": "Henry IV, Part 2",
    "scene": "3.1",
    "playZh": "亨利四世（下）",
    "file": "u-uneasy",
    "artist": "Edgar Degas",
    "painting": "The Millinery Shop",
    "year": "1879-86",
    "source": "https://www.artic.edu/artworks/14572"
  },
  {
    "letter": "V",
    "word": "Valiant",
    "meaning": "adj. 勇敢的（the valiant 勇者）",
    "quote": [
      "Cowards die many times before their deaths;",
      "The valiant never taste of death but once."
    ],
    "translation": "懦夫在死前已經死過很多次，勇者一生只嘗一次死亡。",
    "speaker": "Caesar",
    "play": "Julius Caesar",
    "scene": "2.2",
    "playZh": "凱撒大帝",
    "file": "v-valiant",
    "artist": "Édouard Manet",
    "painting": "Bullfight",
    "year": "1865–66",
    "source": "https://www.artic.edu/artworks/25812"
  },
  {
    "letter": "W",
    "word": "Winter",
    "meaning": "n. 冬天",
    "quote": [
      "Now is the winter of our discontent",
      "Made glorious summer by this son of York."
    ],
    "translation": "我們不滿的寒冬，如今被約克之子化成了燦爛的夏天。",
    "speaker": "Richard",
    "play": "Richard III",
    "scene": "1.1",
    "playZh": "理查三世",
    "file": "w-winter",
    "artist": "Camille Pissarro",
    "painting": "Snow at Louveciennes",
    "year": "c. 1870",
    "source": "https://www.artic.edu/artworks/45838"
  },
  {
    "letter": "X",
    "word": "Xanthippe",
    "meaning": "n. 贊西佩（蘇格拉底之妻，借指潑辣的妻子）",
    "quote": [
      "As old as Sibyl, and as curst and shrewd",
      "As Socrates' Xanthippe or a worse,",
      "She moves me not."
    ],
    "translation": "就算她像西碧兒一樣老，像蘇格拉底的贊西佩一樣兇，甚至更糟，我也不為所動。",
    "speaker": "Petruchio",
    "play": "The Taming of the Shrew",
    "scene": "1.2",
    "playZh": "馴悍記",
    "file": "x-xanthippe",
    "artist": "Pierre-Auguste Renoir",
    "painting": "The Laundress",
    "year": "1877–79",
    "source": "https://www.artic.edu/artworks/59944"
  },
  {
    "letter": "Y",
    "word": "Yorick",
    "meaning": "n. 約利克（已故的宮廷弄臣）",
    "quote": [
      "Alas, poor Yorick. I knew him, Horatio, a fellow of infinite jest, of most excellent fancy."
    ],
    "translation": "唉，可憐的約利克。霍拉旭，我認識他，他有說不完的笑話，想像力絕佳。",
    "speaker": "Hamlet",
    "play": "Hamlet",
    "scene": "5.1",
    "playZh": "哈姆雷特",
    "file": "y-yorick",
    "artist": "Pierre-Auguste Renoir",
    "painting": "Acrobats at the Cirque Fernando (Francisca and Angelina Wartenberg)",
    "year": "1879",
    "source": "https://www.artic.edu/artworks/81558"
  },
  {
    "letter": "Z",
    "word": "Zounds",
    "meaning": "interj. 該死、天哪（由 God's wounds 縮成的驚嘆語）",
    "quote": [
      "Zounds! I was never so bethump'd with words",
      "Since I first call'd my brother's father dad."
    ],
    "translation": "天哪！從我第一次叫我哥哥的爸爸「爹」以來，從沒被話語這樣痛打過。",
    "speaker": "Bastard",
    "play": "King John",
    "scene": "2.1",
    "playZh": "約翰王",
    "file": "z-zounds",
    "artist": "Edgar Degas",
    "painting": "Café Singer",
    "year": "1879",
    "source": "https://www.artic.edu/artworks/84076"
  }
];
