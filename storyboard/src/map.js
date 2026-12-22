{
const GEO=__GEO__;
const K=Math.cos(24*Math.PI/180),S=20;
const P=(lon,lat)=>[((lon-60)*K*S),((42-lat)*S)];
const pts=a=>a.map(([x,y])=>P(x,y).map(v=>v.toFixed(1)).join(',')).join(' ');
__DATA__
__PRELUDE__
__CHARS__
__STEPS__
const IMGS=__IMGS__;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const yearOf=s=>+s.yr.slice(0,4);
const ALL=[world,...prelude,...(typeof ARCH_SCENE!=='undefined'?(()=>{const s=scenes.slice();s.splice(s.findIndex(x=>x.id==='shahjahan')+1,0,ARCH_SCENE);return s})():scenes),summary];
const NS=ALL.length-1;
const tc=s=>s.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(/\bOf\b/g,'of');
const polName=k=>tc(POL1483[k].n+(POL1483[k].t?' '+POL1483[k].t:''));
/* rival colours, like the bright states on the video's map */
const RIVC={sur:'#e8553a',maratha1680:'#f0a030',maratha1760:'#f0a030'};
const RIVN={sur:'Sur Empire',maratha1680:'Maratha kingdom of Shivaji',maratha1760:'Maratha Confederacy'};
/* name written across the green land */
const ELAB={fergana:'FERGANA',kabul:'KABUL',kabul22:'KABUL',e1760:'',summary:'MUGHAL EMPIRE'};
const ELPOS={fergana:[72.3,39.5],kabul:[67.0,32.4],panipat:[74.6,30.0],khanwa:[73.4,31.6],sur:[69.8,32.0],akbar1:[73.2,28.6],akbar2:[72.6,28.0],akbar3:[81.5,22.6],jahangir:[81.5,21.3],shahjahan:[80.0,24.4],succession:[84.5,20.4],rebels:[80.0,23.2],deccan:[83.0,24.4],summary:[77.2,18.8]};

/* ---------- parchment base map ---------- */
$('landd').setAttribute('d',GEO.land);
$('chars').innerHTML=Object.keys(C).map(k=>`<symbol id="c-${k}" viewBox="-2 -6 104 110">${fig(k)}</symbol>`).join('');
const RANGES=[
[[73.5,35.6],[75,34.7],[77,33.9],[79,32.7],[81,30.7],[83,29.5],[85,28.7],[87,28.3],[89,28.1],[91,28.2],[93,28.5],[95,28.9]],
[[74.5,36.6],[76.5,35.6],[78.5,34.4],[80.5,32.4],[82.5,31.2],[85,30.3],[87.5,29.8],[90,29.8],[92.5,30],[95,30.4]],
[[71.5,38.6],[73.5,37.6],[75.5,36.6],[77.5,35.6]],[[66.3,35.1],[68.3,35.6],[70.3,36.1],[71.8,36.7]],
[[69.8,32.4],[69.6,31.0],[69.3,29.8],[68.4,28.6]],[[67.2,28.0],[66.8,26.6],[65.3,25.9],[63,26.4]],
[[60.5,34.5],[61.2,32],[60.8,29.5],[62.5,28.2]],[[69.5,42.2],[72.5,42.3],[75.5,41.8],[78.5,42.2],[81.5,43]],
[[66,39.0],[68.5,39.2],[70.5,39.5]],[[73.6,20.5],[73.7,18.5],[74.0,16.5],[74.5,14.5],[75.3,12.5],[76.4,10.5],[77.2,8.8]],
[[78.8,13.5],[79.6,15.5],[81.5,17.8],[83,19.2],[84.5,20.4]],[[74.5,23.6],[77,23.2],[79.5,23.6],[82,23.0]],
[[74.5,21.8],[76.5,21.6],[78.5,21.9]],[[72.8,24.6],[73.8,25.8],[74.8,26.9],[75.8,27.8]],
[[92.2,26.0],[93.6,25.2],[94.3,23.5],[93.3,21.8]],[[80,33.6],[84,33],[88,32.6],[92,32.8],[95.5,33.2]],[[56,36.4],[59,37.2]],[[52,33],[55,31],[57.5,28.6]],
[[38,43.6],[42,43],[46,42],[48.6,41.2]],[[45,35.6],[47.5,33.6],[50,31.2],[52.5,29.6],[55,28.2]],[[49,36.8],[52,36.2],[55,37.0]],[[29.5,37.2],[33,37.0],[36,37.8],[39,38.6],[42,38.8]],[[31.5,41.0],[35,40.8],[39,40.4]],[[19.8,42.2],[22.5,42.6],[25.5,42.8]],[[38.8,27.6],[40.0,24.6],[41.0,21.6],[42.4,18.4]],[[44,15],[44.5,13.8]],[[59.5,41.0],[62,40.5]],[[33.5,28.6],[34.0,29.6]]];
const TREES=[[88.2,23.2],[89.6,24.1],[90.4,22.9],[88.6,22.2],[80.2,21.4],[81.6,20.0],[82.6,22.0],[84.0,21.4],[80.8,18.9],[76.6,10.2],[76.3,11.6],[80.2,28.3],[83.0,27.6],[86.0,26.9],[92.1,26.7],[93.6,27.1],[86.4,23.6],[78.2,15.6],[96,24],[98,20],[101,17],[22,44.4],[26,44.6],[18.5,44.2],[40,41.2],[36.4,35.4]];
{let m='';
 RANGES.forEach(r=>{for(let i=0;i<r.length-1;i++){const [a,b]=r[i],[c,d]=r[i+1],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/1.0));for(let j=0;j<n;j++){const t=j/n,[x,y]=P(a+(c-a)*t,b+(d-b)*t);m+=`<use href="#mtn" x="${(x+((j*7)%5-2)).toFixed(1)}" y="${(y+((j*3)%4-1.5)).toFixed(1)}"/>`}}});
 TREES.forEach(([a,b])=>{const [x,y]=P(a,b);m+=`<use href="#tree" x="${x-6}" y="${y}"/><use href="#tree" x="${x+2}" y="${y-5}"/><use href="#tree" x="${x+7}" y="${y+2}"/>`});
 const rip=[[30,'var(--ripple)'],[25,'var(--sea)'],[19,'var(--ripple)'],[14,'var(--sea)'],[8,'var(--ripple)']].map(([w,c])=>`<path d="${GEO.land}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`).join('');
 const [sx0,sy0]=P(15.6,47.9),[sx1,sy1]=P(104.5,2.6),SW=sx1-sx0,SH=sy1-sy0;
 $('base').innerHTML=`<rect x="${sx0+10}" y="${sy0+14}" width="${SW}" height="${SH}" fill="rgba(20,10,0,.45)"/><clipPath id="sheetclip"><rect x="${sx0}" y="${sy0}" width="${SW}" height="${SH}"/></clipPath><g clip-path="url(#sheetclip)"><rect x="${sx0}" y="${sy0}" width="${SW}" height="${SH}" fill="var(--sea)"/>${rip}<path d="${GEO.land}" fill="var(--paper)" stroke="var(--coast)" stroke-width="1.6" stroke-linejoin="round"/><path d="${GEO.lakes}" fill="var(--sea)" stroke="var(--coast)" stroke-width=".8"/><path d="${GEO.rivers}" fill="none" stroke="var(--river)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><g clip-path="url(#landclip)">${m}</g>${compass(...P(56.5,12.5),70)}</g><rect x="${sx0}" y="${sy0}" width="${SW}" height="${SH}" fill="none" stroke="#5e4630" stroke-width="5"/><rect x="${sx0+12}" y="${sy0+12}" width="${SW-24}" height="${SH-24}" fill="none" stroke="#5e4630" stroke-width="1.4"/>`;}

