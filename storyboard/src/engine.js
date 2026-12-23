/* ======================================================================
   The click-driven story engine.
   Each chapter is a chain of steps. One person or place glows on the map;
   tapping it unfolds the next line of the story, then the next one glows.
   ====================================================================== */
const ROMAN=n=>{const r=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [v,l] of r)while(n>=v){s+=l;n-=v}return s};
const IMG={};(typeof IMGS!=='undefined'?IMGS:[]).forEach(m=>IMG[m.file]=m);
const imgFor=(f)=>IMG[f]?`img/${f}`:'';
const castOf=id=>[...(CAST[id]||[]),...((typeof CAST_ADD!=='undefined'&&CAST_ADD[id])||[])];
/* portraits of characters, from the image manifest */
const PORTRAIT=typeof PORTRAITS!=='undefined'?PORTRAITS:{};
const credit=m=>/^CC/.test(m.license||'')?`<span class="cr">Photo: ${esc(m.artist||'Wikimedia Commons')}, ${esc(m.license)}</span>`:'';
function shamsa(cx,cy,r,n){n=n||16;const Q=(a,R)=>(cx+R*Math.cos(a)).toFixed(1)+' '+(cy+R*Math.sin(a)).toFixed(1);let star='',rays='',pet='';
 for(let i=0;i<2*n;i++)star+=(i?'L':'M')+Q(Math.PI*i/n,i%2?r*.7:r);
 for(let i=0;i<4*n;i++)rays+='M'+Q(Math.PI*i/(2*n),r*1.02)+'L'+Q(Math.PI*i/(2*n),r*(i%2?1.18:1.32));
 for(let i=0;i<n/2;i++)pet+=`<ellipse cx="${cx}" cy="${(cy-r*.3).toFixed(1)}" rx="${(r*.09).toFixed(1)}" ry="${(r*.2).toFixed(1)}" transform="rotate(${720*i/n} ${cx} ${cy})"/>`;
 return `<path d="${rays}" stroke="#e8c770" stroke-width="${(r*.03).toFixed(2)}"/><path d="${star}Z" fill="url(#goldg)" stroke="#7A5414" stroke-width="${(r*.02).toFixed(2)}"/><circle cx="${cx}" cy="${cy}" r="${(r*.58).toFixed(1)}" fill="#14275E" stroke="#E6C35C" stroke-width="${(r*.04).toFixed(2)}"/><g fill="#D2382B" stroke="#F3D98B" stroke-width="${(r*.012).toFixed(2)}">${pet}</g><circle cx="${cx}" cy="${cy}" r="${(r*.1).toFixed(1)}" fill="#F3D98B"/>`}

function rays(cx,cy,r,u){let d='';for(let i=0;i<24;i++){const a=Math.PI*i/12,r0=r*(i%2?.62:.55),r1=r*(i%2?.9:1.08);d+=`M${(cx+r0*Math.cos(a)).toFixed(1)},${(cy+r0*Math.sin(a)).toFixed(1)}L${(cx+r1*Math.cos(a)).toFixed(1)},${(cy+r1*Math.sin(a)).toFixed(1)}`}
 return `<circle cx="${cx}" cy="${cy}" r="${(r*.5).toFixed(1)}" fill="none" stroke="#c9a227" stroke-width="${(u*2).toFixed(2)}" stroke-dasharray="${(u*3).toFixed(1)} ${(u*2.5).toFixed(1)}"/><path d="${d}" stroke="#b8860b" stroke-width="${(u*2.2).toFixed(2)}" stroke-linecap="round"/>`}
/* steps for a chapter: written ones from steps.js, otherwise built from the cast and places */
function stepsOf(sc){
 if(typeof STEPS!=='undefined'&&STEPS[sc.id]&&STEPS[sc.id].length)return STEPS[sc.id];
 const out=[];castOf(sc.id).forEach(([id],k)=>out.push({on:'char:'+id,h:C[id].n,t:(sc.beats[k]||C[id].bio||'')}));
 sc.pl.slice(0,3).forEach((p,k)=>out.push({on:'place:'+p.n,h:p.n,t:sc.beats[castOf(sc.id).length+k]||sc.ost}));
 if(!out.length)out.push({on:'place:'+sc.title,at:[(sc.view[0]+sc.view[2])/2,(sc.view[1]+sc.view[3])/2],h:sc.title,t:sc.vo});
 return out}
/* where a step's target sits, and what it is */
function target(sc,st){
 const [kind,...rest]=st.on.split(':'),key=rest.join(':');
 if(kind==='char'){const c=castOf(sc.id).find(c=>c[0]===key);const at=st.at||(c?[c[1],c[2]]:[(sc.view[0]+sc.view[2])/2,(sc.view[1]+sc.view[3])/2]);return {kind,key,id:key,at,name:C[key]?C[key].n:key}}
 const p=sc.pl.find(p=>p.n===key);
 if(p)return {kind:'place',key,p,at:[p.x,p.y],name:key};
 const at=st.at||[(sc.view[0]+sc.view[2])/2,(sc.view[1]+sc.view[3])/2];
 return {kind:'place',key,p:{n:key,x:at[0],y:at[1],k:st.k||'c',a:st.a,dy:st.dy},at,name:key}}
