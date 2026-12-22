/* ---------- The world in 1483, and the prelude to the Mughal story ---------- */
/* Hand-drawn borders of the powers around Babur's birth (lon, lat). Clipped to the coastline when drawn. */
Object.assign(E,{
w_ottoman:[[16.5,44.9],[19.0,44.9],[21.5,44.6],[22.7,44.3],[25.5,43.8],[28.0,43.9],[29.0,45.2],[30.8,46.4],[31.5,44.8],[33.5,42.6],[36.5,42.4],[40.0,41.8],[41.6,41.5],[40.6,40.4],[39.4,39.9],[38.4,39.0],[37.2,38.3],[36.0,37.7],[34.6,37.3],[33.7,36.4],[32.0,35.7],[28.5,35.9],[26.8,36.8],[24.0,36.3],[21.4,36.4],[20.2,38.4],[19.2,40.4],[19.0,41.9],[18.2,42.7],[16.8,43.4]],
w_mamluk:[[24.9,31.7],[25.0,32.8],[29.0,31.9],[32.2,31.8],[34.2,32.2],[34.7,33.3],[35.4,34.7],[35.6,36.2],[34.6,36.5],[35.1,37.3],[36.6,37.9],[38.0,38.4],[38.7,37.6],[38.4,36.2],[40.6,34.6],[39.2,33.0],[38.0,31.0],[37.6,29.4],[39.6,27.4],[40.6,24.0],[41.6,19.8],[40.0,19.2],[38.4,21.2],[36.6,22.0],[33.4,22.0],[31.0,22.0],[25.0,22.0]],
w_aqq:[[38.7,37.6],[38.6,38.7],[39.6,40.0],[41.6,41.3],[43.6,41.0],[45.6,41.1],[46.6,41.8],[49.6,40.6],[51.0,38.2],[53.5,37.3],[56.4,37.6],[57.2,35.2],[58.6,33.5],[60.4,31.6],[61.0,29.0],[61.6,26.6],[61.8,24.8],[58.0,24.6],[54.5,25.8],[51.0,27.8],[49.4,29.6],[47.8,29.8],[46.2,30.6],[44.0,31.6],[42.0,33.0],[40.6,34.6],[38.4,36.2]],
w_timurid:[[56.4,37.6],[57.4,40.4],[59.0,42.4],[61.0,42.6],[63.0,41.2],[66.4,41.0],[68.6,41.4],[70.4,41.2],[72.4,41.5],[73.9,40.6],[73.4,39.6],[72.4,39.4],[71.4,38.2],[73.0,37.5],[74.2,36.9],[71.6,35.6],[71.3,34.0],[70.1,33.0],[68.6,31.7],[66.6,30.4],[64.0,30.4],[61.8,30.0],[61.0,29.0],[60.4,31.6],[58.6,33.5],[57.2,35.2]],
w_moghul:[[68.6,41.4],[69.0,43.6],[72.0,44.6],[76.0,45.2],[80.0,45.6],[84.0,45.2],[86.0,43.2],[88.0,42.2],[86.0,40.6],[80.0,39.6],[77.0,38.4],[74.6,38.6],[73.4,39.6],[73.9,40.6],[72.4,41.5],[70.4,41.2]],
w_uzbek:[[54.6,44.6],[56.5,46.6],[60.0,48.2],[68.0,48.2],[72.0,46.6],[72.0,44.6],[69.0,43.6],[68.6,41.4],[66.4,41.0],[63.0,41.2],[61.0,42.6],[59.0,42.4],[57.0,43.2]],
w_delhi:[[72.6,32.8],[74.6,32.9],[76.3,32.0],[78.3,30.3],[80.3,28.8],[82.5,27.5],[84.2,26.6],[83.6,25.1],[82.0,24.9],[80.0,25.8],[78.5,26.6],[77.4,27.1],[76.2,27.9],[75.0,29.2],[73.5,30.0],[72.3,31.0]],
w_sindh:[[66.2,24.4],[68.0,23.2],[69.6,23.6],[71.0,24.3],[70.0,26.5],[69.5,28.3],[68.5,28.8],[67.6,28.5],[67.3,26.8],[66.9,25.6]],
w_multan:[[69.8,31.6],[72.3,31.0],[73.5,30.0],[71.6,28.8],[70.0,28.5],[69.5,28.3],[69.4,30.0]],
w_gujarat:[[68.0,22.4],[69.6,23.6],[71.0,24.3],[73.3,24.4],[74.3,23.5],[74.0,22.0],[73.5,20.6],[72.9,20.1],[71.5,19.8]],
w_malwa:[[74.3,23.5],[75.5,24.8],[77.5,24.8],[78.6,24.0],[78.4,22.5],[76.5,21.4],[74.5,21.8],[74.0,22.0]],
w_mewar:[[71.0,24.3],[73.3,24.4],[74.3,23.5],[75.5,24.8],[75.8,26.2],[74.6,26.8],[73.0,26.4],[71.6,25.6]],
w_bengal:[[86.5,25.6],[88.2,26.4],[89.8,26.2],[90.6,25.3],[92.2,24.8],[92.0,23.0],[91.0,22.4],[90.8,21.0],[87.5,21.0],[86.6,22.6],[87.0,24.0]],
w_gajapati:[[86.6,22.6],[87.5,21.0],[85.0,18.8],[82.6,16.6],[81.4,17.6],[80.4,19.6],[82.0,21.6],[84.6,22.4]],
w_bahmani:[[72.9,20.1],[73.5,20.6],[74.0,22.0],[76.5,21.4],[78.4,21.0],[80.4,19.6],[81.4,17.6],[82.6,16.6],[80.6,15.8],[78.5,15.6],[77.0,15.5],[75.5,15.6],[74.3,15.0],[73.5,15.2],[72.5,17.0],[72.0,19.0]],
w_vijay:[[73.5,15.2],[74.3,15.0],[75.5,15.6],[77.0,15.5],[78.5,15.6],[80.6,15.8],[80.6,13.0],[80.3,10.5],[79.6,8.6],[77.4,7.6],[76.0,9.0],[74.6,12.8],[74.0,14.4]]
});

