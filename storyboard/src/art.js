/* ======================================================================
   art.js: illustrated-map artwork for the Great Mughals storyboard.
   Original vector art in a Mughal-miniature / illustrated-map style:
   place icons, miniature-painting mountains and trees, ships and waves,
   march tokens (horseman, war elephant, foot soldiers), a title cartouche
   and an illuminated 16-point compass rose. No libraries, no modules.

   INTEGRATION (about 10 minutes)
   ------------------------------------------------------------------
   1. build.py: already done. `extras` appends art.js after map.js, inside the
      same { } block as map.js/engine.js/tail.js. On load art.js installs itself:
      ART_DEFS goes into <svg id="map"><defs>, ART_CSS into <head> (artInstall(),
      idempotent; <use> refs made earlier by the base map resolve once it runs).
      Because art.js runs AFTER map.js's top-level base-map code, that code may
      call the function declarations (artSea, artIcon, artTitle: hoisted) but
      must not read the consts (ART_SEAS, ART_MARCH...: temporal dead zone).
      mark() and route() run later, so they can use everything.

   2. head.html, the two base-map glyphs (keep the ids so map.js keeps working):
        replace the whole  <g id="mtn">...</g>   with
          <g id="mtn"><use href="#a-mtn" x="-11" y="-13.5" width="22" height="16.5"/></g><g id="mtn2"><use href="#a-mtn2" x="-11" y="-13.5" width="22" height="16.5"/></g>
        replace the whole  <g id="tree">...</g>  with
          <g id="tree"><use href="#a-tree" x="-4" y="-11" width="8" height="12"/></g><g id="tree2"><use href="#a-tree2" x="-4.5" y="-9" width="9" height="10"/></g>

   3. map.js, base map loop (the RANGES.forEach line): vary the mountains:
        m+=`<use href="#mtn" ...`   ->   m+=`<use href="#${(i+j)%3===1?'mtn2':'mtn'}" ...`
      TREES.forEach line: make the middle tree of each clump a fruit tree:
        the second  <use href="#tree" x="${x+2}" ...>  ->  <use href="#tree2" x="${x+2}" ...>
      Seas: in the $('base').innerHTML template, right after ${rip}, insert
        ${[[61.5,21,71.2,9],[83.8,19,91.6,11]].map(b=>artSea(...P(b[0],b[1]),...P(b[2],b[3]),1)).join('')}
      (lon/lat boxes for the Arabian Sea and Bay of Bengal, same as ART_SEAS;
      written out because ART_SEAS is not yet defined when the base map runs).
      Compass: replace  ${compass(...P(56.5,12.5),70)}  with
        ${(([x,y])=>`<use href="#a-rose" x="${x-80}" y="${y-80}" width="160" height="160" opacity=".9"/>`)(P(56.5,12.5))}
      (compass() can then be deleted.)

   4. map.js, mark(): swap the four hand-drawn glyphs for icons. Replace the
      whole if/else-if/else chain that sets s with:
        s=(p.k==='b'?`<circle class="ring" cx="${x}" cy="${y}" r="${r*2.4}" fill="none" stroke="#c0182a" stroke-width="${u*2}" style="animation-delay:${delay}s"/>`:'')+artIcon(p.k,x,y,r*(p.k==='c'?5:5.6),p.n);
      artIcon() reads the place name to pick a better picture (Taj/tomb/grave ->
      tomb, Chishti/Amritsar -> shrine, Shalimar Bagh -> garden, Chittor,
      Asirgarh, Rohtas... -> fort). Labels: icons are ~2.7x wider than the old
      glyphs, so move the labels out: in mark() change  r*2  to  r*3  in the
      label() call's x offset AND in the two overflow tests on the line above it.

   5. engine.js, route(): replace the marcher's three drawn shapes (the two
      <path>s and the <circle> after the last <set .../>) with
        ${artMarcher(ART_MARCH[ALL[cur]?.id]||'cavalry',u,P(...r[r.length-1])[0]<P(...r[0])[0]?-1:1)}
      Do NOT add rotate="auto" to the animateMotion: the figures are side views
      and would tip over (and ride upside down on westward legs). Without it
      the group stays upright; artMarcher(kind,u,dir) mirrors the figure with
      scale(-1,1) when dir<0 (route ends west of where it starts) so the horse
      faces the way it travels. The figure is ~70u (character tokens are 78u)
      and gets a gentle trotting bob from ART_CSS (.art-trot).
      ART_MARCH picks cavalry / war elephant / foot soldiers per chapter; edit
      it, or pass a kind ('cavalry','elephant','army') directly.

   6. Optional title: a cartouche anywhere on the base map, e.g.
        artTitle('HINDUSTAN',...P(79,35.2),300)
      returns the frame plus the lettering, centred at x,y, width in map units.

   Also available: #ap-sea, a faint wave-hatch <pattern> for sea fills;
   #a-palace (a plain palace; artIcon('palace',...)), #a-fort, #a-mosque.
   All ids/classes are prefixed a- / ag- / ap- / art- so nothing collides.
   Checked in Chrome on #panipat, #akbar2, #shahjahan, #humayun with these steps applied.
   ====================================================================== */