const tkey=t=>t.kind+':'+t.key;

let turning=false,kbd=false,steps=[],done=0,narrate=false,narrT=null,idleT=null,onMap=new Set(),cardT=null;
const seen=new Set(JSON.parse(localStorage.getItem('mughal-seen')||'[]'));
function markSeen(id){seen.add(id);try{localStorage.setItem('mughal-seen',JSON.stringify([...seen]))}catch(e){}document.querySelectorAll('.dot').forEach(d=>d.classList.toggle('done',seen.has(ALL[+d.dataset.i].id)))}

/* the map layer for a chapter, before any step is opened */
/* the visible map minus the zoom buttons, the year and the pill */
function safeView(sc){const v=visView(sc),k=v[2]/(svg.clientWidth||1),ph=innerWidth<=900;return [v[0]+(ph?14:70)*k,v[1]+(ph?14:74)*k,v[2]-(ph?28:86)*k,v[3]-(ph?96:170)*k]}
/* a gold seal stamped on the chapter's last card */
function sealLast(){setTimeout(()=>{snd.sting('seal');const f=document.querySelector('#folios .folio:last-child');if(f&&!f.querySelector('.stamp'))f.insertAdjacentHTML('beforeend','<span class="stamp shamsa" aria-hidden="true"></span>')},RM?0:900)}
function baseLayer(sc){
 pops=[];
 const u=vb(sc.view)[2]/640,v=visView(sc);let s='';
 const tg=new Set(),shown=new Set();
 steps.forEach(st=>{const t=target(sc,st);tg.add(tkey(t));(st.show||[]).forEach(n=>shown.add(n))});
 if(sc.id==='summary'){
  const L=[[80.6,26.6,'1530: Babur','middle'],[80.6,21.8,'1605: Akbar','middle'],[78.2,13.6,'1707: Aurangzeb','middle'],[75.6,31.9,'1760: Delhi only','end']];
  s+=L.map(([a,b,tx,an],i)=>{const [x,y]=P(a,b);return `<g class="mk" style="animation-delay:${0.5+i*0.5}s">${label(x,y,tx,u*22,an,'font-weight="700"')}</g>`}).join('');
 }
 const sv=safeView(sc),box=[];s+=sc.rivals.map(r=>{let [x,y]=P(...r.at);const hw=r.n.length*u*19*0.38;x=Math.min(Math.max(x,sv[0]+hw),sv[0]+sv[2]-hw);y=Math.min(Math.max(y,sv[1]+20*u),sv[1]+sv[3]);
  for(let g=0;g<6&&box.some(b=>Math.abs(b[0]-x)<b[2]+hw&&Math.abs(b[1]-y)<u*34);g++)y+=u*34;box.push([x,y,hw]);
  const g=stageOf(sc),rk=g&&g.rk&&g.rk[r.n]!=null?g.rk[r.n]:null;
  return `<g class="rv${rk!=null?' rk':''}"${rk!=null?` data-rk="${rk}"`:''} style="pointer-events:none">${label(x,y,r.n.toUpperCase(),u*19,'middle','font-family="Montserrat,sans-serif" font-weight="800" fill-opacity=".85"').replace('fill="var(--ink)"','fill="#5e3a22"')}${todayLine(x,y+u*15,TODAY_R[r.n]||'',u*12,'middle')}</g>`}).join('');
 let t=0.2;
 if(!steps.some(st=>st.route))sc.routes.forEach(r=>{s+=route(r,u,t,false);t+=1.3});
 s+=sc.pl.filter(p=>!tg.has('place:'+p.n)&&!shown.has(p.n)).map((p,i)=>mark(p,u,v,0.4+i*0.25,sc)).join('');
 castOf(sc.id).forEach(([id,a,b],i)=>{if(!tg.has('char:'+id)){s+=token(id,a,b,u,0.4+i*0.3);onMap.add('char:'+id)}});
 return s}
function route(r,u,t,march){const d='M'+r.map(([a,b])=>P(a,b).map(n=>n.toFixed(1)).join(',')).join('L');const dur=1.8;
 let s=`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${u*7}" stroke-linecap="round" stroke-linejoin="round" class="rt" pathLength="1" style="--d:${dur}s;animation-delay:${t}s"/><path class="rt" pathLength="1" d="${d}" fill="none" stroke="var(--route)" stroke-width="${u*3.4}" stroke-linecap="round" stroke-linejoin="round" style="--d:${dur}s;animation-delay:${t}s" marker-end="url(#arr)"/>`;
 if(march&&!RM)s+=`<g class="art-march" opacity="0"><set attributeName="opacity" to="1" begin="indefinite" data-b="${t}"/><animateMotion dur="${dur}s" fill="freeze" begin="indefinite" data-b="${t}" path="${d}" calcMode="spline" keyTimes="0;1" keySplines=".6 0 .4 1"/><set attributeName="opacity" to="0" begin="indefinite" data-b="${t+dur+0.4}"/>${artMarcher(ART_MARCH[ALL[cur]?.id]||'cavalry',u,P(...r[r.length-1])[0]<P(...r[0])[0]?-1:1)}</g>`;
 return s}
