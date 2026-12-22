/* ==========================================================================
   battle.js — "The Field of Panipat, 21 April 1526": an original animated,
   interactive bird's-eye diorama of Babur's victory over Ibrahim Lodi.
   Plain script, no modules, no libraries, no network.
   Exposes: BATTLE_CSS (string), openBattle(container,id)
   Quotations follow Annette S. Beveridge's translation of the Baburnama.
   ========================================================================== */

/* ---------- the story, phase by phase ---------- */
const BT_PHASES=[
{w:'12–20 April 1526',h:'A week of waiting',t:"Babur reached Panipat on 12 April and dug in. For seven or eight days the armies faced each other. Small parties of his men rode up to Ibrahim's camp, rained arrows on the crowd and came back with heads, but the sultan would not move. Then 4,000–5,000 men tried a night attack. In the dark they lost each other, and at dawn they fell back before the elephants, without losing a man."},
{w:'Babur\u2019s position',h:'A fortress of carts',t:"About 700 carts were collected and, on Ustad Ali Quli's orders, lashed together 'in Ottoman fashion' with ropes of raw hide instead of chains. Mantlets between them sheltered the matchlockmen. The houses of Panipat covered Babur's right; ditches and felled branches covered his left. Gaps about an arrow's flight apart let out 100–200 horsemen at a time. His army was much smaller: Babur put it at about 12,000, servants and traders included."},
{w:'21 April · first light',h:'The sultan advances',t:"At dawn scouts reported the enemy advancing in battle array. Babur heard it reckoned at 100,000 men and about 1,000 elephants, estimates rather than counts. Ibrahim's army came on fast, straight for the carts, then saw the waiting line and checked, as if asking, Babur wrote, 'To stand or not? To advance or not?' It could do neither. The front halted, the rear kept pressing, and the host bunched up before the guns."},
{w:'21 April · mid-morning',h:'The tulughma',t:"Now Babur sprang his trap. Two 'turning parties' of horse archers, posted at the tips of his wings, wheeled round the enemy's flanks to his rear and rained arrows down. The right and left wings rode out through the gaps and joined the fight. Ibrahim's men made one or two small charges, but under the arrows they fell back on their own centre. The army was being surrounded."},
{w:'Mid-morning to noon',h:'Guns and elephants',t:"From the centre Ustad Ali Quli fired his firingi guns; from the left of the centre Mustafa fired his zarb-zan, while matchlocks cracked behind the mantlets. Hemmed in on three sides, Ibrahim's wings were packed so tight they could neither charge nor flee. Elephants unused to gunfire are said to have panicked and trampled their own side, though later accounts stress this more than Babur does."},
{w:'21 April · about noon',h:'The sultan falls',t:"Fighting was fiercest from mid-morning until noon. Soon after, Ibrahim's army broke. Babur wrote: 'In one half-day, that armed mass was laid upon the earth.' Ibrahim was first thought to have fled, but his body was found in a heap of dead, with five or six thousand of his men around him. He is often called the only sultan of Delhi to die on the battlefield."},
{w:'21 April and after',h:'To Delhi and Agra',t:"That same day Babur sent his son Humayun riding fast to Agra to secure the fort and guard its treasure, and Mahdi Khwaja with a second force to watch Delhi's treasuries. Babur reached Delhi a few days later, and on 27 April the khutba, the Friday sermon, was read there in his name. At Agra Humayun was given a famous diamond, often identified with the Koh-i-Noor. The Mughal empire had begun."}
];

/* ---------- the close-up details (golden rosettes) ---------- */
const BT_SPOTS=[
{id:'araba',x:1120,y:386,h:'The cart wall',art:'araba',t:"Babur ordered every man to collect carts, 'each one according to his circumstances', and about 700 were brought in. Ustad Ali Quli was told to have them 'joined together in Ottoman fashion, but using ropes of raw hide instead of chains'. Between every two carts stood five or six mantlets, wooden shields on legs, behind which matchlockmen loaded and fired under cover.\nThe Ottomans had used chained carts to break the Safavid cavalry at Chaldiran in 1514; Ali Quli may have learned the method there. Gaps were left for counter-charges, so this was a fortress that could strike back."},
{id:'guns',x:880,y:346,h:'Masters of the guns',art:'gun',t:"Two gunners served Babur. Ustad ('Master') Ali Quli fired from the centre; Mustafa, called Rumi ('the Ottoman') elsewhere in the memoir, fired from the left of the centre. They were rivals: a year later, at Khanwa, Babur posted them apart because Ali Quli was jealous.\nBabur calls their pieces firingi ('Frankish') and zarb-zan. How big they were, and how many, is not recorded; modern guesses run from a handful to a few dozen. Gunpowder was not wholly new to India, but Panipat is often counted the first great battle in the north won partly by field guns and matchlocks."},
{id:'tulughma',u:'tl',o:[70,-30],h:'The tulughma',t:"Tulughma means a turning or flanking party. Babur posted one at the tip of each wing: Red Wali and Malik Qasim with their Mughals on the right; Qara-quzi, Abu'l-Muhammad 'the lance-player' and others on the left. As soon as the enemy came close, they were to ride round to his rear and shoot.\nBabur had learned its value the hard way. Beaten by the Uzbek Shaibani Khan at Sar-i-Pul in 1501, he wrote: 'This same turning-movement is one of the great merits of Aūzbeg fighting; no battle of theirs is ever without it.'"},
{id:'elephants',u:'e0',o:[-44,-34],h:'War elephants',t:"Elephants were the pride of a north Indian army: armoured, carrying a driver (mahout) and fighting men, and terrifying to horses that had never met them. Babur heard that Ibrahim and his nobles had about 1,000, a figure no one could check.\nAt Panipat they gained the sultan little. Babur records his left wing driving back an elephant troop with flights of arrows; later writers add that the guns panicked them into trampling their own ranks. After the battle, mahouts came to Babur's camp and 'made offering of herd after herd of elephants'."},
{id:'ibrahim',u:'ib',o:[112,22],h:'Sultan Ibrahim Lodi',t:"Ibrahim, who came to the throne in 1517, was the third and last Lodi sultan of Delhi, from an Afghan dynasty. His harsh treatment of his nobles drove some of them, among them Daulat Khan Lodi, governor of the Punjab, to invite Babur in.\nBabur scorned him as 'an unproved brave' who 'provided nothing for his military operations'. Yet Ibrahim did not run: his body was found among five or six thousand dead close around him. A simple tomb said to be his still stands in Panipat."},
{id:'baburnama',x:968,y:150,h:'Babur\u2019s own account',t:"We know this battle mainly from the Baburnama, the memoir Babur wrote in Chaghatai Turkish, unusually frank for a ruler of his age. He admits that many of his men were 'very anxious and full of fear', two or three months' journey from home among a people whose tongue none of them knew.\nHis figures for the enemy are what 'people estimated'; historians treat both armies' numbers as uncertain. He dates the battle Friday 8 Rajab 932, usually given as 21 April 1526 (some reckon 20 April). Quotations here follow Annette Beveridge's English translation."}
];

/* ---------- unit positions per phase: [x, y, opacity, rotation] ---------- */
const BT_UNITS=(function(){
 const U={},f=(k,a)=>U[k]=a.map(p=>[p[0],p[1],p[2]==null?1:p[2],p[3]||0]);
 f('mc',[[800,292],[800,292],[800,292],[800,292],[800,300],[800,310],[800,292]]);
 f('mr',[[610,306],[610,306],[610,306],[610,330],[600,352],[560,520],[1290,880]]);
 f('ml',[[1000,306],[1000,306],[1000,306],[1000,330],[1010,352],[1050,520],[1440,720]]);
 f('tr',[[478,236],[478,236],[478,236],[420,640],[548,800],[600,800],[520,640]]);
 f('tl',[[1132,236],[1132,236],[1132,236],[1192,640],[1052,800],[1000,800],[1010,610]]);
 f('rs',[[800,222],[800,222],[660,236],[660,236],[660,236],[700,236],[800,222]]);
 f('ib',[[800,790],[800,790],[800,566],[800,560],[800,572],[800,600,.35],[800,600,0]]);
 f('la',[[520,770],[520,770],[635,548],[655,566],[690,586],[600,760,.3],[480,960,0]]);
 f('lb',[[1080,770],[1080,770],[965,548],[945,566],[910,586],[1010,770,.3],[1120,960,0]]);
 f('ra',[[650,868],[650,868],[700,652],[712,660],[730,668],[680,840,.3],[640,980,0]]);
 f('rb',[[950,868],[950,868],[900,652],[888,660],[870,668],[930,850,.3],[960,980,0]]);
 let seed=932;const r=()=>(seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<9;i++){const a=[560+i*60,700+(i%2)*14],b=[620+i*45,474+(i%2)*12],sg=i%2?1:-1,
  dx=(r()-.5)*120,dy=50+r()*110,rot=sg*(120+r()*60);
  f('e'+i,[a,a,b,b,[b[0]+dx,b[1]+dy,1,rot],[b[0]+dx*1.3,b[1]+dy+90,.45,rot+sg*20],[500+i*46,486+(i%2)*10,1,0]]);}
 f('el',[[800,640],[800,640],[800,418],[800,418],[1080,560],[1100,640,0],[700,420,0]]);
 return U;})();

