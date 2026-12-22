/* ---------- Cartoon cast: every face is built from the same parts ---------- */
const C={
babybabur:{n:'Baby Babur',d:'born 1483',role:'The future founder of the Mughal Empire',bio:'Zahir-ud-din Muhammad, born in Andijan on 14 February 1483. Tap him on the world map to open the chronicle.',skin:'#f1c9a2',hair:'#3a2618',baby:1,hc:'#3f6b8a',robe:'#f2e2b8',bg:'#f7d66e'},
umarshaikh:{n:'Umar Shaikh Mirza',d:'1456–1494',role:'Babur\'s father, ruler of Fergana',bio:'A Timurid prince: short, stout and round-bearded, as his son remembered him. Generous and brave, always at war with his brothers. Died when his dovecote fell into a ravine at Akhsi.',skin:'#e0aa80',hair:'#2a1a10',beard:'round',mus:'thick',hat:'turban',hc:'#3f6b8a',robe:'#7a5a9a',bg:'#a8c6a0'},
qutlugh:{n:'Qutlugh Nigar Khanum',d:'d. 1505',role:'Babur\'s mother',bio:'Daughter of Yunus Khan of Moghulistan, of the line of Genghis Khan. She followed her son through every exile and campaign until her death in Kabul.',skin:'#efc39a',hair:'#1a100a',fem:1,hat:'veil',hc:'#2e8a7a',robe:'#e9c46a',pearls:1,bg:'#d9c08a'},
yunus:{n:'Yunus Khan',d:'c.1416–1487',role:'Babur\'s grandfather, khan of Moghulistan',bio:'A Mongol khan who was educated in Persian cities, and so was a bridge between the steppe and the towns. His daughters married into the Timurid princes.',skin:'#dcab80',hair:'#a8a39a',beard:'long',mus:'thin',hat:'kalpak',hc:'#b33a2a',robe:'#2e5d8a',old:1,bg:'#e2c46a'},
aisan:{n:'Aisan Daulat Begum',d:'d. 1505',role:'Babur\'s grandmother',bio:'Yunus Khan\'s wife, famous for her shrewdness. She guided the eleven-year-old Babur through his first crisis, and he wrote that few women equalled her in judgement.',skin:'#e6b892',hair:'#c9c4bb',fem:1,old:1,hat:'veil',hc:'#6a4a8a',robe:'#efe6d0',bg:'#c9b6d9'},
husayn:{n:'Sultan Husayn Bayqara',d:'1438–1506',role:'Timurid ruler of Herat',bio:'The last great Timurid ruler. His court at Herat, home to the poet Jami, Ali-Shir Nava\'i and the painter Bihzad, was the cultural capital of the Persian world.',skin:'#dfa97c',hair:'#4a3a2a',beard:'short',mus:'thick',hat:'turban',hc:'#f2efe6',plume:'#c0392b',robe:'#c0392b',bg:'#8fc49a'},
shaybani:{n:'Muhammad Shaybani',d:'1451–1510',role:'Uzbek khan',bio:'Grandson of an Uzbek khan, he united the Uzbek clans and between 1500 and 1507 took Samarkand, Fergana and Herat, ending Timurid rule in Central Asia.',skin:'#d6a274',hair:'#1a110a',beard:'pointed',mus:'thick',hat:'kalpak',hc:'#5a3a22',robe:'#8a3a2a',mood:'stern',bg:'#f0b860'},
bahlul:{n:'Bahlul Lodi',d:'d. 1489',role:'Sultan of Delhi',bio:'An Afghan noble who took Delhi in 1451 and founded the Lodi dynasty. He conquered the rival Sultanate of Jaunpur. His grandson Ibrahim lost Delhi to Babur.',skin:'#d29a6c',hair:'#8a8580',beard:'full',mus:'thick',hat:'afghan',hc:'#7a8a3a',robe:'#3a6a8a',bg:'#9fc9a0'},
babur:{n:'Babur',d:'1483–1530',role:'Founder of the dynasty',bio:'Timurid prince from Fergana. Lost Samarkand three times, took Kabul, then won India at Panipat in 1526. His own memoir, the Baburnama, is frank and funny.',skin:'#e3b48a',hair:'#3a2618',beard:'short',mus:'thin',hat:'kalpak',hc:'#3f6b8a',robe:'#c9772f',bg:'#7fb8a4',halo:1},
humayun:{n:'Humayun',d:'1508–1556',role:'Second emperor',bio:'Lost his father\'s empire to Sher Shah in 1540 and spent 15 years in exile. Took Delhi back in 1555 and died months later after a fall on his library stairs.',skin:'#e0ad83',hair:'#2e1d12',beard:'short',mus:'thin',hat:'taj',hc:'#f4f0e6',hc2:'#c23b2b',robe:'#5b7d3a',bg:'#d9b45a',halo:1},
akbar:{n:'Akbar',d:'1542–1605',role:'Third emperor',bio:'Crowned at 13. Built the empire from Kabul to Bengal, ruled through alliances with the Rajputs, and argued religion with everyone at Fatehpur Sikri.',skin:'#d9a175',hair:'#2a1a10',beard:'',mus:'curl',hat:'akbar',hc:'#e58a2b',robe:'#f2efe6',pearls:1,bg:'#76b5c5',halo:1},
jahangir:{n:'Jahangir',d:'1569–1627',role:'Fourth emperor',bio:'Born Prince Salim. Loved painting, gardens, animals and wine, and wrote his own memoir. His wife Nur Jahan ran much of the government.',skin:'#e0aa7c',hair:'#24160d',beard:'',mus:'thick',hat:'turban',hc:'#d8432f',plume:'#ffffff',robe:'#f0c75a',pearls:1,ear:1,bg:'#8fc49a',halo:1},
shahjahan:{n:'Shah Jahan',d:'1592–1666',role:'Fifth emperor',bio:'The builder: the Taj Mahal, the Red Fort, the Jama Masjid. Deposed by his son Aurangzeb and kept in Agra Fort until he died.',skin:'#dca57a',hair:'#1f140c',beard:'round',mus:'thick',hat:'turban',hc:'#f5e7c0',plume:'#c0392b',robe:'#f2efe6',pearls:1,bg:'#c9a35a',halo:1},
aurangzeb:{n:'Aurangzeb Alamgir',d:'1618–1707',role:'Sixth emperor',bio:'Won the throne by defeating his brothers. Ruled 49 years and pushed the empire to its greatest size, but spent his last 26 years at war in the Deccan.',skin:'#d39c70',hair:'#ecebe6',beard:'long',mus:'thin',hat:'white',hc:'#fbfaf6',robe:'#e3ddc8',mood:'stern',old:1,bg:'#6f9f86',halo:1},
shersha:{n:'Sher Shah Suri',d:'c.1486–1545',role:'Afghan rival, Sur dynasty',bio:'Drove Humayun out of India in 1540. In five years he built roads, sarais and a postal system, and struck the silver rupiya. Died in a gunpowder blast at Kalinjar.',skin:'#c98e60',hair:'#181009',beard:'full',mus:'thick',hat:'afghan',hc:'#2f5d8a',robe:'#8a5a2b',mood:'stern',bg:'#e0a85a'},
ibrahim:{n:'Ibrahim Lodi',d:'d. 1526',role:'Last Lodi sultan of Delhi',bio:'Distrusted his own nobles, who invited Babur in. Killed fighting at Panipat in 1526.',skin:'#d29a6c',hair:'#1c120a',beard:'full',mus:'thick',hat:'afghan',hc:'#3c7a5a',robe:'#6a3d7a',mood:'worried',bg:'#b7a1c9'},
sanga:{n:'Rana Sanga',d:'1482–1528',role:'Ruler of Mewar',bio:'The great Rajput warrior king, said to have lost an eye and an arm in earlier battles. Led the alliance that Babur beat at Khanwa in 1527.',skin:'#c88d5e',hair:'#1a110a',beard:'',mus:'curl',hat:'rajput',hc:'#e0442f',robe:'#f2d25a',patch:1,mood:'stern',bg:'#e7c46a'},
hemu:{n:'Hemu',d:'d. 1556',role:'General of the Sur dynasty',bio:'Rose from a trader to command the Sur armies and took Delhi in 1556. An arrow in the eye at the second Panipat ended his bid.',skin:'#c98f60',hair:'#1c120a',beard:'',mus:'thick',hat:'turban',hc:'#f0b030',robe:'#f7f3e8',bg:'#d98b6a'},
bairam:{n:'Bairam Khan',d:'d. 1561',role:'Akbar\'s regent',bio:'Humayun\'s loyal general and the young Akbar\'s guardian. Dismissed in 1560 and killed on his way to Mecca the next year.',skin:'#d9a377',hair:'#8a8580',beard:'full',mus:'thick',hat:'turban',hc:'#2b4f8a',robe:'#5b3a7a',bg:'#9fb6d6'},
pratap:{n:'Maharana Pratap',d:'1540–1597',role:'Ruler of Mewar',bio:'Refused to submit to Akbar. Fought the Mughals at Haldighati in 1576 and kept up the resistance from the hills for the rest of his life.',skin:'#c88a5a',hair:'#140d07',beard:'full',mus:'curl',hat:'rajput',hc:'#f08a24',robe:'#d23a2a',mood:'stern',bg:'#e9c46a'},
abulfazl:{n:'Abu\'l Fazl',d:'1551–1602',role:'Akbar\'s minister and historian',bio:'Wrote the Akbarnama and the Ain-i-Akbari, the empire\'s official history and handbook. Killed in 1602 on Prince Salim\'s orders.',skin:'#dba67a',hair:'#5a4a3a',beard:'short',mus:'thin',hat:'white',hc:'#f3efe2',robe:'#4f7a9a',bg:'#c7b88a'},
nurjahan:{n:'Nur Jahan',d:'1577–1645',role:'Empress',bio:'Married Jahangir in 1611 and became the real power at court. Coins were struck in her name, rare for any woman of her time.',skin:'#efc39a',hair:'#1a100a',fem:1,hat:'veil',hc:'#c4365a',robe:'#e7b33e',pearls:1,bg:'#9cc7b5'},
mumtaz:{n:'Mumtaz Mahal',d:'1593–1631',role:'Empress',bio:'Shah Jahan\'s beloved wife, Arjumand Banu Begum. Died at Burhanpur giving birth to her fourteenth child; the Taj Mahal is her tomb.',skin:'#f0c8a0',hair:'#1a100a',fem:1,hat:'veil',hc:'#5a6fc2',robe:'#f2d5d5',pearls:1,bg:'#e8c9a0'},
roe:{n:'Sir Thomas Roe',d:'c.1581–1644',role:'English ambassador',bio:'Sent by James I to Jahangir\'s court (1615–19) to win trading rights for the East India Company. His diary is a key outside account.',skin:'#f3cfb0',hair:'#7a4a2a',beard:'pointed',mus:'thin',hat:'euro',hc:'#222222',robe:'#2e2e3a',ruff:1,bg:'#b9c6d3'},
dara:{n:'Dara Shikoh',d:'1615–1659',role:'Crown prince',bio:'Shah Jahan\'s favourite son, a Sufi scholar who translated the Upanishads into Persian. Lost the war of succession and was executed in 1659.',skin:'#e0aa80',hair:'#1c120a',beard:'full',mus:'thick',hat:'turban',hc:'#f2efe6',plume:'#ffffff',robe:'#7a5ab0',pearls:1,bg:'#a8c6e0',halo:1},
shivaji:{n:'Shivaji',d:'1630–1680',role:'Founder of the Maratha kingdom',bio:'Built a kingdom of hill forts in the Western Ghats, escaped from Agra in 1666 and was crowned Chhatrapati at Raigad in 1674.',skin:'#c98c5c',hair:'#120b06',beard:'pointed',mus:'curl',hat:'pagadi',hc:'#f08a24',robe:'#f5f1e6',ear:1,mood:'stern',bg:'#e7b04a'},
gobind:{n:'Guru Gobind Singh',d:'1666–1708',role:'Tenth Sikh Guru',bio:'Founded the Khalsa in 1699 and fought the Mughal governors of the Punjab. Wrote the Zafarnama, a defiant letter in Persian verse to Aurangzeb.',skin:'#d29a6a',hair:'#120b06',beard:'full',mus:'thick',hat:'dastar',hc:'#1f3a7a',plume:'#ffffff',robe:'#f2a33a',bg:'#e2cf9a',halo:1},
nadir:{n:'Nadir Shah',d:'1688–1747',role:'Ruler of Iran',bio:'Crushed the Mughal army at Karnal in 1739, sacked Delhi and carried off the Peacock Throne and the Koh-i-Noor.',skin:'#d49b6c',hair:'#120b06',beard:'short',mus:'thick',hat:'nadiri',hc:'#b3262b',robe:'#4a6a3a',mood:'stern',bg:'#c9a07a'}
};
/* who appears on each scene's map, and where */
const CAST={
world:[['babybabur',73.4,42.9]],
birth:[['babybabur',73.7,42.5],['umarshaikh',70.9,42.2],['qutlugh',74.6,39.3],['yunus',70.4,38.9]],
timurids:[['husayn',57.9,37.4],['shaybani',66.6,44.4]],
india1483:[['bahlul',84.6,31.6]],
akhsi:[['babur',73.9,41.7],['aisan',74.9,39.6]],
summary:[],
fergana:[['babur',74.2,37.4]],
kabul:[['babur',64.6,36.4]],
panipat:[['babur',73.2,32.8],['ibrahim',80.2,29.6]],
khanwa:[['babur',81.0,29.6],['sanga',68.2,27.2]],
humayun:[['humayun',76.6,33.2],['shersha',87.6,30.2]],
sur:[['shersha',89.0,28.8],['humayun',64.8,30.0]],
akbar1:[['akbar',79.6,32.8],['hemu',83.2,26.6],['bairam',69.0,29.4]],
akbar2:[['akbar',84.8,30.6],['pratap',65.0,20.6]],
akbar3:[['akbar',87.4,31.4],['abulfazl',71.2,28.4]],
jahangir:[['jahangir',85.6,29.4],['nurjahan',85.6,19.2],['roe',68.8,21.8]],
shahjahan:[['shahjahan',85.2,31.0],['mumtaz',66.8,21.4]],
succession:[['aurangzeb',72.6,19.6],['dara',75.8,31.4]],
rebels:[['aurangzeb',90.2,30.6],['shivaji',69.6,18.8]],
deccan:[['aurangzeb',88.0,17.0],['gobind',67.6,31.0]],
decline:[['nadir',65.6,27.4]]
};
const EMPERORS=['babur','humayun','akbar','jahangir','shahjahan','aurangzeb'];