/* what step k adds to the map */
function stepLayer(sc,k,anim){
 const st=steps[k],t=target(sc,st),u=vb(sc.view)[2]/640,v=visView(sc);let s='';
 if(!onMap.has(tkey(t))){s+=t.kind==='char'?token(t.id,t.at[0],t.at[1],u,0):mark(t.p,u,v,0,sc);onMap.add(tkey(t))}
 (st.show||[]).forEach((n,i)=>{const p=sc.pl.find(p=>p.n===n);if(p&&!onMap.has('place:'+n)){s+=mark(p,u,v,0.3+i*0.3,sc);onMap.add('place:'+n)}});
 if(st.route)s+=route(st.route,u,0.2,anim);
 return `<g class="${anim?'':'still'}" data-k="${k}">${s}</g>`}
/* the glowing target for the next step, or the chapter seal */
function driverLayer(sc){
 const u=vb(sc.view)[2]/640,v=visView(sc);
 if(done<steps.length){
  const t=target(sc,steps[done]),[x,y]=P(...t.at),r=(t.kind==='char'?u*46:u*22);
  let body='';if(!onMap.has(tkey(t)))body=t.kind==='char'?token(t.id,t.at[0],t.at[1],u,0):mark(t.p,u,v,0,sc);
  /* while a card is being read its subject holds the gold halo; the next target only pulses, so the two never get confused */
  const soft=!!selOf(sc);
  return {html:`<g class="drvin${soft?' soft':''}"><circle class="glowb" cx="${x}" cy="${y}" r="${r*(soft?1.15:1.5)}" fill="url(#glow)"/>${soft?`<circle class="halo" cx="${x}" cy="${y}" r="${r*1.12}" fill="none" stroke="#fff3c4" stroke-width="${u*2.6}" stroke-dasharray="${u*7} ${u*6}"/>`:`<g class="halo" style="opacity:.9">${t.kind==='char'?shamsa(x,y,r*1.08,12):rays(x,y,r*1.3,u)}</g>`}<circle class="pulse" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ffe9a3" stroke-width="${u*4}"/></g><g class="drvbody">${body}</g><circle class="drvhit" data-drv="1" cx="${x}" cy="${y}" r="${Math.max(r*1.15,u*30)}" fill="transparent" role="button" tabindex="0" aria-label="Unfold the story: ${esc(t.name)}"/>`,x,y,r,t}}
 return {html:'',t:null}}
/* the person or place the last opened card is about, if it is not also the next target */
function selOf(sc){
 if(!done||cur===0)return null;const t=target(sc,steps[done-1]);
 if(done<steps.length&&tkey(target(sc,steps[done]))===tkey(t))return null;
 const u=vb(sc.view)[2]/640,[x,y]=P(...t.at);return {t,x,y,r:t.kind==='char'?u*46:u*22,u}}
function selLayer(sc){const S=selOf(sc);if(!S)return '';const {t,x,y,r,u}=S;
 return `<g class="selin"><circle cx="${x}" cy="${y}" r="${r*1.7}" fill="url(#glow)"/><g class="halo slow">${t.kind==='char'?shamsa(x,y,r*1.08,12):rays(x,y,r*1.3,u)}</g><circle cx="${x}" cy="${y}" r="${r*(t.kind==='char'?.9:.75)}" fill="none" stroke="#E6C35C" stroke-width="${u*3.2}"/></g>`}
function setSpot(x,y,r){const sp=$('spot'),R=cam[2]*2.2;sp.setAttribute('cx',x);sp.setAttribute('cy',y);sp.setAttribute('r',R);
 const a=Math.min(.5,(r*1.25)/R),b=Math.min(.8,(r*3.2)/R);$('sp1').setAttribute('offset',a.toFixed(3));$('sp2').setAttribute('offset',b.toFixed(3));sp.style.opacity=1}
const hideSpot=()=>{$('spot').style.opacity=0};