/* ---------- the map ---------- */
function btSVG(){
 const R=n=>Math.round(n*10)/10;let seed=1526;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const cy=x=>385+16*(1-Math.pow((x-805)/360,2));
 const HC=['#7a4a26','#a0683a','#d8ccb2','#5a3a22','#b98f5e','#3e2a1a'];
 const ah=(id,c,s)=>`<marker id="${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="${s||4}" markerHeight="${s||4}" orient="auto-start-reverse"><path d="M0,0L10,5L0,10L3,5Z" fill="${c}" stroke="#2B1D14" stroke-width=".7"/></marker>`;
 let s=`<svg class="bt-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Bird's-eye map of the field of Panipat: the town on Babur's right, ravines and felled trees on his left, his line of carts and guns facing south-east toward Delhi, and Ibrahim Lodi's army with war elephants advancing from its camp."><defs>
<radialGradient id="bt-pg" cx="50%" cy="46%" r="72%"><stop offset="0" stop-color="#f2e7c7"/><stop offset=".68" stop-color="#e5d2a2"/><stop offset="1" stop-color="#c7a96f"/></radialGradient>
<radialGradient id="bt-smk"><stop offset="0" stop-color="#fffbf0"/><stop offset=".55" stop-color="#e2dccd" stop-opacity=".85"/><stop offset="1" stop-color="#b9b2a2" stop-opacity="0"/></radialGradient>
<radialGradient id="bt-dome" cx="40%" cy="35%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#c9b48a"/></radialGradient>
<radialGradient id="bt-fls"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#ffd25a"/><stop offset="1" stop-color="#ff7a1e" stop-opacity="0"/></radialGradient>
<linearGradient id="bt-dawn" x1="1" y1=".9" x2=".1" y2="0"><stop offset="0" stop-color="#f08a4b"/><stop offset=".5" stop-color="#f2b46a" stop-opacity=".5"/><stop offset="1" stop-color="#f2b46a" stop-opacity="0"/></linearGradient>
<radialGradient id="bt-vig" r="75%"><stop offset=".6" stop-color="#3b2410" stop-opacity="0"/><stop offset="1" stop-color="#3b2410" stop-opacity=".35"/></radialGradient>
${ah('bt-ag','#E9C25A')}${ah('bt-ar','#b3202c')}${ah('bt-ai','#fbf3e4')}${ah('bt-an','#14275E',5)}
<g id="bt-hm"><ellipse cx="2" cy="3" rx="5" ry="10" fill="#3b2410" opacity=".2"/><ellipse rx="3.8" ry="8.6" fill="currentColor" stroke="#2b1a0e" stroke-width=".7"/><ellipse cy="10" rx="2.1" ry="3.4" fill="currentColor" stroke="#2b1a0e" stroke-width=".7"/><path d="M-4.6,-3.5h9.2v5h-9.2z" fill="#E9C25A" stroke="#6b4e12" stroke-width=".5"/><ellipse cy="-1" rx="4.6" ry="3.1" fill="#2f6b3a" stroke="#173a20" stroke-width=".7"/><circle cy="-1" r="2" fill="#a9a9a4" stroke="#4a4a46" stroke-width=".5"/><circle cy="-1" r=".8" fill="#E9C25A"/><path d="M4,-9L-1,13" stroke="#4a3018" stroke-width="1"/></g>
<g id="bt-hl"><g transform="rotate(180)"><ellipse cx="-2" cy="-3" rx="5" ry="10" fill="#3b2410" opacity=".2"/><ellipse rx="3.8" ry="8.6" fill="currentColor" stroke="#2b1a0e" stroke-width=".7"/><ellipse cy="10" rx="2.1" ry="3.4" fill="currentColor" stroke="#2b1a0e" stroke-width=".7"/><path d="M-4.6,-3.5h9.2v5h-9.2z" fill="#f4ead2" stroke="#7b1e2b" stroke-width=".5"/><ellipse cy="-1" rx="4.6" ry="3.1" fill="#b3202c" stroke="#5e0f17" stroke-width=".7"/><circle cy="-1" r="2.1" fill="#fbf6ea" stroke="#8a6a4a" stroke-width=".5"/><path d="M4,-9L-1,13" stroke="#4a3018" stroke-width="1"/></g></g>
<g id="bt-ft"><circle cx="1.5" cy="2" r="4.6" fill="#3b2410" opacity=".18"/><ellipse rx="4.4" ry="3.2" fill="#c8323c" stroke="#5e0f17" stroke-width=".7"/><circle r="2" fill="#fbf6ea" stroke="#8a6a4a" stroke-width=".5"/><path d="M-3,6L3,-9" stroke="#4a3018" stroke-width=".9"/></g>
<g id="bt-mm"><ellipse rx="3.8" ry="2.8" fill="#3d7a46" stroke="#173a20" stroke-width=".6"/><circle r="1.7" fill="#f1e6c8"/><path d="M1,0L2,9" stroke="#2b1a0e" stroke-width="1.3"/></g>
<g id="bt-el"><ellipse cx="4" cy="6" rx="16" ry="23" fill="#3b2410" opacity=".22"/><path d="M-6,-14C-24,-22 -27,-2 -11,-4ZM6,-14C24,-22 27,-2 11,-4Z" fill="#9b968e" stroke="#4a4540" stroke-width="1"/><ellipse cy="2" rx="13" ry="19" fill="#8e8a84" stroke="#4a4540" stroke-width="1"/><circle cy="-17" r="8" fill="#8e8a84" stroke="#4a4540" stroke-width="1"/><path d="M0,-24C-3,-31 4,-34 1,-40" fill="none" stroke="#7d7972" stroke-width="3.6" stroke-linecap="round"/><path d="M-4,-23l-4,-7M4,-23l4,-7" stroke="#fffaf0" stroke-width="2" stroke-linecap="round"/><rect x="-11.5" y="-9" width="23" height="25" rx="3" fill="#b3202c" stroke="#E9C25A" stroke-width="1.6"/><path d="M-11,-2h22M-11,9h22" stroke="#E9C25A" stroke-width=".8" stroke-dasharray="2 2"/><rect x="-6" y="-5" width="12" height="12" fill="#E9C25A" stroke="#6b4e12"/><circle cy="1" r="4" fill="#7b1e2b" stroke="#E9C25A"/><circle cy="-15" r="2.4" fill="#fbf6ea" stroke="#5e0f17" stroke-width=".6"/></g>
<g id="bt-cart"><rect x="-12" y="-7" width="24" height="12" rx="1.5" fill="#9a6a3a" stroke="#3b2410" stroke-width="1"/><path d="M-6,-7v12M0,-7v12M6,-7v12" stroke="#6b4423" stroke-width=".8"/><rect x="-5" y="-11" width="10" height="3.2" fill="#2b1a0e"/><rect x="-5" y="5" width="10" height="3.2" fill="#2b1a0e"/><path d="M-12,-2l-9,-12M12,-2l9,-12" stroke="#6b4423" stroke-width="1.6"/></g>
<g id="bt-mant"><path d="M-5,6V-3Q-5,-8 0,-8Q5,-8 5,-3V6Z" fill="#c9a26a" stroke="#4a3018" stroke-width=".9"/><path d="M0,-8V6" stroke="#8a6a3a" stroke-width=".6"/><circle cy="-2" r="1" fill="#2b1a0e"/></g>
<g id="bt-gun"><path d="M-9,-14h18l-3,14h-12z" fill="#6b4423" stroke="#2b1a0e"/><rect x="-14" y="-9" width="4" height="12" rx="1" fill="#2b1a0e"/><rect x="10" y="-9" width="4" height="12" rx="1" fill="#2b1a0e"/><path d="M-4,-20L-3.4,20H3.4L4,-20Z" fill="#b5823a" stroke="#4a3018"/><path d="M-4.4,-16h8.8M-3.8,4h7.6M-3.6,14h7.2" stroke="#e9c25a" stroke-width="1.2"/><ellipse cy="20" rx="3.6" ry="1.6" fill="#1a120a"/></g>
<g id="bt-tg"><rect x="-11" y="-9" width="26" height="26" fill="#3b2410" opacity=".18"/><path d="M-13,-13H13V13H-13Z" fill="#f6eedb" stroke="#2f6b3a" stroke-width="1.6"/><path d="M-13,-13L0,0L13,-13Z" fill="#fffaf0"/><path d="M13,-13L0,0L13,13Z" fill="#9fc08f"/><path d="M-13,13L0,0L13,13Z" fill="#7fa771"/><path d="M-13,-13L13,13M13,-13L-13,13" stroke="#2f5a34" stroke-width=".6"/><circle r="2.6" fill="#E9C25A" stroke="#6b4e12" stroke-width=".6"/></g><g id="bt-tgr"><circle cx="2" cy="3" r="13" fill="#3b2410" opacity=".18"/><circle r="12" fill="#f6eedb" stroke="#2f6b3a" stroke-width="1.6"/><path d="M0,-12V12M-12,0H12M-8.5,-8.5L8.5,8.5M8.5,-8.5L-8.5,8.5" stroke="#9fb58f" stroke-width=".8"/><circle r="5" fill="#2f6b3a"/><circle r="2" fill="#E9C25A"/></g><g id="bt-tc"><rect x="-11" y="-9" width="26" height="26" fill="#3b2410" opacity=".18"/><path d="M-13,-13H13V13H-13Z" fill="#f6eedb" stroke="#b3202c" stroke-width="1.6"/><path d="M-13,-13L0,0L13,-13Z" fill="#fffaf0"/><path d="M13,-13L0,0L13,13Z" fill="#e0a49a"/><path d="M-13,13L0,0L13,13Z" fill="#c9786e"/><path d="M-13,-13L13,13M13,-13L-13,13" stroke="#7b1e2b" stroke-width=".6"/><circle r="2.6" fill="#E9C25A" stroke="#6b4e12" stroke-width=".6"/></g><g id="bt-tcr"><circle cx="2" cy="3" r="13" fill="#3b2410" opacity=".18"/><circle r="12" fill="#f6eedb" stroke="#b3202c" stroke-width="1.6"/><path d="M0,-12V12M-12,0H12M-8.5,-8.5L8.5,8.5M8.5,-8.5L-8.5,8.5" stroke="#d9a49a" stroke-width=".8"/><circle r="5" fill="#b3202c"/><circle r="2" fill="#E9C25A"/></g>
<g id="bt-tree"><circle cx="3" cy="4" r="13" fill="#3b2410" opacity=".18"/><circle r="12" fill="#4f6b2e" stroke="#2e4219" stroke-width="1"/><circle cx="-4" cy="-4" r="6" fill="#6f8f3e"/><circle cx="4" cy="2" r="4" fill="#5d7c34"/></g>
<g id="bt-fell"><path d="M-22,4L20,-4" stroke="#5a3a1e" stroke-width="4" stroke-linecap="round"/><path d="M-8,1l-8,-9M-2,0l-4,10M6,-2l6,-10M12,-3l4,9M-14,2l-2,9" stroke="#6b4423" stroke-width="1.8" stroke-linecap="round"/><g fill="#7a7a3a" opacity=".85"><circle cx="-16" cy="-8" r="4"/><circle cx="12" cy="-12" r="4.5"/><circle cx="16" cy="6" r="3.5"/><circle cx="-6" cy="10" r="3.5"/></g></g>
<g id="bt-arw"><path d="M0,-12V9" stroke="#2b1a0e" stroke-width="1.4"/><path d="M-2.6,6l2.6,5l2.6,-5" fill="#2b1a0e"/><path d="M-2.4,-12l2.4,3l2.4,-3M-2.4,-9l2.4,3l2.4,-3" stroke="#f4ead2" stroke-width="1" fill="none"/></g>
<g id="bt-dd"><ellipse rx="6" ry="2.6" fill="#7b1e2b" opacity=".75"/><circle cx="5" r="1.8" fill="#efe3c6"/></g>
<g id="bt-dg"><ellipse rx="6" ry="2.6" fill="#2f6b3a" opacity=".75"/><circle cx="5" r="1.8" fill="#bdbdb4"/></g>
</defs>`;
 /* ground */
 s+=`<rect width="1600" height="1000" fill="url(#bt-pg)"/>`;
 for(let i=0;i<26;i++){const x=rnd()*1600,y=rnd()*1000;s+=`<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(60+rnd()*120)}" ry="${R(25+rnd()*50)}" fill="${rnd()<.6?'#a9ad6c':'#d7bd85'}" opacity=".2" transform="rotate(${R(-20+rnd()*40)} ${R(x)} ${R(y)})"/>`;}
 // fields near the town and north
 [[90,560,170,90,-8],[300,600,150,80,6],[460,70,180,60,-3],[1180,70,170,70,4],[60,90,140,80,2]].forEach(([x,y,w,h,a])=>{s+=`<g transform="rotate(${a} ${x} ${y})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c6bd7c" opacity=".45" stroke="#8a7a3a" stroke-width="1" stroke-opacity=".5"/>`;let d='';for(let k=8;k<h;k+=8)d+=`M${x+3},${y+k}h${w-6}`;s+=`<path d="${d}" stroke="#8a7a3a" stroke-width=".6" opacity=".55"/></g>`;});
 let tf='';for(let i=0;i<330;i++){const x=R(rnd()*1600),y=R(rnd()*1000);tf+=`M${x},${y}l2.5,-6M${R(x+3)},${y}l.5,-7M${R(x+5.5)},${y}l-1.5,-5`;}
 s+=`<path d="${tf}" stroke="#6f6e34" stroke-width="1" opacity=".42" fill="none"/>`;
 /* the Delhi road */
 const road='M1600,950C1380,890 1110,770 860,660C640,560 480,500 360,462';
 s+=`<path d="${road}" fill="none" stroke="#c9ad74" stroke-width="22" stroke-linecap="round" opacity=".55"/><path d="${road}" fill="none" stroke="#efe0b8" stroke-width="12" stroke-linecap="round" opacity=".7"/><path d="${road}" fill="none" stroke="#a88a52" stroke-width="1.2" stroke-dasharray="3 9" opacity=".7"/>`;
 s+=`<text class="bt-lb bt-lsm" transform="translate(1440,905) rotate(15)" text-anchor="middle">road to Delhi, c. 90 km</text>`;
 /* groves */
 [[60,700],[140,760],[110,830],[200,880],[1520,620],[1560,700],[1470,760],[1540,820],[1420,640],[380,820],[300,760],[1280,820],[1320,900],[260,960],[1560,520],[90,960],[440,960],[1500,940]].forEach(([x,y])=>{s+=`<use href="#bt-tree" x="${x}" y="${y}" transform="rotate(${R(rnd()*360)} ${x} ${y})"/>`;});
 /* the ravines and felled trees on Babur's left */
 for(let k=0;k<5;k++){let x=1200+k*62,y=222,d=`M${x},${y}`;while(y<560){y+=34;x+=(rnd()-.5)*44;d+=`Q${R(x+(rnd()-.5)*40)},${R(y-17)} ${R(x)},${y}`;}
  s+=`<path d="${d}" fill="none" stroke="#7a5a32" stroke-width="${R(10-k)}" stroke-linecap="round" opacity=".55"/><path d="${d}" fill="none" stroke="#4a3018" stroke-width="2.2" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f4e6bf" stroke-width="1" stroke-dasharray="4 6" transform="translate(-4,0)" opacity=".8"/>`;}
 [[1180,320],[1196,372],[1178,424],[1214,470],[1250,520],[1166,272],[1300,560],[1240,290],[1188,520],[1350,250]].forEach(([x,y])=>{s+=`<use href="#bt-fell" x="${x}" y="${y}" transform="rotate(${R(-30+rnd()*60)} ${x} ${y})"/>`;});
 s+=`<text class="bt-lb bt-lsm" x="1360" y="600" text-anchor="middle">ditch and felled branches</text>`;
 /* the town of Panipat */
 let wall='';const TC=[265,335];for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=1+(rnd()-.5)*.14;wall+=(i?'L':'M')+R(TC[0]+150*r*Math.cos(a))+','+R(TC[1]+142*r*Math.sin(a));}
 s+=`<path d="${wall}Z" fill="#e8d6a6" stroke="#3b2410" stroke-width="9" opacity=".35" transform="translate(4,5)"/><path d="${wall}Z" fill="#e6d3a3" stroke="#8a6a3a" stroke-width="7" stroke-linejoin="round"/><path d="${wall}Z" fill="none" stroke="#c9a66a" stroke-width="2" stroke-dasharray="5 4"/>`;
 wall.slice(1).split(/[ML]/).forEach(p=>{const [x,y]=p.split(',');s+=`<circle cx="${x}" cy="${y}" r="10" fill="#d9c08a" stroke="#8a6a3a" stroke-width="2"/>`;});
 const RF=['#d9b98a','#cfa877','#e2c9a0','#c99a6a','#dcc2a0'];
 for(let gy=-118;gy<120;gy+=24)for(let gx=-140;gx<140;gx+=26){const x=TC[0]+gx+rnd()*8,y=TC[1]+gy+rnd()*6,e=(gx*gx)/(128*128)+(gy*gy)/(120*120);if(e>.8||(Math.abs(gx+10)<50&&Math.abs(gy+12)<34)||rnd()<.12)continue;
  const w=14+rnd()*9,h=12+rnd()*8,c=RF[Math.floor(rnd()*RF.length)];
  s+=`<rect x="${R(x+3)}" y="${R(y+3)}" width="${R(w)}" height="${R(h)}" fill="#6b4423" opacity=".35"/><rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${c}" stroke="#7a5a32" stroke-width=".8"/>`+(rnd()<.35?`<rect x="${R(x+w*.3)}" y="${R(y+h*.3)}" width="${R(w*.4)}" height="${R(h*.4)}" fill="#a8844f"/>`:'')+(rnd()<.08?`<circle cx="${R(x+w/2)}" cy="${R(y+h/2)}" r="${R(h*.42)}" fill="url(#bt-dome)" stroke="#8a6a3a" stroke-width=".6"/>`:'');}
 s+=`<rect x="207" y="296" width="92" height="52" fill="#f4ead2" stroke="#8a6a3a" stroke-width="1.4"/><rect x="214" y="316" width="78" height="26" fill="#e9dcbc"/>`+[227,253,279].map((x,i)=>`<circle cx="${x}" cy="306" r="${i==1?11:8}" fill="url(#bt-dome)" stroke="#8a6a3a"/>`).join('')+`<path d="M207,296v-14M299,296v-14" stroke="#8a6a3a" stroke-width="3"/>`;
 s+=`<text class="bt-lb bt-lbig" x="265" y="520" text-anchor="middle">PANIPAT</text>`;
 /* Babur's camp */
 for(let i=0;i<34;i++){const x=480+rnd()*660,y=110+rnd()*80;if(Math.abs(x-950)<90&&y<200)continue;s+=`<use href="#bt-tg${rnd()<.4?'r':''}" x="${R(x)}" y="${R(y)}" transform="rotate(${R(-12+rnd()*24)} ${R(x)} ${R(y)}) scale(1)"/>`;}
 s+=`<rect x="890" y="112" width="124" height="74" fill="#fbf3e4" opacity=".6"/><rect x="890" y="112" width="124" height="74" fill="none" stroke="#2f6b3a" stroke-width="5"/><rect x="890" y="112" width="124" height="74" fill="none" stroke="#E9C25A" stroke-width="1.6" stroke-dasharray="6 4"/><g transform="translate(952,149) scale(1.5)"><use href="#bt-tg"/></g><circle cx="952" cy="149" r="4" fill="#E9C25A" stroke="#6b4e12"/>`;
 /* Ibrahim's camp */
 for(let i=0;i<40;i++){const x=430+rnd()*740,y=878+rnd()*110;if(Math.abs(x-800)<90&&y>900)continue;s+=`<use href="#bt-tc${rnd()<.4?'r':''}" x="${R(x)}" y="${R(y)}" transform="rotate(${R(-12+rnd()*24)} ${R(x)} ${R(y)})"/>`;}
 s+=`<rect x="736" y="906" width="128" height="80" fill="#fbf3e4" opacity=".5"/><rect x="736" y="906" width="128" height="80" fill="none" stroke="#b3202c" stroke-width="6"/><rect x="736" y="906" width="128" height="80" fill="none" stroke="#E9C25A" stroke-width="1.6" stroke-dasharray="6 4"/><g transform="translate(800,946) scale(1.7)"><use href="#bt-tc"/></g><circle cx="800" cy="946" r="5" fill="#E9C25A" stroke="#6b4e12"/>`;
 s+=`<text class="bt-lb bt-lsm" x="1010" y="866" text-anchor="middle">Ibrahim's camp</text>`;
 /* the cart wall: carts, rawhide lashing, mantlets, matchlockmen, guns */
 const GAPS=[[560,30],[690,30],[770,22],[830,22],[940,22],[990,22],[1080,30]];const inGap=x=>GAPS.some(([g,w])=>Math.abs(x-g)<w);
 let carts='',rope='',mant='',men='',xs=[];
 for(let x=452;x<=1160;x+=27){if(inGap(x))continue;xs.push(x);}
 xs.forEach((x,i)=>{const y=cy(x),a=R(Math.atan2(cy(x+1)-y,1)*57.3);carts+=`<use href="#bt-cart" x="${x}" y="${R(y)}" transform="rotate(${a} ${x} ${R(y)})"/>`;
  const n=xs[i+1];if(n&&n-x<30){const m=(x+n)/2,my=cy(m);rope+=`M${x+11},${R(y-3)}C${R(m)},${R(my-9)} ${R(m)},${R(my+7)} ${n-11},${R(cy(n)+3)}`;
   mant+=`<use href="#bt-mant" x="${R(m-3)}" y="${R(my+15)}"/><use href="#bt-mant" x="${R(m+5)}" y="${R(my+17)}"/>`;men+=`<use href="#bt-mm" x="${R(m)}" y="${R(my+5)}"/>`;}});
 s+=`<g class="bt-carts"><path d="M452,${R(cy(452))}${xs.map(x=>`L${x},${R(cy(x))}`).join('')}" fill="none" stroke="#3b2410" stroke-width="20" opacity=".12"/>${carts}<path d="${rope}" fill="none" stroke="#e8d2a0" stroke-width="2.4"/><path d="${rope}" fill="none" stroke="#7a5a32" stroke-width="1" stroke-dasharray="2 2"/>${men}${mant}`;
 [770,830,940,990].forEach(x=>{s+=`<use href="#bt-gun" x="${x}" y="${R(cy(x)+2)}"/>`;});
 s+=`</g>`;
 /* units */
 const block=(sym,cols,rows,gx,gy,sc)=>{let o='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=(c-(cols-1)/2)*gx+(r%2?gx/2:0)+(rnd()-.5)*4,y=(r-(rows-1)/2)*gy+(rnd()-.5)*4;
   o+=`<use href="#${sym}" x="${R(x)}" y="${R(y)}" style="color:${HC[Math.floor(rnd()*HC.length)]}"${sc?` transform="scale(${sc})"`:''}/>`;}return o;};
 const flag=(x,y,c,t,big,tug)=>`<g transform="translate(${x},${y})"><path d="M0,0V${-46*big}" stroke="#3b2410" stroke-width="${2*big}"/><path class="bt-flag" d="M0,${-44*big}H${30*big}L${22*big},${-35*big}L${30*big},${-26*big}H0Z" fill="${c}" stroke="${t}" stroke-width="${1.6*big}"/>`+(tug?`<path d="M0,${-46*big}c-4,6 -6,14 -3,22c2,-7 3,-14 3,-22z" fill="#f4ead2" stroke="#6b5a40" stroke-width=".8"/>`:'')+`<circle cy="${-47*big}" r="${3*big}" fill="#E9C25A" stroke="#6b4e12"/></g>`;
 const lab=(t,y,cls)=>`<text class="bt-lb${cls?' '+cls:''}" y="${y}" text-anchor="middle">${t}</text>`;
 const unit=(k,inner)=>{const p=BT_UNITS[k][0];return `<g class="bt-u" data-u="${k}" style="transform:translate(${p[0]}px,${p[1]}px)">${inner}</g>`;};
 const MG='#2f6b3a',GD='#E9C25A',CR='#b3202c';
 s+=`<g class="bt-units">`;
 s+=unit('rs',block('bt-hm',5,2,22,24)+flag(-62,8,MG,GD,.8)+lab('Reserve',-30,'bt-lsm'));
 s+=unit('mc',block('bt-hm',6,3,22,24)+flag(-80,10,MG,GD,1.15,1)+flag(80,10,GD,MG,.8)+lab('Babur',-40));
 s+=unit('mr',block('bt-hm',6,3,22,24)+flag(-76,10,MG,GD,1)+lab('Humayun · right',-40));
 s+=unit('ml',block('bt-hm',6,3,22,24)+flag(76,10,MG,GD,1)+lab('Left wing',-40));
 s+=unit('tr',block('bt-hm',4,2,22,24)+flag(-52,8,GD,MG,.85)+lab('Tulughma',-34,'bt-lsm'));
 s+=unit('tl',block('bt-hm',4,2,22,24)+flag(52,8,GD,MG,.85)+lab('Tulughma',-34,'bt-lsm'));
 s+=unit('ra',block('bt-ft',10,4,17,17)+flag(-92,6,CR,GD,.9));
 s+=unit('rb',block('bt-ft',10,4,17,17)+flag(92,6,CR,GD,.9));
 s+=unit('la',block('bt-hl',8,4,21,24)+flag(-92,6,CR,GD,1));
 s+=unit('lb',block('bt-hl',8,4,21,24)+flag(92,6,CR,GD,1));
 s+=unit('ib',block('bt-hl',7,4,21,24)+`<circle cy="-4" r="20" fill="#b3202c" stroke="#E9C25A" stroke-width="3" opacity=".95"/><path d="M-20,-4h40M0,-24v40" stroke="#E9C25A" stroke-width="1"/><circle cy="-4" r="4" fill="#E9C25A"/>`+flag(-84,6,CR,GD,1.2)+lab('Ibrahim Lodi',70));
 for(let i=0;i<9;i++)s+=`<g class="bt-u" data-u="e${i}" style="transform:translate(${BT_UNITS['e'+i][0][0]}px,${BT_UNITS['e'+i][0][1]}px)"><g class="bt-rot"><g class="bt-eli" style="animation-delay:${R(-rnd())}s"><use href="#bt-el"/></g></g></g>`;
 s+=unit('el',lab('War elephants',0,'bt-lsm'));
 s+=`</g>`;
 /* the fallen (phases 6–7) */
 let dd='';for(let i=0;i<90;i++){const x=R(500+rnd()*600),y=R(470+rnd()*330),g=rnd()<.12;dd+=`<use href="#bt-d${g?'g':'d'}" x="${x}" y="${y}" transform="rotate(${R(rnd()*360)} ${x} ${y})"/>`;}
 /* time-of-day tints */
 s+=`<rect class="bt-t bt-tn" width="1600" height="1000" fill="#3c4f9a"/><rect class="bt-t bt-td" width="1600" height="1000" fill="url(#bt-dawn)"/><rect class="bt-t bt-th" width="1600" height="1000" fill="#8f897c"/><rect class="bt-t bt-tg" width="1600" height="1000" fill="#e8a83e"/>`;
 /* effects per phase */
 const fx=(ph,inner)=>`<g class="bt-fx" data-ph="${ph}">${inner}</g>`;
 const rain=(cx,cy0,w,h,n)=>{let o='';for(let i=0;i<n;i++){const x=R(cx+(rnd()-.5)*w),y=R(cy0+(rnd()-.5)*h);o+=`<g transform="translate(${x},${y}) rotate(${R(-30+rnd()*60)})"><use class="bt-ar" href="#bt-arw" transform="scale(1.35)" style="animation-delay:${R(rnd()*1.6)}s"/></g>`;}return o;};
 const puff=(x,y,n,sp)=>{let o='';for(let i=0;i<n;i++)o+=`<circle class="bt-puff" cx="${R(x+(rnd()-.5)*sp)}" cy="${R(y+(rnd()-.5)*sp*.6)}" r="${R(24+rnd()*18)}" fill="url(#bt-smk)" style="animation-delay:${R(rnd()*2.4)}s"/>`;return o;};
 const flash=(x,y,k)=>`<g transform="translate(${x},${y}) scale(${k||1})"><g class="bt-fl" style="animation-delay:${R(rnd()*1.4)}s"><circle r="16" fill="url(#bt-fls)"/><path d="M0,-14L3,-4L13,-6L5,1L10,10L0,5L-10,10L-5,1L-13,-6L-3,-4Z" fill="#ffe27a" stroke="#ff8a1e" stroke-width="1"/></g></g>`;
 const ann=(x,y,t,cls)=>`<text class="bt-an${cls?' '+cls:''}" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
 // 1: night raid
 s+=fx(0,`<g transform="translate(1290,96)"><circle r="30" fill="#fbf3e4"/><circle cx="12" cy="-6" r="27" fill="#16245a"/></g>`+[[1040,180],[1180,140],[1400,240],[560,60],[700,90],[300,90],[1480,400],[150,620]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fbf3e4" class="bt-star"/>`).join('')+
  `<path class="bt-march" d="M690,404C620,520 640,650 700,722C760,770 860,770 905,722C960,640 930,520 885,412" fill="none" stroke="#fbf3e4" stroke-width="5" stroke-dasharray="14 10" marker-end="url(#bt-ai)"/>`+
  ann(560,610,'Night raid: 4–5,000 men,','bt-ani')+ann(560,636,'scattered in the dark','bt-ani')+
  [[560,404,520,560],[1080,404,1040,600],[880,420,940,640]].map(([a,b,c,d])=>`<path d="M${a},${b}L${c},${d}" stroke="#E9C25A" stroke-width="2.4" stroke-dasharray="6 6" marker-end="url(#bt-ag)" opacity=".8"/>`).join(''));
 // 2: the position
 s+=fx(1,`<path class="bt-glow" d="M452,${R(cy(452))}${[600,800,1000,1160].map(x=>`L${x},${R(cy(x))}`).join('')}" fill="none" stroke="#fff3c4" stroke-width="30" stroke-linecap="round"/>`+
  ann(800,470,'c. 700 carts lashed with rawhide · mantlets between')+ann(560,445,'sally gap','bt-asm')+ann(1080,445,'sally gap','bt-asm')+
  ann(265,556,'houses and suburbs guard the right','bt-asm')+ann(1360,630,'guard the left','bt-asm')+ann(880,500,'guns of Ali Quli & Mustafa','bt-asm')+
  `<path d="M560,425v-14M1080,425v-14" stroke="#7b1e2b" stroke-width="2" marker-end="url(#bt-an)"/>`);
 // 3: the advance
 s+=fx(2,[[640,770,640,610],[800,800,800,640],[960,770,960,610]].map(([a,b,c,d])=>`<path class="bt-draw" d="M${a},${b}L${c},${d}" stroke="#b3202c" stroke-width="16" stroke-linecap="round" opacity=".55" marker-end="url(#bt-ar)"/>`).join('')+
  ann(1290,690,'“To stand or not?','bt-aq')+ann(1290,720,'To advance or not?”','bt-aq'));
 // 4: tulughma
 const sw=(d,m)=>`<path d="${d}" fill="none" stroke="#2b1a0e" stroke-width="12" stroke-linecap="round" opacity=".3" class="bt-draw"/><path class="bt-draw" d="${d}" fill="none" stroke="#E9C25A" stroke-width="7" stroke-linecap="round" marker-end="url(#${m})"/>`;
 s+=fx(3,sw('M462,334C392,450 360,560 410,660C460,750 540,790 650,770','bt-ag')+sw('M1148,334C1220,450 1250,560 1206,660C1160,750 1070,790 950,770','bt-ag')+
  `<g class="bt-rain">${rain(570,620,110,160,10)}${rain(1030,620,110,160,10)}${rain(800,700,300,60,7)}</g>`+ann(300,720,'turning parties','bt-asm')+ann(300,744,'ride round','bt-asm'));
 // 5: guns and elephants
 s+=fx(4,`<g class="bt-rain">${rain(800,610,460,180,22)}</g>`+
  [770,830,940,990].map(x=>`<path d="M${x},${R(cy(x)+26)}L${R(800+(x-800)*.4)},560" stroke="#2b1a0e" stroke-width="1.6" stroke-dasharray="3 7" class="bt-march" opacity=".7"/>`).join('')+
  puff(800,436,9,140)+puff(965,436,7,100)+puff(640,418,5,180)+puff(1100,410,4,90)+
  [770,830,940,990].map(x=>flash(x,R(cy(x)+26),1.2)).join('')+[506,620,722,880,1040,1140].map(x=>flash(x,R(cy(x)+18),.55)).join('')+
  [[560,560,0],[1040,560,180],[800,720,-90]].map(([x,y,a])=>`<g transform="translate(${x},${y}) rotate(${a})"><path d="M-18,-12L0,0L-18,12M-34,-12L-16,0L-34,12" fill="none" stroke="#7b1e2b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="bt-squeeze"/></g>`).join(''));
 // 6: the fall
 s+=fx('5 6',dd);
 s+=fx(5,puff(800,420,5,200)+puff(960,430,4,120));
 s+=fx('5 6',`<g transform="translate(800,600)"><circle r="34" fill="#E9C25A" opacity=".25" class="bt-halo"/><g transform="rotate(-62)"><path d="M-26,0A26,26 0 0 1 26,0Z" fill="#b3202c" stroke="#E9C25A" stroke-width="3"/><path d="M0,0V30" stroke="#3b2410" stroke-width="3"/></g></g>`+ann(800,668,'Ibrahim falls','bt-aq'));
 s+=fx(5,`<g transform="translate(800,60)"><circle r="20" fill="#ffe27a" stroke="#c9861e" stroke-width="2"/>${Array.from({length:12},(_,i)=>`<path d="M0,-26V-34" stroke="#c9861e" stroke-width="3" transform="rotate(${i*30})"/>`).join('')}</g>`);
 // 7: to Delhi and Agra
 s+=fx(6,`<path class="bt-draw" d="M600,360C700,560 980,760 1560,960" fill="none" stroke="#2f6b3a" stroke-width="7" stroke-dasharray="1 0" marker-end="url(#bt-ag)"/><path class="bt-draw" d="M1010,360C1120,520 1320,680 1580,800" fill="none" stroke="#2f6b3a" stroke-width="7" marker-end="url(#bt-ag)"/>`+
  ann(1150,972,'Humayun → Agra and its treasure','bt-aq')+ann(1150,770,'Mahdi Khwaja → Delhi;','bt-aq')+ann(1150,798,'Babur follows','bt-aq')+ann(690,548,'elephants handed over by their mahouts','bt-asm'));
 /* map furniture: vignette, compass, cartouche */
 s+=`<rect width="1600" height="1000" fill="url(#bt-vig)" pointer-events="none"/>`;
 let st='';for(let i=0;i<16;i++){const a=Math.PI*i/8-Math.PI/2,r=i%2?12:(i%4?28:46);st+=(i?'L':'M')+R(r*Math.cos(a))+','+R(r*Math.sin(a));}
 s+=`<g transform="translate(1500,130)"><circle r="34" fill="#f4ead2" stroke="#8a6a3a" stroke-width="1.5"/><path d="${st}Z" fill="#E9C25A" stroke="#6b4e12" stroke-width="1.4"/><circle r="6" fill="#7b1e2b" stroke="#E9C25A"/><text class="bt-lb" y="-54" text-anchor="middle">N</text></g>`;
 s+=`<g transform="translate(36,912)"><path d="M0,6Q0,0 8,0H372Q380,0 380,6V70Q380,76 372,76H8Q0,76 0,70Z" fill="#f4ead2" stroke="#8a6a3a" stroke-width="2"/><path d="M8,8H372V68H8Z" fill="none" stroke="#C9A227" stroke-width="1"/><text class="bt-lb" x="190" y="34" text-anchor="middle">The Field of Panipat · 1526</text><text class="bt-an bt-asm" x="190" y="58" text-anchor="middle">schematic, not to scale; numbers uncertain</text></g>`;
 s+=`<rect x="4" y="4" width="1592" height="992" fill="none" stroke="#8a6a3a" stroke-width="3"/></svg>`;
 return s;
}