function compass(x,y,r){let s=`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})" opacity=".85"><circle r="${r*.62}" fill="none" stroke="#5e4630" stroke-width="1.4"/><circle r="${r*.55}" fill="none" stroke="#5e4630" stroke-width=".7"/>`;
 for(let i=0;i<8;i++){const a=i*Math.PI/4,L=i%2?r*.55:r,w=i%2?r*.09:r*.14,c=Math.cos(a),n=Math.sin(a),px=-n,py=c;
  s+=`<path d="M0,0L${(px*w).toFixed(1)},${(py*w).toFixed(1)}L${(c*L).toFixed(1)},${(n*L).toFixed(1)}Z" fill="#5e4630"/><path d="M0,0L${(-px*w).toFixed(1)},${(-py*w).toFixed(1)}L${(c*L).toFixed(1)},${(n*L).toFixed(1)}Z" fill="#efe2c4" stroke="#5e4630" stroke-width=".8"/>`}
 return s+[['N',0,-1],['E',1,0],['S',0,1],['W',-1,0]].map(([l,a,b])=>`<text x="${a*r*1.18}" y="${b*r*1.18+7}" text-anchor="middle" font-family="IM Fell English,Georgia,serif" font-size="22" fill="#5e4630">${l}</text>`).join('')+`</g>`}