function paintDriver(){
 const sc=ALL[cur];const D=driverLayer(sc);$('drv').innerHTML=D.html;$('sel').innerHTML=selLayer(sc);
 if(cur>0&&D.t){
  /* keep the glowing target in sight: pan to it if it sits outside the visible map */
  const r=svg.getBoundingClientRect(),s=scaleNow(),vw=r.width*s,vh=r.height*s,cx=cam[0]+cam[2]/2,cy=cam[1]+cam[3]/2,m=D.r*1.4;
  const S=selOf(sc),inV=(x,y,c)=>x>=c[0]-vw/2+m&&x<=c[0]+vw/2-m&&y>=c[1]-vh/2+m&&y<=c[1]+vh/2-m*1.6;
  const L=S||D,spot=()=>setTimeout(()=>{if(ALL[cur]===sc)setSpot(L.x,L.y,L.r)},RM?0:500);
  if(!inV(D.x,D.y,[cx,cy])){
   /* bring the next target into view, keeping the subject just read on screen when both fit */
   let c=[D.x,D.y];if(S){const mid=[(S.x+D.x)/2,(S.y+D.y)/2];if(inV(S.x,S.y,mid)&&inV(D.x,D.y,mid))c=mid}
   fly([cam[0]+(c[0]-cx),cam[1]+(c[1]-cy),cam[2],cam[3]],900,null,spot)}else spot()}
 hint(D.t);idle();
 turning=false;
 if(kbd){const d=document.querySelector('#drv [data-drv]');(d||$('hint')).focus({preventScroll:true})}
 if(narrate){const ms=done?Math.min(26000,3500+String(steps[done-1].t).length*42):3500;narrWait(ms)}
 }
function hint(t){
 const h=$('hint'),sc=ALL[cur];h.hidden=false;h.classList.toggle('fin',!t&&cur>0);
 if(cur===0){h.innerHTML=`<span class="ic"><svg viewBox="-2 -6 104 110"><use href="#c-babybabur"/></svg></span><span><span class="go">Begin</span>Tap <b>baby Babur</b> to open the chronicle</span>`;return}
 if(!t){const nx=ALL[cur+1];h.innerHTML=`<span class="shamsa" style="width:46px;height:46px"></span><span><span class="go">Chapter complete</span>${nx?`Turn the page: <b>${esc(nx.title)}</b>`:'<b>The end</b> · return to the beginning'}</span>`;return}
 h.innerHTML=`${t.kind==='char'?`<span class="ic"><svg viewBox="-2 -6 104 110"><use href="#c-${t.id}"/></svg></span>`:`<span class="ic pl">${t.p.k==='b'?'⚔':t.p.k==='k'?'♛':t.p.k==='t'?'⌂':'◉'}</span>`}<span><span class="go">${done?'Next':'Begin the chapter'}</span>Tap <b>${esc(t.name)}</b> on the map</span>`}
function idle(){clearTimeout(idleT);idleT=setTimeout(()=>{const h=$('hint');if(!h.hidden){h.animate&&h.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:700,iterations:2})}},9000)}

/* the chronicle panel for a chapter */
function folio(sc,k,isNew){const st=steps[k];const im=st.img&&IMG[st.img];
 return `<article class="folio${isNew?' new':''}" data-k="${k}"><div class="fh"><span class="fn">${k+1}</span><h4>${esc(st.h||'')}</h4></div>${(()=>{const t=target(sc,st);const m=t.kind==='place'&&todayOf(t.key);return m?`<p class="today">Today: ${esc(m)}</p>`:''})()}${im?miniFig(im):''}<p>${esc(st.t)}</p>${st.battle&&typeof openBattle==='function'?`<button class="tajbtn btbtn" data-battle="${esc(st.battle)}"><span class="shamsa" aria-hidden="true"></span><span><b>Watch the battle unfold</b><small>Phase by phase, from above</small></span></button>`:''}${st.taj&&typeof openTaj==='function'?`<button class="tajbtn" data-taj="1"><span class="shamsa" aria-hidden="true"></span><span><b>Enter the Taj Mahal</b><small>Explore the monument, up close</small></span></button>`:''}${st.side&&SIDEX(st.side)?`<button class="sidebtn" data-side="${esc(st.side)}">✦ Side story: ${esc(SIDEX(st.side).h)}</button>`:''}</article>`}