/* ---------- vignettes for the detail cards ---------- */
const BT_ART={
araba:`<svg viewBox="0 0 320 170" role="img" aria-label="Two carts lashed together with rawhide rope, two wooden mantlets between them and a matchlockman firing from behind."><g font-family="EB Garamond,Georgia,serif" font-size="12" font-style="italic" fill="#2B1D14"><path d="M0,138H320" stroke="#8a6a3a" stroke-width="1.5"/>
<g><path d="M14,110H118L112,84H20Z" fill="#9a6a3a" stroke="#3b2410" stroke-width="1.5"/><path d="M40,84V110M66,84V110M92,84V110" stroke="#6b4423"/><circle cx="40" cy="120" r="18" fill="none" stroke="#3b2410" stroke-width="4"/><path d="M40,102V138M22,120H58" stroke="#3b2410" stroke-width="2"/><circle cx="94" cy="120" r="18" fill="none" stroke="#3b2410" stroke-width="4"/><path d="M94,102V138M76,120H112" stroke="#3b2410" stroke-width="2"/></g>
<g transform="translate(188,0)"><path d="M14,110H118L112,84H20Z" fill="#9a6a3a" stroke="#3b2410" stroke-width="1.5"/><path d="M40,84V110M66,84V110M92,84V110" stroke="#6b4423"/><circle cx="40" cy="120" r="18" fill="none" stroke="#3b2410" stroke-width="4"/><path d="M40,102V138M22,120H58" stroke="#3b2410" stroke-width="2"/><circle cx="94" cy="120" r="18" fill="none" stroke="#3b2410" stroke-width="4"/><path d="M94,102V138M76,120H112" stroke="#3b2410" stroke-width="2"/></g>
<path d="M116,96C150,84 170,108 206,96M116,104C150,116 170,90 206,104" fill="none" stroke="#c9a26a" stroke-width="3.5"/><path d="M116,96C150,84 170,108 206,96" fill="none" stroke="#6b4423" stroke-width="1" stroke-dasharray="2 2"/>
<path d="M132,138V70Q132,58 146,58Q160,58 160,70V138Z" fill="#c9a26a" stroke="#3b2410" stroke-width="1.5"/><circle cx="146" cy="82" r="3" fill="#2B1D14"/><path d="M164,138V74Q164,62 178,62Q192,62 192,74V138Z" fill="#d2ad74" stroke="#3b2410" stroke-width="1.5"/>
<g transform="translate(150,30)"><circle r="7" fill="#f1e6c8" stroke="#3b2410"/><path d="M-8,10Q0,4 8,10L10,40H-10Z" fill="#2f6b3a" stroke="#173a20"/><path d="M-4,18L-40,30" stroke="#3b2410" stroke-width="3"/><circle cx="-46" cy="30" r="8" fill="#e2dccd" opacity=".9"/><circle cx="-56" cy="24" r="6" fill="#e2dccd" opacity=".7"/></g>
<text x="8" y="160">cart (araba)</text><text x="128" y="160">mantlets</text><text x="226" y="160">cart</text><text x="196" y="40">rawhide lashing</text><path d="M200,44L170,92" stroke="#8a6a1f" stroke-width=".8"/><text x="6" y="30">matchlockman</text><path d="M60,34L98,52" stroke="#8a6a1f" stroke-width=".8"/></g></svg>`,
gun:`<svg viewBox="0 0 320 150" role="img" aria-label="A light bronze field gun on a two-wheeled wooden carriage, with its gunner holding a linstock; the exact form of Babur's guns is not known."><g font-family="EB Garamond,Georgia,serif" font-size="12" font-style="italic" fill="#2B1D14"><path d="M0,128H320" stroke="#8a6a3a" stroke-width="1.5"/>
<path d="M60,112L200,92L206,104L70,124Z" fill="#6b4423" stroke="#2b1a0e" stroke-width="1.5"/><path d="M110,90L236,70L240,84L116,104Z" fill="#b5823a" stroke="#4a3018" stroke-width="1.5"/><path d="M150,84l2,12M196,77l2,12M224,72l2,12" stroke="#E9C25A" stroke-width="2"/><ellipse cx="240" cy="77" rx="3" ry="7" fill="#1a120a"/>
<circle cx="140" cy="108" r="20" fill="none" stroke="#2b1a0e" stroke-width="5"/><path d="M140,88V128M120,108H160M126,94L154,122M154,94L126,122" stroke="#2b1a0e" stroke-width="2"/>
<g transform="translate(88,48)"><circle r="7" fill="#f1e6c8" stroke="#3b2410"/><path d="M-6,-5Q0,-14 6,-5" fill="#a9a9a4"/><path d="M-9,10Q0,4 9,10L11,62H-11Z" fill="#2f6b3a" stroke="#173a20"/><path d="M6,18L44,36" stroke="#3b2410" stroke-width="2.5"/><circle cx="46" cy="37" r="3" fill="#ff8a1e"/></g>
<text x="190" y="54">bronze barrel</text><text x="10" y="144">gunner with a slow match</text><text x="176" y="146">carriage (form conjectural)</text></g></svg>`
};