const ART_DEFS=(()=>{
const I='#3a2614',SH='#3b2a1a';               /* ink outline, cast shadow */
const sym=(id,vb,b)=>`<symbol id="${id}" viewBox="${vb}" overflow="visible">${b}</symbol>`;
const shadow=(rx,y,o)=>`<ellipse cy="${y}" rx="${rx}" ry="${(rx*.16).toFixed(2)}" fill="${SH}" opacity="${o||.22}"/>`;
const st=(w,c)=>`stroke="${c||I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const f=n=>+n.toFixed(2);
/* crenellated block with pointed (kangura) merlons, Agra-fort style */
const cren=(x0,x1,top,bot,n,h,fill,sw)=>{const m=(x1-x0)/(2*n-1);let d=`M${x0},${bot}V${top}`;
 for(let i=0;i<n;i++){const a=x0+2*i*m;d+=`V${f(top-h)}L${f(a+m/2)},${f(top-h-m*.55)}L${f(a+m)},${f(top-h)}V${top}`;if(i<n-1)d+=`H${f(a+2*m)}`}
 return `<path d="${d}H${x1}V${bot}Z" fill="${fill}" ${st(sw||1.2)}/>`};
/* pointed (Mughal) arch opening: centre x, spring line y, half-width w, bottom b */
const arch=(x,y,w,b,fill,sw,sc)=>`<path d="M${f(x-w)},${b}V${y}Q${f(x-w)},${f(y-w*1.15)} ${x},${f(y-w*1.6)}Q${f(x+w)},${f(y-w*1.15)} ${f(x+w)},${y}V${b}Z" fill="${fill}" ${st(sw||.7,sc)}/>`;
/* onion dome sitting on y=b, half-width w, height h, finial length k */
const dome=(x,b,w,h,fill,k,sw)=>`<path d="M${f(x-w)},${b}C${f(x-w*1.32)},${f(b-h*.45)} ${f(x-w*.55)},${f(b-h*.78)} ${x},${f(b-h)}C${f(x+w*.55)},${f(b-h*.78)} ${f(x+w*1.32)},${f(b-h*.45)} ${f(x+w)},${b}Z" fill="${fill}" ${st(sw||1.1)}/>`+
 (k?`<path d="M${x},${f(b-h)}V${f(b-h-k)}" ${st(Math.max(.7,w*.16),'#8A6418')}/><circle cx="${x}" cy="${f(b-h-k*.45)}" r="${f(Math.max(.55,w*.13))}" fill="#E6C35C" stroke="#8A6418" stroke-width=".35"/>`:'');
const chhatri=(x,b,w,fill)=>`<path d="M${f(x-w*.8)},${b}V${f(b-w*1.1)}M${f(x+w*.8)},${b}V${f(b-w*1.1)}" ${st(.8)}/><path d="M${f(x-w*1.15)},${f(b-w*1.1)}H${f(x+w*1.15)}" ${st(1.1)}/>`+dome(x,f(b-w*1.1),w,w*1.25,fill||'url(#ag-dome)',w*.7,.9);
/* talwar: hilt at origin, blade up, curving to the right */
const sword=`<path d="M-1.5,5C-1.7,-4 -.6,-11 3.6,-17.5C2.2,-10.5 1.7,-3.5 1.5,5Z" fill="url(#ag-steel)" ${st(.9)}/><path d="M.2,4C.1,-3 .8,-9 2.6,-14" stroke="#fff" stroke-width=".55" opacity=".9" fill="none"/>`+
 `<path d="M-4.6,4C-4.2,6.3 4.2,6.3 4.6,4" fill="none" ${st(1.7,'#8A6418')}/><path d="M-4.6,4C-4.2,6.3 4.2,6.3 4.6,4" fill="none" ${st(.8,'#F3D98B')}/>`+
 `<rect x="-1.1" y="6.1" width="2.2" height="5" rx=".6" fill="#4a2a17" ${st(.6)}/><path d="M-3.2,11.6Q0,10.4 3.2,11.6Q0,13.4 -3.2,11.6Z" fill="url(#ag-gold)" ${st(.6)}/><circle cy="13.4" r=".9" fill="#E6C35C" ${st(.4)}/>`;
const star=(n,R,r,rot)=>{let d='';for(let i=0;i<2*n;i++){const a=(rot||0)+Math.PI*i/n,q=i%2?r:R;d+=(i?'L':'M')+f(q*Math.sin(a))+','+f(-q*Math.cos(a))}return d+'Z'};
/* a rose point: two halves (light/dark) of a kite of length L, width w at angle a */
const pt=(a,L,w,c1,c2,sw)=>{const s=Math.sin(a),c=-Math.cos(a),px=-c,py=s;const T=`${f(s*L)},${f(c*L)}`;
 return `<path d="M0,0L${f(px*w)},${f(py*w)}L${T}Z" fill="${c1}" ${st(sw,'#5a3d12')}/><path d="M0,0L${f(-px*w)},${f(-py*w)}L${T}Z" fill="${c2}" ${st(sw,'#5a3d12')}/>`};
/* foot soldier walking right; feet on y=0; jama colour from the <use fill> */
const soldier=`<path d="M-.6,-6.2L-3,0M.8,-6.2L2.6,-.2" fill="none" ${st(1.5)}/><path d="M-3.6,.1h1.6M2.2,0h1.7" ${st(1.1,'#5a2a12')}/>`+
 `<path d="M-2.2,-13.3H2.2L3.8,-5.4Q0,-3.9 -3.8,-5.4Z" ${st(.8)}/><path d="M-2.5,-9.6H2.6" ${st(1,'#E6C35C')}/>`+
 `<circle cx="-2.6" cy="-10.3" r="2.5" fill="#6b4524" ${st(.7)}/><circle cx="-2.6" cy="-10.3" r=".8" fill="#E6C35C"/>`+
 `<path d="M3.2,-3L5.4,-23.5" ${st(.8,'#4a2a17')}/><path d="M5.4,-23.5l-.9,2.6 1.8,.2Z" fill="#cfd6da" ${st(.4)}/>`+
 `<path d="M1.6,-12.2L3.6,-9.2" ${st(1.2,'#c48a5e')}/>`+
 `<circle cy="-15.2" r="1.9" fill="#c98e62" ${st(.6)}/><path d="M-2.2,-16.1Q0,-18.9 2.2,-16.1Q0,-15.4 -2.2,-16.1Z" fill="#fbf6ea" ${st(.6)}/>`;

const grad=
`<linearGradient id="ag-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#da8a5c"/><stop offset="1" stop-color="#a5482c"/></linearGradient>`+
`<linearGradient id="ag-sand2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c96f48"/><stop offset=".6" stop-color="#b85a38"/><stop offset="1" stop-color="#8f3c23"/></linearGradient>`+
`<linearGradient id="ag-marble" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e1dccd"/><stop offset=".3" stop-color="#fffdf7"/><stop offset=".7" stop-color="#f6efdf"/><stop offset="1" stop-color="#cfc3a8"/></linearGradient>`+
`<radialGradient id="ag-dome" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f2ead8"/><stop offset="1" stop-color="#c4b597"/></radialGradient>`+
`<linearGradient id="ag-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D98B"/><stop offset=".48" stop-color="#C9A227"/><stop offset=".6" stop-color="#9a7020"/><stop offset="1" stop-color="#E6C35C"/></linearGradient>`+
`<radialGradient id="ag-golddome" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#fff2c2"/><stop offset=".45" stop-color="#E6C35C"/><stop offset="1" stop-color="#9a7020"/></radialGradient>`+
`<linearGradient id="ag-lapis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5199"/><stop offset="1" stop-color="#14275E"/></linearGradient>`+
`<linearGradient id="ag-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".5" stop-color="#c3cbd0"/><stop offset="1" stop-color="#7f8a91"/></linearGradient>`+
`<linearGradient id="ag-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8ecd0"/><stop offset=".55" stop-color="#e8d2a6"/><stop offset="1" stop-color="#c9a77a"/></linearGradient>`+
`<linearGradient id="ag-rockb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eadcc0"/><stop offset="1" stop-color="#bf9c72"/></linearGradient>`+
`<linearGradient id="ag-cyp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fa862"/><stop offset=".45" stop-color="#5f7d42"/><stop offset="1" stop-color="#34502c"/></linearGradient>`+
`<radialGradient id="ag-leaf" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#b5c37c"/><stop offset=".6" stop-color="#7f9650"/><stop offset="1" stop-color="#55703a"/></radialGradient>`+
`<linearGradient id="ag-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5703f"/><stop offset="1" stop-color="#5b3a1e"/></linearGradient>`+
`<linearGradient id="ag-sail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e2d3b2"/></linearGradient>`+
`<linearGradient id="ag-grey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3aca6"/><stop offset="1" stop-color="#7d746e"/></linearGradient>`+
`<linearGradient id="ag-horse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#ddd0b6"/></linearGradient>`+
`<pattern id="ap-sea" width="28" height="14" patternUnits="userSpaceOnUse"><path d="M2,9q3,-4 6,0t6,0M16,3q3,-4 6,0t6,0" fill="none" stroke="#4e6688" stroke-width=".7" opacity=".35"/></pattern>`;

/* ---------------- place icons: viewBox -20 -20 40 40, centred on 0,0 ---------------- */
const VB='-20 -20 40 40';
const fort=shadow(19,15.2)+
 cren(-12,12,0,14.5,7,2,'url(#ag-sand)')+
 `<path d="M-12,5.5H12" ${st(.8,'#f0c7a2')} opacity=".8"/>`+
 cren(-19,-10.5,-5,14.5,3,2.3,'url(#ag-sand2)')+cren(10.5,19,-5,14.5,3,2.3,'url(#ag-sand2)')+
 `<path d="M-19,-1.2H-10.5M10.5,-1.2H19" ${st(.9,'#f3dcb8')}/>`+
 arch(-14.75,4.6,1.1,8,'#3a1d12',.5)+arch(14.75,4.6,1.1,8,'#3a1d12',.5)+
 cren(-5.6,5.6,-5.5,14.5,4,1.8,'url(#ag-sand)')+
 `<path d="M-5.6,-1.6H5.6" ${st(.9,'#f3dcb8')}/>`+
 arch(0,7.2,3,14.5,'#2b1610',1,'#E6C35C')+
 `<path d="M-3,14.5V7.2Q-3,3.75 0,2.4Q3,3.75 3,7.2V14.5" fill="none" ${st(.9)}/>`+
 chhatri(0,-7.3,2.3)+
 `<path d="M0,-14.5V-18.6" ${st(.6)}/><path class="art-flag" d="M0,-18.6L5.2,-17.4L0,-15.9Z" fill="#a3283a" ${st(.45)}/>`;

const palaceBody=(gold)=>
 `<path d="M-17.5,15H17.5V11.6H-17.5Z" fill="url(#ag-sand2)" ${st(1.1)}/><path d="M-17,11.9H17" ${st(.7,'#f3dcb8')}/>`+
 `<path d="M-13,11.6V-2H13V11.6Z" fill="url(#ag-sand)" ${st(1.2)}/>`+
 cren(-13,13,-2,-2,9,1.3,'url(#ag-sand)',.8)+
 `<path d="M-13,1H13" ${st(.8,'#f3dcb8')}/>`+
 arch(0,6.2,3,11.6,'#3a1d12',.8,'#f3dcb8')+arch(-8.4,7.4,2,11.6,'#3a1d12',.7,'#f3dcb8')+arch(8.4,7.4,2,11.6,'#3a1d12',.7,'#f3dcb8')+
 chhatri(-10.3,-3.4,2.2,gold?'url(#ag-golddome)':'url(#ag-dome)')+chhatri(10.3,-3.4,2.2,gold?'url(#ag-golddome)':'url(#ag-dome)')+
 `<path d="M-4.8,-3.3V-6.6H4.8V-3.3Z" fill="url(#ag-marble)" ${st(.9)}/>`+
 dome(0,-6.6,5.6,9.4,gold?'url(#ag-golddome)':'url(#ag-dome)',4.2,1.1);
const palace=shadow(19,15.4)+palaceBody(false);
let halo='';for(let i=0;i<24;i++){const a=Math.PI*i/12,r0=9.6,r1=i%2?11.8:13.4;halo+=`M${f(r0*Math.sin(a))},${f(-7.4-r0*Math.cos(a))}L${f(r1*Math.sin(a))},${f(-7.4-r1*Math.cos(a))}`}
const capital=shadow(19,15.4)+
 `<path d="${halo}" ${st(1.15,'#C9A227')}/><circle cy="-7.4" r="9.6" fill="url(#ag-gold)" ${st(.8,'#8A6418')}/><circle cy="-7.4" r="8" fill="url(#ag-lapis)"/>`+
 palaceBody(true)+
 `<path d="M-10.3,-9.4V-14.4M10.3,-9.4V-14.4" ${st(.55)}/><path class="art-flag" d="M-10.3,-14.4l4.2,1 -4.2,1.2Z" fill="#a3283a" ${st(.4)}/><path class="art-flag" d="M10.3,-14.4l4.2,1 -4.2,1.2Z" fill="#a3283a" ${st(.4)}/>`;

const minaret=(x,b,t,w)=>`<path d="M${f(x-w)},${b}L${f(x-w*.8)},${t}H${f(x+w*.8)}L${f(x+w)},${b}Z" fill="url(#ag-marble)" ${st(.9)}/>`+
 [.35,.7].map(k=>{const y=f(b-(b-t)*k);return `<path d="M${f(x-w*1.45)},${y}H${f(x+w*1.45)}" ${st(1.1)}/>`}).join('')+chhatri(x,t,w*1.05);
const tomb=shadow(19.5,15.4)+
 `<path d="M-19,15V12H19V15Z" fill="url(#ag-sand2)" ${st(1)}/>`+
 minaret(-16.4,12,-5,1.3)+minaret(16.4,12,-5,1.3)+
 `<path d="M-11.5,12V1.5L-9.5,-.8H9.5L11.5,1.5V12Z" fill="url(#ag-marble)" ${st(1.2)}/>`+
 arch(0,5.8,3.6,12,'#b9ae95',.8)+arch(0,6.6,2.5,12,'#5a4836',.6)+
 arch(-7.6,6.2,1.5,9.6,'#b9ae95',.6)+arch(7.6,6.2,1.5,9.6,'#b9ae95',.6)+
 arch(-7.6,1.6,1.3,3.4,'#cfc5ad',.5)+arch(7.6,1.6,1.3,3.4,'#cfc5ad',.5)+
 chhatri(-8.4,-.8,2)+chhatri(8.4,-.8,2)+
 `<path d="M-5.4,-.8V-3.6H5.4V-.8Z" fill="url(#ag-marble)" ${st(.9)}/>`+
 dome(0,-3.6,6.4,11,'url(#ag-dome)',4.4,1.2);

const stripe=(x,b,w,h)=>`<path d="M${x},${f(b-h)}V${b}M${f(x-w*.5)},${f(b-h*.12)}Q${f(x-w*.62)},${f(b-h*.6)} ${x},${f(b-h*.98)}M${f(x+w*.5)},${f(b-h*.12)}Q${f(x+w*.62)},${f(b-h*.6)} ${x},${f(b-h*.98)}" fill="none" ${st(.55,'#3a2614')} opacity=".7"/>`;
const mosque=shadow(19.5,15.4)+
 `<path d="M-19,15V12.4H19V15Z" fill="url(#ag-sand2)" ${st(1)}/>`+
 `<path d="M-12.5,12.4V1.5H12.5V12.4Z" fill="url(#ag-sand)" ${st(1.2)}/>`+
 [-9.6,-6.4,6.4,9.6].map(x=>arch(x,7.6,1.15,12.4,'#3a1d12',.55,'#f3dcb8')).join('')+
 dome(-8,1.5,4,6.5,'url(#ag-dome)',2.6,1)+stripe(-8,1.5,4,6.5)+dome(8,1.5,4,6.5,'url(#ag-dome)',2.6,1)+stripe(8,1.5,4,6.5)+
 `<path d="M-5.2,12.4V-3.5H5.2V12.4Z" fill="url(#ag-sand)" ${st(1.2)}/><path d="M-5.2,-1.3H5.2" ${st(.8,'#f3dcb8')}/>`+
 arch(0,5.4,3,12.4,'#f3dcb8',.8)+arch(0,6.2,2.2,12.4,'#3a1d12',.5)+
 dome(0,-3.5,5.2,9,'url(#ag-dome)',3.6,1.1)+stripe(0,-3.5,5.2,9)+
 minaret(-16,12.4,-8,1.35)+minaret(16,12.4,-8,1.35);

const cyp=(x,b,h,w)=>`<path d="M${x},${b}V${f(b+1)}" ${st(.8,'#5a3a1e')}/><path d="M${f(x+w*.1)},${f(b-h)}C${f(x+w*.9)},${f(b-h*.62)} ${f(x+w*1.05)},${f(b-h*.25)} ${f(x+w*.6)},${b}H${f(x-w*.6)}C${f(x-w*1.05)},${f(b-h*.25)} ${f(x-w*.6)},${f(b-h*.7)} ${f(x+w*.1)},${f(b-h)}Z" fill="url(#ag-cyp)" ${st(.7)}/>`;
const garden=shadow(18,15.3)+
 `<path d="M-11.5,-3.5H11.5L16,14H-16Z" fill="#c96f48" ${st(1.2)}/>`+
 `<path d="M-10,-2.3H10L14.1,12.8H-14.1Z" fill="#7f9a50" ${st(.6)}/>`+
 `<path d="M0,-2.3V12.8M-12.1,5.3H12.1" ${st(2.2,'#f3dcb8')}/><path d="M0,-2.3V12.8M-12.1,5.3H12.1" ${st(1.1,'#6f93bd')}/>`+
 [[-6.5,1.4],[6.5,1.4],[-8,9.6],[8,9.6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="#c0392b" opacity=".85"/><circle cx="${x+2.2}" cy="${y+.8}" r=".7" fill="#f8f0dc"/><circle cx="${x-2}" cy="${y+.6}" r=".7" fill="#f3d98b"/>`).join('')+
 `<path d="M-3.4,5.3L0,3.4L3.4,5.3L0,7.2Z" fill="#9fb8d3" ${st(.8)}/>`+
 `<path d="M-2.2,5.6V3.4H2.2V5.6Z" fill="url(#ag-marble)" ${st(.6)}/>`+dome(0,3.4,2.1,2.8,'url(#ag-dome)',1.3,.6)+
 cyp(-10.6,-3,10,2.1)+cyp(10.6,-3,10,2.1)+cyp(-15.2,13.6,13,2.7)+cyp(15.2,13.6,13,2.7);

let burst=star(8,11.5,5.2,Math.PI/8);
const battle=shadow(13,15.6,.2)+
 `<path d="${star(8,14,6.5,0)}" transform="translate(0,-2)" fill="#E6C35C" opacity=".75" ${st(.6,'#9a7020')}/>`+
 `<path d="${burst}" transform="translate(0,-2)" fill="#b3121f" ${st(.8,'#6b0d16')}/>`+
 `<circle cy="-2" r="3" fill="#f3d98b" opacity=".9"/>`+
 `<g transform="translate(-7.5,6.5) rotate(38) scale(-1,1)">${sword}</g><g transform="translate(7.5,6.5) rotate(-38)">${sword}</g>`;

const house=(x0,x1,t,b,fill)=>`<path d="M${x0},${b}V${t}H${x1}V${b}Z" fill="${fill}" ${st(1.1)}/><path d="M${f(x0-.5)},${t}H${f(x1+.5)}" ${st(1.4)}/>`;
const win=(x,y)=>arch(x,y,.75,f(y+2),'#3a1d12',.35);
const city=shadow(19,15.4)+
 `<path d="M-3.5,-1V-6.8H5V-1Z" fill="url(#ag-marble)" ${st(1)}/>`+dome(.75,-6.8,4.3,7.6,'url(#ag-dome)',3,1.1)+
 `<path d="M11.4,6V-9.5" ${st(3.2)}/><path d="M11.4,6V-9.5" ${st(1.6,'#f3e6cc')}/><path d="M9.8,-5.5H13" ${st(1)}/>`+dome(11.4,-9.5,1.6,2.6,'url(#ag-dome)',1.4,.7)+
 house(-17,-8.5,1,14.6,'#e4bd85')+win(-14.8,4.2)+win(-10.7,4.2)+win(-12.8,9.6)+
 house(1,9.5,3,14.6,'#d9946c')+win(3.6,6)+win(7,6)+
 house(8.5,17,6,14.6,'#f4ead4')+win(11,8.8)+win(14.6,8.8)+
 house(-9.5,2,-1,14.6,'#f4ead4')+win(-6.6,2.2)+win(-1.2,2.2)+
 arch(-3.9,10.4,1.8,14.6,'#3a1d12',.6)+
 `<path d="M-17.5,14.6H17.5" ${st(1.2)}/>`;

const shrine=shadow(18,15.4)+
 `<path d="M-14,15V12.2H14V15Z" fill="url(#ag-sand2)" ${st(1)}/>`+
 `<path d="M-9,12.2V-1.6H9V12.2Z" fill="url(#ag-marble)" ${st(1.2)}/>`+
 cren(-9,9,-1.6,-1.6,7,1.1,'url(#ag-marble)',.6)+
 arch(0,6.4,2.8,12.2,'#3d6b45',.8)+`<path d="M0,12.2V5.6" ${st(.5,'#E6C35C')}/>`+
 [-6.2,6.2].map(x=>`<g fill="#8a7b62">${[2.2,4.2,6.2,8.2].map(y=>`<circle cx="${x-.9}" cy="${y}" r=".42"/><circle cx="${x+.9}" cy="${y}" r=".42"/>`).join('')}</g>`).join('')+
 `<path d="M-5.6,-2.7V-5.2H5.6V-2.7Z" fill="url(#ag-marble)" ${st(.9)}/><path d="M-5.6,-4H5.6" ${st(.8,'#C9A227')}/>`+
 dome(0,-5.2,5.8,9.4,'url(#ag-dome)',4,1.1)+`<path d="M-4.6,-8.8Q0,-10.1 4.6,-8.8" fill="none" ${st(.9,'#C9A227')}/>`+
 `<path d="M13.6,12.2V-17.5" ${st(.9,'#4a2a17')}/><circle cx="13.6" cy="-17.8" r=".8" fill="#E6C35C"/>`+
 `<path class="art-flag" d="M13.6,-16.8C16,-17.8 18,-15.2 20.6,-16.2C19.2,-14 19.8,-12.4 21,-11.4C18.2,-10.5 16,-12.8 13.6,-11.6Z" fill="#2f7a4a" ${st(.6)}/><path d="M13.6,-14.3C15.8,-14.9 17.9,-13 20.4,-13.6" fill="none" ${st(.6,'#E6C35C')}/>`;

/* ---------------- terrain ---------------- */
const lobe=(d,fill,sh)=>`<path d="${d}" fill="${fill}" ${st(1.25,'#8a6a48')}/>`+(sh?`<path d="${sh}" fill="#b38c5f" opacity=".45"/>`:'');
const crack=d=>`<path d="${d}" fill="none" ${st(.8,'#8a6a48')}/>`;
const tuft=(x,y)=>`<path d="M${x},${y}l-1.6,-2.2M${x},${y}l.1,-2.8M${x},${y}l1.6,-2.1M${x+2.2},${y}l-.8,-1.8M${x+2.2},${y}l.9,-1.7" fill="none" ${st(.75,'#6f7d45')}/>`;
const mtn=
 `<path d="M-19,5.2C-10,6.6 10,6.6 19.5,5.2" fill="none" ${st(1,'#8a6a48')} opacity=".6"/>`+
 lobe('M-19,5C-19,1 -17,-3 -14.6,-4.6C-15.6,-7.8 -12.6,-11.2 -9.8,-10.2C-7.6,-11.4 -5.2,-9.2 -6.4,-6.8C-4.6,-4.6 -4.6,0 -4,5Z','url(#ag-rockb)','M-9.8,-10.2C-7.6,-11.4 -5.2,-9.2 -6.4,-6.8C-4.6,-4.6 -4.6,0 -4,5H-7.5C-7.2,1 -8.4,-2.6 -8,-5.6C-8.4,-7.6 -9,-9 -9.8,-10.2Z')+
 lobe('M3.5,5C4.4,1 6.6,-2.4 9,-3.4C9,-6.6 12.2,-8.6 14.6,-7.4C17.4,-7.4 18.6,-4.2 17.4,-2C19.4,0 19.6,3 19.4,5Z','url(#ag-rockb)','M14.6,-7.4C17.4,-7.4 18.6,-4.2 17.4,-2C19.4,0 19.6,3 19.4,5H15.6C16.6,2 15.8,-1 15.6,-3.2C16.2,-5 15.6,-6.4 14.6,-7.4Z')+
 lobe('M-9,5C-10,0 -8,-4 -6.4,-6.8C-7.4,-10 -5.2,-13.2 -3,-14C-3.8,-17.8 -1.2,-22.2 1.4,-23.8C2.6,-21.8 5.6,-19 4.2,-16C7.2,-15 8.2,-12 6.2,-10C9,-8 9.2,-4 8,-2C10,0 10.4,3 9.6,5Z','url(#ag-rock)','M1.4,-23.8C2.6,-21.8 5.6,-19 4.2,-16C7.2,-15 8.2,-12 6.2,-10C9,-8 9.2,-4 8,-2C10,0 10.4,3 9.6,5H4.2C5.6,2 4.6,-1.6 5.4,-4.6C3.8,-7.6 5.4,-10.6 3.4,-12.8C3.6,-16 3.2,-19.4 1.4,-23.8Z')+
 crack('M-6.4,-6.8C-3.6,-7.6 -1.6,-6 -.6,-3.6M-3,-14C-.8,-14.2 .4,-12.6 .4,-11M4.2,-16C2.6,-15.6 1.6,-14.4 1.6,-13M6.2,-10C4.6,-9.6 3.6,-8.4 3.6,-7')+
 lobe('M-13,5C-12.4,2.2 -9.4,.8 -7.2,1.8C-5.2,0 -2,.4 -.6,3C.6,2.4 2.2,3 2.6,5Z','url(#ag-rock)')+
 tuft(-15,5)+tuft(12,5.2);
const mtn2=
 `<path d="M-19,5.2C-10,6.6 10,6.6 19.5,5.2" fill="none" ${st(1,'#8a6a48')} opacity=".6"/>`+
 lobe('M-1,5C0,1 2,-3 4.6,-5C4,-8.6 7.4,-12 10.4,-11C13.6,-11.2 15,-8 13.6,-5.8C16.6,-4 18.6,0 18.4,5Z','url(#ag-rockb)','M10.4,-11C13.6,-11.2 15,-8 13.6,-5.8C16.6,-4 18.6,0 18.4,5H14C15,1.6 13,-1.4 12.2,-4C12.8,-6.4 12,-9 10.4,-11Z')+
 lobe('M-18,5C-18.4,0 -16,-4 -13.6,-6C-15,-9.4 -12.2,-13 -9,-12.6C-9.6,-16.4 -7.2,-20.4 -4.4,-21.6C-3,-19.6 .8,-16.4 -.4,-13.4C2.6,-12.4 3.4,-9.2 1.6,-7.2C4.6,-5.4 5.6,-1.6 4.6,5Z','url(#ag-rock)','M-4.4,-21.6C-3,-19.6 .8,-16.4 -.4,-13.4C2.6,-12.4 3.4,-9.2 1.6,-7.2C4.6,-5.4 5.6,-1.6 4.6,5H-.6C.8,1.6 -.4,-2 .2,-4.8C-1.4,-7.4 -.4,-10 -2,-12C-1.8,-14.8 -2.4,-18 -4.4,-21.6Z')+
 crack('M-13.6,-6C-11,-6.6 -9,-5 -8.4,-3M-9,-12.6C-6.8,-12.8 -5.6,-11.4 -5.4,-9.8M-.4,-13.4C-2,-13 -3,-12 -3.2,-10.6M10.4,-11C9,-10.4 8.2,-9.4 8.2,-8')+
 lobe('M-6,5C-5.4,2.6 -2.8,1.2 -.6,2C1.6,.6 4.8,1.2 5.8,3.4C7.4,2.8 9,3.6 9.4,5Z','url(#ag-rock)')+
 tuft(-16,5)+tuft(14,5.2);
const tree=`<ellipse cy="1.4" rx="4" ry=".9" fill="${SH}" opacity=".18"/><path d="M0,-.5V1.6" ${st(1.4,'#5a3a1e')}/>`+
 `<path d="M.6,-21C1.2,-19 4.6,-13 4.7,-7.4C4.8,-3 3,-.4 0,0C-3,-.4 -4.8,-3 -4.7,-7.4C-4.6,-13 -1.6,-18 .6,-21Z" fill="url(#ag-cyp)" ${st(1.1,'#3e4d2a')}/>`+
 `<path d="M-1.4,-15.6l1.4,1 1.5,-1M-2.4,-11.6l2.2,1.3 2.3,-1.3M-2.8,-7.4l2.6,1.4 2.8,-1.4M-2.6,-3.4l2.4,1.3 2.6,-1.3" fill="none" ${st(.6,'#2f4526')} opacity=".7"/>`;
const tree2=`<ellipse cy="1.2" rx="6" ry="1" fill="${SH}" opacity=".18"/><path d="M0,1.2V-5M0,-3.4L-2.2,-6M0,-4L2,-6.8" fill="none" ${st(1.5,'#5a3a1e')}/>`+
 `<path d="M-6.4,-7.6C-8.6,-8.6 -8.2,-12.4 -5.6,-12.6C-5.8,-15.6 -2.2,-17.2 0,-15.4C2,-17.4 6,-16 5.6,-12.8C8.6,-12.6 8.8,-8.4 6.4,-7.4C6.6,-5 3.6,-3.8 2,-5.2C.6,-3.8 -2,-3.8 -3,-5.2C-4.8,-4.2 -7.2,-5.4 -6.4,-7.6Z" fill="url(#ag-leaf)" ${st(1.1,'#3e4d2a')}/>`+
 `<path d="M-3.6,-12.2C-2.6,-11 -1.2,-11 0,-12M2,-9.6C3,-8.6 4.6,-8.8 5,-10M-4.2,-8.4C-3.2,-7.6 -1.8,-7.6 -1,-8.6" fill="none" ${st(.6,'#3e4d2a')} opacity=".6"/>`+
 [[-3.4,-9.8],[2.6,-12.6],[3.8,-7.2],[-1,-14],[-5.4,-11]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".75" fill="#e0782c" stroke="#8a3a12" stroke-width=".3"/>`).join('');

/* ---------------- sea ---------------- */
const ship=`<g class="art-ship">`+
 `<path d="M-14,13.4q3,-2 6,0t6,0t6,0t6,0" fill="none" ${st(.9,'#3f5878')} opacity=".7"/>`+
 `<path d="M-1,9.5L1.6,-16.5" ${st(1.1,'#4a2a17')}/>`+
 `<path d="M10.4,-18.2C4,-10.6 -4.4,-5 -15.6,-1.4C-8.2,-.2 -1.2,1.4 4.6,3.6C5.6,-4 7.4,-11.6 10.4,-18.2Z" fill="url(#ag-sail)" ${st(1,'#4a2a17')}/>`+
 `<path d="M8.1,-13.6C5.2,-8 1.4,-3.8 -5.4,-.2" fill="none" ${st(1.6,'#a3283a')}/>`+
 `<path d="M3.2,-7.4C3.6,-2.6 4,.2 4.6,3.6M-1.4,-4.4C-.6,-1.6 -.2,0 .2,1.8" fill="none" ${st(.5,'#9b8a68')}/>`+
 `<path d="M11.6,-19.8L-17,-.6" ${st(1.1,'#4a2a17')}/>`+
 `<path class="art-flag" d="M1.6,-16.5l4.4,-1.6 -1.2,1.8 1.6,1.2Z" fill="#a3283a" ${st(.4)}/>`+
 `<path d="M-18,5.4C-14,6.8 6,6.8 13.6,4.8L18.6,.6C18.2,5.4 15.6,10.4 9.4,11.6H-11.6C-15,10.6 -17,8.4 -18,5.4Z" fill="url(#ag-wood)" ${st(1.1)}/>`+
 `<path d="M-16.4,8.2C-10,9.2 6,9.2 15.8,6.6" fill="none" ${st(.6,'#e6c35c')} opacity=".8"/>`+
 `<path d="M-18,5.4L-19.4,2.6L-15.6,4.6" fill="url(#ag-wood)" ${st(.8)}/>`+
 `<circle cx="-9" cy="9.8" r=".55" fill="#2b1610"/><circle cx="-4" cy="10" r=".55" fill="#2b1610"/><circle cx="1" cy="10" r=".55" fill="#2b1610"/>`+
 `<path d="M-15,12.6q2.4,-1.6 4.8,0M6,12.8q2.4,-1.6 4.8,0" fill="none" ${st(.9,'#f4f1ea')}/></g>`;
const wave=`<path d="M-12,3.4C-9.6,1.2 -8.2,-1.4 -5.4,-1.6C-3.2,-1.8 -2.6,.6 -4,1.2C-5,1.6 -5.6,.6 -5,.1" fill="none" ${st(1.1,'#3f5878')}/>`+
 `<path d="M-4.6,3.6C-1.4,2.4 1.4,-3 5,-3.2C7.8,-3.4 8.6,-.4 6.8,.4C5.6,.9 4.8,-.2 5.6,-.8" fill="none" ${st(1.1,'#3f5878')}/>`+
 `<path d="M5,3.4C7,2.8 9.4,1.6 12,1.8" fill="none" ${st(1.1,'#3f5878')}/>`+
 `<path d="M-10.2,1.4C-8.8,0 -7.6,-.8 -6.4,-1M-2,1.2C0,-.6 2.2,-2.4 4,-2.6" fill="none" ${st(.7,'#eef2f6')}/>`;

/* ---------------- march tokens: side views facing right, feet on y=0 ---------------- */
const banner=(x,top,len,c)=>`<path class="art-flag" d="M${x},${top}C${x-len*.35},${top-1.4} ${x-len*.7},${top+1} ${x-len},${top}L${x-len*.78},${top+2.6}L${x-len},${top+5.2}C${x-len*.7},${top+5.8} ${x-len*.35},${top+3.6} ${x},${top+4.6}Z" fill="${c}" ${st(.7)}/><path d="M${x},${top+.9}C${x-len*.35},${top} ${x-len*.7},${top+2} ${x-len*.86},${top+1.6}" fill="none" ${st(.6,'#E6C35C')}/>`;
const cavalry=`<ellipse cx="0" cy="0" rx="15" ry="1.8" fill="${SH}" opacity=".22"/>`+
 /* far legs */
 `<path d="M6.6,-9.6L10,-5.6L14.4,-5.2M-6.6,-9.4L-10.6,-5L-15.2,-2.4" fill="none" ${st(3,I)}/><path d="M6.6,-9.6L10,-5.6L14.4,-5.2M-6.6,-9.4L-10.6,-5L-15.2,-2.4" fill="none" ${st(1.7,'#cbbd9f')}/>`+
 /* tail */
 `<path d="M-10,-14.8C-14.6,-15.6 -16.6,-12 -18,-8.4C-15.6,-9.4 -13.6,-11.4 -10.6,-12.2Z" fill="#4a2a17" ${st(.6)}/>`+
 /* near legs, hennaed below the knee */
 `<path d="M5,-9L8.4,-4.4L7.4,-.6M-5.2,-9.2L-7.2,-4.4L-11.6,-1" fill="none" ${st(3.2,I)}/><path d="M5,-9L8.4,-4.4L7.4,-.6M-5.2,-9.2L-7.2,-4.4L-11.6,-1" fill="none" ${st(1.9,'#efe6d2')}/>`+
 `<path d="M8.3,-3.8L7.6,-1M-7.6,-3.6L-11,-1.2" fill="none" ${st(1.9,'#c0552c')}/>`+
 /* body, neck, head */
 `<path d="M-10.6,-14.6C-10.6,-18.8 -5.4,-19.4 0,-19C3,-18.8 4.6,-19 6,-19.6C7,-23 8.8,-26.4 11.4,-28L11.8,-30.6L13,-28.4C14.8,-27.6 16.8,-25 18.6,-23C19.4,-22 19,-20.4 17.6,-20.5C16.4,-20.6 15.6,-21 14.8,-21.4C13.4,-20.8 13.2,-19 13,-17.6C12.6,-15.6 12,-14.2 11.2,-13.2C9.2,-10 4.6,-9 -1,-9.2C-5,-9.4 -8.2,-9.6 -9.8,-11C-10.6,-12 -10.8,-13.4 -10.6,-14.6Z" fill="url(#ag-horse)" ${st(1.2)}/>`+
 `<path d="M11.2,-27.2C8.8,-25.6 7.2,-22.6 6.2,-19.2" fill="none" ${st(1.9,'#4a2a17')}/><path d="M10.6,-25.4l-2,.2M9.2,-23.2l-2,.4" ${st(1,'#4a2a17')}/>`+
 `<circle cx="14.4" cy="-25.6" r=".6" fill="${I}"/><path d="M14.8,-21.4L16,-23.6L18.6,-22.6M16,-23.6L12.2,-27.4" fill="none" ${st(.6,'#a3283a')}/><path d="M7,-19.4C8.4,-16.6 10.4,-15 12.4,-15.6" fill="none" ${st(1.1,'#a3283a')}/><circle cx="9.4" cy="-16.4" r=".6" fill="#E6C35C"/>`+
 /* saddle cloth */
 `<path d="M-5.6,-19.2C-2,-19.4 2.6,-19.4 4.6,-19L4.2,-12.6C1,-11.4 -3.2,-11.4 -6,-12.6Z" fill="#a3283a" ${st(.8)}/><path d="M-5.6,-13.4C-2.6,-12.2 1.2,-12.2 4.2,-13.4" fill="none" ${st(.9,'#E6C35C')}/>`+
 /* rider */
 `<path d="M-1.2,-19.4L1.6,-14.8L3.2,-14.6" fill="none" ${st(2,'#14275E')}/><path d="M2.6,-14.9h1.4" ${st(1.4,'#5a2a12')}/>`+
 `<path d="M-2.8,-19.2C-3.4,-23.4 -2.6,-27.2 -.4,-28.2C1.8,-27.6 2.6,-24 2,-19.4Z" fill="url(#ag-lapis)" ${st(.8)}/><path d="M-2.8,-22.6H2.2" ${st(1,'#E6C35C')}/>`+
 `<path d="M1.2,-26.4L4.6,-23.2L7.6,-24" fill="none" ${st(1.3,'#2a4a8e')}/>`+
 `<circle cx="-.2" cy="-30" r="1.9" fill="#c98e62" ${st(.6)}/><path d="M-2.6,-31C-2.2,-33.4 1.6,-33.6 2,-31.2C.6,-30.4 -1.2,-30.4 -2.6,-31Z" fill="#fbf6ea" ${st(.6)}/><path d="M.6,-33L1.8,-35.4" ${st(.6,'#a3283a')}/>`+
 /* lance and banner */
 `<path d="M-4.6,-16L-1.8,-44" ${st(.9,'#4a2a17')}/><path d="M-1.8,-44l-.8,2.4 1.6,.2Z" fill="#cfd6da" ${st(.4)}/>`+banner(-2,-42.8,11,'#a3283a');
const elephant=`<ellipse cx="0" cy="0" rx="17" ry="2" fill="${SH}" opacity=".22"/>`+
 `<path d="M-9.4,-9V0H-6V-9M6.4,-9V0H9.8V-9" fill="#7d746e" ${st(1)}/>`+
 `<path d="M-14,-11C-15.4,-18 -12.6,-24 -4.6,-25C1.8,-25.8 7.8,-25.4 10.6,-23C14.4,-25.2 18.6,-23.4 19.2,-19C19.8,-15.4 18.6,-12 18.4,-8.4C18.2,-5 18.8,-2.6 20,-1.4C20.6,-.6 19.8,.4 18.8,-.4C16.8,-2 15.8,-5.2 15.8,-8.6L13.6,-8.2L13.4,0H9.6V-6.8C4.6,-6.2 -1,-6.2 -5.8,-6.8V0H-9.6V-7.4C-12,-8 -13.6,-9.2 -14,-11Z" fill="url(#ag-grey)" ${st(1.2)}/>`+
 `<path d="M-14,-12.4C-15.8,-12 -16.6,-9.6 -16.2,-7.4" fill="none" ${st(.9)}/>`+
 `<path d="M10.4,-21.6C7.6,-21.4 6.6,-16 7.6,-12.4C9.4,-10.8 11.8,-11.6 12.8,-14C13.4,-16.6 12.6,-19.6 10.4,-21.6Z" fill="#8a817b" ${st(.9)}/>`+
 `<circle cx="16" cy="-18.6" r=".55" fill="${I}"/>`+
 `<path d="M15.8,-10.4C17.4,-9.4 19.6,-9.2 21.4,-10.4C20.2,-8.2 17.6,-7.8 15.6,-9Z" fill="#fbf6ea" ${st(.6)}/>`+
 `<path d="M-1,-1.6h1M-4.6,-1h.8M11,-1.2h.8" ${st(.6)} opacity=".5"/>`+
 /* caparison */
 `<path d="M-11.6,-21.6C-6.6,-24.4 3,-24.6 7.2,-22.4L7.4,-12C2.4,-10.4 -6.2,-10.4 -11.6,-12.4Z" fill="#a3283a" ${st(.9)}/>`+
 `<path d="M-11.4,-13.6C-6,-11.8 2.4,-11.8 7.4,-13.4" fill="none" ${st(1.4,'#E6C35C')}/><path d="M-11.6,-12.4C-6.2,-10.4 2.4,-10.4 7.4,-12" fill="none" stroke="#E6C35C" stroke-width="1.2" stroke-dasharray=".5 .9"/>`+
 `<circle cx="-2" cy="-17.4" r="2.1" fill="url(#ag-gold)" ${st(.5)}/>`+
 /* howdah */
 `<path d="M-8.4,-23.2V-29.4H4.4V-23.2Z" fill="url(#ag-gold)" ${st(.9)}/><path d="M-6.4,-24.2V-28.4H-3V-24.2ZM-1,-24.2V-28.4H2.4V-24.2Z" fill="#14275E" stroke="#8A6418" stroke-width=".4"/>`+
 `<path d="M-8,-29.4V-34.4M4,-29.4V-34.4" ${st(.8,'#8A6418')}/>`+
 `<path d="M-9.6,-34.2H5.6" ${st(1.2)}/>`+dome(-2,-34.2,6.6,6.2,'url(#ag-golddome)',2.6,1)+
 `<circle cx="-4.6" cy="-31.4" r="1.4" fill="#c98e62" ${st(.5)}/><path d="M-6.2,-32.2C-5.8,-34 -3.4,-34 -3,-32.4Z" fill="#fbf6ea" ${st(.5)}/>`+
 /* mahout */
 `<path d="M10.4,-24.4C10,-27.4 10.8,-29.6 12.6,-30C14,-29.4 14.4,-27 14,-24.6Z" fill="#c0552c" ${st(.7)}/><circle cx="12.4" cy="-31.6" r="1.4" fill="#c98e62" ${st(.5)}/><path d="M10.8,-32.4C11.2,-34 13.8,-34 14,-32.4Z" fill="#fbf6ea" ${st(.5)}/><path d="M13.6,-27.6L17,-25.8" ${st(.7,'#4a2a17')}/>`+
 `<path d="M-8.6,-29.4V-44" ${st(.7,'#4a2a17')}/><circle cx="-8.6" cy="-44.4" r=".8" fill="#E6C35C"/>`+banner(-8.8,-43.6,9,'#a3283a');
const army=`<ellipse cx="0" cy="0" rx="16" ry="1.8" fill="${SH}" opacity=".22"/>`+
 `<path d="M-6.2,-3L-4.6,-40" ${st(.9,'#4a2a17')}/><circle cx="-4.6" cy="-40.6" r=".9" fill="#E6C35C"/>`+banner(-4.8,-39.4,12,'#2f7a4a')+
 `<g transform="translate(-9,0)" fill="#a3283a">${soldier}</g><g transform="translate(9.6,.2)" fill="#c08a2c">${soldier}</g><g transform="translate(.4,.6)" fill="#24457e">${soldier}</g>`;

/* ---------------- cartouche and compass rose ---------------- */
const cartP='M-80,-20H-16C-11,-20 -7,-27 0,-28C7,-27 11,-20 16,-20H80C86,-20 89,-11 97,0C89,11 86,20 80,20H16C11,20 7,27 0,28C-7,27 -11,20 -16,20H-80C-86,20 -89,11 -97,0C-89,-11 -86,-20 -80,-20Z';
const palmette=x=>{const s=x<0?-1:1;return `<g transform="translate(${x},0) scale(${s},1)"><path d="M0,0C3,-5 7,-6 10,-4C8,-2 8,2 10,4C7,6 3,5 0,0Z" fill="url(#ag-gold)" ${st(.8,'#7A5414')}/><path d="M4,0H11.5" ${st(1,'#7A5414')}/><circle cx="12.6" r="1.6" fill="#a3283a" ${st(.6,'#7A5414')}/></g>`};
let vine='';[-1,1].forEach(s=>{vine+=`<path d="M${s*70},0C${s*74},-8 ${s*82},-8 ${s*84},-2C${s*85},2 ${s*80},4 ${s*78},1M${s*70},0C${s*74},8 ${s*82},8 ${s*84},2" fill="none" ${st(1,'#E6C35C')}/><circle cx="${s*86.5}" cy="0" r="2.2" fill="#a3283a" ${st(.6,'#E6C35C')}/>`});
let dots='';for(let i=-6;i<=6;i++)dots+=`<circle cx="${i*10}" cy="-20" r=".9"/><circle cx="${i*10}" cy="20" r=".9"/>`;
const cartouche=palmette(-97)+palmette(97)+
 `<path d="${cartP}" transform="translate(2,3)" fill="${SH}" opacity=".25"/>`+
 `<path d="${cartP}" fill="#7b1e2b" ${st(7,'#7b1e2b')}/><path d="${cartP}" fill="url(#ag-gold)" ${st(3.6,'#C9A227')}/>`+
 `<path d="${cartP}" transform="scale(.94,.8)" fill="url(#ag-lapis)" ${st(1.2,'#F3D98B')}/>`+
 `<path d="${cartP}" transform="scale(.9,.71)" fill="none" ${st(.6,'#E6C35C')} stroke-dasharray="1.5 2"/>`+
 `<g fill="#F3D98B">${dots}</g>`+vine+
 `<path d="M0,-25.6L2,-22.6L0,-19.8L-2,-22.6ZM0,25.6L2,22.6L0,19.8L-2,22.6Z" fill="#a3283a" ${st(.5,'#F3D98B')}/>`;
let rose=`<circle r="47" fill="#f8f0dc" opacity=".85"/><circle r="45" fill="none" ${st(6,'#14275E')}/><circle r="48" fill="none" ${st(1,'#8A6418')}/><circle r="42" fill="none" ${st(1,'#C9A227')}/><circle r="48.8" fill="none" ${st(.5,'#C9A227')}/><g fill="#F3D98B">`;
for(let i=0;i<32;i++){const a=Math.PI*i/16;rose+=`<circle cx="${f(45*Math.sin(a))}" cy="${f(-45*Math.cos(a))}" r="${i%2?.7:1.2}"/>`}
rose+=`</g><circle r="30" fill="none" ${st(.7,'#8A6418')} stroke-dasharray="1 2"/>`;
for(let i=0;i<8;i++)rose+=pt(Math.PI/8+i*Math.PI/4,27,3.4,'#a3283a','#6b1420',.5);
for(let i=0;i<4;i++)rose+=pt(Math.PI/4+i*Math.PI/2,34,5.2,'#2f5199','#f8f0dc',.6);
for(let i=0;i<4;i++)rose+=pt(i*Math.PI/2,i?40:43,7,'#F3D98B','#a67c1c',.7);
let pet='';for(let i=0;i<8;i++)pet+=`<ellipse cy="-4.4" rx="1.6" ry="3.4" transform="rotate(${i*45})"/>`;
rose+=`<circle r="8.4" fill="#14275E" ${st(1,'#E6C35C')}/><g fill="#E6C35C" opacity=".95">${pet}</g><circle r="2.6" fill="#a3283a" ${st(.6,'#F3D98B')}/>`+
 `<path d="M0,-49.5C-2.6,-52.6 -2,-55.6 0,-57.6C2,-55.6 2.6,-52.6 0,-49.5ZM0,-50.4C-3.6,-51 -5.6,-53.6 -5.4,-55.4C-3,-55 -1.4,-53 0,-50.4ZM0,-50.4C3.6,-51 5.6,-53.6 5.4,-55.4C3,-55 1.4,-53 0,-50.4Z" fill="url(#ag-gold)" ${st(.6,'#7A5414')}/>`;

return grad+
 sym('a-fort',VB,fort)+sym('a-palace',VB,palace)+sym('a-capital',VB,capital)+sym('a-tomb',VB,tomb)+
 sym('a-mosque',VB,mosque)+sym('a-garden',VB,garden)+sym('a-battle',VB,battle)+sym('a-city',VB,city)+sym('a-shrine',VB,shrine)+
 sym('a-mtn','-20 -24 40 30',mtn)+sym('a-mtn2','-20 -24 40 30',mtn2)+
 sym('a-tree','-8 -22 16 24',tree)+sym('a-tree2','-9 -18 18 20',tree2)+
 sym('a-ship',VB,ship)+sym('a-wave','-13 -5 26 10',wave)+
 sym('a-cavalry','-24 -48 48 52',cavalry)+sym('a-elephant','-24 -48 48 52',elephant)+sym('a-army','-24 -48 48 52',army)+
 sym('a-cartouche','-112 -34 224 68',cartouche)+sym('a-rose','-60 -60 120 120',rose);
})();

/* place kind -> symbol. kind: 'b','k','t','c' (as in scenes.js) or a symbol name
   ('fort','mosque','garden','palace','capital','tomb','shrine','city','battle').
   name (optional, the place label) refines the choice. */
const ART_FORTS=/fort|chittor|ranthambore|asirgarh|kalinjar|raigad|daulatabad|golconda|jinji|purandar|kangra|gwalior|rohtas/i;
function artKind(kind,name){const n=name||'';
 if(kind==='b')return 'battle';
 if(kind==='t'){if(/bagh|garden/i.test(n))return 'garden';if(/shrine|dargah|chishti|amritsar|mecca/i.test(n))return 'shrine';if(/masjid|mosque/i.test(n))return 'mosque';return 'tomb'}
 if(kind==='k'){if(ART_FORTS.test(n)&&!/fatehpur/i.test(n))return 'fort';if(/ibadat|masjid|mosque/i.test(n))return 'mosque';return 'capital'}
 if(kind==='c'){if(ART_FORTS.test(n))return 'fort';if(/bagh|garden/i.test(n))return 'garden';if(/masjid|mosque/i.test(n))return 'mosque';return 'city'}
 return kind}
/* a place icon centred at x,y, s map units square */
function artIcon(kind,x,y,s,name){const k=artKind(kind,name),h=s/2;
 return `<use href="#a-${k}" class="art-ic art-${k}" x="${(x-h).toFixed(1)}" y="${(y-h).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}"/>`}

/* which march token each chapter uses (fallback: cavalry) */
const ART_MARCH={fergana:'cavalry',kabul:'cavalry',panipat:'army',khanwa:'cavalry',humayun:'cavalry',sur:'cavalry',akbar1:'elephant',akbar2:'elephant',akbar3:'elephant',jahangir:'elephant',shahjahan:'elephant',succession:'army',rebels:'army',deccan:'elephant',decline:'cavalry'};
/* inner SVG for the marcher <g> that carries <animateMotion> (no rotate attribute).
   Feet sit on the route line. dir<0 mirrors the figure to face west. */
function artMarcher(kind,u,dir){const s=u*(kind==='elephant'?76:kind==='army'?66:70),w=s,h=s*52/48;
 return `<g class="art-trot"${dir<0?' transform="scale(-1,1)"':''}><use href="#a-${kind||'cavalry'}" x="${(-w/2).toFixed(1)}" y="${(-h*48/52).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/></g>`}

/* deterministic ships and waves inside a rectangle (map units). Pass boxes that lie
   entirely at sea; land drawn afterwards hides any edge overlap anyway. */
const ART_SEAS=[[61.5,21,71.2,9],[83.8,19,91.6,11]];
function artSea(x0,y0,x1,y1,u){u=u||1;const W=x1-x0,H=y1-y0;let seed=Math.abs(Math.round(x0*7+y0*13))%2147483647||1;
 const rnd=()=>(seed=seed*16807%2147483647)/2147483647;let s='';
 const cols=Math.max(1,Math.round(W/(70*u))),rows=Math.max(1,Math.round(H/(55*u))),ships=Math.max(1,Math.round(cols*rows/7));
 const cells=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)cells.push([c,r]);
 cells.forEach(([c,r],i)=>{const x=x0+(c+.2+rnd()*.6)*W/cols,y=y0+(r+.2+rnd()*.6)*H/rows;
  if(i%Math.max(1,Math.floor(cells.length/ships))===Math.floor(cells.length/ships/2)&&s.split('a-ship').length<=ships){const z=38*u,fl=rnd()<.4;
   s+=`<g class="art-bob" style="animation-delay:-${(rnd()*4).toFixed(1)}s"><use href="#a-ship" x="${(x-z/2).toFixed(1)}" y="${(y-z/2).toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}"${fl?` transform="translate(${(2*x).toFixed(1)},0) scale(-1,1)"`:''}/></g>`}
  else{const z=30*u;s+=`<use href="#a-wave" x="${(x-z/2).toFixed(1)}" y="${(y-z*.19).toFixed(1)}" width="${z.toFixed(1)}" height="${(z*.385).toFixed(1)}" opacity=".85"/>`}});
 return `<g class="art-sea" style="pointer-events:none">${s}</g>`}