const SIDEX=id=>typeof SIDE!=='undefined'?SIDE[id]:null;
const miniFig=(m,cls)=>`<button class="mini ${cls||''}" data-img="${esc(m.file)}" aria-label="View painting: ${esc(m.title)}"><span class="fr"><img src="img/${esc(m.file)}" alt="${esc(m.title)}" loading="lazy"></span><span class="cc">${esc(m.caption||m.title)}${credit(m)}</span></button>`;
function panel(sc,i){
 const p=$('pin'),cast=castOf(sc.id).map(c=>c[0]);
 const gal=(typeof IMGS!=='undefined'?IMGS:[]).filter(m=>(m.scenes||[]).includes(sc.id));
 p.innerHTML=`<div class="chap"><div class="cn">${i?`Chapter ${ROMAN(i)} of ${ROMAN(NS)}`:'The opening'}</div><h2>${esc(sc.title)}</h2><div class="meta">${esc(sc.yr)} · ${esc(sc.ruler)}</div><div class="orn"></div></div>
 <p class="vo">${esc(sc.vo)}</p>
 ${i?`<div class="pips" id="pips" aria-hidden="true">${steps.map((_,k)=>`<i></i>`).join('')}</div>`:''}
 <div id="folios"></div>
 <div id="nextbox"></div>
 ${sc.polities?`<h3>Powers on the map</h3><div class="chips">${sc.polities.map(k=>`<button class="chip" data-pol="${k}" style="--c:${POL1483[k].c}">${esc(polName(k))}</button>`).join('')}</div>`:''}
 ${i===0?`<p class="dir" style="margin-top:14px">This is the world Babur was born into. The Safavids, often shown on maps of this period, only came to power in Persia in 1501. Tap any land to learn who ruled it.</p><button class="start" id="go">Open the chronicle ›</button>`:''}
 ${sc.id==='summary'?`<h3>The six great Mughals</h3><div class="cast six">${EMPERORS.map(id=>`<button data-c="${id}"><svg viewBox="-2 -6 104 110" aria-hidden="true"><use href="#c-${id}"/></svg><b>${esc(id==='shahjahan'?'Shah Jahan':C[id].n.split(' ')[0])}</b><span>${esc(C[id].d)}</span></button>`).join('')}</div>`:''}
 ${gal.length?`<h3>Paintings of this chapter</h3><div class="gal">${gal.map(m=>`<button data-img="${esc(m.file)}" aria-label="${esc(m.title)}"><img src="img/${esc(m.file)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}
 ${i?`<details class="more"><summary>About this chapter</summary>
 ${cast.length?`<h3>People</h3><div class="cast">${cast.map(id=>castBtn(id)).join('')}</div>`:''}
 ${sc.beats.length?`<h3>In short</h3><ol>${sc.beats.map(b=>`<li>${esc(b)}</li>`).join('')}</ol>`:''}
 ${sc.ppl.length?`<h3>Also in the story</h3><p class="dir">${sc.ppl.map(esc).join(' · ')}</p>`:''}
 <p class="dir">Source video: ${esc(sc.ref)}. Green is Mughal land at this moment; the dashed green line is the border one chapter earlier. ✕ marks a battle, a gold crown a capital, a white dome a tomb or shrine. Borders are drawn by hand to show the general shape.</p></details>`:''}
 ${i===NS?`<details class="more"><summary>Picture credits</summary><p class="dir">Paintings and photographs are public-domain or openly licensed works from Wikimedia Commons. Tap any picture for its full source.</p><ul class="credits">${IMGS.map(m=>`<li><button class="lnk" data-img="${esc(m.file)}">${esc(m.title)}</button>: ${[m.artist,m.date,m.license].filter(Boolean).map(esc).join(', ')}${m.url?` · <a href="${esc(m.url)}" target="_blank" rel="noopener">source</a>`:''}</li>`).join('')}</ul></details>`:''}`;
 if(i===0)$('go').onclick=openScroll;
}
function castBtn(id){return `<button data-c="${id}"><svg viewBox="-2 -6 104 110" aria-hidden="true"><use href="#c-${id}"/></svg><div><b>${esc(C[id].n)}</b><span>${esc(C[id].d)} · ${esc(C[id].role)}</span></div></button>`}
function paintPanelSteps(newK){
 const f=$('folios');if(!f)return;
 f.innerHTML=steps.slice(0,done).map((_,k)=>folio(ALL[cur],k,k===newK)).join('');
 f.querySelectorAll('.folio').forEach((el,k)=>el.classList.toggle('dim',k<done-1));
 const pp=document.querySelectorAll('#pips i');pp.forEach((el,k)=>{el.classList.toggle('on',k<done);el.classList.toggle('now',k===done-1)});
 const sc=ALL[cur],nb=$('nextbox');
 if(done<steps.length){const t=target(sc,steps[done]);nb.innerHTML=`<button class="next" id="nextbtn"><span class="gl">✦</span><span>${done?'Next':'To begin'}, tap <b>${esc(t.name)}</b> on the map <span class="ph">or here</span></span></button>`}
 else nb.innerHTML=ALL[cur+1]?`<button class="turn" id="turnbtn"><span class="k">Turn the page ›</span><b>${esc(ALL[cur+1].title)}</b></button>`:`<button class="turn" id="turnbtn"><span class="k">The end</span><b>Return to the beginning</b></button>`;
 const nbtn=$('nextbtn')||$('turnbtn');if(nbtn)nbtn.onclick=()=>advance();
 if(newK!=null){const el=f.querySelector(`[data-k="${newK}"]`);if(el){const pn=$('panel');if(getComputedStyle(pn).overflowY==='auto')pn.scrollTo({top:el.offsetTop-80,behavior:RM?'auto':'smooth'})}}
 /* the newest line also shows over the map on phones */
 const cap=$('cap');if(done&&cur>0){const st=steps[done-1];cap.innerHTML=`<h4>${esc(st.h||'')}</h4>${esc(st.t)}`;if(newK!=null&&innerWidth<=900){const r=$('stage').getBoundingClientRect();if(r.top<0||r.top>innerHeight*.4)scrollTo({top:scrollY+r.top-70,behavior:RM?'auto':'smooth'})}if(newK!=null){cap.classList.remove('new');void cap.offsetWidth;cap.classList.add('new')}}else cap.innerHTML='';
}

/* open the next step (or turn the page) */
function advance(){
 if(turning)return;
 hidePop();clearTimeout(narrT);
 if(cur===0){openScroll();return}
 if(done>=steps.length){if(cur<ALL.length-1)go(cur+1);else{setNarrate(false);go(1)}return}
 const sc=ALL[cur],k=done,st=steps[k];done++;
 hideSpot();
 $('drv').innerHTML='';$('sel').innerHTML='';
 $('stp').insertAdjacentHTML('beforeend',stepLayer(sc,k,true));
 $('stp').querySelectorAll(`[data-k="${k}"] [data-b]`).forEach(a=>{const b=+a.dataset.b;setTimeout(()=>{try{a.beginElement()}catch(e){}},b*1000)});
 paintPanelSteps(k);
 $('live').textContent=(st.h?st.h+'. ':'')+st.t;
 yearTo(sc);stageStep(sc,k);
 snd.say(sc.id+'-'+k);snd.sting('reveal');
 const after=()=>{if(ALL[cur]===sc&&done===k+1)paintDriver()};
 const nv=done===steps.length?(Math.abs(vb(sc.view)[2]-cam[2])>4||Math.abs(vb(sc.view)[0]-cam[0])>4?sc.view:null):nextView(sc);
 if(done===steps.length)sealLast();
 if(nv){fly(vb(nv),1300,null,()=>setTimeout(after,st.route?1400:500))}else setTimeout(after,st.route?2000:900);
 snap();
}
/* the camera: a step may move it; otherwise keep the target of the next step in sight */
function nextView(sc){
 let v=null;for(let k=0;k<done;k++)if(steps[k].view)v=steps[k].view;
 const want=v||sc.view;
 if(done<steps.length){const t=target(sc,steps[done]);const [x,y]=P(...t.at),w=vb(want);if(!inView(x,y,w)){/* widen just enough */return null}}
 const cv=vb(want);if(Math.abs(cv[0]-cam[0])+Math.abs(cv[1]-cam[1])+Math.abs(cv[2]-cam[2])<2)return null;
 return v?want:null}
const inView=(x,y,w)=>x>w[0]&&x<w[0]+w[2]&&y>w[1]&&y<w[1]+w[3];
function yearTo(sc){const ya=yearOf(sc),yb=+sc.yr.slice(-4);let y=null;
 const hi=Math.max(ya,yb||ya)+1;for(let k=done-1;k>=0&&y==null;k--){if(steps[k].y){y=steps[k].y;break}const m=(String(steps[k].t).match(/\b1[4-8]\d\d\b/g)||[]).map(Number).find(n=>n>=ya&&n<=hi);if(m)y=m}
 if(y==null)y=yb>ya?Math.round(ya+(yb-ya)*done/steps.length):ya;
 if(done>1){const pv=+$('year').textContent;if(pv>=ya&&pv<=hi&&y<pv)y=pv}$('year').textContent=y;$('head').style.left=pc(Math.min(Y1,y))+'%'}
/* step back */
/* the map changes with the story: a chapter opens on the old border; the turning-point step redraws it */
const STAGE={kabul:{from:'kabul',at:4},panipat:{from:'kabul22',at:3},khanwa:{from:'e1526',at:2},humayun:{from:'e1530',at:4,rivalAt:2},
 sur:{from:'kabul',at:5},akbar1:{from:'e1556',at:6},akbar2:{from:'e1568',at:3},jahangir:{from:'e1605',at:3},shahjahan:{from:'e1627',at:5},
 deccan:{from:'e1658',at:1},decline:{from:'e1707',at:1,rivalAt:2,rk:{'Maratha Confederacy':2,'Durrani Empire':6,'Bengal under the EIC':5,'Hyderabad (Nizam)':1,'Awadh':1}}};
const stageOf=sc=>STAGE[sc.id]&&R[STAGE[sc.id].from]?STAGE[sc.id]:null;
/* border key and whether the rival shows, after n steps */
function stageAt(sc,n){const g=stageOf(sc);return{emp:g&&n<=g.at?g.from:sc.emp[0],rival:!(g&&g.rivalAt!=null&&n<=g.rivalAt)}}
function stageReveal(sc,n){const g=stageOf(sc);document.querySelectorAll('#lay [data-rk]').forEach(e=>e.classList.toggle('rkon',+e.dataset.rk<n))}
function stageStep(sc,k){const g=stageOf(sc);if(!g)return;const u=vb(sc.view)[2]/640;
 if(k===g.at){sc._k=sc.emp[0];setTimeout(()=>{if(ALL[cur]===sc)$('elab').innerHTML=empLabel(sc,u)},1500);const fs=shape.map(p=>p.slice()),ts=R[sc.emp[0]];const t0=performance.now(),D=RM?1:1800,sid=ALL[cur];(function f(now){if(ALL[cur]!==sid)return;let x=Math.min(1,(now-t0)/D);x=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;shape=fs.map((p,j)=>[p[0]+(ts[j][0]-p[0])*x,p[1]+(ts[j][1]-p[1])*x]);setEmp(shape,u);if(x<1)requestAnimationFrame(f)})(t0);
  const gh=$('ghost');gh.setAttribute('d',dOf(R[g.from]));gh.style.opacity=.9}
 if(g.rivalAt!=null&&k===g.rivalAt&&sc.rival)$('rival').style.opacity=1;
 stageReveal(sc,k+1)}
function retreat(){if(turning)return;hidePop();
 if(cur===0)return;
 if(done===0){go(cur-1,false,cur>1);return}
 done--;rebuildSteps();paintPanelSteps(null);paintDriver();yearTo(ALL[cur]);
 {const sc=ALL[cur],s=stageAt(sc,done),u=vb(sc.view)[2]/640;if(stageOf(sc)){sc._k=s.emp;$('elab').innerHTML=empLabel(sc,u);shape=R[s.emp].map(p=>p.slice());setEmp(shape,u);if(sc.rival)$('rival').style.opacity=s.rival?1:0;stageReveal(sc,done)}}
 let v=null;for(let k=0;k<done;k++)if(steps[k].view)v=steps[k].view;fly(vb(v||ALL[cur].view),900);snap()}
function fastForward(){const sc=ALL[cur];$('stp').insertAdjacentHTML('beforeend',stepLayer(sc,done,false));done++}
function rebuildSteps(){const sc=ALL[cur];onMap=new Set();$('lay').innerHTML=`<g class="still">${baseLayer(sc)}</g>`;$('stp').innerHTML='';const n=done;done=0;while(done<n)fastForward()}

/* the chapter title card */
function chapterCard(sc,i){const c=$('chapcard');clearTimeout(cardT);
 c.innerHTML=`<div class="cn">Chapter ${ROMAN(i)}</div><h2>${esc(sc.title)}</h2><div class="cy">${esc(sc.yr)}</div><div class="orn"></div>`;
 c.classList.add('on');cardT=setTimeout(()=>c.classList.remove('on'),RM?4000:6000)}

/* ---------- popups ---------- */
function showPop(o,x,y){
 let h='';
 if(o.t==='char'){const c=C[o.id],pf=PORTRAIT[o.id]&&IMG[PORTRAIT[o.id]];h=`<div class="pf"><svg viewBox="-2 -6 104 110" aria-hidden="true"><use href="#c-${o.id}"/></svg><div><h4>${esc(c.n)}</h4><div class="k">${esc(c.d)} · ${esc(c.role)}</div></div></div><p style="margin:8px 0 0">${esc(c.bio)}</p>${pf?`<button class="pimg" data-img="${esc(pf.file)}" aria-label="View portrait"><img src="img/${esc(pf.file)}" alt="${esc(pf.title)}"></button>`:''}`}
 else if(o.t==='place'){const st=steps.find(s=>s.on==='place:'+o.p.n);h=`<h4>${esc(o.p.n)}</h4><div class="k">${KIND[o.p.k]||'Place'} · ${esc(o.sc.title)}</div>${todayOf(o.p.n)?`<div class="k">Today: ${esc(todayOf(o.p.n))}</div>`:''}<p style="margin:4px 0 0">${esc(st?st.t:(o.sc.beats.find(b=>o.p.n.split(/[,:(]/)[0].trim().split(' ').some(w=>w.length>3&&b.includes(w)))||o.sc.ost))}</p>`}
 else if(o.t==='emp'){h=`<h4>The Mughal Empire</h4><div class="k">${esc(o.sc.yr)} · ruled by ${esc(o.sc.ruler)}</div><p style="margin:4px 0 0">${esc(o.sc.ost)}</p>`}
 else if(o.t==='pol'){const q=POL1483[o.k];h=`<h4>${esc(polName(o.k))}</h4><div class="k">In 1483${TODAY_R[o.k]?` · today ${esc(TODAY_R[o.k])}`:''}</div><p style="margin:4px 0 0">${esc(q.d)}</p>`}
 else if(o.t==='rival'){h=`<h4>${esc(RIVN[o.k])}</h4><div class="k">Rival power · ${esc(o.sc.yr)}</div>`}
 $('popc').innerHTML=h;const pp=$('pop'),st=$('stage');pp.hidden=false;
 const W=pp.offsetWidth,H=pp.offsetHeight;pp.style.left=Math.max(12,Math.min(st.clientWidth-W-12,x-W/2))+'px';pp.style.top=Math.max(12,Math.min(st.clientHeight-H-12,y+16))+'px';
}
const hidePop=()=>{$('pop').hidden=true};
$('popx').onclick=hidePop;

/* ---------- lightbox and side stories ---------- */
function openImg(f){const m=IMG[f];if(!m)return;$('lbimg').src='img/'+f;$('lbimg').alt=m.title;
 $('lbcap').innerHTML=`<b>${esc(m.title)}</b>${m.caption?`<div>${esc(m.caption)}</div>`:''}<small>${[m.artist,m.date,m.source].filter(Boolean).map(esc).join(' · ')}${m.license?` · ${esc(m.license)}`:''}${m.url?` · <a href="${esc(m.url)}" target="_blank" rel="noopener">source</a>`:''}</small>`;
 $('lb').hidden=false;$('lbx').focus({preventScroll:true})}
const closeImg=()=>{$('lb').hidden=true};
$('lbx').onclick=closeImg;$('lb').addEventListener('click',e=>{if(e.target.id==='lb')closeImg()});
function openSide(id){const s=SIDEX(id);if(!s)return;hidePop();const im=s.img&&IMG[s.img];
 $('sidein').innerHTML=`<div class="kick">A side story</div><h2 id="sideh">${esc(s.h)}</h2>${im?miniFig(im):''}${String(s.t).split(/\n\n+/).map((p,i)=>`<p${i?'':' class="drop"'}>${esc(p)}</p>`).join('')}${s.q?`<blockquote>“${esc(s.q)}”${s.qs?`<cite>${esc(s.qs)}</cite>`:''}</blockquote>`:''}<button class="begin" id="sideclose">Return to the story ›</button>`;
 const w=$('sidew');w.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('open')));$('sideclose').onclick=closeSide;snd.say('side-'+id);setTimeout(()=>$('sideclose').focus({preventScroll:true}),RM?0:1000)}