/* ---------- styles (all classes prefixed bt-) ---------- */
const BATTLE_CSS=`
.bt-root{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;overflow:hidden;color:#F3D98B;font:18px/1.5 "EB Garamond",Georgia,serif;background:radial-gradient(120% 90% at 50% 45%,#1F3A8A 0%,#14275E 55%,#091330 100%)}
.bt-root *{box-sizing:border-box}
.bt-bar{flex:none;position:relative;z-index:2;display:flex;align-items:center;flex-wrap:wrap;gap:8px 22px;padding:8px clamp(12px,2.4vw,28px);background:linear-gradient(#1F3A8A,#14275E);border-bottom:1.5px solid #C9A227;box-shadow:0 2px 0 #7b1e2b,0 3.5px 0 #C9A227,0 8px 18px rgba(0,0,0,.35)}
.bt-ttl{margin-right:auto;display:flex;flex-direction:column;gap:2px}
.bt-kick{font:italic 15px/1.1 "EB Garamond",Georgia,serif;color:#d9c79a}
.bt-h{margin:0;font:700 clamp(20px,2.3vw,28px)/1.1 Cinzel,Georgia,serif;color:#F3D98B;letter-spacing:.05em;text-shadow:0 1px 0 #000,0 0 14px rgba(243,217,139,.35);outline:none}
.bt-close{font:600 15px/1 Cinzel,Georgia,serif;letter-spacing:.04em;min-height:44px;padding:0 18px;border-radius:4px;border:1.5px solid #F3D98B;background:#7b1e2b;color:#fbe9c0;cursor:pointer}
.bt-close:hover{background:#962a37}
.bt-root button:focus-visible{outline:3px solid #F3D98B;outline-offset:2px}
.bt-main{flex:1;min-height:0;display:flex}
.bt-view{flex:1;min-width:0;min-height:0;position:relative;display:flex;padding:14px;overflow:hidden}
.bt-frame{margin:auto;flex:none;position:relative;padding:11px;border:1.5px solid #C9A227;background:#14275E url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='22'%3E%3Cpath d='M0 11c7-9 14 9 28 0' fill='none' stroke='%23C9A227' stroke-width='1.1' opacity='.75'/%3E%3Ccircle cx='7' cy='6.5' r='1.7' fill='%23F3D98B'/%3E%3Ccircle cx='21' cy='15.5' r='1.7' fill='%23F3D98B'/%3E%3C/svg%3E");box-shadow:0 0 0 3px #14275E,0 0 0 4.5px #7b1e2b,0 0 0 6px #C9A227,0 22px 60px rgba(0,0,0,.6)}
.bt-stage{position:relative;outline:1.5px solid #F3D98B;box-shadow:0 0 0 3px #7b1e2b,0 0 0 4.5px #C9A227;background:#e5d2a2;overflow:hidden}
.bt-stage>svg{display:block;width:100%;height:100%}
.bt-svg text{pointer-events:none}
.bt-lb{font:700 21px Cinzel,Georgia,serif;fill:#2B1D14;letter-spacing:.04em;paint-order:stroke;stroke:#f6ecd0;stroke-width:5px;stroke-linejoin:round}
.bt-lsm{font-size:17px;font-weight:600}
.bt-lbig{font-size:30px;letter-spacing:.2em;fill:#5a3a1e}
.bt-an{font:italic 500 21px "EB Garamond",Georgia,serif;fill:#7b1e2b;paint-order:stroke;stroke:#f6ecd0;stroke-width:5px;stroke-linejoin:round}
.bt-asm{font-size:18px}
.bt-aq{font-size:25px;fill:#14275E}
.bt-ani{fill:#fbf3e4;stroke:#0b1640;font-size:22px}
.bt-u{transition:transform 1.9s cubic-bezier(.5,.05,.25,1),opacity 1.4s ease}
.bt-rot{transform-box:fill-box;transform-origin:center;transition:transform 1.3s ease .3s}
.bt-still .bt-u,.bt-still .bt-rot,.bt-still .bt-fx,.bt-still .bt-t,.bt-still .bt-spot{transition:none!important}
.bt-t{opacity:0;transition:opacity 1.6s ease;pointer-events:none}
.bt-tn{mix-blend-mode:multiply}.bt-svg[data-ph="0"] .bt-tn{opacity:.85}
.bt-svg[data-ph="2"] .bt-td{opacity:.4}
.bt-svg[data-ph="4"] .bt-th{opacity:.14}
.bt-svg[data-ph="6"] .bt-tg{opacity:.12}
.bt-fx{opacity:0;visibility:hidden;transition:opacity .8s,visibility 0s .8s}
.bt-fx.bt-on{opacity:1;visibility:visible;transition:opacity .9s .4s}
.bt-on .bt-draw{stroke-dasharray:1500;stroke-dashoffset:1500;animation:bt-draw 2.6s .5s cubic-bezier(.4,0,.2,1) forwards}
.bt-flag{transform-box:fill-box;transform-origin:0 50%;animation:bt-flut 2.2s ease-in-out infinite alternate}
.bt-glow{animation:bt-pulse 1.6s ease-in-out infinite alternate}
.bt-march{animation:bt-march 1.2s linear infinite}
.bt-ar{transform-box:fill-box;transform-origin:center;animation:bt-rain 1.6s ease-in infinite}
.bt-puff{transform-box:fill-box;transform-origin:center;animation:bt-puff 2.6s ease-out infinite}
.bt-fl{animation:bt-flash 1.5s ease-out infinite}
.bt-squeeze{animation:bt-sq 1s ease-in-out infinite alternate}
.bt-star{animation:bt-tw 2.5s ease-in-out infinite alternate}
.bt-halo{transform-box:fill-box;transform-origin:center;animation:bt-halo 2s ease-out infinite}
.bt-eli{transform-box:fill-box;transform-origin:center}
.bt-svg[data-ph="4"] .bt-eli{animation:bt-shake .32s ease-in-out infinite alternate}
@keyframes bt-draw{to{stroke-dashoffset:0}}
@keyframes bt-flut{from{transform:skewY(-5deg) scaleX(1)}to{transform:skewY(6deg) scaleX(.86)}}
@keyframes bt-pulse{from{stroke-opacity:.15}to{stroke-opacity:.75}}
@keyframes bt-march{to{stroke-dashoffset:-48}}
@keyframes bt-rain{0%{transform:translate(-26px,-70px);opacity:0}25%{opacity:1}85%{opacity:1}100%{transform:none;opacity:0}}
@keyframes bt-puff{0%{transform:scale(.25);opacity:0}15%{opacity:.95}100%{transform:translate(26px,-34px) scale(1.7);opacity:0}}
@keyframes bt-flash{0%,62%{opacity:0;transform:scale(.4)}70%{opacity:1;transform:scale(1.15)}100%{opacity:0;transform:scale(.8)}}
@keyframes bt-sq{from{transform:translateX(-6px)}to{transform:translateX(6px)}}
@keyframes bt-tw{from{opacity:.3}to{opacity:1}}
@keyframes bt-halo{from{transform:scale(.6);opacity:.8}to{transform:scale(1.8);opacity:0}}
@keyframes bt-shake{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.bt-spot{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent;z-index:1;transition:left 1.9s cubic-bezier(.5,.05,.25,1),top 1.9s cubic-bezier(.5,.05,.25,1)}
.bt-spot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 0 5px rgba(243,217,139,.9)) drop-shadow(0 2px 2px rgba(0,0,0,.55));transition:transform .25s ease}
.bt-spot b{position:relative;font:700 14px/1 Cinzel,Georgia,serif;color:#fbe9c0;pointer-events:none}
.bt-spot::before{content:"";position:absolute;inset:3px;border-radius:50%;border:2px solid #F3D98B;opacity:0;animation:bt-ping 2.8s ease-out infinite;animation-delay:var(--d,0s);pointer-events:none}
.bt-spot:hover svg,.bt-spot:focus-visible svg,.bt-spot.bt-sel svg{transform:scale(1.18)}
.bt-spot .bt-c{fill:#7b1e2b}
.bt-spot.bt-seen .bt-c{fill:#1F3A8A}
.bt-spot.bt-sel .bt-c{fill:#fffaf0}.bt-spot.bt-sel b{color:#7b1e2b}
.bt-root .bt-spot:focus-visible{outline:3px solid #fffaf0;outline-offset:3px}
@keyframes bt-ping{0%{transform:scale(.85);opacity:.9}75%,100%{transform:scale(1.9);opacity:0}}
.bt-hint{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);margin:0;padding:6px 18px;max-width:calc(100% - 32px);text-align:center;background:rgba(20,39,94,.9);border:1px solid #C9A227;border-radius:22px;font:italic 17px/1.3 "EB Garamond",Georgia,serif;color:#F3D98B;pointer-events:none;transition:opacity .6s;z-index:2}
.bt-hint.bt-gone{opacity:0}
.bt-side{flex:none;width:clamp(300px,27vw,390px);display:flex;flex-direction:column;margin:16px 18px 16px 2px;color:#2B1D14;background:linear-gradient(#f8f0dc,#F4EAD2);border:1.5px solid #C9A227;border-radius:6px;box-shadow:0 0 0 4px #14275E,0 0 0 5.5px #C9A227,0 22px 50px rgba(0,0,0,.5)}
.bt-cap{flex:1;min-height:0;overflow:auto;padding:20px 24px 6px;overscroll-behavior:contain}
.bt-no{margin:0 0 6px;font:600 12px/1 Cinzel,Georgia,serif;letter-spacing:.16em;color:#7b1e2b;text-transform:uppercase}
.bt-when{display:inline-block;margin:0 0 8px;padding:2px 10px;border:1px solid #C9A227;border-radius:12px;background:#fffaf0;font:italic 15px/1.3 "EB Garamond",Georgia,serif;color:#5a4630}
.bt-side h3,.bt-card h3{margin:0;font:700 24px/1.15 Cinzel,Georgia,serif;color:#14275E;letter-spacing:.02em;outline:none}
.bt-rule{height:14px;margin:10px 0 14px;background:center/auto 14px no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-30 -7 60 14'%3E%3Crect x='-30' y='-7' width='60' height='14' fill='%23f6eed8'/%3E%3Cpath d='M-22 0h12M10 0h12' stroke='%23C9A227' stroke-width='1.2'/%3E%3Cpath d='M0-6L6 0L0 6L-6 0Z' fill='%237b1e2b' stroke='%23C9A227'/%3E%3Ccircle r='1.6' fill='%23F3D98B'/%3E%3C/svg%3E"),linear-gradient(#C9A227,#C9A227) center/100% 1.5px no-repeat}
.bt-side p.bt-txt,.bt-card p{margin:0 0 14px;font-size:18px;line-height:1.55}
.bt-steps{flex:none;display:flex;justify-content:center;flex-wrap:wrap;padding:4px 12px 0;border-top:1px solid rgba(201,162,39,.55)}
.bt-steps button{width:44px;height:44px;padding:0;border:0;background:transparent;cursor:pointer;display:grid;place-items:center;font:700 12px/1 Cinzel,Georgia,serif;color:#7b1e2b}
.bt-steps button span{width:24px;height:24px;display:grid;place-items:center;transform:rotate(45deg);border:1.5px solid #C9A227;background:#fffaf0;transition:background .3s}
.bt-steps button span i{transform:rotate(-45deg);font-style:normal}
.bt-steps button.bt-done span{background:#f3e2b0}
.bt-steps button[aria-current="step"] span{background:#14275E;color:#F3D98B;box-shadow:0 0 8px rgba(201,162,39,.9)}
.bt-root .bt-steps button:focus-visible,.bt-root .bt-nav button:focus-visible,.bt-root .bt-x:focus-visible{outline-color:#7b1e2b}
.bt-nav{flex:none;display:flex;justify-content:space-between;gap:10px;padding:8px 24px 16px}
.bt-nav button{font:600 14px/1 Cinzel,Georgia,serif;letter-spacing:.04em;min-height:44px;padding:0 16px;border:1.5px solid #C9A227;border-radius:4px;background:#fffaf0;color:#2B1D14;cursor:pointer}
.bt-nav button:hover:not(:disabled){background:#fff3d6}
.bt-nav button:disabled{opacity:.4;cursor:default}
.bt-nav .bt-next,.bt-nav .bt-cnext{background:#14275E;color:#F3D98B}
.bt-nav .bt-next:hover,.bt-nav .bt-cnext:hover{background:#1F3A8A!important}
.bt-card{position:absolute;z-index:4;top:calc(50% + 34px);transform:translateY(-50%);width:min(410px,40vw);max-height:calc(100% - 130px);display:flex;flex-direction:column;color:#2B1D14;background:linear-gradient(#f8f0dc,#F4EAD2);border:1.5px solid #C9A227;border-radius:6px;box-shadow:0 0 0 4px #14275E,0 0 0 5.5px #C9A227,0 26px 60px rgba(0,0,0,.6);animation:bt-in .35s ease-out}
.bt-card[hidden]{display:none}
.bt-card.bt-l{left:clamp(24px,3vw,44px)}.bt-card.bt-r{right:calc(clamp(300px,27vw,390px) + 44px)}
.bt-card h3{padding-right:36px}
@keyframes bt-in{from{opacity:0;margin-top:14px}to{opacity:1;margin-top:0}}
@keyframes bt-up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
.bt-cbody{overflow:auto;padding:20px 24px 6px;overscroll-behavior:contain}
.bt-art{margin:0 0 14px;padding:6px;background:#fbf6ea;border:1px solid #d9c08a;border-radius:4px}.bt-art svg{display:block;width:100%;height:auto;max-height:190px}
.bt-x{position:absolute;top:8px;right:8px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;font:400 30px/1 Georgia,serif;color:#7b1e2b;cursor:pointer;z-index:1}
.bt-x:hover{background:rgba(123,30,43,.08)}
.bt-card .bt-nav{border-top:1px solid rgba(201,162,39,.55);padding-top:10px}
@media (max-width:700px),(max-height:500px) and (max-width:950px){
 .bt-bar{flex-wrap:nowrap;gap:10px;padding:6px 10px 6px 14px}.bt-ttl{min-width:0}.bt-kick{font-size:12.5px}.bt-h{font-size:16px;line-height:1.15}
 .bt-close{flex:none;font-size:12px;padding:0 10px;max-width:118px;line-height:1.15}
 .bt-main{flex-direction:column}
 .bt-view{flex:none;padding:8px 6px 10px}.bt-frame{padding:5px}
 .bt-side{flex:1;min-height:0;width:auto;margin:6px 0 0;border-radius:16px 16px 0 0;border-width:1.5px 0 0;box-shadow:0 -3px 0 #7b1e2b,0 -4.5px 0 #C9A227,0 -18px 40px rgba(0,0,0,.5);position:relative}
 .bt-side::before{content:"";position:absolute;top:7px;left:50%;width:44px;height:4px;margin-left:-22px;border-radius:2px;background:#C9A227;opacity:.7}
 .bt-cap{padding:18px 18px 4px}.bt-side h3,.bt-card h3{font-size:21px}.bt-side p.bt-txt,.bt-card p{font-size:17px}
 .bt-nav{padding:6px 18px calc(10px + env(safe-area-inset-bottom))}
 .bt-steps{padding:2px 8px 0}
 .bt-card{left:0!important;right:0!important;bottom:0;top:auto;transform:none;width:auto;max-height:72%;border-radius:16px 16px 0 0;border-width:1.5px 0 0;box-shadow:0 -3px 0 #7b1e2b,0 -4.5px 0 #C9A227,0 -18px 40px rgba(0,0,0,.5);animation:bt-up .3s ease-out}
 .bt-card::before{content:"";position:absolute;top:7px;left:50%;width:44px;height:4px;margin-left:-22px;border-radius:2px;background:#C9A227;opacity:.7}
 .bt-cbody{padding:18px 18px 4px}
 .bt-hint{display:none}
 .bt-spot{width:44px;height:44px}.bt-spot svg{inset:6px;width:32px;height:32px}.bt-spot b{font-size:12px}
}
@media (prefers-reduced-motion:reduce){.bt-root *,.bt-root *::before{animation:none!important;transition:none!important}.bt-root .bt-on .bt-draw{stroke-dashoffset:0!important}}
.rm .bt-root *,.rm .bt-root *::before,.rm.bt-root *,.rm.bt-root *::before{animation:none!important;transition:none!important}
.rm .bt-root .bt-on .bt-draw,.rm.bt-root .bt-on .bt-draw{stroke-dashoffset:0!important}
`;