function darken(h,f){const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=v=>Math.max(0,Math.min(255,Math.round(v*f)));return '#'+[m(r),m(g),m(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
function fig(id){
 const o=C[id];if(o.baby)return baby(id,o);
 const sk=o.skin,sd=darken(sk,.8),hr=o.hair,st=o.mood==='stern',wo=o.mood==='worried';
 let s=`<clipPath id="cl-${id}"><circle cx="50" cy="50" r="46"/></clipPath><circle cx="50" cy="50" r="49" fill="#c99a2e"/><circle cx="50" cy="50" r="46" fill="${o.bg}"/><g clip-path="url(#cl-${id})">`;
 if(o.halo)s+=`<circle cx="50" cy="42" r="31" fill="#f7d66e" opacity=".9"/><circle cx="50" cy="42" r="31" fill="none" stroke="#e0a92e" stroke-width="2"/>`;
 if(o.fem)s+=`<ellipse cx="50" cy="44" rx="23" ry="26" fill="${hr}"/>`;
 if(o.hat==='euro')s+=`<path d="M29,40 Q27,70 33,74 L39,60Z M71,40 Q73,70 67,74 L61,60Z" fill="${hr}"/>`;
 /* body */
 s+=`<path d="M6,104 Q10,75 50,72 Q90,75 94,104Z" fill="${o.robe}"/><path d="M38,74 L50,92 L62,74" fill="none" stroke="${darken(o.robe,.75)}" stroke-width="2.2"/>`;
 if(o.ruff)s+=`<ellipse cx="50" cy="73" rx="17" ry="5.5" fill="#fff" stroke="#bbb" stroke-dasharray="2 1.5"/>`;
 if(o.pearls){for(let i=0;i<=12;i++){const t=i/12,x=(1-t)**2*36+2*(1-t)*t*50+t*t*64,y=(1-t)**2*75+2*(1-t)*t*94+t*t*75;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.5" fill="#fffaf0" stroke="#d8cbb0" stroke-width=".4"/>`}}
 s+=`<rect x="43" y="60" width="14" height="14" fill="${sd}"/>`;
 /* ears, face */
 s+=`<ellipse cx="31.5" cy="48" rx="4" ry="6" fill="${sk}"/><ellipse cx="68.5" cy="48" rx="4" ry="6" fill="${sk}"/>`;
 if(o.ear)s+=`<circle cx="31" cy="56" r="2.2" fill="#fffaf0"/><circle cx="69" cy="56" r="2.2" fill="#fffaf0"/>`;
 s+=`<ellipse cx="50" cy="47" rx="19" ry="22" fill="${sk}"/>`;
 if(o.old)s+=`<path d="M38,38 Q42,36.5 45,38 M55,38 Q58,36.5 62,38 M36,52 Q37,55 39,56 M64,52 Q63,55 61,56" fill="none" stroke="${sd}" stroke-width=".9"/>`;
 /* beard */
 const B={short:'M31,50 Q32,71 50,73 Q68,71 69,50 Q66,62 60,64 Q50,67 40,64 Q34,62 31,50Z',
  full:'M30.5,47 Q29,77 50,81 Q71,77 69.5,47 Q67,61 60,63.5 Q50,66 40,63.5 Q33,61 30.5,47Z',
  round:'M30.5,47 Q28,79 50,82 Q72,79 69.5,47 Q67,61 60,63.5 Q50,66 40,63.5 Q33,61 30.5,47Z',
  long:'M30.5,47 Q30,82 50,96 Q70,82 69.5,47 Q67,61 60,63.5 Q50,66 40,63.5 Q33,61 30.5,47Z',
  pointed:'M33,53 Q38,69 50,86 Q62,69 67,53 Q62,63 50,66 Q38,63 33,53Z'};
 if(o.beard)s+=`<path d="${B[o.beard]}" fill="${hr}"/>`;
 /* eyes and brows */
 const ey=45;
 s+=`<ellipse cx="43" cy="${ey}" rx="3.8" ry="2.8" fill="#fff"/><circle cx="43.6" cy="${ey+.2}" r="1.8" fill="#24170e"/>`;
 if(o.patch)s+=`<path d="M38,34 L70,52" stroke="#1a110a" stroke-width="1.3"/><ellipse cx="57" cy="${ey}" rx="5.4" ry="4.4" fill="#1a110a"/><path d="M60,54 L64,59" stroke="${sd}" stroke-width="1.2"/>`;
 else s+=`<ellipse cx="57" cy="${ey}" rx="3.8" ry="2.8" fill="#fff"/><circle cx="57.6" cy="${ey+.2}" r="1.8" fill="#24170e"/>`;
 if(o.fem)s+=`<path d="M39,43 L38,41.6 M41,42.3 L40.6,40.8 M61,43 L62,41.6 M59,42.3 L59.4,40.8" stroke="#24170e" stroke-width=".9"/>`;
 const bc=o.old?'#d9d6cf':(o.fem?'#2a1a10':hr),bw=o.fem?1.3:2.4;
 const by=st?[39.5,41.5]:wo?[41.5,39]:[39.5,39.5];
 s+=`<path d="M38.5,${by[0]} Q43,37.5 47,${by[1]} M53,${by[1]} Q57,37.5 61.5,${by[0]}" fill="none" stroke="${bc}" stroke-width="${bw}" stroke-linecap="round"/>`;
 /* nose, cheeks, mouth */
 s+=`<path d="M50,44 Q45.5,54.5 47,57.5 Q50.5,59.8 54.5,57" fill="none" stroke="${sd}" stroke-width="1.6" stroke-linecap="round"/>`;
 s+=`<circle cx="39" cy="54" r="3.2" fill="#e8846f" opacity=".35"/><circle cx="61" cy="54" r="3.2" fill="#e8846f" opacity=".35"/>`;
 s+=o.fem?`<path d="M46,63 Q50,66.5 54,63 Q50,64 46,63Z" fill="#c0392b"/>`:st?`<path d="M45,64.2 Q50,62.6 55,64.2" fill="none" stroke="#6e2f22" stroke-width="1.5" stroke-linecap="round"/>`:wo?`<path d="M45.5,65 Q50,62.5 54.5,65" fill="none" stroke="#6e2f22" stroke-width="1.5" stroke-linecap="round"/>`:`<path d="M45,63 Q50,66.5 55,63" fill="none" stroke="#6e2f22" stroke-width="1.5" stroke-linecap="round"/>`;
 /* moustache */
 const mc=hr;
 if(o.mus==='thin')s+=`<path d="M42.5,60.5 Q50,57.5 57.5,60.5" fill="none" stroke="${mc}" stroke-width="2.2" stroke-linecap="round"/>`;
 if(o.mus==='thick')s+=`<path d="M39.5,62 Q44,55.8 50,58.6 Q56,55.8 60.5,62 Q55,59.8 50,61 Q45,59.8 39.5,62Z" fill="${mc}"/>`;
 if(o.mus==='curl')s+=`<path d="M50,59 Q44,56.5 39,60.5 Q35,62.5 34.5,57.5 M50,59 Q56,56.5 61,60.5 Q65,62.5 65.5,57.5" fill="none" stroke="${mc}" stroke-width="2.7" stroke-linecap="round"/>`;
 /* headgear */
 const h=o.hc,hd=darken(h,.78),jewel=`<circle cx="50" cy="25" r="3" fill="#e0b13d" stroke="#8a5a10" stroke-width=".6"/><circle cx="50" cy="25" r="1.3" fill="#c0392b"/>`;
 const plume=o.plume?`<path d="M52,23 Q57,6 67,3 Q60,11 55,23Z" fill="${o.plume}" stroke="${darken(o.plume,.75)}" stroke-width=".6"/>`:'';
 const turban=`<path d="M27,41 Q23,15 50,13 Q77,15 73,41 Q50,31 27,41Z" fill="${h}"/><path d="M29,35 Q50,22 71,31 M30,28 Q50,17 70,25" fill="none" stroke="${hd}" stroke-width="1.6"/>`;
 if(o.hat==='turban')s+=turban+plume+jewel;
 if(o.hat==='white')s+=`<path d="M29,39 Q26,19 50,17 Q74,19 71,39 Q50,31 29,39Z" fill="${h}"/><path d="M30,33 Q50,23 70,31" fill="none" stroke="#d6d1c2" stroke-width="1.4"/>`;
 if(o.hat==='akbar')s+=`<g transform="rotate(-9 50 28)"><path d="M27,41 Q22,11 52,9 Q78,12 73,41 Q50,31 27,41Z" fill="${h}"/><path d="M29,35 Q50,22 71,31 M30,27 Q50,15 71,23 M33,19 Q50,10 68,16" fill="none" stroke="${hd}" stroke-width="1.6"/></g>${jewel}<path d="M46,23 Q40,8 33,5 Q40,13 44,23Z" fill="#fff"/>`;
 if(o.hat==='taj')s+=`<path d="M37,25 Q50,-8 63,25Z" fill="${o.hc2}"/><path d="M50,-2 L50,7" stroke="${o.hc2}" stroke-width="2.4"/>`+`<path d="M27,41 Q24,22 50,21 Q76,22 73,41 Q50,32 27,41Z" fill="${h}"/><path d="M29,35 Q50,25 71,32" fill="none" stroke="#d6d1c2" stroke-width="1.5"/>`;
 if(o.hat==='kalpak')s+=`<path d="M31,36 Q30,9 50,9 Q70,9 69,36Z" fill="${h}"/><path d="M27,40 Q50,30 73,40 L73,31 Q50,22 27,31Z" fill="#8a6a4a"/><path d="M31,34 l2,-3 M37,31.5 l2,-3 M44,30 l2,-3 M51,29.5 l2,-3 M58,30.5 l2,-3 M65,32 l2,-3" stroke="#5e4630" stroke-width="1"/><circle cx="50" cy="9" r="2.4" fill="#c0392b"/>`;
 if(o.hat==='nadiri')s+=`<path d="M33,33 L36,5 Q50,-1 64,5 L67,33Z" fill="${h}"/><path d="M50,2 L50,30 M42,4 L41,31 M58,4 L59,31" stroke="${hd}" stroke-width="1"/><path d="M27,41 Q50,30 73,41 L73,31 Q50,22 27,31Z" fill="#5a4636"/><path d="M33,37 l2,-3 M41,34 l2,-3 M49,33 l2,-3 M57,34 l2,-3 M65,36 l2,-3" stroke="#3a2a1e" stroke-width="1"/>`;
 if(o.hat==='afghan')s+=`<path d="M70,30 Q82,48 78,68 Q74,52 66,40Z" fill="${hd}"/><path d="M27,40 Q22,16 50,14 Q78,16 73,40 Q50,30 27,40Z" fill="${h}"/><path d="M29,34 Q50,21 71,30 M31,26 Q50,16 69,22" fill="none" stroke="${hd}" stroke-width="1.6"/>`;
 if(o.hat==='rajput')s+=`<path d="M72,32 Q86,40 82,56 Q78,44 70,38Z" fill="${hd}"/><g transform="rotate(8 50 28)"><path d="M26,41 Q22,14 50,12 Q78,13 74,41 Q50,31 26,41Z" fill="${h}"/><path d="M28,35 Q50,22 72,31 M29,28 Q50,16 71,24 M33,20 Q50,11 67,17" fill="none" stroke="${hd}" stroke-width="1.5"/></g>${jewel}`;
 if(o.hat==='pagadi')s+=`<path d="M26,41 Q21,17 46,13 Q74,10 77,29 Q81,38 73,41 Q50,30 26,41Z" fill="${h}"/><circle cx="73" cy="21" r="6" fill="${hd}"/><path d="M28,34 Q50,22 72,30" fill="none" stroke="${hd}" stroke-width="1.5"/>`+Array.from({length:9},(_,i)=>`<circle cx="${33+i*4.3}" cy="${32-Math.sin(i/8*Math.PI)*5}" r="1.4" fill="#fffaf0"/>`).join('')+jewel;
 if(o.hat==='dastar')s+=`<path d="M28,41 Q24,20 50,8 Q76,20 72,41 Q50,31 28,41Z" fill="${h}"/><path d="M30,34 Q50,22 70,32 M33,26 Q50,14 67,24" fill="none" stroke="${hd}" stroke-width="1.5"/>${plume.replace('M52,23','M51,14').replace('Q57,6 67,3','Q53,0 60,-4')}<circle cx="50" cy="16" r="2.6" fill="#e0b13d"/>`;
 if(o.hat==='veil')s+=`<path d="M20,104 Q16,40 30,23 Q50,4 70,23 Q84,40 80,104 L71,104 Q73,52 67,34 Q50,20 33,34 Q27,52 29,104Z" fill="${h}"/><path d="M33,34 Q50,20 67,34" fill="none" stroke="#e0b13d" stroke-width="2" stroke-dasharray="2 2"/><circle cx="50" cy="29" r="2.4" fill="#e0b13d"/><circle cx="50" cy="32.5" r="1.3" fill="#c0392b"/>`;
 if(o.hat==='euro')s+=`<ellipse cx="50" cy="29" rx="29" ry="5.5" fill="${h}"/><path d="M34,29 Q33,10 50,9 Q67,10 66,29Z" fill="${h}"/><path d="M34,25 Q50,22 66,25" stroke="#7a1f1f" stroke-width="2.4" fill="none"/>`;
 return s+`</g><circle cx="50" cy="50" r="47.5" fill="none" stroke="#7a5a1e" stroke-width="2"/>`;
}

function baby(id,o){
 const sk=o.skin,sd=darken(sk,.82),w=darken(o.robe,.8);
 return `<clipPath id="cl-${id}"><circle cx="50" cy="50" r="46"/></clipPath><circle cx="50" cy="50" r="49" fill="#c99a2e"/><circle cx="50" cy="50" r="46" fill="${o.bg}"/><g clip-path="url(#cl-${id})">
 <circle cx="50" cy="46" r="34" fill="#fff6c8" opacity=".7"/>
 <path d="M14,104 Q10,66 50,60 Q90,66 86,104Z" fill="${o.robe}"/><path d="M20,82 Q50,70 80,82 M18,94 Q50,82 82,94" fill="none" stroke="${w}" stroke-width="2.4"/><circle cx="50" cy="76" r="3" fill="#c0392b"/>
 <ellipse cx="28.5" cy="50" rx="4" ry="5.5" fill="${sk}"/><ellipse cx="71.5" cy="50" rx="4" ry="5.5" fill="${sk}"/>
 <ellipse cx="50" cy="49" rx="22" ry="21" fill="${sk}"/>
 <ellipse cx="42" cy="50" rx="4.4" ry="4.8" fill="#fff"/><circle cx="42.6" cy="50.8" r="3" fill="#24170e"/><circle cx="43.6" cy="49.6" r="1" fill="#fff"/>
 <ellipse cx="58" cy="50" rx="4.4" ry="4.8" fill="#fff"/><circle cx="58.6" cy="50.8" r="3" fill="#24170e"/><circle cx="59.6" cy="49.6" r="1" fill="#fff"/>
 <path d="M38,43.5 Q42,42 45.5,43.5 M54.5,43.5 Q58,42 62,43.5" fill="none" stroke="#8a6a4a" stroke-width="1.2" stroke-linecap="round"/>
 <path d="M48.5,56 Q50,58 51.5,56" fill="none" stroke="${sd}" stroke-width="1.4" stroke-linecap="round"/>
 <circle cx="36" cy="58" r="4.2" fill="#f08a7a" opacity=".45"/><circle cx="64" cy="58" r="4.2" fill="#f08a7a" opacity=".45"/>
 <path d="M45,61.5 Q50,65.5 55,61.5" fill="none" stroke="#a8432f" stroke-width="1.6" stroke-linecap="round"/>
 <path d="M29,40 Q29,19 50,18 Q71,19 71,40 Q50,32 29,40Z" fill="${o.hc}"/><path d="M30,36 Q50,28 70,36" fill="none" stroke="#e0b13d" stroke-width="2" stroke-dasharray="2.4 2"/><circle cx="50" cy="19" r="2.6" fill="#e0b13d"/>
 </g><circle cx="50" cy="50" r="47.5" fill="none" stroke="#7a5a1e" stroke-width="2"/>`}