function closeSide(){snd.hush();const w=$('sidew');w.classList.remove('open');setTimeout(()=>{w.hidden=true},RM?0:700)}
$('sidew').addEventListener('click',e=>{if(e.target.id==='sidew')closeSide()});
/* one click handler for the panel, the popups and the scrolls */
document.addEventListener('click',e=>{
 const im=e.target.closest('[data-img]');if(im){e.preventDefault();openImg(im.dataset.img);return}
 const sd=e.target.closest('[data-side]');if(sd){openSide(sd.dataset.side);return}
 const tj=e.target.closest('[data-taj]');if(tj){openTajOverlay();return}
 const bt=e.target.closest('[data-battle]');if(bt){openBattleOverlay(bt.dataset.battle);return}
 const ch=e.target.closest('.panel [data-c]');if(ch){const st=$('stage');showPop({t:'char',id:ch.dataset.c},st.clientWidth/2,st.clientHeight*0.25);return}
 const pl=e.target.closest('.panel .chip');if(pl){const st=$('stage');showPop({t:'pol',k:pl.dataset.pol},st.clientWidth/2,st.clientHeight*0.3)}});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('lb').hidden)return closeImg();if(!$('sidew').hidden)return closeSide();hidePop();if(!$('scrollw').hidden)closeScroll()}});

