/* ---------- timeline ---------- */
const Y0=1483,Y1=1761,pc=y=>(y-Y0)/(Y1-Y0)*100;
const REIGN=[[1483,1526,'#a99a7a'],[1526,1530,'#5fb53a'],[1530,1540,'#86cf4f'],[1540,1555,'#e8553a'],[1555,1556,'#86cf4f'],[1556,1605,'#5fb53a'],[1605,1627,'#86cf4f'],[1628,1658,'#5fb53a'],[1658,1707,'#86cf4f'],[1707,1761,'#a99a7a']];
const LEFT=[];ALL.slice(1).forEach((s,i)=>{let l=pc(yearOf(s));if(i&&l<LEFT[i-1]+1.8)l=LEFT[i-1]+1.8;LEFT.push(+l.toFixed(2))});
$('track').innerHTML=REIGN.map(([a,b,c])=>`<div class="reign" style="left:${pc(a)}%;width:${pc(b)-pc(a)}%;background:${c}"></div>`).join('')
 +[1500,1550,1600,1650,1700,1750].map(y=>`<span class="ax" style="left:${pc(y)}%">${y}</span>`).join('')
 +`<div class="head" id="head"></div>`
 +ALL.slice(1).map((s,i)=>`<button class="dot" data-i="${i+1}" style="left:${LEFT[i]}%" aria-label="Chapter ${i+1}: ${esc(s.title)}, ${esc(s.yr)}" title="${ROMAN(i+1)}. ${esc(s.title)} (${esc(s.yr)})"></button>`).join('');
$('track').addEventListener('click',e=>{const b=e.target.closest('.dot');if(b){setNarrate(false);began=true;$('clouds').hidden=true;go(+b.dataset.i)}});

/* ---------- camera, pan and zoom ---------- */
const svg=$('map');
let cam=vb(world.view),busy=false;
let zsNow=1;
/* labels and faces keep roughly the same size on screen when a step zooms in */
const setVB=v=>{svg.setAttribute('viewBox',v.map(n=>n.toFixed(1)).join(' '));
 try{const sc=ALL[Math.max(cur,0)];if(!sc)return;const z=Math.max(.5,Math.min(1,v[2]/vb(sc.view)[2]));
 if(Math.abs(z-zsNow)>.03||(z===1&&zsNow!==1)){zsNow=z;svg.style.setProperty('--zs',z.toFixed(3));svg.classList.toggle('zoomed',z<.78)}}catch(e){}};
/* Speed: the illustrated base map (coasts, hundreds of mountains) is costly to redraw every frame.
   Once, after load, it is painted into one picture; while the camera moves the picture stands in for it. */
