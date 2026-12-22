/* ==========================================================================
   taj.js — "The Illumined Tomb": an original vector illustration of the
   Taj Mahal complex at dusk, with an interactive hotspot tour.
   Plain script, no modules, no libraries, no network.
   Exposes: TAJ_SVG (string), TAJ_SPOTS (array), TAJ_ART (card vignettes),
            TAJ_CSS (string), openTaj(container)
   ========================================================================== */

const TAJ_SVG=(function(){
const R=n=>Math.round(n*10)/10;
let seed=20;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const LN='#a98572';                       // fine line work on marble
const pick=a=>a[Math.floor(rnd()*a.length)];

/* ---------- shape helpers ---------- */
// Mughal pointed arch: sides rise from yb to spring ys, meet at apex ya
function arch(x1,x2,yb,ys,ya){const w=x2-x1,c=(x1+x2)/2,h=ys-ya;
 return `M${R(x1)},${R(yb)}V${R(ys)}C${R(x1)},${R(ys-h*.62)} ${R(c-w*.2)},${R(ya+h*.2)} ${R(c)},${R(ya)}C${R(c+w*.2)},${R(ya+h*.2)} ${R(x2)},${R(ys-h*.62)} ${R(x2)},${R(ys)}V${R(yb)}Z`;}
// onion dome sitting on (cx,yb); base width w, height h (bulges to ~1.14 w)
function onion(cx,yb,w,h){return `M${R(cx-w/2)},${R(yb)}C${R(cx-w*.62)},${R(yb-h*.25)} ${R(cx-w*.62)},${R(yb-h*.62)} ${R(cx-w*.25)},${R(yb-h*.85)}C${R(cx-w*.1)},${R(yb-h*.94)} ${R(cx-w*.02)},${R(yb-h*.96)} ${R(cx)},${R(yb-h)}C${R(cx+w*.02)},${R(yb-h*.96)} ${R(cx+w*.1)},${R(yb-h*.94)} ${R(cx+w*.25)},${R(yb-h*.85)}C${R(cx+w*.62)},${R(yb-h*.62)} ${R(cx+w*.62)},${R(yb-h*.25)} ${R(cx+w/2)},${R(yb)}Z`;}
// gilded finial: stacked kalash globes, rod, crescent with horns up, spike
function finial(cx,yb,k){const y=v=>R(yb-v*k),x=d=>R(cx+d*k);
 return `<g fill="url(#taj-gold)" stroke="#7a5a18" stroke-width="${R(.5*k)+.2}">`+
 `<rect x="${x(-8)}" y="${y(4)}" width="${R(16*k)}" height="${R(4*k)}"/>`+
 `<ellipse cx="${cx}" cy="${y(12)}" rx="${R(9*k)}" ry="${R(8*k)}"/>`+
 `<ellipse cx="${cx}" cy="${y(21)}" rx="${R(5*k)}" ry="${R(1.6*k)}"/>`+
 `<ellipse cx="${cx}" cy="${y(28)}" rx="${R(7*k)}" ry="${R(6*k)}"/>`+
 `<ellipse cx="${cx}" cy="${y(35)}" rx="${R(4*k)}" ry="${R(1.4*k)}"/>`+
 `<ellipse cx="${cx}" cy="${y(41)}" rx="${R(5*k)}" ry="${R(4.5*k)}"/>`+
 `<rect x="${x(-1.1)}" y="${y(62)}" width="${R(2.2*k)}" height="${R(17*k)}"/>`+
 `<path d="M${x(-7)},${y(67)}C${x(-6)},${y(58)} ${x(6)},${y(58)} ${x(7)},${y(67)}C${x(4)},${y(61.5)} ${x(-4)},${y(61.5)} ${x(-7)},${y(67)}Z"/>`+
 `<path d="M${x(-1.3)},${y(64)}L${cx},${y(76)}L${x(1.3)},${y(64)}Z"/></g>`;}
// slim guldasta pinnacle
function guld(x,yb,h,w){w=w||3.4;return `<rect x="${R(x-w/2)}" y="${R(yb-h)}" width="${w}" height="${h}" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".4"/>`+
 `<path d="${onion(x,yb-h,w*1.8,w*2.6)}" fill="#f8ead6" stroke="${LN}" stroke-width=".4"/><path d="M${R(x-.5)},${R(yb-h-w*2.5)}L${x},${R(yb-h-w*4)}L${R(x+.5)},${R(yb-h-w*2.5)}Z" fill="#c9a227"/>`;}
// panel with arched recess (the bays of the facade)
function niche(x1,x2,y1,y2,m,dk){const w=x2-x1,c=(x1+x2)/2,ys=y1+(y2-y1)*.38,yb=y2-m*.5;
 let s=`<rect x="${R(x1)}" y="${R(y1)}" width="${R(w)}" height="${R(y2-y1)}" fill="none" stroke="${LN}" stroke-width=".7"/>`;
 s+=`<path d="${arch(x1+m,x2-m,yb,ys,y1+m)}" fill="url(#taj-rec${dk?'d':''})" stroke="${LN}" stroke-width=".8"/>`;
 const i=w*.1;s+=`<path d="${arch(x1+m+i,x2-m-i,yb,ys+i*.4,y1+m+i*1.3)}" fill="none" stroke="#c4a08f" stroke-width=".6"/>`;
 const jw=w*.2,jb=yb-(yb-ys)*.22,js=ys+(yb-ys)*.2;
 s+=`<path d="${arch(c-jw,c+jw,jb,js,js-jw*1.1)}" fill="url(#taj-jali)" stroke="#9a7563" stroke-width=".5"/>`;
 s+=`<circle cx="${R(x1+m*.8+w*.07)}" cy="${R(y1+m*1.1)}" r="${R(w*.025+.6)}" fill="#b5404d" opacity=".75"/><circle cx="${R(x2-m*.8-w*.07)}" cy="${R(y1+m*1.1)}" r="${R(w*.025+.6)}" fill="#b5404d" opacity=".75"/>`;
 return s;}
// pseudo-thuluth calligraphy strip (decorative, not a real text)
function script(x,y,len,h){let d='',p=x+1.5;const u=h*.24;
 while(p<x+len-3){const t=rnd();
  if(t<.3){d+=`M${R(p)},${R(y)}v${R(-h*.86)}`;p+=u*1.2;}
  else if(t<.52){d+=`M${R(p)},${R(y-h*.28)}q${R(u)},${R(h*.38)} ${R(u*2.4)},${R(-h*.05)}`;p+=u*2.6;}
  else if(t<.7){d+=`M${R(p+u)},${R(y-h*.82)}v${R(h*.62)}q0,${R(h*.18)} ${R(-u*.9)},${R(h*.16)}`;p+=u*1.8;}
  else if(t<.86){d+=`M${R(p)},${R(y-h*.15)}h${R(u*2.2)}c${R(u*.6)},0 ${R(u*.6)},${R(-h*.4)} 0,${R(-h*.42)}`;p+=u*3;}
  else{d+=`M${R(p)},${R(y-h*.6)}l${R(u*.9)},${R(-h*.2)}M${R(p+u*.3)},${R(y-h*.35)}l${R(u*.9)},${R(-h*.2)}`;p+=u*1.6;}}
 return `<path d="${d}" fill="none" stroke="#2B1D14" stroke-width="${R(h*.1)}" stroke-linecap="round"/>`;}

/* ---------- the parts ---------- */
function minaret(cx,by,k,lean){
 const y=v=>R(by-v*k),X=d=>R(cx+d*k);
 let s=`<g transform="rotate(${lean} ${cx} ${by})">`;
 s+=`<path d="M${X(-33)},${by}V${y(15)}H${X(33)}V${by}Z" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".7"/>`;
 s+=`<rect x="${X(-36)}" y="${y(19)}" width="${R(72*k)}" height="${R(4*k)}" fill="#fbf0e0" stroke="${LN}" stroke-width=".6"/>`;
 [[19,112,27,25],[124,220,24.5,23],[232,330,22.5,21]].forEach(([a,b,w0,w1])=>{
  const d=`M${X(-w0)},${y(a)}L${X(-w1)},${y(b)}H${X(w1)}L${X(w0)},${y(a)}Z`;
  s+=`<path d="${d}" fill="url(#taj-cyl)"/><path d="${d}" fill="url(#taj-brick)"/><path d="${d}" fill="none" stroke="${LN}" stroke-width=".6"/>`;});
 [[112,25],[220,23],[330,21]].forEach(([v,w])=>{
  s+=`<path d="M${X(-w)},${y(v-4)}L${X(-w-8)},${y(v+4)}H${X(w+8)}L${X(w)},${y(v-4)}Z" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".5"/>`;
  let t='';for(let i=-w-4;i<=w+4;i+=4)t+=`M${X(i)},${y(v-2)}V${y(v+3)}`;
  s+=`<path d="${t}" stroke="#b08c78" stroke-width="${R(.8*k)}"/>`;
  s+=`<rect x="${X(-w-9)}" y="${y(v+7)}" width="${R((w+9)*2*k)}" height="${R(3*k)}" fill="#fbf2e4" stroke="${LN}" stroke-width=".5"/>`;
  s+=`<rect x="${X(-w-8)}" y="${y(v+12)}" width="${R((w+8)*2*k)}" height="${R(5*k)}" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".5"/>`;
  t='';for(let i=-w-6;i<=w+6;i+=3.2)t+=`M${X(i)},${y(v+11.5)}V${y(v+7.5)}`;
  s+=`<path d="${t}" stroke="#c7a693" stroke-width="${R(.6*k)}"/>`;});
 // crowning chhatri
 s+=`<rect x="${X(-17)}" y="${y(374)}" width="${R(34*k)}" height="${R(32*k)}" fill="#b98f84"/>`;
 for(let i=-16;i<=16;i+=8)s+=`<rect x="${X(i-1.2)}" y="${y(374)}" width="${R(2.4*k)}" height="${R(32*k)}" fill="#f6e6d2"/>`;
 let a='';for(let i=-16;i<16;i+=8)a+=`M${X(i)},${y(366)}Q${X(i+4)},${y(374)} ${X(i+8)},${y(366)}`;
 s+=`<path d="${a}" fill="none" stroke="#f6e6d2" stroke-width="${R(1.6*k)}"/>`;
 s+=`<path d="M${X(-29)},${y(374)}L${X(-22)},${y(380)}H${X(22)}L${X(29)},${y(374)}Z" fill="#f7ead8" stroke="${LN}" stroke-width=".6"/>`;
 s+=`<rect x="${X(-10)}" y="${y(385)}" width="${R(20*k)}" height="${R(5*k)}" fill="url(#taj-cyl)"/>`;
 s+=`<path d="${onion(cx,by-385*k,19*k,24*k)}" fill="url(#taj-dome)" stroke="${LN}" stroke-width=".6"/>`;
 s+=finial(cx,by-409*k,.3*k);
 return s+'</g>';}

function chhatri(cx){
 let s=`<rect x="${cx-36}" y="392" width="72" height="12" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".6"/>`;
 s+=`<rect x="${cx-31}" y="361" width="62" height="31" fill="#bd968a"/><rect x="${cx-31}" y="361" width="62" height="31" fill="url(#taj-cyli)"/>`;
 let a='';for(let i=-30;i<=30;i+=15)s+=`<rect x="${cx+i-1.6}" y="361" width="3.2" height="31" fill="#f7e8d5" stroke="${LN}" stroke-width=".3"/>`;
 for(let i=-30;i<30;i+=15)a+=`M${cx+i},${375}Q${cx+i+7.5},${360} ${cx+i+15},375`;
 s+=`<path d="${a}" fill="none" stroke="#f7e8d5" stroke-width="2"/>`;
 s+=`<path d="M${cx-42},361L${cx-34},353H${cx+34}L${cx+42},361Z" fill="#f8ecdc" stroke="${LN}" stroke-width=".7"/>`;
 s+=`<rect x="${cx-25}" y="346" width="50" height="7" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".5"/>`;
 s+=`<path d="${onion(cx,346,48,34)}" fill="url(#taj-dome)" stroke="${LN}" stroke-width=".7"/>`;
 return s+finial(cx,312,.27);}

function dome(){
 let s=`<rect x="705" y="312" width="190" height="92" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".8"/>`;
 s+=`<rect x="703" y="312" width="194" height="7" fill="#fbf1e2" stroke="${LN}" stroke-width=".6"/>`;
 for(let i=0;i<9;i++){const t=(i+.5)/9,x=800-95*Math.cos(t*Math.PI),w=13*Math.sin(t*Math.PI)+1;
  s+=`<path d="${arch(x-w/2,x+w/2,372,348,336)}" fill="url(#taj-rec)" stroke="${LN}" stroke-width=".5" opacity=".75"/>`;}
 s+=`<rect x="705" y="379" width="190" height="2" fill="#e2c3ae"/>`;
 s+=`<path d="${onion(800,312,180,148)}" fill="url(#taj-dome)" stroke="${LN}" stroke-width="1"/>`;
 s+=`<path d="${onion(800,312,180,148)}" fill="url(#taj-domesh)"/>`;
 s+=`<path d="M716,300Q800,313 884,300" fill="none" stroke="#d8b6a2" stroke-width="1.2"/><path d="M712,306Q800,319 888,306" fill="none" stroke="#e8cdb9" stroke-width=".8"/><rect x="701" y="309" width="198" height="5" fill="#f3e2d0" stroke="${LN}" stroke-width=".5"/>`;
 // lotus crown
 let p='';for(let i=-4;i<=4;i++){const x=800+i*6.2,d=12-Math.abs(i)*1.8;p+=`M${R(x-3.4)},${R(164+Math.abs(i)*1.7)}Q${R(x)},${R(166+d+Math.abs(i)*1.7)} ${R(x+3.4)},${R(164+Math.abs(i)*1.7)}`;}
 s+=`<path d="${p}" fill="#fbf2e4" stroke="#b38f7c" stroke-width=".7"/>`;
 return s+finial(800,164,1);}

function facade(){
 let s='';
 s+=`<rect x="558" y="404" width="55" height="196" fill="url(#taj-ml)"/><rect x="613" y="404" width="374" height="196" fill="url(#taj-mf)"/><rect x="987" y="404" width="55" height="196" fill="url(#taj-ms)"/>`;
 // parapet with blind-arch frieze and cresting
 s+=`<rect x="556" y="404" width="488" height="11" fill="url(#taj-par)" stroke="${LN}" stroke-width=".6"/>`;
 let c='';for(let x=559;x<1042;x+=6)c+=`M${x},404q3,-4 6,0`;s+=`<path d="${c}" fill="#fbf1e2" stroke="${LN}" stroke-width=".4"/>`;
 // bays
 [[620,706],[894,980]].forEach(([a,b])=>{s+=niche(a,b,421,507,8)+niche(a,b,512,576,7);});
 s+=niche(562,609,421,507,5)+niche(562,609,512,576,5)+niche(991,1038,421,507,5,1)+niche(991,1038,512,576,5,1);
 s+=`<rect x="987" y="404" width="55" height="196" fill="#7b3a4a" opacity=".1"/>`;
 // pilasters + pinnacles
 [558,613,987,1042].forEach(x=>{s+=`<rect x="${x-3.5}" y="404" width="7" height="196" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".5"/>`+guld(x,404,20);});
 // ---- the pishtaq (great portal) ----
 s+=`<rect x="712" y="387" width="176" height="213" fill="url(#taj-mf)" stroke="${LN}" stroke-width=".9"/>`;
 let cr='';for(let x=713;x<888;x+=6)cr+=`M${x},387q3,-4 6,0`;s+=`<path d="${cr}" fill="#fbf1e2" stroke="${LN}" stroke-width=".4"/>`;
 s+=`<rect x="712" y="387" width="176" height="6" fill="url(#taj-par)"/>`;
 // calligraphy frame (Amanat Khan's band) — letters slightly larger near the top
 s+=`<path d="M718,395H882V578H871V406H729V578H718Z" fill="#fdf6ea" stroke="#9a7663" stroke-width=".7"/>`;
 s+=script(729,404.6,142,8.6);
 s+=`<g transform="rotate(-90 723.5 578)">`+script(723.5,582.2,172,8)+`</g>`;
 s+=`<g transform="rotate(90 876.5 406)">`+script(876.5,410.2,172,8)+`</g>`;
 // spandrel arabesques in pietra dura
 const vine=(m)=>`<g transform="${m}"><path d="M733,409C746,409 752,414 758,420C752,413 742,413 737,418C741,414 747,418 744,421" fill="none" stroke="#5f7f3e" stroke-width=".9"/><circle cx="756" cy="414" r="1.7" fill="#b8323f"/><circle cx="745" cy="421" r="1.3" fill="#3a5aa8"/><circle cx="737" cy="412.5" r="1.1" fill="#d99a2b"/><path d="M761,413q4,-4 9,-3" stroke="#5f7f3e" fill="none" stroke-width=".8"/><circle cx="770" cy="410" r="1.4" fill="#b8323f"/></g>`;
 s+=vine('')+vine('translate(1600,0) scale(-1,1)');
 // the iwan: recess with semi-dome and rear wall
 s+=`<path d="${arch(742,858,578,476,420)}" fill="url(#taj-iw)" stroke="#9a7663" stroke-width="1"/>`;
 s+=`<path d="${arch(749,851,578,476,428)}" fill="none" stroke="#c49d8b" stroke-width=".8"/>`;
 let rib='';for(let i=0;i<=8;i++){const a=Math.PI*(i/8),x=800-47*Math.cos(a),yy=474-42*Math.sin(a)*.95;rib+=`M800,474L${R(x)},${R(yy)}`;}
 s+=`<path d="${rib}" stroke="#b99383" stroke-width=".6" opacity=".7"/>`;
 s+=`<path d="${arch(764,836,476,460,436)}" fill="none" stroke="#b99383" stroke-width=".6" opacity=".8"/>`;
 s+=`<rect x="752" y="474" width="96" height="104" fill="url(#taj-back)" stroke="#a7806f" stroke-width=".6"/>`;
 s+=`<path d="${arch(776,824,528,494,470)}" fill="url(#taj-jali)" stroke="#8f6a5a" stroke-width=".7"/><path d="${arch(776,824,528,494,470)}" fill="url(#taj-glow)" opacity=".55"/>`;
 s+=`<path d="${arch(781,819,578,552,532)}" fill="url(#taj-door)" stroke="#8f6a5a" stroke-width=".7"/>`;
 [[756,772],[828,844]].forEach(([a,b])=>{s+=`<path d="${arch(a,b,522,494,482)}" fill="url(#taj-recd)" stroke="#a7806f" stroke-width=".5"/><path d="${arch(a,b,574,546,534)}" fill="url(#taj-recd)" stroke="#a7806f" stroke-width=".5"/>`;});
 // tiny visitors for scale
 s+=`<g fill="#3a2418" opacity=".75"><path d="M792,578v-8.5a1.6,1.6 0 1 1 2.6,0v8.5z"/><path d="M804,578l.4,-8a1.6,1.6 0 1 1 2.8,0l.5,8z" fill="#7b1e2b"/></g>`;
 [712,888].forEach(x=>{s+=`<rect x="${x-3}" y="387" width="6" height="213" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".5"/>`+guld(x,387,26,3.8);});
 // dado with pietra-dura flowers
 s+=`<rect x="556" y="578" width="488" height="22" fill="#fbf3e6" stroke="${LN}" stroke-width=".7"/>`;
 let fr='';for(let x=561;x<1036;x+=21.5){if(x>778&&x<822)continue;
  fr+=`M${R(x)},580.5h17v17h-17z`;s+=`<use href="#taj-fl" x="${R(x+1.5)}" y="581" width="14" height="16"/>`;}
 s+=`<path d="${fr}" fill="none" stroke="#c7a693" stroke-width=".5"/>`;
 return s;}

function plinth(){
 let s=`<rect x="301" y="600" width="998" height="60" fill="url(#taj-pl)" stroke="${LN}" stroke-width=".8"/>`;
 for(let x=312;x+22<=1290;x+=26.1){if(x>378&&x<386||x>1214&&x<1222)continue;s+=`<path d="${arch(x+3,x+21,655,628,615)}" fill="url(#taj-recp)" stroke="#b18e7b" stroke-width=".5"/>`;}
 s+=`<rect x="297" y="597" width="1006" height="7" fill="#fdf5e8" stroke="${LN}" stroke-width=".6"/>`;
 s+=`<rect x="299" y="654" width="1002" height="6" fill="#e3c4b0" stroke="${LN}" stroke-width=".5"/>`;
 s+=`<path d="M383,604V654M1217,604V654" stroke="${LN}" stroke-width="1"/><rect x="301" y="604" width="82" height="50" fill="#fff" opacity=".22"/><rect x="1217" y="604" width="82" height="50" fill="#5a2a3a" opacity=".08"/>`;
 return s;}

function mosque(){ // drawn for the west side; mirrored for the jawab
 let s=`<g>`;
 // corner tower
 s+=`<rect x="221" y="500" width="24" height="160" fill="url(#taj-rs)" stroke="#5e2418" stroke-width=".7"/><path d="M221,540H245M221,580H245M221,620H245" stroke="#f2dcc4" stroke-width=".8"/>`;
 s+=`<rect x="217" y="494" width="32" height="6" fill="#f1dcc6"/><rect x="221" y="476" width="24" height="18" fill="#6a2a1e"/><path d="M224,476V494M233,476V494M242,476V494" stroke="#f1dcc6" stroke-width="2"/><path d="M215,476L221,471H245L251,476Z" fill="#f4e4d0"/>`;
 s+=`<path d="${onion(233,471,22,22)}" fill="url(#taj-dome)" stroke="${LN}" stroke-width=".5"/>`+finial(233,449,.18);
 // body
 s+=`<rect x="-160" y="548" width="381" height="112" fill="url(#taj-rs)" stroke="#5e2418" stroke-width=".8"/>`;
 s+=`<rect x="-160" y="540" width="381" height="9" fill="#c2674c" stroke="#5e2418" stroke-width=".6"/>`;
 let c='';for(let x=-158;x<220;x+=7)c+=`M${x},540q3.5,-5 7,0`;s+=`<path d="${c}" fill="#c2674c" stroke="#5e2418" stroke-width=".4"/>`;
 [-110,-30,170].forEach(x=>{s+=`<rect x="${x-30}" y="560" width="60" height="100" fill="none" stroke="#f2dcc4" stroke-width=".9"/><path d="${arch(x-22,x+22,660,604,570)}" fill="url(#taj-rsd)" stroke="#f2dcc4" stroke-width="1.1"/><path d="${arch(x-12,x+12,660,630,612)}" fill="#3e1712" opacity=".55"/>`;});
 // pishtaq
 s+=`<rect x="44" y="506" width="92" height="154" fill="url(#taj-rs2)" stroke="#5e2418" stroke-width=".8"/><rect x="50" y="512" width="80" height="148" fill="none" stroke="#f2dcc4" stroke-width="1.2"/>`;
 s+=`<path d="${arch(58,122,660,584,532)}" fill="url(#taj-rsd)" stroke="#f2dcc4" stroke-width="1.4"/><path d="${arch(72,108,660,616,590)}" fill="#3e1712" opacity=".6"/>`;
 [44,136].forEach(x=>s+=`<rect x="${x-2}" y="494" width="4" height="14" fill="#c2674c"/><path d="${onion(x,494,6,9)}" fill="#f4e4d0"/>`);
 // marble domes
 s+=`<rect x="56" y="490" width="68" height="16" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".6"/><path d="${onion(90,490,66,60)}" fill="url(#taj-dome)" stroke="${LN}" stroke-width=".8"/>`+finial(90,430,.4);
 [[-40,40,40],[176,40,40]].forEach(([x,w,h])=>{s+=`<rect x="${x-w/2-2}" y="530" width="${w+4}" height="11" fill="url(#taj-cyl)" stroke="${LN}" stroke-width=".5"/><path d="${onion(x,530,w,h)}" fill="url(#taj-dome)" stroke="${LN}" stroke-width=".7"/>`+finial(x,490,.27);});
 return s+'</g>';}

/* ---------- garden projection (perspective toward the tomb) ---------- */
const H0=634,K=326,PY=Z=>H0+K/Z,PX=(X,Z)=>800+X*K/Z;
const quad=(x1,x2,z1,z2)=>`${R(PX(x1,z1))},${R(PY(z1))} ${R(PX(x2,z1))},${R(PY(z1))} ${R(PX(x2,z2))},${R(PY(z2))} ${R(PX(x1,z2))},${R(PY(z2))}`;

function garden(){
 let s=`<rect x="0" y="684" width="1600" height="316" fill="url(#taj-ground)"/>`;
 // sunken parterres with flowers
 const XB=[[1.25,2.1],[2.3,3.15],[3.35,4.2],[4.4,5.25],[5.45,6.3]],ZB=[[1.06,1.62],[1.78,2.68],[3.2,4.2],[4.36,5.22],[5.38,6.08]];
 const G={},FC=['#c42f45','#f0a531','#fbf1df','#e48aa2','#8a5ab8','#f6d24a'];
 ZB.forEach(([z1,z2])=>XB.forEach(([x1,x2])=>[-1,1].forEach(sg=>{
  const a=sg<0?-x2:x1,b=sg<0?-x1:x2;if(PX(b,z1)<-40||PX(a,z1)>1640)return;
  s+=`<polygon points="${quad(a,b,z1,z2)}" fill="url(#taj-bed)" stroke="#6f8a3a" stroke-width="${R(K/z1*.006)+.3}"/>`;
  const n=Math.round(Math.min(24,Math.max(4,K/z1/9))),fw=R(Math.max(1.4,K/((z1+z2)/2)*.019));
  for(let i=0;i<n;i++){const u=.08+rnd()*.84,v=.1+rnd()*.8,Z=1/(1/z1+(1/z2-1/z1)*v),X=a+(b-a)*u,c=pick(FC);
   const key=c+'|'+fw;G[key]=(G[key]||'')+`M${Math.round(PX(X,Z))} ${Math.round(PY(Z))}h0`;}})));
 for(const k in G){const [c,w]=k.split('|');s+=`<path d="${G[k]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;}
 // the main walk and the cross walk, red sandstone with marble joints
 s+=`<polygon points="${quad(-12,12,2.82,3.08)}" fill="url(#taj-walk)"/>`;
 s+=`<polygon points="${quad(-.98,.98,.99,6.3)}" fill="url(#taj-walk)"/>`;
 let j='';[1.3,1.7,2.2,3.6,4.3,5.1,5.8].forEach(Z=>{j+=`M${R(PX(-.98,Z))},${R(PY(Z))}H${R(PX(-.44,Z))}M${R(PX(.44,Z))},${R(PY(Z))}H${R(PX(.98,Z))}`;});
 s+=`<path d="${j}" stroke="#e7c2a5" stroke-width="1" opacity=".55"/>`;
 s+=`<path d="M${R(PX(-.98,.99))},${R(PY(.99))}L${R(PX(-.98,6.3))},${R(PY(6.3))}M${R(PX(.98,.99))},${R(PY(.99))}L${R(PX(.98,6.3))},${R(PY(6.3))}" stroke="#f1dcc4" stroke-width="1.4" opacity=".7"/>`;
 return s;}

function pool(){
 const P=quad(-.42,.42,1.02,6.2);
 let s=`<clipPath id="taj-poolc"><polygon points="${P}"/></clipPath>`;
 s+=`<polygon points="${quad(-.47,.47,1.0,6.25)}" fill="#f6e9d6"/>`;
 s+=`<g clip-path="url(#taj-poolc)"><rect x="600" y="680" width="400" height="290" fill="url(#taj-water)"/>`;
 s+=`<g mask="url(#taj-fade)"><use href="#taj-main" transform="matrix(1 0 0 -1 0 1372)" opacity=".85"/></g>`;
 s+=`<rect x="600" y="680" width="400" height="290" fill="#1F3A8A" opacity=".16"/>`;
 let r='';for(let i=0;i<30;i++){const Z=1.04+rnd()*5,X=(rnd()-.5)*.7,w=K/Z*(.06+rnd()*.1);r+=`<path class="taj-shim" style="animation-delay:-${i%7}s" d="M${R(PX(X,Z)-w)},${R(PY(Z))}h${R(w*2)}" stroke-width="${R(Math.max(.5,K/Z*.005))}"/>`;}
 s+=`<g stroke="#fff4dc" opacity=".35">${r}</g></g>`;
 // fountain jets down the centre
 let f='';[1.35,1.75,2.25,3.5,4.0,4.6,5.2,5.8].forEach(Z=>{const x=PX(0,Z),y=PY(Z),sc=K/Z;
  f+=`<path d="M${R(x)},${R(y)}v${R(-sc*.07)}" stroke="#fffaf0" stroke-width="${R(Math.max(.6,sc*.006))}" opacity=".8"/><ellipse class="taj-spray" cx="${R(x)}" cy="${R(y-sc*.07)}" rx="${R(sc*.012)}" ry="${R(sc*.016)}" fill="#fffaf0" opacity=".55"/><ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(sc*.025)}" ry="${R(sc*.005)}" fill="#fff" opacity=".4"/>`;});
 return s+f;}

function cypress(X,Z){const sc=K/Z,x=PX(X,Z),y=PY(Z),h=sc*.6,w=h*.2;
 return `<ellipse cx="${R(x+h*.28)}" cy="${R(y)}" rx="${R(h*.3)}" ry="${R(h*.025+1)}" fill="#1b2a12" opacity=".3"/>`+
 `<path d="M${R(x)},${R(y)}C${R(x-w*.6)},${R(y-h*.14)} ${R(x-w*.62)},${R(y-h*.58)} ${R(x)},${R(y-h)}C${R(x+w*.62)},${R(y-h*.58)} ${R(x+w*.6)},${R(y-h*.14)} ${R(x)},${R(y)}Z" fill="url(#taj-cyp)"/>`+
 (sc>90?`<path d="M${R(x-w*.25)},${R(y-h*.2)}q${R(w*.1)},${R(-h*.3)} ${R(w*.2)},${R(-h*.62)}" stroke="#8fa64e" stroke-width="${R(w*.05)}" fill="none" opacity=".5"/>`:'');}
function fruitTree(X,Z){const sc=K/Z,x=PX(X,Z),y=PY(Z),h=sc*.55,r=h*.36;
 let s=`<ellipse cx="${R(x+h*.25)}" cy="${R(y)}" rx="${R(h*.35)}" ry="${R(h*.03+1)}" fill="#1b2a12" opacity=".3"/><path d="M${R(x-r*.08)},${R(y)}L${R(x-r*.05)},${R(y-h*.5)}H${R(x+r*.05)}L${R(x+r*.08)},${R(y)}Z" fill="#4a3020"/>`;
 [[0,-.68,1],[-.45,-.55,.7],[.45,-.58,.72],[-.2,-.86,.7],[.25,-.84,.66]].forEach(([dx,dy,k])=>s+=`<circle cx="${R(x+dx*r*1.3)}" cy="${R(y+dy*h)}" r="${R(r*k)}" fill="url(#taj-leaf)"/>`);
 let b='';for(let i=0;i<Math.min(40,sc/5);i++){const a=rnd()*6.28,d=rnd()*r*1.1;b+=`M${R(x+Math.cos(a)*d*1.2)},${R(y-h*.68+Math.sin(a)*d)}h0`;}
 return s+`<path d="${b}" stroke="#f7d7e0" stroke-width="${R(Math.max(1.4,sc*.014))}" stroke-linecap="round"/>`;}

function plant(x,y,k,fl){ // Mughal-album style flowering plant in the foreground corners
 let s=`<g transform="translate(${x},${y}) scale(${fl?-k:k},${k})">`;
 s+=`<path d="M0,0C-4,-60 -10,-110 -8,-178M0,0C8,-50 18,-96 34,-130M0,0C-12,-36 -30,-70 -50,-98M0,0C4,-30 6,-50 2,-70" fill="none" stroke="#3e5c2a" stroke-width="3.2"/>`;
 [[-16,-44,-.7],[14,-40,.6],[-34,-30,-1],[30,-26,1],[-4,-60,-.1],[44,-14,1.3],[-50,-12,-1.3],[6,-52,.3]].forEach(([dx,dy,t])=>{
  const ex=dx+t*30,ey=dy-56;s+=`<path d="M0,0C${dx-12},${dy*.4} ${dx-8},${dy} ${ex},${ey}C${dx+14},${dy} ${dx+10},${dy*.4} 0,0Z" fill="url(#taj-lf2)" stroke="#2c4420" stroke-width=".8"/><path d="M0,0Q${dx},${dy*.9} ${ex},${ey}" fill="none" stroke="#9ab55a" stroke-width=".7" opacity=".6"/>`;});
 const poppy=(cx,cy,r,a)=>`<g transform="translate(${cx},${cy}) rotate(${a})"><path d="M0,0C-${r},-${r*.2} -${r*1.25},-${r*1.3} -${r*.35},-${r*1.25}C-${r*.1},-${r*1.55} ${r*.3},-${r*1.55} ${r*.42},-${r*1.25}C${r*1.25},-${r*1.3} ${r},-${r*.2} 0,0Z" fill="url(#taj-pop)" stroke="#6e1420" stroke-width=".9"/><path d="M0,-${r*.15}C-${r*.5},-${r*.6} -${r*.35},-${r*1.05} 0,-${r*1.15}C${r*.35},-${r*1.05} ${r*.5},-${r*.6} 0,-${r*.15}Z" fill="#9c1a2c" opacity=".75"/><circle cy="-${r*.6}" r="${r*.2}" fill="#2B1D14"/><path d="M-${r*.3},-${r*.75}l-${r*.15},-${r*.2}M${r*.3},-${r*.75}l${r*.15},-${r*.2}" stroke="#2B1D14" stroke-width="1"/></g>`;
 const iris=(cx,cy,r)=>`<g transform="translate(${cx},${cy})"><path d="M0,0C-${r*.9},-${r*.2} -${r*1.2},${r*.5} -${r*.7},${r*.9}C-${r*.4},${r*.4} -${r*.2},${r*.2} 0,0ZM0,0C${r*.9},-${r*.2} ${r*1.2},${r*.5} ${r*.7},${r*.9}C${r*.4},${r*.4} ${r*.2},${r*.2} 0,0Z" fill="#5a4aa8" stroke="#2e2468" stroke-width=".7"/><path d="M0,0C-${r*.45},-${r*.6} -${r*.3},-${r*1.3} 0,-${r*1.5}C${r*.3},-${r*1.3} ${r*.45},-${r*.6} 0,0Z" fill="#8a7ad8" stroke="#2e2468" stroke-width=".7"/><path d="M-${r*.5},${r*.35}l${r*.25},-${r*.1}M${r*.5},${r*.35}l-${r*.25},-${r*.1}" stroke="#f3d98b" stroke-width="1.6" stroke-linecap="round"/></g>`;
 s+=poppy(-8,-178,19,-6)+poppy(34,-130,15,14)+iris(-50,-98,13)+poppy(2,-70,11,4);
 return s+'</g>';}

function cloud(x,y,w,o){const h=w*.16;let d=`M${x},${y}`;const n=5;
 for(let i=0;i<n;i++){const dx=w/n,hh=h*(.7+.5*Math.sin(i*1.7+w));d+=`c${R(dx*.1)},${R(-hh)} ${R(dx*.9)},${R(-hh)} ${R(dx)},0`;}
 d+=`c${R(w*.06)},${R(h*.35)} ${R(-w*.04)},${R(h*.6)} ${R(-w*.12)},${R(h*.45)}c${R(-w*.2)},${R(h*.4)} ${R(-w*.55)},${R(h*.35)} ${R(-w*.76)},${R(h*.05)}c${R(-w*.1)},${R(h*.3)} ${R(-w*.14)},0 ${R(-w*.12)},${R(-h*.5)}z`;
 return `<path d="${d}" fill="url(#taj-cloud)" stroke="#f3d98b" stroke-width="1.1" opacity="${o}"/><path d="M${R(x+w*.15)},${R(y+h*.15)}q${R(w*.2)},${R(h*.25)} ${R(w*.45)},0t${R(w*.3)},${R(-h*.08)}" fill="none" stroke="#f3d98b" stroke-width=".8" opacity="${o*.8}"/>`;}

/* ---------- defs ---------- */
const defs=`<defs>
<linearGradient id="taj-sky" x1="0" y1="0" x2="0" y2="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0d1c48"/><stop offset=".2" stop-color="#1F3A8A"/><stop offset=".42" stop-color="#4d4a92"/><stop offset=".6" stop-color="#a65d84"/><stop offset=".74" stop-color="#e08560"/><stop offset=".87" stop-color="#f5bb6a"/><stop offset="1" stop-color="#fbe2a4"/></linearGradient>
<linearGradient id="taj-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070f33"/><stop offset=".75" stop-color="#3a2457" stop-opacity=".3"/><stop offset="1" stop-color="#3a2457" stop-opacity="0"/></linearGradient>
<radialGradient id="taj-sun" cx="272" cy="600" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6cf"/><stop offset=".12" stop-color="#ffe2a0" stop-opacity=".85"/><stop offset=".45" stop-color="#f6a862" stop-opacity=".3"/><stop offset="1" stop-color="#f6a862" stop-opacity="0"/></radialGradient>
<radialGradient id="taj-halo" cx="800" cy="330" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe9c0" stop-opacity=".45"/><stop offset="1" stop-color="#ffe9c0" stop-opacity="0"/></radialGradient>
<linearGradient id="taj-cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset=".55" stop-color="#e79a86"/><stop offset="1" stop-color="#a5647f"/></linearGradient>
<linearGradient id="taj-mf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#f9e8d2"/><stop offset="1" stop-color="#efcdb8"/></linearGradient>
<linearGradient id="taj-ml" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#fbeedb"/></linearGradient>
<linearGradient id="taj-ms" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd0c0"/><stop offset="1" stop-color="#d9b0a3"/></linearGradient>
<linearGradient id="taj-cyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff7e9"/><stop offset=".3" stop-color="#fffaf2"/><stop offset=".68" stop-color="#f2d9c3"/><stop offset="1" stop-color="#d3a596"/></linearGradient>
<linearGradient id="taj-cyli" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#5a2a3a" stop-opacity=".35"/></linearGradient>
<radialGradient id="taj-dome" cx=".32" cy=".3" r=".85"><stop offset="0" stop-color="#fffdf8"/><stop offset=".35" stop-color="#fcf0de"/><stop offset=".7" stop-color="#f2d4bd"/><stop offset="1" stop-color="#d7a796"/></radialGradient>
<linearGradient id="taj-domesh" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#7a3a5a" stop-opacity="0"/><stop offset="1" stop-color="#7a3a5a" stop-opacity=".22"/></linearGradient>
<linearGradient id="taj-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff0b8"/><stop offset=".4" stop-color="#F3D98B"/><stop offset=".75" stop-color="#C9A227"/><stop offset="1" stop-color="#8a6a1f"/></linearGradient>
<linearGradient id="taj-rec" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79e92"/><stop offset=".45" stop-color="#ead2c1"/><stop offset="1" stop-color="#dcbcab"/></linearGradient>
<linearGradient id="taj-recd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b48a86"/><stop offset=".5" stop-color="#d6b4a7"/><stop offset="1" stop-color="#c9a397"/></linearGradient>
<linearGradient id="taj-recp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7b4a4"/><stop offset="1" stop-color="#efd9c6"/></linearGradient>
<linearGradient id="taj-iw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a77d7c"/><stop offset=".4" stop-color="#cfa99c"/><stop offset="1" stop-color="#e2c4b1"/></linearGradient>
<linearGradient id="taj-back" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e7cdbb"/><stop offset=".5" stop-color="#f1dccb"/><stop offset="1" stop-color="#d9b8a8"/></linearGradient>
<radialGradient id="taj-door" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#d98a3e"/><stop offset="1" stop-color="#5c2e22"/></radialGradient>
<radialGradient id="taj-glow" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#ffc864"/><stop offset="1" stop-color="#ffc864" stop-opacity="0"/></radialGradient>
<linearGradient id="taj-pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbeedd"/><stop offset="1" stop-color="#e9cbb7"/></linearGradient>
<linearGradient id="taj-par" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf0e0"/><stop offset="1" stop-color="#e6c8b4"/></linearGradient>
<linearGradient id="taj-rs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c86a4a"/><stop offset="1" stop-color="#8a3627"/></linearGradient>
<linearGradient id="taj-rs2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d27a56"/><stop offset="1" stop-color="#963c2b"/></linearGradient>
<linearGradient id="taj-rsd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d1b14"/><stop offset="1" stop-color="#7d3424"/></linearGradient>
<linearGradient id="taj-terr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5553b"/><stop offset="1" stop-color="#7a2f22"/></linearGradient>
<linearGradient id="taj-ground" x1="0" y1="684" x2="0" y2="1000" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#b98a5c"/><stop offset=".4" stop-color="#946347"/><stop offset="1" stop-color="#5f3a2a"/></linearGradient>
<linearGradient id="taj-bed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d8b35"/><stop offset="1" stop-color="#2f5225"/></linearGradient>
<linearGradient id="taj-walk" x1="0" y1="684" x2="0" y2="1000" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d69064"/><stop offset=".5" stop-color="#b0573d"/><stop offset="1" stop-color="#7e3326"/></linearGradient>
<linearGradient id="taj-water" x1="0" y1="686" x2="0" y2="960" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f7c983"/><stop offset=".3" stop-color="#d58a7a"/><stop offset=".65" stop-color="#5a5a98"/><stop offset="1" stop-color="#1c3577"/></linearGradient>
<linearGradient id="taj-fadeg" x1="0" y1="686" x2="0" y2="960" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#bbb"/><stop offset="1" stop-color="#555"/></linearGradient>
<mask id="taj-fade" maskUnits="userSpaceOnUse" x="0" y="680" width="1600" height="320"><rect x="0" y="680" width="1600" height="320" fill="url(#taj-fadeg)"/></mask>
<linearGradient id="taj-cyp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d9440"/><stop offset=".35" stop-color="#3b5e26"/><stop offset="1" stop-color="#132813"/></linearGradient>
<radialGradient id="taj-leaf" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8ea64a"/><stop offset=".6" stop-color="#3d6127"/><stop offset="1" stop-color="#1b3317"/></radialGradient>
<linearGradient id="taj-lf2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#2c4a22"/><stop offset="1" stop-color="#7f9e48"/></linearGradient>
<radialGradient id="taj-pop" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#5e0f1c"/><stop offset=".35" stop-color="#b8243a"/><stop offset="1" stop-color="#ec5a4a"/></radialGradient>
<linearGradient id="taj-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d5a86" stop-opacity=".25"/><stop offset="1" stop-color="#5a4a6e" stop-opacity=".7"/></linearGradient>
<linearGradient id="taj-river" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe3a6"/><stop offset=".5" stop-color="#f6b98a"/><stop offset="1" stop-color="#c58aa0"/></linearGradient>
<radialGradient id="taj-vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#0a1230" stop-opacity="0"/><stop offset="1" stop-color="#0a1230" stop-opacity=".45"/></radialGradient>
<pattern id="taj-jali" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#8a6558"/><path d="M0,2H4M2,0V4M0,0L4,4M4,0L0,4" stroke="#f0dccb" stroke-width=".45"/></pattern>
<pattern id="taj-brick" width="14" height="9" patternUnits="userSpaceOnUse"><path d="M0,.3H14M0,4.8H14M3,.3V4.8M10,4.8V9" stroke="#9c7868" stroke-width=".45" opacity=".55" fill="none"/></pattern>
<symbol id="taj-fl" viewBox="-10 -12 20 24"><path d="M0,11C0,4 1,0 0,-4" stroke="#4d7a3a" stroke-width="1.1" fill="none"/><path d="M0,7C-6,4 -8,-1 -6,-2C-3,0 -1,3 0,7ZM0,4C6,1 8,-3 6,-4C3,-2 1,1 0,4Z" fill="#5f8f45"/><path d="M0,-3C-5,-4 -5,-10 -2,-11C-1,-8 1,-8 2,-11C5,-10 5,-4 0,-3Z" fill="#b8323f"/><circle cx="-5.5" cy="-1" r="1.3" fill="#3a5aa8"/><circle cx="5.5" cy="-4" r="1.2" fill="#d99a2b"/></symbol>
</defs>`;

/* ---------- compose ---------- */
let o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid meet" class="taj-svg" role="img" aria-label="Painting of the Taj Mahal at dusk, seen from the garden: the white marble tomb with its great dome and four minarets, the red sandstone mosque and its twin, the long reflecting pool lined with cypress trees, and flower beds of the paradise garden.">`+defs;
o+=`<rect width="1600" height="700" fill="url(#taj-sky)"/><rect width="1600" height="700" fill="url(#taj-sun)"/><rect class="taj-dusk" width="1600" height="700" fill="url(#taj-dusk)" opacity="0"/>`;
let st=['','',''];for(let i=0;i<54;i++){const y=rnd()*235;st[Math.min(2,Math.floor(y/80))]+=`M${Math.round(rnd()*1600)} ${Math.round(y)}h0`;}
o+=`<g class="taj-stars" stroke="#fff4d6" stroke-linecap="round">`+st.map((d,i)=>`<path d="${d}" stroke-width="${[2.2,1.8,1.4][i]}" opacity="${[.9,.65,.4][i]}"/>`).join('')+`</g>`;
o+=`<circle cx="1392" cy="128" r="44" fill="#fff2cc" opacity=".12"/><path d="M1400,106A24,24 0 1 0 1400,152A19,21 0 1 1 1400,106Z" fill="#fff3cf"/>`;
o+=``;
o+=`<rect width="1600" height="700" fill="url(#taj-halo)"/>`;
o+=cloud(170,190,280,.8)+cloud(1080,260,300,.75)+cloud(420,330,170,.6)+cloud(1310,420,190,.65)+cloud(-40,420,200,.6);
// the Yamuna and Mehtab Bagh glimpsed beyond the terrace
let hz='M0,664';for(let x=0;x<=1600;x+=20)hz+=`L${x},${R(626-Math.abs(Math.sin(x*.031)*10)-Math.abs(Math.sin(x*.011))*7-rnd()*4)}`;
o+=`<path d="${hz}V664Z" fill="url(#taj-haze)"/><rect x="0" y="648" width="1600" height="12" fill="url(#taj-river)" opacity=".75"/><path d="M220,653h70M1310,655h80M1240,651h40M250,657h40" stroke="#fff7e0" stroke-width="1" opacity=".7"/>`;
// birds
const birds=[[0,0,1],[30,12,.85],[58,-8,.9],[92,18,.7],[-34,22,.75],[124,4,.6],[150,24,.55]];
o+=`<g class="taj-birds" transform="translate(1110 205)">`+birds.map(([x,y,s],i)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="taj-wing" style="animation-delay:${R(-i*.37)}s" d="M-11,0Q-5,-7 0,0Q5,-7 11,0" fill="none" stroke="#2B1D14" stroke-width="1.8" stroke-linecap="round"/></g>`).join('')+`</g>`;
// the mosque (west) and its mirror, the jawab (east)
o+=`<circle cx="272" cy="612" r="30" fill="#fff3c8"/><circle cx="272" cy="612" r="52" fill="#ffe0a0" opacity=".35"/>`;
o+=`<g id="taj-mosque">${mosque()}</g><use href="#taj-mosque" transform="translate(1600 0) scale(-1 1)"/>`;
// the tomb
o+=`<g id="taj-main">`+minaret(520,600,.58,-.5)+minaret(1080,600,.58,.5)+plinth()+dome()+chhatri(662)+chhatri(938)+facade()+minaret(342,600,1,-.9)+minaret(1258,600,1,.9)+`</g>`;
// terrace of red sandstone
let tp='<path d="';for(let x=-8;x<1600;x+=40)tp+=`M${x+5},667h30v13h-30z`;tp+='" fill="none" stroke="#efcfae" stroke-width=".7" opacity=".55"/>';
o+=`<rect x="0" y="660" width="1600" height="26" fill="url(#taj-terr)"/><rect x="0" y="660" width="1600" height="3" fill="#f3dcc4"/>${tp}<rect x="0" y="684" width="1600" height="2" fill="#f0d0b4" opacity=".6"/>`;
o+=garden()+pool();
// trees, far to near
const trees=[];[6.0,5.4,4.85,4.35,3.85,3.45,2.55,2.2,1.85,1.5,1.2].forEach(Z=>{trees.push([Z,'c',-1.12],[Z,'c',1.12]);});
[[4.6,2.35],[3.6,3.3],[2.3,2.3],[1.4,3.2]].forEach(([Z,X])=>{trees.push([Z,'f',-X],[Z,'f',X]);});
trees.sort((a,b)=>b[0]-a[0]).forEach(([Z,t,X])=>{o+=t==='c'?cypress(X,Z):fruitTree(X,Z);});
// the marble edge of the central tank, al-Hawd al-Kawthar
let dia='';for(let x=332;x<1270;x+=26)dia+=`<path d="M${x},977l7,-6l7,6l-7,6z" fill="${x%52<26?'#7b1e2b':'#2B1D14'}" opacity=".75"/>`;
o+=`<path d="M300,955H1300L1360,1000H240Z" fill="url(#taj-pl)" stroke="${LN}" stroke-width=".8"/><path d="M296,953H1304V959H296Z" fill="#fffaf1"/><path d="M278,968H1322M262,988H1338" stroke="#c9a227" stroke-width="1.1" opacity=".8"/>${dia}`;
o+=plant(62,1004,1.15,0)+plant(1538,1004,1.15,1)+plant(200,1006,.7,1)+plant(1400,1006,.7,0);
o+=`<rect width="1600" height="1000" fill="url(#taj-vig)" pointer-events="none"/>`;
return o+'</svg>';
})();

/* ---------- small explanatory vignettes shown in cards ---------- */
const TAJ_ART={
dome:`<svg viewBox="0 0 320 214" role="img" aria-label="Schematic section through the dome: an outer onion shell rising high above a lower inner dome that roofs the tomb chamber."><g font-family="EB Garamond,Georgia,serif" font-size="12" fill="#2B1D14">
<path d="M30,200H290" stroke="#2B1D14" stroke-width="1"/><rect x="40" y="186" width="240" height="14" fill="#f1e0c8" stroke="#8a6a1f"/>
<path d="M70,186V118H102V96M250,186V118H218V96" fill="none" stroke="#8a6a1f" stroke-width="2"/>
<path d="M102,96C88,80 86,52 120,34C140,24 154,18 160,12C166,18 180,24 200,34C234,52 232,80 218,96" fill="#fbf3e4" stroke="#8a6a1f" stroke-width="5" stroke-linejoin="round"/>
<path d="M102,96C88,80 86,52 120,34C140,24 154,18 160,12C166,18 180,24 200,34C234,52 232,80 218,96" fill="none" stroke="#fffaf0" stroke-width="2"/>
<path d="M88,186V140Q88,100 160,98Q232,100 232,140V186" fill="#efe1cb" stroke="#7b1e2b" stroke-width="2.2"/>
<path d="M160,12V2" stroke="#C9A227" stroke-width="2.4"/><rect x="146" y="170" width="28" height="10" fill="#fffaf0" stroke="#7b1e2b"/>
<text x="160" y="60" text-anchor="middle" font-style="italic" fill="#6a5540">hidden void</text>
<text x="160" y="150" text-anchor="middle">tomb chamber</text><text x="160" y="122" text-anchor="middle" fill="#7b1e2b" font-style="italic">inner dome</text>
<text x="244" y="36" fill="#14275E" font-style="italic">outer shell</text><path d="M242,40L222,52" stroke="#14275E"/>
<path d="M300,2V200" stroke="#7b1e2b" stroke-dasharray="3 3"/><text x="304" y="104" font-size="11" fill="#7b1e2b" transform="rotate(90 304 104)" text-anchor="middle">c. 73 m to the tip</text>
<text x="8" y="14" font-size="10" fill="#6a5540">schematic, not to scale</text></g></svg>`,
pietra:`<svg viewBox="0 0 320 180" role="img" aria-label="A pietra dura flower panel: red carnelian petals, green leaves, blue lapis buds and yellow amber buds inlaid in white marble."><rect x="4" y="4" width="312" height="172" fill="#fbf6ec" stroke="#2B1D14" stroke-width="3"/><rect x="11" y="11" width="298" height="158" fill="none" stroke="#C9A227" stroke-width="1.5"/>
<path d="M160,166C160,130 158,100 160,70" stroke="#3f6e3a" stroke-width="3" fill="none"/><path d="M160,128C138,124 118,104 112,88C132,92 150,108 160,128Z" fill="#3f6e3a"/><path d="M160,128C138,124 118,104 112,88" stroke="#6f9a4a" fill="none"/><path d="M160,110C182,104 198,84 204,70C184,76 168,92 160,110Z" fill="#5f8f45"/><path d="M160,148C176,146 196,134 206,124C188,124 170,134 160,148Z" fill="#6f9a4a"/>
<path d="M160,72C140,72 128,52 134,30C144,40 150,40 152,26C156,36 164,36 168,26C170,40 176,40 186,30C192,52 180,72 160,72Z" fill="#b2283a"/><path d="M160,72C150,66 146,52 150,38C154,46 158,46 160,36C162,46 166,46 170,38C174,52 170,66 160,72Z" fill="#d9573f"/><path d="M160,70C157,62 157,54 160,48C163,54 163,62 160,70Z" fill="#f08a5a"/>
<g transform="translate(112,88)"><path d="M0,0C-6,-6 -6,-14 0,-18C6,-14 6,-6 0,0Z" fill="#2f4fa0"/><path d="M0,-2C-2,-8 -2,-12 0,-15" stroke="#7d98d8" fill="none"/></g><g transform="translate(204,70)"><path d="M0,0C-6,-6 -6,-14 0,-18C6,-14 6,-6 0,0Z" fill="#2f4fa0"/></g><circle cx="207" cy="122" r="7" fill="#d9a520"/><circle cx="207" cy="122" r="3" fill="#f3cf6a"/>
<g font-family="EB Garamond,Georgia,serif" font-size="12" font-style="italic" fill="#2B1D14"><text x="22" y="34">carnelian</text><path d="M70,32L132,42" stroke="#8a6a1f" stroke-width=".8"/><text x="22" y="118">lapis lazuli</text><path d="M80,112L104,84" stroke="#8a6a1f" stroke-width=".8"/><text x="236" y="58">jade</text><path d="M234,56L186,93" stroke="#8a6a1f" stroke-width=".8"/><text x="230" y="146">amber stone</text><path d="M232,140L214,126" stroke="#8a6a1f" stroke-width=".8"/><text x="22" y="160">set in Makrana marble</text></g></svg>`,
ceno:`<svg viewBox="0 0 320 210" role="img" aria-label="Plan of the tomb chamber: Mumtaz Mahal's cenotaph at the exact centre inside an octagonal marble screen, Shah Jahan's larger cenotaph beside it to the west."><g font-family="EB Garamond,Georgia,serif" font-size="12" fill="#2B1D14">
<path d="M124,8H196L248,60V140L196,192H124L72,140V60Z" fill="#fbf3e4" stroke="#8a6a1f" stroke-width="2"/>
<path d="M136,40H184L216,72V128L184,160H136L104,128V72Z" fill="none" stroke="#C9A227" stroke-width="3" stroke-dasharray="2 2"/>
<rect x="153" y="84" width="14" height="32" fill="#fffaf0" stroke="#7b1e2b" stroke-width="1.6"/><rect x="128" y="81" width="17" height="38" fill="#fffaf0" stroke="#14275E" stroke-width="1.6"/>
<path d="M160,100L136,100" stroke="none"/><circle cx="160" cy="100" r="2" fill="#7b1e2b"/>
<path d="M148,192V204M172,192V204" stroke="#8a6a1f"/><text x="160" y="206" text-anchor="middle" font-size="10" fill="#6a5540">entrance from the garden (south)</text>
<text x="252" y="92" fill="#7b1e2b">Mumtaz Mahal</text><text x="252" y="106" fill="#7b1e2b" font-size="11" font-style="italic">exact centre</text><path d="M250,96L170,98" stroke="#7b1e2b" stroke-width=".8"/>
<text x="4" y="62" fill="#14275E">Shah Jahan</text><text x="4" y="76" fill="#14275E" font-size="11" font-style="italic">added 1666, to the west</text><path d="M40,80L126,96" stroke="#14275E" stroke-width=".8"/>
<text x="4" y="164" font-size="11" font-style="italic" fill="#6a5540">marble jali screen</text><path d="M60,158L106,132" stroke="#8a6a1f" stroke-width=".8"/>
<path d="M296,40V14M290,22L296,12L302,22" fill="none" stroke="#2B1D14" stroke-width="1.4"/><text x="296" y="52" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="11">N</text></g></svg>`
};

/* ---------- the hotspots (ordered as a walk from the garden to the river) ---------- */
const TAJ_SPOTS=[
{id:'charbagh',x:300,y:842,r:44,h:'The paradise garden',t:"The garden in front of the tomb is a charbagh, a 'fourfold garden', the Persian ideal that Babur brought to India. Raised walkways and water channels divide it into four quarters, and each quarter into sixteen sunken flower beds. For Mughal viewers it echoed the Qur'anic paradise, watered by its four rivers. The beds were once thick with flowers and fruit trees; the open lawns visitors see today largely date from British-era remodelling in the early twentieth century."},
{id:'pool',x:800,y:872,r:44,h:'Al-Hawd al-Kawthar',t:"Down the central axis runs a long water channel. At the garden's heart, where the walkways cross, a raised marble tank is named al-Hawd al-Kawthar, the 'Tank of Abundance' promised to the Prophet in paradise. On a still evening the channel holds a second, upside-down Taj, and a line of fountains adds a shimmer of movement. Unusually, the tomb stands not in the centre of its garden, as at Humayun's tomb, but at the far end, against the open sky above the river."},
{id:'mosque',x:96,y:600,r:44,h:'The mosque and its answer',t:"West of the tomb stands a mosque of red sandstone crowned with three white marble domes; Friday prayers are still held there. To the east stands its twin, the jawab or 'answer'. It looks almost identical, but it cannot serve as a mosque: its prayer wall would face away from Mecca, and it has no mihrab. It was probably a guest house or assembly hall. It exists for symmetry: the Mughal eye wanted every element balanced, so the mosque had to be answered."},
{id:'builders',x:470,y:630,r:44,h:'Who built it',img:'taj-mahal.jpg',t:"Work began in 1632. The design is credited to Ustad Ahmad Lahauri, leading a board of architects. Some 20,000 masons, carvers, inlayers, calligraphers and labourers are said to have worked here, some from Persia and Central Asia. Makrana marble is said to have come up a 15 km earthen ramp on wagons drawn by oxen and elephants, and timber pulleys raised the blocks onto a plinth 95 m square and 6 m high. The tomb was finished by 1648 and the whole complex in 1653. The tale that Shah Jahan cut off the workers' hands is a legend."},
{id:'minarets',x:1258,y:330,r:44,h:'Four minarets',t:"Each minaret rises more than 40 m from a corner of the plinth, divided into three stages by balconies and crowned with a small domed pavilion. They were built as working minarets, with stairs inside, but here their main task is to frame the tomb like the four posts of a canopy. Look closely: they lean very slightly outward. The reason usually given is that if one ever fell, in an earthquake for instance, it would fall away from the dome rather than onto it."},
{id:'pietra',x:650,y:589,r:44,h:'Flowers of stone',art:'pietra',t:"Along the dado and across the spandrels, flowers bloom in the marble. This is pietra dura, in India called parchin kari: thin slivers of coloured stone cut to shape and set into channels carved in white Makrana marble so precisely that the joins all but vanish. Some 28 kinds of precious and semi-precious stone were used, among them jade and crystal from China, turquoise from Tibet, lapis lazuli from Afghanistan, sapphire from Sri Lanka and carnelian from Arabia."},
{id:'calligraphy',x:723,y:478,r:44,h:'Words in stone',t:"Framing the great arch are verses of the Qur'an in flowing thuluth script, black stone inlaid into white marble. They were designed by Abd al-Haq of Shiraz, whom Shah Jahan honoured with the title Amanat Khan; inside the tomb he signed himself 'the insignificant being, Amanat Khan Shirazi'. The trick is in the size: the letters grow larger as the band climbs, so that from the ground the whole inscription appears uniform. Many of the chosen passages speak of judgement and of the paradise awaiting the faithful."},
{id:'cenotaphs',x:800,y:548,r:44,h:'The two cenotaphs',art:'ceno',t:"Through the great arch lies an octagonal hall, its centre ringed by a pierced marble screen. At the exact centre is the cenotaph of Mumtaz Mahal, who died in childbirth in 1631. Beside it, to the west, is the larger cenotaph of Shah Jahan, added after his death in 1666: the only element in the whole complex that breaks the symmetry. Both are memorials. The real graves lie in a plainer crypt below, the bodies laid with their faces turned towards Mecca."},
{id:'chhatris',x:938,y:338,r:44,h:'The chhatris',t:"Four small domed kiosks, chhatris or 'umbrellas', stand around the great dome, each raised on slender columns beneath a broad, overhanging eave. They repeat the dome in miniature, step the eye up from the roofline to the drum, and fill out the corners of the silhouette. The chhatri came from older Indian, especially Rajput, building traditions, and the Mughals made it their own, from Fatehpur Sikri to Humayun's tomb. Even these little domes carry gilded finials."},
{id:'dome',x:800,y:240,r:44,h:'The onion dome',art:'dome',t:"The great white dome swells wider than the drum it sits on, a shape often called an onion or amrud (guava) dome. It is a double dome. Inside, a lower inner dome roofs the tomb chamber at a human scale, about 25 m up, while the outer shell rises far higher, the space between hidden from view. Timurid builders used the same device at Samarkand and at Humayun's tomb in Delhi. From the ground to the tip of its finial the Taj stands about 73 m tall."},
{id:'finial',x:800,y:118,r:44,h:'The finial',t:"A gilded finial about 10 m tall crowns the dome, rising from a lotus of carved marble petals. Its stacked globes end in a crescent moon with its horns turned upward, a common Islamic emblem; some visitors also read a trident in the shape of the crescent and spike. The original finial was gold. In the 18th century Jat raiders are said to have stripped away a gold shield, and in the early 19th century it was replaced by the gilded bronze copy seen today."},
{id:'yamuna',x:1340,y:640,r:44,h:'The river and the Black Taj',t:"Behind the tomb the Yamuna curves past the terrace. On the far bank lies Mehtab Bagh, the 'Moonlight Garden', aligned with the tomb. A famous legend, traced to the French traveller Tavernier who visited in 1665, says Shah Jahan planned a black marble twin for himself there. It is a legend: excavations in the 1990s found that the 'black' stones were white ones that had darkened. What they did find was a great pool that would have held a dark reflection of the white tomb, perhaps the seed of the story."}
];

/* ---------- styles (all classes prefixed taj-) ---------- */
const TAJ_CSS=`
.taj-root{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;overflow:hidden;color:#F3D98B;font:18px/1.5 "EB Garamond",Georgia,serif;background:radial-gradient(120% 90% at 50% 45%,#1F3A8A 0%,#14275E 55%,#091330 100%)}
.taj-root *{box-sizing:border-box}
.taj-bar{flex:none;position:relative;z-index:2;display:flex;align-items:center;flex-wrap:wrap;gap:8px 22px;padding:8px clamp(12px,2.4vw,28px);background:linear-gradient(#1F3A8A,#14275E);border-bottom:1.5px solid #C9A227;box-shadow:0 2px 0 #7b1e2b,0 3.5px 0 #C9A227,0 8px 18px rgba(0,0,0,.35)}
.taj-ttl{margin-right:auto;display:flex;flex-direction:column;gap:2px}
.taj-kick{font:italic 15px/1.1 "EB Garamond",Georgia,serif;color:#d9c79a}
.taj-h{margin:0;font:700 clamp(20px,2.3vw,28px)/1.1 Cinzel,Georgia,serif;color:#F3D98B;letter-spacing:.05em;text-shadow:0 1px 0 #000,0 0 14px rgba(243,217,139,.35)}
.taj-prog{display:flex;align-items:center;gap:10px;font:600 14px/1 Cinzel,Georgia,serif;letter-spacing:.05em;color:#F3D98B;white-space:nowrap}
.taj-pips{display:flex;gap:5px}
.taj-pips i{width:8px;height:8px;transform:rotate(45deg);border:1px solid #C9A227;transition:background .3s,box-shadow .3s}
.taj-pips i.taj-on{background:#F3D98B;box-shadow:0 0 6px #F3D98B}
.taj-close{font:600 15px/1 Cinzel,Georgia,serif;letter-spacing:.04em;min-height:44px;padding:0 18px;border-radius:4px;border:1.5px solid #F3D98B;background:#7b1e2b;color:#fbe9c0;cursor:pointer}
.taj-close:hover{background:#962a37}
.taj-root button:focus-visible{outline:3px solid #F3D98B;outline-offset:2px}
.taj-view{flex:1;min-height:0;display:flex;overflow:auto;overscroll-behavior:contain;padding:14px;scrollbar-width:thin;scrollbar-color:#C9A227 transparent}
.taj-frame{margin:auto;flex:none;position:relative;padding:11px;transition:transform .35s ease;border:1.5px solid #C9A227;background:#14275E url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='22'%3E%3Cpath d='M0 11c7-9 14 9 28 0' fill='none' stroke='%23C9A227' stroke-width='1.1' opacity='.75'/%3E%3Ccircle cx='7' cy='6.5' r='1.7' fill='%23F3D98B'/%3E%3Ccircle cx='21' cy='15.5' r='1.7' fill='%23F3D98B'/%3E%3C/svg%3E");box-shadow:0 0 0 3px #14275E,0 0 0 4.5px #7b1e2b,0 0 0 6px #C9A227,0 22px 60px rgba(0,0,0,.6)}
.taj-stage{position:relative;outline:1.5px solid #F3D98B;box-shadow:0 0 0 3px #7b1e2b,0 0 0 4.5px #C9A227;background:#14275E}
.taj-stage>svg{display:block;width:100%;height:100%}
.taj-spot{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent;z-index:1}
.taj-spot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 0 5px rgba(243,217,139,.9)) drop-shadow(0 2px 2px rgba(0,0,0,.55));transition:transform .25s ease}
.taj-spot b{position:relative;font:700 14px/1 Cinzel,Georgia,serif;color:#fbe9c0;pointer-events:none}
.taj-spot::before{content:"";position:absolute;inset:3px;border-radius:50%;border:2px solid #F3D98B;opacity:0;animation:taj-pulse 2.8s ease-out infinite;animation-delay:var(--d,0s);pointer-events:none}
.taj-spot:hover svg,.taj-spot:focus-visible svg,.taj-spot.taj-on svg{transform:scale(1.18)}
.taj-spot .taj-c{fill:#7b1e2b}
.taj-spot.taj-seen .taj-c{fill:#1F3A8A}
.taj-spot.taj-on .taj-c{fill:#fffaf0}.taj-spot.taj-on b{color:#7b1e2b}
.taj-spot.taj-on::before{animation-duration:1.4s}
.taj-spot:focus-visible{outline:3px solid #fffaf0;outline-offset:3px}
@keyframes taj-pulse{0%{transform:scale(.85);opacity:.9}75%,100%{transform:scale(1.9);opacity:0}}
.taj-hint{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);margin:0;padding:6px 18px;max-width:calc(100% - 32px);text-align:center;background:rgba(20,39,94,.88);border:1px solid #C9A227;border-radius:22px;font:italic 17px/1.3 "EB Garamond",Georgia,serif;color:#F3D98B;pointer-events:none;transition:opacity .6s;z-index:2}
.taj-hint.taj-gone{opacity:0}
.taj-card{position:absolute;z-index:3;top:calc(50% + 32px);transform:translateY(-50%);width:min(410px,42vw);max-height:calc(100% - 120px);display:flex;flex-direction:column;color:#2B1D14;background:linear-gradient(#f8f0dc,#F4EAD2);border:1.5px solid #C9A227;border-radius:6px;box-shadow:0 0 0 4px #14275E,0 0 0 5.5px #C9A227,0 26px 60px rgba(0,0,0,.6);animation:taj-in .35s ease-out}
.taj-card[hidden]{display:none}
.taj-card.taj-r{right:clamp(16px,3vw,44px)}.taj-card.taj-l{left:clamp(16px,3vw,44px)}
@keyframes taj-in{from{opacity:0;margin-top:14px}to{opacity:1;margin-top:0}}
@keyframes taj-up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
.taj-cbody{overflow:auto;padding:20px 24px 6px;overscroll-behavior:contain}
.taj-no{margin:0 0 6px;font:600 12px/1 Cinzel,Georgia,serif;letter-spacing:.16em;color:#7b1e2b;text-transform:uppercase}
.taj-card h3{margin:0;padding-right:36px;font:700 24px/1.15 Cinzel,Georgia,serif;color:#14275E;letter-spacing:.02em;outline:none}
.taj-rule{height:14px;margin:10px 0 14px;background:center/auto 14px no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-30 -7 60 14'%3E%3Crect x='-30' y='-7' width='60' height='14' fill='%23f6eed8'/%3E%3Cpath d='M-22 0h12M10 0h12' stroke='%23C9A227' stroke-width='1.2'/%3E%3Cpath d='M0-6L6 0L0 6L-6 0Z' fill='%237b1e2b' stroke='%23C9A227'/%3E%3Ccircle r='1.6' fill='%23F3D98B'/%3E%3C/svg%3E"),linear-gradient(#C9A227,#C9A227) center/100% 1.5px no-repeat}
.taj-card p{margin:0 0 14px;font-size:18px;line-height:1.55}
.taj-fig{margin:0 0 14px}.taj-fig img{display:block;width:100%;max-height:200px;object-fit:cover;border:1px solid #C9A227;box-shadow:0 0 0 3px #f8f0dc,0 0 0 4px #C9A227}
.taj-art{margin:0 0 14px;padding:6px;background:#fbf6ea;border:1px solid #d9c08a;border-radius:4px}.taj-art svg{display:block;width:100%;height:auto;max-height:200px}
.taj-x{position:absolute;top:8px;right:8px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;font:400 30px/1 Georgia,serif;color:#7b1e2b;cursor:pointer}
.taj-x:hover{background:rgba(123,30,43,.08)}
.taj-root .taj-x:focus-visible,.taj-root .taj-nav button:focus-visible{outline-color:#7b1e2b}
.taj-nav{display:flex;justify-content:space-between;gap:10px;padding:10px 24px 16px;border-top:1px solid rgba(201,162,39,.55)}
.taj-nav button{font:600 14px/1 Cinzel,Georgia,serif;letter-spacing:.04em;min-height:44px;padding:0 16px;border:1.5px solid #C9A227;border-radius:4px;background:#fffaf0;color:#2B1D14;cursor:pointer}
.taj-nav button:hover{background:#fff3d6}
.taj-nav .taj-next{background:#14275E;color:#F3D98B}
.taj-nav .taj-next:hover{background:#1F3A8A}
.taj-svg .taj-birds{animation:taj-drift 46s ease-in-out infinite alternate}
.taj-svg .taj-wing{transform-box:fill-box;transform-origin:50% 100%;animation:taj-flap .9s ease-in-out infinite alternate}
.taj-svg .taj-shim{animation:taj-shim 4.5s ease-in-out infinite alternate}
.taj-svg .taj-spray{transform-box:fill-box;transform-origin:50% 100%;animation:taj-spray 1.8s ease-in-out infinite alternate}
.taj-svg .taj-dusk{animation:taj-dusk 36s ease-in-out infinite alternate}
.taj-svg .taj-stars{animation:taj-tw 7s ease-in-out infinite alternate}
@keyframes taj-drift{from{transform:translate(1110px,205px)}to{transform:translate(860px,150px)}}
@keyframes taj-flap{from{transform:scaleY(1)}to{transform:scaleY(.35)}}
@keyframes taj-shim{from{opacity:.12;transform:translateX(-3px)}to{opacity:.6;transform:translateX(3px)}}
@keyframes taj-spray{from{transform:scale(1)}to{transform:scale(.8,1.25)}}
@keyframes taj-dusk{from{opacity:0}to{opacity:.4}}
@keyframes taj-tw{from{opacity:.55}to{opacity:1}}
@media (max-width:700px),(max-height:500px) and (max-width:950px){
 .taj-bar{gap:6px 12px;padding:6px 12px}.taj-kick{display:none}.taj-h{font-size:19px}
 .taj-prog{order:3;width:100%;justify-content:space-between;font-size:12.5px}
 .taj-close{font-size:13px;padding:0 12px}
 .taj-view{padding:8px}.taj-frame{padding:7px}
 .taj-card{left:0!important;right:0!important;bottom:0;top:auto;transform:none;width:auto;max-height:64%;border-radius:16px 16px 0 0;border-width:1.5px 0 0;box-shadow:0 -3px 0 #7b1e2b,0 -4.5px 0 #C9A227,0 -18px 40px rgba(0,0,0,.5);animation:taj-up .3s ease-out}
 .taj-card::before{content:"";position:absolute;top:7px;left:50%;width:44px;height:4px;margin-left:-22px;border-radius:2px;background:#C9A227;opacity:.7}
 .taj-cbody{padding:18px 18px 4px}.taj-card h3{font-size:21px}.taj-card p{font-size:17px}
 .taj-nav{padding:8px 18px calc(12px + env(safe-area-inset-bottom))}
 .taj-hint{bottom:14px;font-size:15px}
}
@media (prefers-reduced-motion:reduce){.taj-root *,.taj-root *::before{animation:none!important;transition:none!important}}
.rm .taj-root *,.rm .taj-root *::before,.rm.taj-root *,.rm.taj-root *::before{animation:none!important;transition:none!important}
`;

/* ---------- the experience ---------- */
function openTaj(container){
 if(!container)return;
 if(!document.getElementById('taj-css')&&!document.getElementById('tajcss')){const st=document.createElement('style');st.id='taj-css';st.textContent=TAJ_CSS;document.head.appendChild(st);}
 const S=TAJ_SPOTS,N=S.length,seen=new Set();let cur=-1;
 const IMG=(typeof window!=='undefined'&&window.TAJ_IMG_BASE)||'img/';
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 // eight-pointed gold rosette
 let star='';for(let i=0;i<16;i++){const a=Math.PI*i/8-Math.PI/2,r=i%2?13.5:21;star+=(i?'L':'M')+(r*Math.cos(a)).toFixed(1)+','+(r*Math.sin(a)).toFixed(1);}star+='Z';
 const ros=`<svg viewBox="-22 -22 44 44" aria-hidden="true" focusable="false"><path d="${star}" fill="#E9C25A" stroke="#7a5a18" stroke-width="1.2" stroke-linejoin="round"/><circle r="15" fill="none" stroke="#fff3c4" stroke-width=".8" opacity=".8"/><circle class="taj-c" r="11" stroke="#F3D98B" stroke-width="1.5"/></svg>`;
 const spots=S.map((s,i)=>`<button type="button" class="taj-spot" data-i="${i}" style="left:${s.x/16}%;top:${s.y/10}%;--d:${(i*.23).toFixed(2)}s" aria-label="${i+1}. ${esc(s.h)}" aria-expanded="false">${ros}<b>${i+1}</b></button>`).join('');
 container.innerHTML='';
 const root=document.createElement('div');root.className='taj-root';
 root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','taj-title');
 root.innerHTML=`<div class="taj-bar"><div class="taj-ttl"><span class="taj-kick">Agra, on the Yamuna · 1632–1653</span><h2 class="taj-h" id="taj-title">The Taj Mahal</h2></div>`+
  `<div class="taj-prog"><span class="taj-pips" aria-hidden="true">${S.map(()=>'<i></i>').join('')}</span><span class="taj-ptxt" aria-live="polite"></span></div>`+
  `<button type="button" class="taj-close">Return to the story</button></div>`+
  `<div class="taj-view"><div class="taj-frame"><div class="taj-stage">${TAJ_SVG}${spots}</div></div></div>`+
  `<p class="taj-hint">Tap a golden rosette to explore the tomb</p>`+
  `<section class="taj-card" hidden aria-labelledby="taj-ch"><button type="button" class="taj-x" aria-label="Close this card">×</button><div class="taj-cbody"></div>`+
  `<div class="taj-nav"><button type="button" class="taj-prev">‹ Previous</button><button type="button" class="taj-next">Next ›</button></div></section>`;
 container.appendChild(root);
 const $=q=>root.querySelector(q),view=$('.taj-view'),frame=$('.taj-frame'),stage=$('.taj-stage'),card=$('.taj-card'),body=$('.taj-cbody'),hint=$('.taj-hint'),ptxt=$('.taj-ptxt'),pips=[...root.querySelectorAll('.taj-pips i')],btns=[...root.querySelectorAll('.taj-spot')];
 const phone=()=>matchMedia('(max-width:700px),(max-height:500px) and (max-width:950px)').matches;
 function fit(){const cs=getComputedStyle(view),fp=parseFloat(getComputedStyle(frame).paddingLeft)*2+3;
  const aw=view.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-fp,ah=view.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-fp;
  let w=Math.min(aw,ah*1.6),h=w/1.6;
  if(w<720&&ah>h*1.25){h=Math.min(ah,640);w=h*1.6;} // phones: taller, pan sideways
  stage.style.width=Math.floor(w)+'px';stage.style.height=Math.floor(h)+'px';}
 function centreOn(x){const sw=stage.offsetWidth,vw=view.clientWidth;if(sw+40>vw){const target=frame.offsetLeft+11+sw*x/1600-vw/2;view.scrollLeft=Math.max(0,target);}}
 function prog(){ptxt.textContent=seen.size===N?`Explored all ${N} — a complete tour`:`Explored ${seen.size} of ${N}`;pips.forEach((p,i)=>p.classList.toggle('taj-on',seen.has(i)));}
 function show(i,focusCard){
  cur=i;seen.add(i);const s=S[i];hint.classList.add('taj-gone');
  btns.forEach((b,j)=>{b.classList.toggle('taj-on',j===i);b.setAttribute('aria-expanded',String(j===i));});btns[i].classList.add('taj-seen');
  body.innerHTML=`<p class="taj-no">${i+1} of ${N}</p><h3 id="taj-ch" tabindex="-1">${esc(s.h)}</h3><div class="taj-rule" aria-hidden="true"></div>`+
   (s.img?`<figure class="taj-fig"><img src="${IMG}${esc(s.img)}" alt="${esc(s.alt||('Photograph: '+s.h))}" loading="lazy" onerror="this.parentNode.remove()"></figure>`:'')+
   (s.art&&TAJ_ART[s.art]?`<div class="taj-art">${TAJ_ART[s.art]}</div>`:'')+`<p>${esc(s.t)}</p>`;
  card.classList.toggle('taj-l',s.x>=800);card.classList.toggle('taj-r',s.x<800);
  card.hidden=false;card.style.animation='none';void card.offsetWidth;card.style.animation='';body.scrollTop=0;
  $('.taj-prev').disabled=false;$('.taj-next').textContent=i===N-1?'Begin again ›':'Next ›';
  prog();frame.style.transform='';if(phone()){centreOn(s.x);requestAnimationFrame(()=>{const b=btns[i].getBoundingClientRect(),c=card.getBoundingClientRect(),v=view.getBoundingClientRect(),room=c.top-v.top;
   if(b.bottom>c.top-8||b.top<v.top){frame.style.transform=`translateY(${Math.round(v.top+room/2-(b.top+b.height/2))}px)`;}});}
  if(focusCard!==false){const h=$('#taj-ch');h&&h.focus({preventScroll:true});}}
 function hide(back){if(cur<0)return;const i=cur;cur=-1;card.hidden=true;frame.style.transform='';btns.forEach(b=>{b.classList.remove('taj-on');b.setAttribute('aria-expanded','false');});if(back)btns[i].focus({preventScroll:true});}
 btns.forEach((b,i)=>b.addEventListener('click',e=>{e.stopPropagation();cur===i?hide(true):show(i);}));
 stage.addEventListener('click',e=>{if(!e.target.closest('.taj-spot'))hide(false);});
 $('.taj-x').addEventListener('click',()=>hide(true));
 $('.taj-prev').addEventListener('click',()=>show((cur-1+N)%N));
 $('.taj-next').addEventListener('click',()=>show((cur+1)%N));
 $('.taj-close').addEventListener('click',()=>container.dispatchEvent(new CustomEvent('taj:close')));
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur>=0){e.preventDefault();e.stopPropagation();hide(true);}
  else if(cur>=0&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&card.contains(document.activeElement)){e.preventDefault();show((cur+(e.key==='ArrowRight'?1:N-1))%N);}});
 const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(fit):null;ro?ro.observe(view):addEventListener('resize',fit);
 const done=()=>{ro?ro.disconnect():removeEventListener('resize',fit);container.removeEventListener('taj:close',done);};
 container.addEventListener('taj:close',done);
 if(phone())hint.textContent='Tap a rosette · swipe to see the whole garden';
 fit();prog();centreOn(800);
 requestAnimationFrame(()=>{fit();centreOn(800);const t=$('#taj-title');t.tabIndex=-1;t.style.outline='none';t.focus({preventScroll:true});});
}