/* name: big label (two lines), at: where to write it, s: size, d: what to say when tapped */
const POL1483={
w_ottoman:{c:'#d8403a',n:'OTTOMAN',t:'EMPIRE',at:[33.0,38.6],s:1.2,d:'Sultan Bayezid II. Thirty years after taking Constantinople, the Ottomans rule the Balkans and most of Anatolia.'},
w_mamluk:{c:'#c2304f',n:'MAMLUK',t:'SULTANATE',at:[31.6,27.4],s:1.1,d:'Sultan Qaitbay rules Egypt, Syria and the holy cities of Mecca and Medina from Cairo.'},
w_aqq:{c:'#3fa6c9',n:'AQ QOYUNLU',t:'TURKMEN',at:[50.6,32.6],s:1.1,d:'The White Sheep Turkmen under Ya\'qub Beg rule Persia and Iraq from Tabriz. In 1501 the Safavids will replace them.'},
w_timurid:{c:'#9fd27a',n:'TIMURID',t:'PRINCES',at:[62.8,37.2],s:.9,d:'Timur\'s great-grandsons split his empire: Samarkand, Hisar, Kabul, Herat and Fergana each have their own Timurid ruler, usually at war with the others.'},
w_moghul:{c:'#e2b84a',n:'MOGHULISTAN',t:'KHANATE',at:[87.4,43.4],s:.9,d:'The Mongol khans of the eastern steppe. Their ruler Yunus Khan is Babur\'s maternal grandfather.'},
w_uzbek:{c:'#f0a030',n:'UZBEK',t:'KHANS',at:[62.6,45.0],s:.9,d:'Nomad clans north of the Syr Darya. Within twenty years, under Muhammad Shaybani, they will sweep the Timurids out of Central Asia.'},
w_delhi:{c:'#2f8f3f',n:'DELHI',t:'SULTANATE',at:[80.6,28.2],s:.9,d:'Bahlul Lodi, an Afghan, founded the Lodi dynasty in 1451. His grandson Ibrahim will meet Babur at Panipat.'},
w_sindh:{c:'#8fc1dd',n:'SINDH',t:'',at:[68.4,26.0],s:.55,d:'The Samma sultans rule the lower Indus from Thatta.'},
w_multan:{c:'#b8d68a',n:'MULTAN',t:'',at:[71.0,29.9],s:.5,d:'The Langah sultans rule Multan.'},
w_gujarat:{c:'#e07aa0',n:'GUJARAT',t:'',at:[70.6,21.5],s:.6,d:'Sultan Mahmud Begada rules one of the richest trading states in India.'},
w_malwa:{c:'#c9a0e0',n:'MALWA',t:'',at:[76.4,23.2],s:.55,d:'The Khalji sultans rule from the hill fort of Mandu.'},
w_mewar:{c:'#e8883a',n:'MEWAR',t:'',at:[73.0,25.9],s:.55,d:'The Rajput kingdom of the Sisodias. Babur\'s great rival Rana Sanga will become its king in 1508.'},
w_bengal:{c:'#9a6ac0',n:'BENGAL',t:'',at:[89.6,23.0],s:.6,d:'The Bengal Sultanate, ruled from Gaur.'},
w_gajapati:{c:'#b9b9e6',n:'GAJAPATI',t:'',at:[83.4,20.0],s:.5,d:'The Gajapati kings of Odisha.'},
w_bahmani:{c:'#3fb59a',n:'BAHMANI',t:'SULTANATE',at:[76.0,19.6],s:.75,d:'The Bahmani Sultanate rules the Deccan from Bidar but is breaking into five sultanates.'},
w_vijay:{c:'#e0c040',n:'VIJAYANAGARA',t:'',at:[77.4,12.6],s:.6,d:'The great Hindu empire of the south, with its capital at Vijayanagara (Hampi).'}
};