/* a title cartouche with lettering, centred at x,y, w map units wide */
function artTitle(text,x,y,w,sub){const h=w*68/224,fs=w*(text.length>8?.074:.085);
 return `<g class="art-title" style="pointer-events:none"><use href="#a-cartouche" x="${(x-w/2).toFixed(1)}" y="${(y-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/><text x="${x.toFixed(1)}" y="${(y+fs*(sub?.06:.36)).toFixed(1)}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${fs.toFixed(1)}" letter-spacing="${(fs*.1).toFixed(1)}" fill="#F3D98B" stroke="#14275E" stroke-width="${(fs*.06).toFixed(2)}" paint-order="stroke">${text}</text>${sub?`<text x="${x.toFixed(1)}" y="${(y+fs*.86).toFixed(1)}" text-anchor="middle" font-family="EB Garamond,serif" font-style="italic" font-size="${(fs*.46).toFixed(1)}" fill="#f8f0dc">${sub}</text>`:''}</g>`}

const ART_CSS=`
svg .art-ic{transition:transform .25s ease,filter .25s ease;transform-box:fill-box;transform-origin:50% 85%}
svg .mk:hover .art-ic{transform:translateY(-6%) scale(1.08);filter:drop-shadow(0 2px 1.5px rgba(40,20,5,.35))}
svg .art-bob{transform-box:fill-box;transform-origin:50% 80%;animation:art-bob 4.6s ease-in-out infinite}
@keyframes art-bob{0%,100%{transform:translateY(0) rotate(-1.6deg)}50%{transform:translateY(-4%) rotate(1.8deg)}}
svg .art-flag{transform-box:fill-box;transform-origin:0 50%;animation:art-flag 1.3s ease-in-out infinite alternate}
@keyframes art-flag{from{transform:scaleY(.82) skewY(-3deg)}to{transform:scaleY(1.06) skewY(3deg)}}
svg .art-trot>use{transform-box:fill-box;transform-origin:50% 100%;animation:art-trot .36s ease-in-out infinite alternate}
@keyframes art-trot{from{transform:translateY(0)}to{transform:translateY(-4%)}}
@media (prefers-reduced-motion:reduce){svg .art-bob,svg .art-flag,svg .art-trot>use{animation:none}svg .art-ic{transition:none}svg .mk:hover .art-ic{transform:none}}
`;

/* put the defs into <svg id="map"> and the CSS into <head>; safe to call twice */
function artInstall(svg){svg=svg||document.getElementById('map');if(!svg||document.getElementById('a-fort'))return;
 const d=svg.querySelector('defs')||svg.insertBefore(document.createElementNS('http://www.w3.org/2000/svg','defs'),svg.firstChild);
 d.insertAdjacentHTML('beforeend',ART_DEFS);
 const s=document.createElement('style');s.id='art-css';s.textContent=ART_CSS;document.head.appendChild(s)}
if(typeof document!=='undefined'&&document.getElementById('map'))artInstall();