function bakeBase(){try{
 const [x0,y0]=P(15.6,47.9),[x1,y1]=P(104.5,2.6),pad=16,bx=x0-pad,by=y0-pad,bw=x1-x0+pad*2,bh=y1-y0+pad*2;
 const W=Math.min(4800,Math.round(bw*3)),H=Math.round(W*bh/bw);
 const cs=getComputedStyle(document.documentElement);
 const fix=s=>s.replace(/var\((--[\w-]+)\)/g,(m,k)=>cs.getPropertyValue(k).trim()||m);
 const defs=svg.querySelector('defs').outerHTML,base=$('base').outerHTML;
 const src=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="${bx} ${by} ${bw} ${bh}">${fix(defs)}${fix(base).replace(/ id="base"/,'')}</svg>`;
 const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(im,0,0,W,H);
  const url=c.toDataURL('image/jpeg',.86);const e=document.createElementNS('http://www.w3.org/2000/svg','image');
  e.id='baseimg';e.setAttribute('href',url);e.setAttribute('x',bx);e.setAttribute('y',by);e.setAttribute('width',bw);e.setAttribute('height',bh);e.setAttribute('preserveAspectRatio','none');
  $('base').after(e);svg.classList.add('baked')}catch(err){}};
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src)}catch(err){}}
setTimeout(()=>(window.requestIdleCallback||setTimeout)(bakeBase),1200);
function scaleNow(){const r=svg.getBoundingClientRect();return Math.max(cam[2]/r.width,cam[3]/r.height)}
function zoomAt(f,px,py){const r=svg.getBoundingClientRect(),s=scaleNow();
 const nw=Math.min(1400,Math.max(60,cam[2]*f)),k=nw/cam[2];
 const cx=cam[0]+cam[2]/2+(px-r.width/2)*s,cy=cam[1]+cam[3]/2+(py-r.height/2)*s;
 cam=[cx-(cx-cam[0])*k,cy-(cy-cam[1])*k,cam[2]*k,cam[3]*k];setVB(cam)}
const ptr=new Map();let moved=0,pinch=0;
const stage=$('stage');
stage.addEventListener('pointerdown',e=>{if(e.target.closest('.pop,.zoom,.hint,.cap'))return;ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(ptr.size===2){const [a,b]=[...ptr.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
stage.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId)||busy)return;const [ox,oy]=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size===1){const dx=e.clientX-ox,dy=e.clientY-oy;moved+=Math.abs(dx)+Math.abs(dy);if(moved>6){stage.classList.add('drag');const s=scaleNow();cam[0]-=dx*s;cam[1]-=dy*s;setVB(cam)}}
 else if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=svg.getBoundingClientRect();if(pinch){zoomAt(pinch/d,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);moved=99}pinch=d}});
const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch=0;if(!ptr.size)stage.classList.remove('drag')};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
stage.addEventListener('wheel',e=>{if(busy)return;e.preventDefault();const r=svg.getBoundingClientRect();zoomAt(e.deltaY>0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top)},{passive:false});
$('zin').onclick=()=>{const r=svg.getBoundingClientRect();zoomAt(1/1.35,r.width/2,r.height/2)};
$('zout').onclick=()=>{const r=svg.getBoundingClientRect();zoomAt(1.35,r.width/2,r.height/2)};
$('zre').onclick=()=>{hidePop();let v=null;for(let k=0;k<done;k++)if(steps[k].view)v=steps[k].view;fly(vb(v||ALL[cur].view),700)};
function fly(to,ms,each,done){const from=cam.slice(),dist=Math.hypot(from[0]-to[0],from[1]-to[1])+Math.abs(from[2]-to[2]);busy=true;if(ms>0)svg.classList.add('flying');
 tween(ms,t=>{cam=from.map((a,k)=>a+(to[k]-a)*t);const z=1+0.16*Math.sin(Math.PI*t)*(dist>200?1:0.3),cw=cam[2]*z,ch=cam[3]*z;
  setVB([cam[0]+(cam[2]-cw)/2,cam[1]+(cam[3]-ch)/2,cw,ch]);each&&each(t)},()=>{busy=false;svg.classList.remove('flying');setVB(cam);done&&done()})}

/* taps on the map */
svg.addEventListener('click',e=>{if(moved>6)return;const r=stage.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(e.target.closest('[data-drv]')){advance();return}
 const g=e.target.closest('[data-pop]');if(g){const o=pops[+g.dataset.pop];
  /* tapping the glowing person or place itself, even on its token */
  if(done<steps.length&&cur>=0){const t=target(ALL[cur],steps[done]);if((o.t==='char'&&t.kind==='char'&&o.id===t.id)||(o.t==='place'&&t.kind==='place'&&o.p.n===t.key)){advance();return}}
  if(o.t==='char'&&o.id==='babybabur'&&cur===0){openScroll();return}
  showPop(o,x,y);return}
 const pk=e.target.getAttribute&&e.target.getAttribute('data-pol');if(pk){showPop({t:'pol',k:pk},x,y);return}
 if(e.target.id==='emp'&&cur>0){showPop({t:'emp',sc:ALL[cur]},x,y);return}
 if(e.target.id==='rival'&&ALL[cur].rival){showPop({t:'rival',k:ALL[cur].rival,sc:ALL[cur]},x,y);return}
 hidePop()});
svg.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-drv]')){e.preventDefault();kbd=true;advance()}});
addEventListener('pointerdown',()=>{kbd=false});
$('chapcard').addEventListener('click',()=>$('chapcard').classList.remove('on'));
$('hint').onclick=()=>advance();

/* ---------- chapters ---------- */
let began=false,cur=-1,shape=R.fergana.map(p=>p.slice()),yearNow=1483;
setVB(cam);
function setEmp(r,u){$('emp').setAttribute('d',dOf(r));$('emp').setAttribute('stroke-width',(u*2.6).toFixed(2))}
function go(i,instant,atEnd,atStep){
 i=Math.max(0,Math.min(ALL.length-1,i));
 const sc=ALL[i],prev=cur>=0?ALL[cur]:null;cur=i;hidePop();hideSpot();clearTimeout(narrT);turning=true;if(!$('scrollw').hidden&&i>0)closeScroll();
 steps=i===0?[{on:'char:babybabur',h:'',t:''}]:stepsOf(sc);done=0;onMap=new Set();
 const wide=i===0&&svg.clientWidth<svg.clientHeight*1.1?[44,6,97,47.5]:sc.view;
 const tv=vb(wide),u=vb(sc.view)[2]/640;
 try{history.replaceState(null,'','#'+sc.id)}catch(e){}
 document.querySelectorAll('.dot').forEach(d=>d.classList.toggle('on',+d.dataset.i===i));
 {const d=document.querySelector('.dot.on'),tr=d&&d.closest('footer');if(d&&tr&&tr.scrollWidth>tr.clientWidth+4)tr.scrollTo({left:d.offsetLeft-tr.clientWidth/2,behavior:RM?'auto':'smooth'})}
 $('head').style.left=pc(yearOf(sc))+'%';
 $('clouds').hidden=!(i===0&&!began);if(i!==0)$('clouds').classList.remove('part');
 $('plab').innerHTML='';$('drv').innerHTML='';$('sel').innerHTML='';$('stp').innerHTML='';$('cap').innerHTML='';$('hint').hidden=true;
 $('pol').innerHTML=(sc.polities||[]).map(k=>{const q=POL1483[k];return `<path d="${dOf(R[k])}" data-pol="${k}" class="hit rv" fill="${q.c}" fill-opacity=".82" stroke="#fffaf0" stroke-width="${(u*2.2).toFixed(2)}" stroke-dasharray="${(u*2).toFixed(2)} ${(u*4).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`}).join('');
 $('pin').classList.add('out');
 setTimeout(()=>{panel(sc,i);paintPanelSteps(null);$('panel').scrollTop=0;$('pin').classList.remove('out')},instant?0:300);
 $('lay').innerHTML='';$('elab').innerHTML='';
 if(i>0&&!instant){chapterCard(sc,i);snd.sting('chapter');snd.hush();setTimeout(()=>{if(ALL[cur]===sc&&!done)snd.say(sc.id+'-intro')},1400)}else snd.hush();
 snd.mood(sc.id);
 $('ov').innerHTML=sc.id==='summary'?[['e1605','#93d46a'],['e1530','#5fb53a']].map(([k,c],j)=>`<path d="${dOf(R[k])}" fill="${c}" stroke="var(--green2)" stroke-width="1.8" class="rv" style="animation-delay:${.6+j*.5}s"/>`).join('')+`<path d="${dOf(R.e1760)}" fill="#2f6e1c" class="rv" style="animation-delay:1.6s"/>`:'';
 $('emp').setAttribute('fill-opacity',sc.id==='summary'?.55:.86);
 let gk=sc.ghost||(prev&&prev.id!=='world'&&prev.id!=='summary'?prev.emp[0]:null);if(gk===sc.emp[0])gk=null;{const g0=STAGE[sc.id];if(g0&&gk===g0.from&&!atEnd&&!((atStep||0)>g0.at))gk=null}
 $('ghost').setAttribute('d',gk&&i?dOf(R[gk]):'');$('ghost').setAttribute('stroke-width',u*2.4);$('ghost').setAttribute('stroke-dasharray',`${u*8} ${u*5}`);$('ghost').style.opacity=0;
 const rd=sc.rival?dOf(R[sc.rival])+(sc.rival==='maratha1680'?dOf(R.jinji):''):'';
 $('rival').style.opacity=0;
 const n0=i===0?0:atEnd?steps.length:(atStep||0),stg=stageAt(sc,n0);sc._k=stg.emp;
 const fs=shape.map(p=>p.slice()),ts=R[stg.emp],y0=yearNow,y1=yearOf(sc);
 const dist=Math.hypot(cam[0]-tv[0],cam[1]-tv[1])+Math.abs(cam[2]-tv[2]);
 fly(tv,instant?0:Math.min(2200,900+dist*2.2),t=>{
  shape=fs.map((p,k)=>[p[0]+(ts[k][0]-p[0])*t,p[1]+(ts[k][1]-p[1])*t]);setEmp(shape,u);
  yearNow=Math.round(y0+(y1-y0)*t);$('year').textContent=yearNow;
 },()=>{
  shape=ts.map(p=>p.slice());setEmp(shape,u);yearNow=y1;
  $('rival').setAttribute('d',rd);$('rival').setAttribute('fill',RIVC[sc.rival]||'none');$('rival').setAttribute('fill-opacity',.78);$('rival').setAttribute('stroke',sc.rival?darken(RIVC[sc.rival],.7):'none');$('rival').setAttribute('stroke-width',u*2);$('rival').style.opacity=stg.rival?1:0;
  $('ghost').style.opacity=gk&&i?.9:0;
  $('elab').innerHTML=empLabel(sc,u);
  const wv=sc.id==='world',vv=safeView(sc);
  $('plab').innerHTML=(sc.polities||[]).filter(k=>!(wv&&POL1483[k].s<.7)).map(k=>{const q=POL1483[k];let [x,y]=P(...q.at);const fs=u*(wv?19:30)*q.s,hw=q.n.length*fs*.36;x=Math.min(Math.max(x,vv[0]+hw),vv[0]+vv[2]-hw);y=Math.min(Math.max(y,vv[1]+fs),vv[1]+vv[3]-fs*.8);return `<g class="rv">`+[[q.n,0,fs],[q.t,fs*.78,fs*.6]].filter(a=>a[0]).map(([w,dy,f])=>`<text x="${x.toFixed(1)}" y="${(y+dy).toFixed(1)}" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="900" font-size="${f.toFixed(1)}" fill="#5a2e16" stroke="#fffaf0" stroke-width="${(f/6).toFixed(1)}" paint-order="stroke" stroke-linejoin="round">${esc(w)}</text>`).join('')+todayLine(x,y+(q.t?fs*1.32:fs*.72),TODAY_R[k]||'',Math.max(fs*(q.t?.34:.5),u*(wv?7:11)),'middle')+`</g>`}).join('');
  if(i===0){pops=[];$('lay').innerHTML=castOf('world').map(([id,a,b])=>token(id,a,b,u,0.3,true)).join('');onMap.add('char:babybabur');hint(null);turning=false;return}
  const n=atEnd?steps.length:(atStep||0);
  $('lay').innerHTML=n?`<g class="still">${baseLayer(sc)}</g>`:baseLayer(sc);
  $('lay').querySelectorAll('[data-b]').forEach(a=>{const b=+a.dataset.b;setTimeout(()=>{try{a.beginElement()}catch(e){}},b*1000)});
  while(done<n)fastForward();
  stageReveal(sc,n);
  paintPanelSteps(null);yearTo(sc);
  if(n){let v=null;for(let k=0;k<done;k++)if(steps[k].view)v=steps[k].view;if(v)fly(vb(v),800)}
  {const c=$('chapcard');if(c.classList.contains('on')){clearTimeout(cardT);cardT=setTimeout(()=>c.classList.remove('on'),RM?900:1300)}}
  setTimeout(()=>{if(ALL[cur]===sc)paintDriver()},instant||n?100:500);
 });
 markSeen(sc.id);
 snap();
}
function snap(){try{window.claude?.hot?.snapshot?.(()=>({i:cur,k:done}))}catch(e){}}
function startProg(ms){const p=$('prog');p.style.transition='none';p.style.width='0';void p.offsetWidth;p.style.transition=`width ${ms}ms linear`;p.style.width='100%'}
function setNarrate(on){narrate=on;$('pl').innerHTML=on?'❚❚<span class="lbl"> Pause</span>':'▶<span class="lbl"> Narrate</span>';$('play').setAttribute('aria-pressed',on);clearTimeout(narrT);const p=$('prog');p.style.transition='none';p.style.width='0';
 if(on){if(cur===0){openScroll();return}narrWait(1500)}}
$('play').onclick=()=>setNarrate(!narrate);
$('prev').onclick=()=>{setNarrate(false);retreat()};
$('next').onclick=()=>{setNarrate(false);advance()};
/* retreat across a chapter boundary lands on the previous chapter's last step */
function retreatChapter(){go(cur-1,false,true)}

/* ---------- opening: clouds over the desk, and the chronicle scroll ---------- */
$('clouds').innerHTML=[[-6,2,300,40,'60px','-90vw'],[40,-6,280,52,'-70px','-60vw'],[72,4,300,46,'80px','90vw'],[-8,70,320,50,'90px','-90vw'],[30,80,300,58,'-60px','70vw'],[76,72,280,44,'-80px','90vw'],[46,40,170,38,'70px','80vw']].map(([l,tp,w,s,dx,out])=>`<div class="cloud" style="left:${l}%;top:${tp}%;--w:min(${w}px,${w/7}vw);--t:${s/4}s;--dx:${dx};--out:${out}"></div>`).join('');
function openScroll(){hidePop();snd.wake();snd.say('opening');const w=$('scrollw');w.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('open')));setTimeout(()=>$('begin').focus({preventScroll:true}),RM?0:1200)}
function closeScroll(then){if(!then)snd.hush();const w=$('scrollw');w.classList.remove('open');setTimeout(()=>{w.hidden=true;then&&then()},RM?0:900)}
$('scrollclose').onclick=()=>closeScroll();
$('scrollw').addEventListener('click',e=>{if(e.target.id==='scrollw')closeScroll()});
$('begin').onclick=()=>closeScroll(()=>{snd.hush();began=true;$('clouds').classList.add('part');setTimeout(()=>{$('clouds').hidden=true},1800);go(1)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('tajw').hidden){closeTajOverlay();return}if(e.target.closest('input,textarea')||!$('lb').hidden||!$('sidew').hidden||!$('scrollw').hidden||!$('tajw').hidden)return;
 if(e.key==='ArrowRight'){setNarrate(false);advance()}else if(e.key==='ArrowLeft'){setNarrate(false);retreat()}});