const world={id:'world',yr:'1483',ruler:'The world',title:'The world in 1483',view:[17,4,103,47.5],emp:['fergana'],elab:'',
 polities:Object.keys(POL1483),
 rivals:[],routes:[],
 pl:[{n:'Constantinople',x:28.98,y:41.01,k:'k'},{n:'Cairo',x:31.24,y:30.04,k:'k',a:'l'},{n:'Mecca',x:39.83,y:21.42,k:'t'},{n:'Tabriz',x:46.29,y:38.08,k:'k'},{n:'Herat',x:62.2,y:34.35,k:'k',a:'l'},{n:'Samarkand',x:66.96,y:39.65,k:'k',a:'l'},{n:'Vijayanagara',x:76.46,y:15.33,k:'k',a:'l'}],
 vo:'In 1483 the Islamic world was being redrawn. The Ottomans held Constantinople, the Mamluks ruled Egypt and the holy cities, Turkmen khans ruled Persia, and Timur\'s great-grandsons fought over his broken empire. In a small valley at its eastern edge, a boy was about to be born.',
 ost:'Tap baby Babur in Andijan to begin',
 beats:[],ppl:[],shot:'',ref:'[00:02]'};

const prelude=[
{id:'birth',yr:'1483',ruler:'Umar Shaikh Mirza',title:'A tiger is born in Andijan',view:[65.2,38.4,76.2,42.6],emp:['fergana'],elab:'FERGANA',elpos:[72.4,40.15],
 polities:['w_timurid','w_moghul','w_uzbek'],rivals:[],routes:[],
 pl:[{n:'Andijan: Babur born',x:72.34,y:40.78,k:'k',dy:-0.35},{n:'Akhsi',x:71.48,y:40.95,k:'c',a:'l'},{n:'Osh',x:72.8,y:40.53,k:'c',dy:0.35},{n:'Khujand',x:69.6,y:40.28,k:'c',a:'l'},{n:'Samarkand: uncle Ahmad',x:66.96,y:39.65,k:'k'},{n:'Tashkent',x:69.24,y:41.3,k:'c',a:'l'}],
 shot:'Inside the fort of Andijan in winter. A midwife lifts the baby; outside, snow lies on the Fergana orchards. Two family trees grow out of the cradle, one reaching back to Timur, the other to Genghis Khan.',
 vo:'Babur was born on 14 February 1483. His father was a Timurid prince with a small kingdom; his mother was a Mongol princess of the line of Genghis Khan. Two of history\'s great conquering bloodlines met in one cradle.',
 ost:'Andijan, 14 February 1483 (6 Muharram 888)',
 beats:['Father: Umar Shaikh Mirza, ruler of Fergana and great-great-grandson of Timur','Mother: Qutlugh Nigar Khanum, daughter of Yunus Khan of Moghulistan, descended from Genghis Khan through his son Chagatai','Named Zahir-ud-din Muhammad. His Mongol kin found it hard to say, so they called him Babur, from the Persian babr, tiger','His grandmother Aisan Daulat Begum becomes his fiercest guardian','He grows up speaking Chagatai Turkic and Persian, raised on stories of Timur'],
 ppl:['Umar Shaikh Mirza','Qutlugh Nigar Khanum','Yunus Khan','Aisan Daulat Begum'],ref:'[00:03]'},
{id:'timurids',yr:'1483–1494',ruler:'Umar Shaikh Mirza',title:'Timur\'s quarrelling heirs',view:[54,29.5,80,44.5],emp:['fergana'],elab:'FERGANA',elpos:[72.2,39.2],
 polities:['w_timurid','w_moghul','w_uzbek','w_aqq'],rivals:[],routes:[],
 pl:[{n:'Samarkand: Sultan Ahmad',x:66.96,y:39.65,k:'k',a:'l'},{n:'Bukhara',x:64.42,y:39.77,k:'c',a:'l',dy:-0.6},{n:'Hisar: Sultan Mahmud',x:68.55,y:38.53,k:'k'},{n:'Kabul: Ulugh Beg',x:69.17,y:34.53,k:'k'},{n:'Herat: Husayn Bayqara',x:62.2,y:34.35,k:'k',dy:1.0},{n:'Andijan',x:72.34,y:40.78,k:'c'}],
 shot:'A painted family tree of Timur unrolls across the map, and each branch lights up a city. Cut to Herat: poets and painters in a garden. Then the cold north, with Uzbek horsemen on the horizon.',
 vo:'Timur had conquered from Delhi to Anatolia, but eighty years after his death his empire was split among his descendants. Babur\'s father and uncles each held a piece, and spent their lives raiding one another.',
 ost:'One empire, many heirs',
 beats:['Babur\'s uncles rule Samarkand (Sultan Ahmad Mirza), Hisar (Sultan Mahmud Mirza) and Kabul (Ulugh Beg Mirza)','In Herat, Sultan Husayn Bayqara presides over a golden age: the poet Jami, the poet-minister Ali-Shir Nava\'i and the painter Bihzad','Umar Shaikh fights his brothers and his Moghul in-laws over the lands around Fergana','North of the Syr Darya the Uzbek clans wait; their future leader Muhammad Shaybani is still a young adventurer','Every Timurid prince believes he could be the next Timur. Babur grows up believing it too'],
 ppl:['Sultan Ahmad Mirza','Sultan Mahmud Mirza','Ulugh Beg Mirza','Husayn Bayqara','Ali-Shir Nava\'i','Muhammad Shaybani'],ref:'[00:03]'},
{id:'india1483',yr:'1483',ruler:'Bahlul Lodi',title:'Meanwhile, in Hindustan',view:[62,6.5,95,36.5],emp:['fergana'],elab:'',
 polities:['w_delhi','w_sindh','w_multan','w_gujarat','w_malwa','w_mewar','w_bengal','w_gajapati','w_bahmani','w_vijay','w_timurid'],rivals:[],routes:[],
 pl:[{n:'Delhi: Bahlul Lodi',x:77.21,y:28.65,k:'k',a:'l',dy:0.9},{n:'Ahmedabad',x:72.58,y:23.02,k:'k',a:'l'},{n:'Mandu',x:75.4,y:22.35,k:'k',dy:0.6},{n:'Chittor',x:74.63,y:24.88,k:'k',a:'l'},{n:'Gaur',x:88.13,y:24.87,k:'k'},{n:'Bidar',x:77.52,y:17.91,k:'k'},{n:'Vijayanagara',x:76.46,y:15.33,k:'k'},{n:'Thatta',x:67.92,y:24.75,k:'k',a:'l'},{n:'Cuttack',x:85.88,y:20.46,k:'k'}],
 shot:'The camera drops over the Khyber Pass into the plains: a mosaic of colours, each kingdom flaring up as it is named.',
 vo:'South of the Hindu Kush lay the richest land Babur\'s family had ever heard of. Timur had sacked Delhi in 1398 and left. In 1483 Hindustan was a patchwork: an Afghan sultan in Delhi, Rajput kings, regional sultanates, and the Hindu empire of Vijayanagara in the south.',
 ost:'Hindustan: rich and divided',
 beats:['Delhi: Bahlul Lodi, an Afghan, founder of the Lodi dynasty (r. 1451–1489)','Gujarat under Mahmud Begada; Malwa, Bengal and Sindh under their own sultans','Mewar and the Rajput clans hold the hills and deserts of Rajasthan','The Bahmani Sultanate rules the Deccan but is breaking up','Vijayanagara holds the far south','No single power is strong enough to stop an invader with guns'],
 ppl:['Bahlul Lodi','Mahmud Begada','Rana Raimal'],ref:'[00:06]'},
{id:'akhsi',yr:'1494',ruler:'Babur',title:'The pigeon house falls',view:[65.2,38.4,76.2,42.6],emp:['fergana'],elab:'FERGANA',elpos:[72.4,40.15],
 polities:['w_timurid','w_moghul','w_uzbek'],rivals:[],
 routes:[[[67.1,39.7],[68.6,40.0],[69.6,40.3],[70.8,40.5]],[[69.3,41.2],[70.2,41.1],[71.3,41.0]]],
 pl:[{n:'Akhsi: father dies, June 1494',x:71.48,y:40.95,k:'b',a:'l',dy:-0.35},{n:'Andijan: Babur made ruler',x:72.34,y:40.78,k:'k',dy:0.35},{n:'Samarkand: uncle invades',x:66.96,y:39.65,k:'c'},{n:'Tashkent: uncle Mahmud Khan',x:69.24,y:41.3,k:'c',a:'l',dy:-0.3}],
 shot:'Dawn at Akhsi. Pigeons circle a wooden dovecote on the cliff edge, and the timbers crack. Cut to Andijan: an eleven-year-old on a cushion too big for him, with his grandmother standing behind.',
 vo:'In June 1494 Umar Shaikh was among his pigeons in a dovecote on the cliff edge of Akhsi fort when it collapsed into the ravine. Babur was eleven years old, and now he was a king.',
 ost:'"He flew, with his pigeons and their house, and became a falcon." (Baburnama)',
 beats:['Umar Shaikh dies at Akhsi when the dovecote collapses (June 1494)','Babur, aged 11, is proclaimed ruler at Andijan','His uncles march on Fergana from Samarkand and from Tashkent','His grandmother Aisan Daulat Begum and loyal nobles hold Andijan for him','Sultan Ahmad Mirza dies on the way home, and the boy king survives his first crisis'],
 ppl:['Babur','Aisan Daulat Begum','Sultan Ahmad Mirza','Sultan Mahmud Khan'],ref:'[00:04]'}
];

const summary={id:'summary',yr:'1526–1761',ruler:'Epilogue',title:'Three centuries on one map',view:[58,8,97,41],emp:['e1707'],rivals:[],pl:[],routes:[],
 vo:'Outsiders from Central Asia who conquered with steel and gunpowder, and over two hundred years became as Indian as any dynasty before them.',
 ost:'Babur to Aurangzeb, 1526–1707, and the long fall after',beats:[],ppl:[],shot:'',ref:'[02:16]'};

/* the Fergana scene now starts after the pigeon house */
{const f=scenes.find(s=>s.id==='fergana');f.yr='1494–1504';f.title='Samarkand, won and lost';f.ost='Samarkand, 1497: held for 100 days';
 f.beats=f.beats.filter(b=>!b.startsWith('Inherits'));f.vo='At fourteen he took Samarkand, the city of Timur himself, and lost it within months. He took it again in 1500 and lost it again to the Uzbeks. By twenty he had lost Fergana too.';}