/* ---------- the Taj Mahal, up close (taj.js) ---------- */
function openTajOverlay(){if(typeof openTaj!=='function')return;hidePop();snd.hush();setNarrate(false);
 const w=$('tajw');if(!$('tajcss')&&typeof TAJ_CSS!=='undefined'){const s=document.createElement('style');s.id='tajcss';s.textContent=TAJ_CSS;document.head.appendChild(s)}
 w.innerHTML='';w.classList.toggle('rm',RM);w.hidden=false;try{openTaj(w)}catch(err){w.hidden=true;return}
 snd.mood('architecture');w.addEventListener('taj:close',closeTajOverlay,{once:true})}
function closeTajOverlay(){const w=$('tajw');w.hidden=true;w.innerHTML='';snd.mood(ALL[cur].id);const b=document.querySelector('[data-taj]');b&&b.focus({preventScroll:true})}

/* ---------- battle dioramas (battle.js) ---------- */
function openBattleOverlay(id){if(typeof openBattle!=='function')return;hidePop();snd.hush();setNarrate(false);
 const w=$('tajw');if(!$('btcss')&&typeof BATTLE_CSS!=='undefined'){const s=document.createElement('style');s.id='btcss';s.textContent=BATTLE_CSS;document.head.appendChild(s)}
 w.innerHTML='';w.classList.toggle('rm',RM);w.hidden=false;try{openBattle(w,id)}catch(err){w.hidden=true;return}
 snd.mood('panipat');w.addEventListener('battle:close',()=>{w.hidden=true;w.innerHTML='';snd.mood(ALL[cur].id);const b=document.querySelector('[data-battle]');b&&b.focus({preventScroll:true})},{once:true})}