/* ---------- the experience ---------- */
function openBattle(container,id){
 if(!container)return;
 if(!document.getElementById('btcss')&&!document.getElementById('bt-css')){const st=document.createElement('style');st.id='bt-css';st.textContent=BATTLE_CSS;document.head.appendChild(st);}
 const P=BT_PHASES,NP=P.length,S=BT_SPOTS,NS=S.length,U=BT_UNITS,seen=new Set();let ph=0,cur=-1,vb=[0,0,1600,1000];
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let star='';for(let i=0;i<16;i++){const a=Math.PI*i/8-Math.PI/2,r=i%2?13.5:21;star+=(i?'L':'M')+(r*Math.cos(a)).toFixed(1)+','+(r*Math.sin(a)).toFixed(1);}star+='Z';
 const ros=`<svg viewBox="-22 -22 44 44" aria-hidden="true" focusable="false"><path d="${star}" fill="#E9C25A" stroke="#7a5a18" stroke-width="1.2" stroke-linejoin="round"/><circle r="15" fill="none" stroke="#fff3c4" stroke-width=".8" opacity=".8"/><circle class="bt-c" r="11" stroke="#F3D98B" stroke-width="1.5"/></svg>`;
 const spots=S.map((s,i)=>`<button type="button" class="bt-spot" style="--d:${(i*.31).toFixed(2)}s" aria-label="Detail ${i+1}: ${esc(s.h)}" aria-expanded="false">${ros}<b>${i+1}</b></button>`).join('');
 const steps=P.map((p,i)=>`<button type="button" aria-label="Phase ${i+1}: ${esc(p.h)}"><span><i>${i+1}</i></span></button>`).join('');
 container.innerHTML='';
 const root=document.createElement('div');root.className='bt-root';
 root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','bt-title');
 root.innerHTML=`<div class="bt-bar"><div class="bt-ttl"><span class="bt-kick">Panipat, north of Delhi · 21 April 1526</span><h2 class="bt-h" id="bt-title" tabindex="-1">The First Battle of Panipat</h2></div>`+
  `<button type="button" class="bt-close">Return to the story</button></div>`+
  `<div class="bt-main"><div class="bt-view"><div class="bt-frame"><div class="bt-stage">${btSVG()}${spots}</div></div><p class="bt-hint">Next ›, or the arrow keys, to follow the battle · tap a rosette to look closer</p></div>`+
  `<aside class="bt-side" aria-label="The battle, step by step"><div class="bt-cap" aria-live="polite"></div><div class="bt-steps">${steps}</div>`+
  `<div class="bt-nav"><button type="button" class="bt-back">‹ Back</button><button type="button" class="bt-next">Next ›</button></div></aside></div>`+
  `<section class="bt-card" hidden aria-labelledby="bt-ch"><button type="button" class="bt-x" aria-label="Close this card">×</button><div class="bt-cbody"></div>`+
  `<div class="bt-nav"><button type="button" class="bt-cprev">‹ Previous</button><button type="button" class="bt-cnext">Next ›</button></div></section>`;
 container.appendChild(root);
 const $=q=>root.querySelector(q),view=$('.bt-view'),frame=$('.bt-frame'),stage=$('.bt-stage'),svg=$('.bt-svg'),cap=$('.bt-cap'),card=$('.bt-card'),body=$('.bt-cbody'),hint=$('.bt-hint'),
  back=$('.bt-back'),next=$('.bt-next'),sbtn=[...root.querySelectorAll('.bt-steps button')],btns=[...root.querySelectorAll('.bt-spot')],
  units=[...root.querySelectorAll('.bt-u')],fxs=[...root.querySelectorAll('.bt-fx')];
 const phone=()=>matchMedia('(max-width:700px),(max-height:500px) and (max-width:950px)').matches;
 const RM=()=>container.classList.contains('rm')||root.closest('.rm')!=null||matchMedia('(prefers-reduced-motion: reduce)').matches;
 function spotXY(s){if(!s.u)return [s.x,s.y];const p=U[s.u][ph];return [p[0]+s.o[0],p[1]+s.o[1]];}
 function placeSpots(){btns.forEach((b,i)=>{const [x,y]=spotXY(S[i]);b.style.left=((x-vb[0])/vb[2]*100)+'%';b.style.top=((y-vb[1])/vb[3]*100)+'%';});}
 function fit(){const pv=phone();vb=pv?[230,110,1140,880]:[0,0,1600,1000];svg.setAttribute('viewBox',vb.join(' '));const ar=vb[2]/vb[3];
  const cs=getComputedStyle(view),fp=parseFloat(getComputedStyle(frame).paddingLeft)*2+3,aw=view.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-fp;
  let w,h;if(pv){w=aw;h=w/ar;const mh=root.clientHeight*.46;if(h>mh){h=mh;w=h*ar;}}
  else{const ah=view.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-fp;w=Math.min(aw,ah*ar);h=w/ar;}
  stage.style.width=Math.floor(w)+'px';stage.style.height=Math.floor(h)+'px';
  stage.classList.add('bt-still');placeSpots();requestAnimationFrame(()=>stage.classList.remove('bt-still'));}
 function setPhase(n,instant){ph=Math.max(0,Math.min(NP-1,n));const p=P[ph];
  if(instant||RM()){svg.classList.add('bt-still');stage.classList.add('bt-still');}
  svg.setAttribute('data-ph',ph);
  units.forEach(g=>{const a=U[g.dataset.u][ph];g.style.transform=`translate(${a[0]}px,${a[1]}px)`;g.style.opacity=a[2];const r=g.querySelector('.bt-rot');if(r)r.style.transform=`rotate(${a[3]}deg)`;});
  fxs.forEach(f=>f.classList.toggle('bt-on',f.dataset.ph.split(' ').includes(String(ph))));
  placeSpots();
  cap.innerHTML=`<p class="bt-no">Phase ${ph+1} of ${NP}</p><p class="bt-when">${esc(p.w)}</p><h3 id="bt-ph" tabindex="-1">${esc(p.h)}</h3><div class="bt-rule" aria-hidden="true"></div><p class="bt-txt">${esc(p.t)}</p>`;cap.scrollTop=0;
  sbtn.forEach((b,i)=>{b.classList.toggle('bt-done',i<ph);i===ph?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');});
  back.disabled=ph===0;next.textContent=ph===NP-1?'Begin again ›':'Next ›';
  if(svg.classList.contains('bt-still'))requestAnimationFrame(()=>requestAnimationFrame(()=>{svg.classList.remove('bt-still');stage.classList.remove('bt-still');}));}
 function go(d){if(cur>=0)hide(false);hint.classList.add('bt-gone');setPhase(ph===NP-1&&d>0?0:ph+d);}
 function show(i){cur=i;seen.add(i);const s=S[i];hint.classList.add('bt-gone');
  btns.forEach((b,j)=>{b.classList.toggle('bt-sel',j===i);b.setAttribute('aria-expanded',String(j===i));});btns[i].classList.add('bt-seen');
  body.innerHTML=`<p class="bt-no">Detail ${i+1} of ${NS}</p><h3 id="bt-ch" tabindex="-1">${esc(s.h)}</h3><div class="bt-rule" aria-hidden="true"></div>`+
   (s.art&&BT_ART[s.art]?`<div class="bt-art">${BT_ART[s.art]}</div>`:'')+s.t.split('\n').map(t=>`<p>${esc(t)}</p>`).join('');
  const x=spotXY(s)[0];card.classList.toggle('bt-l',x>=800);card.classList.toggle('bt-r',x<800);
  card.hidden=false;card.style.animation='none';void card.offsetWidth;card.style.animation='';body.scrollTop=0;
  $('.bt-cnext').textContent=i===NS-1?'First ›':'Next ›';const h=$('#bt-ch');h&&h.focus({preventScroll:true});}
 function hide(ret){if(cur<0)return;const i=cur;cur=-1;card.hidden=true;btns.forEach(b=>{b.classList.remove('bt-sel');b.setAttribute('aria-expanded','false');});if(ret)btns[i].focus({preventScroll:true});}
 const close=()=>container.dispatchEvent(new CustomEvent('battle:close'));
 btns.forEach((b,i)=>b.addEventListener('click',e=>{e.stopPropagation();cur===i?hide(true):show(i);}));
 stage.addEventListener('click',e=>{if(!e.target.closest('.bt-spot'))hide(false);});
 sbtn.forEach((b,i)=>b.addEventListener('click',()=>{if(cur>=0)hide(false);hint.classList.add('bt-gone');setPhase(i);}));
 back.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));
 $('.bt-x').addEventListener('click',()=>hide(true));
 $('.bt-cprev').addEventListener('click',()=>show((cur-1+NS)%NS));
 $('.bt-cnext').addEventListener('click',()=>show((cur+1)%NS));
 $('.bt-close').addEventListener('click',close);
 root.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(cur>=0)hide(true);else close();return;}
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const d=e.key==='ArrowRight'?1:-1;e.preventDefault();
   if(cur>=0&&card.contains(document.activeElement))show((cur+d+NS)%NS);else if(d>0||ph>0)go(d);}});
 const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(fit):null;ro?ro.observe(view):addEventListener('resize',fit);
 const done=()=>{ro?ro.disconnect():removeEventListener('resize',fit);container.removeEventListener('battle:close',done);};
 container.addEventListener('battle:close',done);
 if(phone())hint.textContent='Tap Next, or a rosette';
 fit();setPhase(0,true);
 requestAnimationFrame(()=>{fit();const t=$('#bt-title');t.focus({preventScroll:true});});
}