addEventListener('hashchange',()=>{const k=ALL.findIndex(s=>'#'+s.id===location.hash);if(k>=0&&k!==cur){began=true;go(k)}});
addEventListener('claude:export',e=>e.detail.setRows('#panel',ALL.slice(1).flatMap((s,i)=>stepsOf(s).map((st,k)=>({Chapter:i+1,Years:s.yr,Title:s.title,Step:k+1,Tap:st.on.split(':').slice(1).join(':'),Heading:st.h,Story:st.t,'Side story':st.side&&SIDEX(st.side)?SIDEX(st.side).h:''})))));
const start=d=>{const h=ALL.findIndex(s=>'#'+s.id===location.hash);const k=Number.isInteger(d?.i)?d.i:(h>=0?h:0);if(k>0)began=true;setEmp(shape,cam[2]/640);go(k,true,false,Number.isInteger(d?.k)?d.k:0)};
/* the title page: shown on a fresh visit; its button is the first click that may start the music */
$('tpgo').onclick=()=>{snd.wake();const t=$('titlep');t.classList.add('out');setTimeout(()=>{t.hidden=true},1150)};
if(!location.hash&&!(window.claude?.hot?.data?.i>0)){$('titlep').hidden=false;setTimeout(()=>$('tpgo').focus({preventScroll:true}),300)}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
</script>
</body>
</html>