/* ---------- morphable borders ---------- */
const N=180;
function ring(k){
 let p=E[k].map(([a,b])=>P(a,b));
 let ar=0;for(let i=0;i<p.length;i++){const [x1,y1]=p[i],[x2,y2]=p[(i+1)%p.length];ar+=x1*y2-x2*y1}
 if(ar<0)p.reverse();
 let s=0,bi=0;p.forEach(([x,y],i)=>{if(i===0||x+y<s){s=x+y;bi=i}});
 p=p.slice(bi).concat(p.slice(0,bi));p.push(p[0]);
 const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
 const T=L[L.length-1],out=[];let j=0;
 for(let n=0;n<N;n++){const d=T*n/N;while(L[j+1]<d)j++;const f=(d-L[j])/((L[j+1]-L[j])||1);out.push([p[j][0]+(p[j+1][0]-p[j][0])*f,p[j][1]+(p[j+1][1]-p[j][1])*f])}
 return out}
const R={};for(const k in E)R[k]=ring(k);
const dOf=r=>'M'+r.map(([x,y])=>x.toFixed(1)+','+y.toFixed(1)).join('L')+'Z';
const vb=v=>{const [a,b]=P(v[0],v[3]),[c,d]=P(v[2],v[1]);return [a,b,c-a,d-b]};

let anim=null;
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
function tween(ms,fn,done){if(anim)cancelAnimationFrame(anim.id);if(RM||ms<=0){fn(1);done&&done();return}
 const t0=performance.now();anim={id:0};const step=now=>{const t=Math.min(1,(now-t0)/ms);fn(ease(t));if(t<1)anim.id=requestAnimationFrame(step);else{anim=null;done&&done()}};anim.id=requestAnimationFrame(step)}

const KIND={b:'Battle',k:'Capital or royal seat',t:'Tomb, shrine or monument',c:'City'};
let pops=[];
function label(x,y,t,fs,anchor,extra){return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs.toFixed(1)}" text-anchor="${anchor}" fill="var(--ink)" stroke="var(--paper)" stroke-width="${(fs/4).toFixed(1)}" paint-order="stroke" stroke-linejoin="round" ${extra||''}>${esc(t)}</text>`}
function mark(p,u,v,delay,sc){const [x,y]=P(p.x,p.y),r=u*4.8;let s;
 if(p.k==='b')s=`<circle class="ring" cx="${x}" cy="${y}" r="${r*2.4}" fill="none" stroke="#c0182a" stroke-width="${u*2}" style="animation-delay:${delay}s"/><path d="M${x-r},${y-r}L${x+r},${y+r}M${x+r},${y-r}L${x-r},${y+r}" stroke="#b3121f" stroke-width="${u*3}" stroke-linecap="round"/>`;
 else if(p.k==='k')s=`<path d="M${x-r},${y+r}V${y-r*.3}L${x-r*.5},${y-r}L${x},${y-r*.3}L${x+r*.5},${y-r}L${x+r},${y-r*.3}V${y+r}Z" fill="#c99a2e" stroke="#5e4630" stroke-width="${u*1.1}"/>`;
 else if(p.k==='t')s=`<path d="M${x-r*1.1},${y+r}V${y-r*.1}Q${x},${y-r*1.9} ${x+r*1.1},${y-r*.1}V${y+r}Z" fill="#fbf6ea" stroke="#5e4630" stroke-width="${u*1.1}"/>`;
 else s=`<circle cx="${x}" cy="${y}" r="${r*0.8}" fill="var(--ink)" stroke="var(--paper)" stroke-width="${u*1.2}"/>`;
 let l=p.a==='l';const dy=(p.dy||0)*S,w=p.n.length*u*20*0.53;
 if(l&&x-r*2-w<v[0])l=false;else if(!l&&x+r*2+w>v[0]+v[2])l=true;
 const pi=pops.push({t:'place',p,sc})-1;
 return `<g class="mk hit" data-pop="${pi}" style="animation-delay:${delay}s;transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r*2.6}" fill="transparent"/>${s}${label(x+(l?-1:1)*r*2,y+u*6+dy,p.n,u*20,l?'end':'start','font-weight="700"')}</g>`}
function token(id,lon,lat,u,delay,hint){const [x,y]=P(lon,lat),sz=u*(hint?64:78),pi=pops.push({t:'char',id})-1;
 const tag=C[id].n.length*u*17*0.55+u*16;
 return `<g class="mk tok" data-pop="${pi}" style="animation-delay:${delay}s;transform-origin:${x}px ${y}px">${hint?`<circle class="pulse" cx="${x}" cy="${y}" r="${sz*.5}" fill="none" stroke="#f7d66e" stroke-width="${u*5}"/><circle class="pulse" cx="${x}" cy="${y}" r="${sz*.5}" fill="none" stroke="#fff" stroke-width="${u*2}" style="animation-delay:.9s"/>`:''}<ellipse cx="${x}" cy="${y+sz*.47}" rx="${sz*.36}" ry="${sz*.08}" fill="#3b2a1a" opacity=".25"/><use href="#c-${id}" x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz*1.06}"/>
 <rect x="${x-tag/2}" y="${y+sz*.43}" width="${tag}" height="${u*24}" rx="${u*4}" fill="#f6ecd2" stroke="#7a5a3a" stroke-width="${u*1.4}"/>${label(x,y+sz*.43+u*17.5,C[id].n,u*17,'middle','font-weight="700" stroke-width="0"')}${hint?label(x,y-sz*.5-u*10,'Tap me to begin',u*17,'middle','font-weight="700"').replace('fill="var(--ink)"','fill="#7a2e2e"'):''}</g>`}
function visView(sc){let v=vb(sc.view);const sw=svg.clientWidth,sh=svg.clientHeight;if(sw&&sh){const a=sw/sh;if(v[2]/v[3]<a){const nw=v[3]*a;v=[v[0]-(nw-v[2])/2,v[1],nw,v[3]]}else{const nh=v[2]/a;v=[v[0],v[1]-(nh-v[3])/2,v[2],nh]}}return v}
function empLabel(sc,u){
 const k=sc.emp[0],txt=sc.elab!==undefined?sc.elab:(ELAB[sc.id==='summary'?'summary':k]??'MUGHAL EMPIRE');if(!txt)return '';
 let [x,y]=sc.elpos?P(...sc.elpos):ELPOS[sc.id]?P(...ELPOS[sc.id]):R[k].reduce((a,p)=>[a[0]+p[0]/N,a[1]+p[1]/N],[0,0]);
 const fs=u*(txt.length>8?30:26),words=txt.split(' ');
 return `<g class="rv" style="animation-delay:.2s">`+words.map((w,i)=>`<text x="${x.toFixed(1)}" y="${(y+(i-(words.length-1)/2)*fs*1.0).toFixed(1)}" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="900" font-size="${(i?fs*.62:fs).toFixed(1)}" fill="#7a2e2e" stroke="#fff" stroke-width="${(fs/7).toFixed(1)}" paint-order="stroke" stroke-linejoin="round" letter-spacing="${i?fs*.08:0}">${esc(w)}</text>`).join('')+`</g>`;
}
