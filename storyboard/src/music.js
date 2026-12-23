/* music.js - procedural Indo-Persian background score for the Mughal storyboard.
   Everything is synthesised live with the Web Audio API: no audio files, no
   licences, nothing to fetch (works under a strict CSP).
   - tanpura drone: additive body + "jawari" partials through a sweeping formant,
     slightly detuned so the partials beat (the shimmer)
   - sitar / santoor / rabab: Karplus-Strong strings (allpass-tuned, cached),
     sitar meend by bending playback rate, sympathetic (tarb) string swells
   - sarangi / shehnai / ney leads: one continuous voice per phrase with meend
     glides, kan grace notes, andolan, delayed vibrato and re-bowing
   - naqqara, tabla (keherwa), daf (6/8): pitch-swept sines + filtered noise
   - generated stereo convolution reverb
   Melodies come from raga grammar: aroha/avaroha ladders, pakad phrases,
   vadi/samvadi-weighted resting notes, alap rubato and gat phrases on the tala
   grid. Each mood moves through randomly chosen sections (alap, gat, shimmer,
   rest...) so nothing loops.
   API: Music.start() stop() setMood(n) setVolume(v) mute(b) isOn() duck(b) sting(k) */
const Music=(()=>{
'use strict';
const SA=138.59,VKEY='mughal-music-vol',FADE=3;
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)],rr=(a,b)=>a+R()*(b-a);
const hz=s=>SA*Math.pow(2,s/12),pc=s=>((s%12)+12)%12;
function wpick(o){let s=0,k;for(k in o)s+=o[k];let x=R()*s;for(k in o){x-=o[k];if(x<=0)return k}return k}

/* ---------- ragas (semitones from Sa; tw = resting-note weights, vadi highest) ---------- */
const RAGAS={
 marwa:{name:'Marwa',pcs:[0,1,4,6,9,11],asc:[0,1,4,6,9,11],desc:[0,1,4,6,9,11],tw:{1:3,9:2.6,4:1.4,11:.8,0:.5},
  pakad:[[9,6,4,1],[4,6,9,6,4,1],[-1,1,-3,-1,0],[6,9,11,13,11,9],[-3,-1,1,4,6,4,1]],drone:-1},
 khamaj:{name:'Khamaj',pcs:[0,2,4,5,7,9,10,11],asc:[0,4,5,7,9,11],desc:[0,2,4,5,7,9,10],tw:{4:3,10:2,0:2,7:1.5,5:1},
  pakad:[[10,9,7,5,4],[4,5,7,9,10,9,7],[5,4,2,0],[0,4,5,7,9,11,12],[12,10,9,7,5,4]],drone:-5},
 todi:{name:'Miyan ki Todi',pcs:[0,1,3,6,7,8,11],asc:[0,1,3,6,8,11],desc:[0,1,3,6,7,8,11],tw:{8:3,3:2.5,0:2,1:1,6:1},
  pakad:[[-4,-1,0,1,3,1,0],[1,3,6,3,1,0],[8,7,6,3,1,3,1,0],[3,6,8,11,12]],drone:-5},
 darbari:{name:'Darbari Kanada',pcs:[0,2,3,5,7,8,10],asc:[0,2,3,5,7,8,10],desc:[0,2,3,5,7,8,10],tw:{2:3,7:2.5,0:2,3:1.5,5:1},andolan:[3,8],
  pakad:[[3,5,2,0],[-4,-2,0],[8,10,7],[5,7,3,5,2,0],[0,2,-2,-4,-2,0],[7,8,10,12]],drone:-5},
 yaman:{name:'Yaman',pcs:[0,2,4,6,7,9,11],asc:[0,2,4,6,9,11],desc:[0,2,4,6,7,9,11],tw:{4:3,11:2.5,0:2,7:1.5,2:1},
  pakad:[[-1,2,4,2,0],[4,6,7,6,4,2],[-1,2,4,6,9,11,12],[12,11,9,7,6,4,2,0],[2,4,6,4,2,-1,2,0]],drone:-5},
 bhairavi:{name:'Bhairavi',pcs:[0,1,3,5,7,8,10],asc:[0,1,3,5,7,8,10],desc:[0,1,3,5,7,8,10],tw:{5:3,0:2.5,7:1.5,3:1.2,8:1},
  pakad:[[5,3,1,0],[3,5,7,8,7],[8,7,5,3,1,0],[-2,0,1,0],[7,8,10,12,10,8,7]],drone:-5}
};

/* ---------- moods: secs name -> [weight, minSec, maxSec] ---------- */
const MOODS={
 opening:{raga:'marwa',lo:-5,hi:14,drone:{g:1,rate:1.45},beat:1,cycle:8,first:'alap',
  secs:{alap:[4,24,46],shimmer:[2,16,26],rest:[2,10,16]},lead:'sarangi',leadOct:12,pluck:'santoor',pluckOct:12,slow:1.25,gap:[2.5,6]},
 youth:{raga:'khamaj',lo:-5,hi:14,drone:{g:.85,rate:1.3},beat:.36,cycle:6,first:'gat',perc:'daf',
  secs:{alap:[2,18,30],gat:[4,30,50],gatS:[2,20,34],rest:[1,8,12]},lead:'ney',leadOct:12,pluck:'rabab',pluck2:'santoor',pluckOct:12,slow:1,gap:[1.5,4]},
 war:{raga:'todi',lo:-7,hi:12,drone:{g:1.1,rate:1.5},beat:.8,cycle:8,first:'pulse',perc:'naqqara',restPerc:2,
  secs:{pulse:[4,24,40],gat:[2,20,32],rest:[2,10,18]},lead:'sarangi',leadOct:0,pluck:'sitar',pluckOct:0,slow:.95,gap:[2,5]},
 court:{raga:'darbari',lo:-5,hi:14,drone:{g:.9,rate:1.35},beat:.75,cycle:8,first:'alapP',perc:'tabla',
  secs:{alapP:[2,20,34],gat:[4,30,50],shehnai:[3,24,40],rest:[1,8,12]},lead:'shehnai',leadOct:12,pluck:'sitar',pluckOct:12,slow:1.1,gap:[1.5,4]},
 taj:{raga:'yaman',lo:-5,hi:14,drone:{g:.9,rate:1.5},beat:1,cycle:8,first:'shimmer',
  secs:{alap:[3,24,40],shimmer:[3,20,32],alapP:[1,16,24],rest:[1,10,16]},lead:'sarangi',leadOct:12,pluck:'santoor',pluckOct:12,slow:1.45,gap:[3,7]},
 decline:{raga:'bhairavi',lo:-5,hi:12,drone:{g:.85,rate:1.6},beat:1,cycle:8,first:'alap',
  secs:{alap:[4,22,36],alapP:[2,16,26],rest:[3,12,20]},lead:'sarangi',leadOct:12,pluck:'sitar',pluckOct:12,slow:1.4,gap:[3.5,8]}
};
// section -> [runner, percussion: 0 none, 1 full, -1 use cfg.restPerc]
const TYPES={alap:['alap',0],alapP:['palap',0],shimmer:['shim',0],gat:['gat',1],gatS:['gat2',1],pulse:['alap',1],shehnai:['alap',1],rest:['rest',-1]};

/* ---------- mixer channels: gain, reverb send, pan, filters ---------- */
const CHANS={
 drone:{g:.18,send:.35,pan:0,f:[['lowpass',4200,.5]]},
 sitar:{g:.3,send:.4,pan:-.22,f:[['highpass',110,.7],['peaking',1500,1.3,5],['lowpass',5200,.6]]},
 santoor:{g:.24,send:.55,pan:.25,f:[['highpass',150,.7],['lowpass',5000,.6]]},
 rabab:{g:.32,send:.35,pan:-.18,f:[['peaking',380,1,4],['lowpass',3200,.6]]},
 tarb:{g:.1,send:.9,pan:.12,f:[['lowpass',3800,.6]]},
 sarangi:{g:.15,send:.5,pan:.12,f:[['highpass',150,.7],['peaking',850,1.4,4],['peaking',2400,2,3],['lowpass',3000,.6]]},
 shehnai:{g:.12,send:.45,pan:.1,f:[['highpass',260,.7],['peaking',1150,1.6,6],['peaking',2700,2,3],['lowpass',3600,.6]]},
 ney:{g:.15,send:.55,pan:.15,f:[['lowpass',2300,.6]]},
 perc:{g:.38,send:.22,pan:-.12,f:[['lowpass',4500,.6]]},
 bell:{g:.1,send:.8,pan:0,f:[['lowpass',5000,.6]]}
};
const LEAD={sarangi:{att:.28,rel:.9,vr:5.2,vd:16,rebow:1},shehnai:{att:.07,rel:.35,vr:5.8,vd:11,rebow:1},ney:{att:.16,rel:.5,vr:4.8,vd:9,rebow:0}};
const KS={sitar:{t60:3.8,damp:.16,pos:.13,exc:.15,dur:3.6},santoor:{t60:2.4,damp:.28,pos:.22,exc:.5,dur:2.6,course:4},rabab:{t60:.95,damp:.45,pos:.18,exc:.45,dur:1.4}};
const DR={
 L:{f0:120,f1:58,sw:.1,dec:1.1,n:.35,nf:260,nq:.9,nd:.15},
 H:{f0:210,f1:150,sw:.06,dec:.5,a:.8,n:.45,nf:700,nq:1,nd:.07},
 na:{f0:hz(12),dec:.45,a:.6,h:[2,.35,.25],n:.12,nf:2600,nq:1.5,nd:.03},
 tin:{f0:hz(12),dec:.3,a:.4,h:[3,.25,.15],n:.08,nf:3000,nq:2,nd:.02},
 ge:{f0:88,f1:78,f2:96,sw:.05,dec:.55,a:.8,n:.15,nf:300,nq:.8,nd:.05},
 ka:{f0:140,f1:110,dec:.07,a:.3,n:.35,nf:900,nq:.8,nd:.05},
 ti:{f0:hz(12)*1.02,dec:.08,a:.35,n:.2,nf:2200,nq:1.2,nd:.03},
 dum:{f0:95,f1:68,sw:.07,dec:.5,n:.3,nf:180,nq:.7,nd:.08},
 tak:{f0:440,f1:380,dec:.09,a:.25,n:.45,nf:1900,nq:1.2,nd:.06}
};
const STROKE={dha:['na','ge'],dhi:['tin','ge']};
const PAT={
 tabla:[[[0,'dha',1],[1,'ge',.5],[2,'na',.7],[3,'tin',.6],[4,'na',.8],[5,'ka',.5],[6,'dhi',.8],[7,'na',.6]],
  [[0,'dha',1],[1,'ge',.45],[1.5,'na',.4],[2,'na',.7],[3,'tin',.55],[4,'na',.75],[5,'ka',.5],[5.5,'ge',.35],[6,'dhi',.8],[7,'na',.6],[7.5,'na',.4]]],
 tablaFill:[[0,'dha',1],[1,'ti',.5],[1.5,'ti',.45],[2,'na',.6],[2.5,'ka',.4],[3,'dha',.7],[4,'na',.8],[5,'ka',.5],[6,'ti',.55],[6.5,'ti',.5],[7,'ka',.5],[7.25,'ti',.45],[7.5,'dha',.75]],
 daf:[[[0,'dum',1],[2,'tak',.5],[3,'dum',.7],[4,'tak',.6]],[[0,'dum',1],[1,'tak',.3],[2,'tak',.55],[3,'dum',.7],[4,'tak',.5],[5,'tak',.35]]],
 dafFill:[[0,'dum',1],[1,'tak',.4],[2,'tak',.5],[3,'dum',.8],[3.5,'tak',.4],[4,'dum',.7],[4.5,'tak',.45],[5,'tak',.6],[5.5,'tak',.5]],
 naqqara:[[[0,'L',1],[2,'L',.55],[3,'H',.4],[4,'L',.85],[6,'H',.5],[7,'H',.35]],[[0,'L',.9],[4,'L',.6]],[[0,'L',1],[1.5,'H',.35],[2,'L',.5],[4,'L',.8],[5.5,'H',.4],[6,'H',.45],[7,'L',.45]]]
};

/* ---------- sound sources ---------- */
function makeIR(ctx,sec){
 const sr=ctx.sampleRate,n=Math.floor(sec*sr),pd=Math.floor(.018*sr),b=ctx.createBuffer(2,n,sr);
 for(let c=0;c<2;c++){const d=b.getChannelData(c);let lp=0;
  for(let i=pd;i<n;i++){const t=(i-pd)/sr,env=Math.pow(10,-3*t/2.8)*(t<.01?t/.01:1),a=Math.min(.93,.3+t*.35);
   lp+=(R()*2-1-lp)*(1-a);d[i]=lp*env}}
 return b}
function Kit(ctx){
 const k={ctx,ks:new Map(),waves:{}},sr=ctx.sampleRate,n=Math.floor(sr*2),nb=ctx.createBuffer(1,n,sr),d=nb.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=R()*2-1;k.noise=nb;
 const W=a=>{const re=new Float32Array(a.length+1),im=new Float32Array(a.length+1);a.forEach((v,i)=>im[i+1]=v);return ctx.createPeriodicWave(re,im)};
 const H=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
 k.waves.tanBody=W(H(14,h=>Math.pow(h,-1.15)));
 k.waves.tanJaw=W(H(26,h=>h<4?0:Math.pow(h,-.55)));
 k.waves.sarangi=W(H(16,h=>(h%2?1:.85)/h));
 k.waves.shehnai=W([1,.75,.95,.5,.62,.4,.42,.26,.24,.14,.12,.07]);
 k.waves.ney=W([1,.32,.16,.07,.03]);
 k.ir=makeIR(ctx,3.2);
 return k}
// Karplus-Strong with an allpass fractional delay so every pitch is exact; rendered at 24 kHz, cached per pitch
function ks(kit,inst,semi){
 const key=inst+semi;let b=kit.ks.get(key);if(b)return b;
 const o=KS[inst],sr=24000,len=Math.floor(o.dur*sr),data=new Float32Array(len),ap=new Float32Array(len);
 const one=f=>{const w=o.damp,P=sr/f,N=Math.max(2,Math.floor(P-w-.5)),D=P-w-N,C=(1-D)/(1+D),g=Math.pow(10,-3/(o.t60*f));
  const ex=new Float32Array(N);let lp=0;for(let i=0;i<N;i++){lp+=(R()*2-1-lp)*(1-o.exc);ex[i]=lp}
  if(o.pos){const q=Math.max(1,Math.round(N*o.pos)),c=ex.slice();for(let i=0;i<N;i++)ex[i]=c[i]-c[(i+q)%N]}
  let m=0;for(let i=0;i<N;i++)m+=ex[i];m/=N;
  const v=new Float32Array(len);ap.fill(0);
  for(let n=0;n<len;n++){let x=n<N?ex[n]-m:0;
   if(n>=N+1)x+=g*((1-w)*ap[n-N]+w*ap[n-N-1]);else if(n===N)x+=g*(1-w)*ap[0];
   v[n]=x;ap[n]=C*x+(n?v[n-1]-C*ap[n-1]:0)}
  for(let n=0;n<len;n++)data[n]+=v[n]};
 one(hz(semi));if(o.course)one(hz(semi)*Math.pow(2,o.course/1200));
 let pk=1e-9;for(let n=0;n<len;n++)pk=Math.max(pk,Math.abs(data[n]));
 const fl=Math.floor(len*.9);for(let n=0;n<len;n++)data[n]=data[n]/pk*.9*(n>fl?(len-n)/(len-fl):1);
 b=kit.ctx.createBuffer(1,len,sr);b.getChannelData(0).set(data);kit.ks.set(key,b);return b}

function chan(e,s){
 const c=e.ctx,inp=c.createGain();inp.gain.value=s.g;let n=inp;
 for(const f of s.f){const b=c.createBiquadFilter();b.type=f[0];b.frequency.value=f[1];b.Q.value=f[2];if(f[3]!=null)b.gain.value=f[3];n.connect(b);n=b}
 if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=s.pan;n.connect(p);n=p}
 n.connect(e.dry);const w=c.createGain();w.gain.value=s.send;n.connect(w);w.connect(e.wet);
 return {in:inp,g:inp}}
function log(e,t,semi,inst){if(e.G.log)e.G.log.push([+t.toFixed(3),semi,inst])}

function tanpura(e,t,f,v){
 const c=e.ctx,k=e.kit,out=e.ch.drone.in,end=t+7.5;
 const a=c.createOscillator();a.setPeriodicWave(k.waves.tanBody);a.frequency.value=f;a.detune.value=rr(-2,2);
 const ga=c.createGain();ga.gain.setValueAtTime(0,t);ga.gain.linearRampToValueAtTime(v,t+.02);ga.gain.exponentialRampToValueAtTime(v*.35,t+2.2);
 ga.gain.exponentialRampToValueAtTime(v*.03,t+7);ga.gain.linearRampToValueAtTime(0,end);
 const b=c.createOscillator();b.setPeriodicWave(k.waves.tanJaw);b.frequency.value=f*1.0009;
 const bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.4;bp.frequency.setValueAtTime(Math.min(f*3,3000),t);
 bp.frequency.exponentialRampToValueAtTime(Math.min(f*10,3800),t+1.3);bp.frequency.exponentialRampToValueAtTime(Math.min(f*4,3000),t+6);
 const gb=c.createGain();gb.gain.setValueAtTime(0,t);gb.gain.linearRampToValueAtTime(v*.12,t+.04);gb.gain.linearRampToValueAtTime(v*.5,t+.8);
 gb.gain.exponentialRampToValueAtTime(v*.04,t+6.5);gb.gain.linearRampToValueAtTime(0,end);
 a.connect(ga);ga.connect(out);b.connect(bp);bp.connect(gb);gb.connect(out);a.start(t);b.start(t);a.stop(end);b.stop(end)}

function pluck(e,inst,t,semi,v,tarb,endAt){
 const c=e.ctx,b=ks(e.kit,inst,semi),s=c.createBufferSource(),g=c.createGain();s.buffer=b;
 let stop=t+b.duration;g.gain.setValueAtTime(v,t);
 if(endAt&&endAt<stop){g.gain.setValueAtTime(v,Math.max(t,endAt-.6));g.gain.linearRampToValueAtTime(0,endAt);stop=endAt}
 s.connect(g);g.connect(e.ch[inst].in);s.start(t);s.stop(stop);log(e,t,semi,inst);
 if(tarb&&e.raga.pcs.includes(pc(semi))&&R()<.55){
  const s2=c.createBufferSource(),g2=c.createGain(),up=semi+12<=40?semi+12:semi;s2.buffer=ks(e.kit,inst,up);
  g2.gain.setValueAtTime(0,t+.03);g2.gain.linearRampToValueAtTime(v*.5,t+.3);s2.connect(g2);g2.connect(e.ch.tarb.in);s2.start(t+.03);s2.stop(t+.03+s2.buffer.duration)}
 return s}

function bowed(e,kind,t0,notes){
 const c=e.ctx,P=LEAD[kind],o=c.createOscillator();o.setPeriodicWave(e.kit.waves[kind]);
 const lfo=c.createOscillator();lfo.frequency.value=rr(P.vr*.92,P.vr*1.08);const vg=c.createGain();vg.gain.setValueAtTime(0,t0);lfo.connect(vg);vg.connect(o.detune);
 const env=c.createGain(),E=env.gain,F=o.frequency;o.connect(env);env.connect(e.ch[kind].in);
 let t=t0,pf=hz(notes[0].p),pv=notes[0].v;F.setValueAtTime(pf,t0);E.setValueAtTime(0,t0);E.linearRampToValueAtTime(pv,t0+P.att);
 const and=e.raga.andolan;
 notes.forEach((n,i)=>{const f=hz(n.p);let settle=t+.05;
  if(i>0){
   if(n.g){F.exponentialRampToValueAtTime(pf,t);F.exponentialRampToValueAtTime(f,t+n.g);settle=t+n.g;E.linearRampToValueAtTime(pv,t);E.linearRampToValueAtTime(n.v,t+Math.max(.1,n.g))}
   else{if(n.kan!=null){const fk=hz(n.kan);F.exponentialRampToValueAtTime(pf,t);F.exponentialRampToValueAtTime(fk,t+.035);F.exponentialRampToValueAtTime(fk,t+.09);F.exponentialRampToValueAtTime(f,t+.14);settle=t+.14}
    else{F.exponentialRampToValueAtTime(pf,t);F.exponentialRampToValueAtTime(f,t+.05)}
    if(P.rebow){E.linearRampToValueAtTime(pv,t-.03);E.linearRampToValueAtTime(pv*.55,t+.02);E.linearRampToValueAtTime(n.v,t+.12)}
    else{E.linearRampToValueAtTime(pv,t);E.linearRampToValueAtTime(n.v,t+.1)}}
  }
  log(e,t,n.p,kind);
  vg.gain.linearRampToValueAtTime(P.vd*.12,t+.05);if(n.d>.5)vg.gain.linearRampToValueAtTime(P.vd,t+Math.min(.6,n.d*.7));
  if(and&&kind!=='ney'&&and.includes(pc(n.p))&&n.d>1){let ts=settle+.25,lo=1;while(ts+.42<t+n.d-.15){F.exponentialRampToValueAtTime(lo?f*Math.pow(2,-.4/12):f,ts);lo^=1;ts+=.42}F.exponentialRampToValueAtTime(f,Math.min(ts+.2,t+n.d-.08))}
  if(n.d>1.6&&i<notes.length-1)E.linearRampToValueAtTime(n.v*1.12,t+n.d*.55);
  pf=f;pv=n.d>1.6&&i<notes.length-1?n.v*1.12:n.v;t+=n.d});
 F.exponentialRampToValueAtTime(pf,t);E.linearRampToValueAtTime(pv*.8,t);E.linearRampToValueAtTime(0,t+P.rel);
 if(kind==='ney'){const ns=c.createBufferSource();ns.buffer=e.kit.noise;ns.loop=true;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1400;bp.Q.value=.8;const ng=c.createGain();ng.gain.value=.05;ns.connect(bp);bp.connect(ng);ng.connect(env);ns.start(t0);ns.stop(t+P.rel+.05)}
 o.start(t0);lfo.start(t0);o.stop(t+P.rel+.05);lfo.stop(t+P.rel+.05);
 return t+P.rel}

function hit(e,t,o,v){
 const c=e.ctx,out=e.ch.perc.in;
 const s=c.createOscillator(),g=c.createGain();s.frequency.setValueAtTime(o.f0,t);
 if(o.f1)s.frequency.exponentialRampToValueAtTime(o.f1,t+(o.sw||.08));if(o.f2)s.frequency.exponentialRampToValueAtTime(o.f2,t+o.dec*.7);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*(o.a||1),t+.004);g.gain.exponentialRampToValueAtTime(v*.001,t+o.dec);
 s.connect(g);g.connect(out);s.start(t);s.stop(t+o.dec+.02);
 if(o.h){const s2=c.createOscillator(),g2=c.createGain();s2.frequency.value=o.f0*o.h[0];g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(v*o.h[1],t+.004);
  g2.gain.exponentialRampToValueAtTime(v*.001,t+o.h[2]);s2.connect(g2);g2.connect(out);s2.start(t);s2.stop(t+o.h[2]+.02)}
 if(o.n){const ns=c.createBufferSource(),bp=c.createBiquadFilter(),g3=c.createGain();ns.buffer=e.kit.noise;bp.type='bandpass';bp.frequency.value=o.nf;bp.Q.value=o.nq;
  g3.gain.setValueAtTime(v*o.n,t);g3.gain.exponentialRampToValueAtTime(v*o.n*.001,t+o.nd);ns.connect(bp);bp.connect(g3);g3.connect(out);ns.start(t,R()*1.5);ns.stop(t+o.nd+.02)}}
function stroke(e,t,name,v){t=Math.max(0,t);(STROKE[name]||[name]).forEach(n=>hit(e,t,DR[n],v))}
function bell(e,t,f,v,dec,endAt,out){
 const c=e.ctx;out=out||e.ch.bell.in;[[1,1,1],[2,.5,.7],[2.76,.35,.5],[4.07,.2,.35],[5.4,.12,.25]].forEach(([r,a,d])=>{
  if(f*r>6000)return;const s=c.createOscillator(),g=c.createGain(),D=dec*d,end=endAt?Math.min(endAt,t+D):t+D;s.frequency.value=f*r;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.006);g.gain.exponentialRampToValueAtTime(v*a*.003,end);g.gain.linearRampToValueAtTime(0,end+.02);
  s.connect(g);g.connect(out);s.start(t);s.stop(end+.03)})}

/* ---------- melody generator (raga grammar) ---------- */
function Gen(r,lo,hi){
 const inR=a=>{const o=[];for(let s=lo;s<=hi;s++)if(a.includes(pc(s)))o.push(s);return o};
 const asc=inR(r.asc),desc=inR(r.desc),all=inR(r.pcs);let cur=0;
 const up=x=>asc.find(v=>v>x),dn=x=>{for(let i=desc.length-1;i>=0;i--)if(desc[i]<x)return desc[i]};
 function target(){for(let k=0;k<6;k++){const p=+wpick(r.tw),c=all.filter(s=>pc(s)===p&&s!==cur&&Math.abs(s-cur)<=9);if(c.length)return pick(c)}
  const c=all.filter(s=>s!==cur&&Math.abs(s-cur)<=7);return c.length?pick(c):0}
 function walk(to){const o=[];let c=cur,g=0;while(c!==to&&g++<14){const n=to>c?up(c):dn(c);if(n===undefined)break;o.push(n);c=n;if((to>cur&&c>to)||(to<cur&&c<to))break}return o}
 function phrase(){let p=null;
  if(R()<.3){const pk=pick(r.pakad);let best=null;for(const sh of [0,12,-12]){const q=pk.map(x=>x+sh);if(q.every(x=>x>=lo&&x<=hi)){const d=Math.abs(q[0]-cur);if(!best||d<best.d)best={q,d}}}if(best)p=best.q}
  if(!p){p=walk(target());if(R()<.45)p.unshift(cur);
   if(p.length>=2&&R()<.3){const L=p[p.length-1],dir=L>p[p.length-2]?1:-1,o=dir>0?up(L):dn(L);if(o!==undefined&&(dir>0?dn(o):up(o))===L)p.push(o,L)}}
  if(!p.length)p=[cur];cur=p[p.length-1];return p}
 return {phrase,all,above:x=>all.find(v=>v>x)}}

/* ---------- section runners: each schedules from t and returns when the next phrase may start ---------- */
const strong=(e,s)=>(e.raga.tw[pc(s)]||0)>=2;
function grid(e,t,beats){const q=beats*e.cfg.beat;return e.t0+Math.ceil((t-e.t0)/q-1e-6)*q}
function runAlap(e,t){
 const c=e.cfg,ph=e.gen.phrase(),sl=c.slow,notes=[];
 ph.forEach((p,i)=>{const last=i===ph.length-1,d=(last?rr(2.2,4.2):rr(.42,.95)*(strong(e,p)?1.6:1))*sl,
  g=i>0&&R()<.38?Math.min(rr(.16,.42)*sl,d*.6):0,ab=e.gen.above(p),kan=i>0&&!g&&R()<.18&&ab!==undefined?ab+c.leadOct:null;
  notes.push({p:p+c.leadOct,d,g,v:rr(.72,1),kan})});
 const end=bowed(e,c.lead,t,notes);
 if(R()<.35){const ins=c.pluck==='rabab'?'santoor':c.pluck;pluck(e,ins,end-rr(.6,1.6),ph[ph.length-1]+c.pluckOct,.3,true)}
 return end+rr(c.gap[0],c.gap[1])}
function trem(e,inst,t,semi,v,dur){let tt=t,k=0;while(tt<t+dur){pluck(e,inst,tt,semi,v*(k?.55*(1-(tt-t)/dur*.6):1));tt+=rr(.11,.15);k++}return tt}
function runPAlap(e,t){
 const c=e.cfg,ph=e.gen.phrase(),o=c.pluckOct,inst=c.pluck;let tt=t,src=null,ps=0,base=0;
 ph.forEach((p,i)=>{const last=i===ph.length-1,d=(last?rr(1.8,3):rr(.38,.9)*(strong(e,p)?1.4:1))*c.slow;
  if(inst==='sitar'&&src&&i>0&&Math.abs(p-ph[i-1])<=3&&tt-ps<1.8&&R()<.4){
   src.playbackRate.setValueAtTime(Math.pow(2,(ph[i-1]-base)/12),tt);src.playbackRate.linearRampToValueAtTime(Math.pow(2,(p-base)/12),tt+Math.min(.3,d*.6));log(e,tt,p+o,inst+'-meend')}
  else if(inst==='santoor'&&last&&R()<.5){trem(e,inst,tt,p+o,rr(.5,.7),rr(1,1.8));src=null}
  else{src=pluck(e,inst,tt,p+o,rr(.6,.9),inst==='sitar');ps=tt;base=p}
  tt+=d});
 return tt+rr(c.gap[0],c.gap[1])*.8}
function runGat(e,t,inst){
 const c=e.cfg,B=c.beat,half=c.cycle/2,o=c.pluckOct;let tt=grid(e,t,half);
 const ph=e.gen.phrase(),cells=c.cycle===6?[[1],[2],[1,1],[.5,.5],[1.5,.5],[2,1]]:[[1],[1,1],[.5,.5],[1.5,.5],[2],[.5,.5,1]];
 const bt=[];while(bt.length<ph.length-1)bt.push(...pick(cells));bt.length=Math.max(0,ph.length-1);
 for(let i=0;i<ph.length-1;i++){const v=rr(.55,.8)*(strong(e,ph[i])?1.1:1);pluck(e,inst,tt,ph[i]+o,v,inst==='sitar');
  if(bt[i]>=1&&inst!=='sitar'&&R()<.5)pluck(e,inst,tt+B*.5,ph[i]+o,v*.5);tt+=bt[i]*B}
 const tf=grid(e,tt,half),hold=Math.round(rr(1,half))*B,L=ph[ph.length-1]+o;
 if(inst==='sitar'||R()<.5)pluck(e,inst,tf,L,.85,inst==='sitar');else trem(e,inst,tf,L,.75,hold*.8);
 return tf+hold+(R()<.4?half*B:0)}
function runShim(e,t){
 const c=e.cfg,all=e.gen.all.filter(s=>s>=-1&&s<=14),n=3+Math.floor(R()*3);let i=Math.floor(R()*Math.max(1,all.length-n*2)),tt=t;
 const seq=[];for(let k=0;k<n&&i<all.length;k++){seq.push(all[i]);i+=R()<.5?2:1}
 if(R()<.35)seq.reverse();
 seq.forEach((p,k)=>{const last=k===seq.length-1;if(last&&R()<.4)trem(e,c.pluck,tt,p+c.pluckOct,.45,rr(.8,1.4));else pluck(e,c.pluck,tt,p+c.pluckOct,rr(.4,.6)*(k?1:1.15),c.pluck==='sitar');tt+=rr(.2,.42)*c.slow});
 return tt+rr(c.gap[0],c.gap[1])}
function runRest(e,t){if(R()<.45)bell(e,rr(t+1,Math.max(t+1.5,e.secEnd-3)),hz(pick([12,24])),.22,3.5);return Math.max(t+1,e.secEnd)}

/* ---------- engine (one per mood, cross-faded) ---------- */
function newSection(e,t,force){
 const S=e.cfg.secs;let name=force;
 if(!name||!S[name]){const w={};for(const k in S)w[k]=S[k][0]*(e.sec&&k===e.sec.name?.15:1);name=wpick(w)}
 const ty=TYPES[name],s={name,start:t,run:ty[0],perc:ty[1]<0?(e.cfg.restPerc||0):ty[1]};
 if(e.sec)e.sec.end=t;e.sec=s;e.secs.push(s);if(e.secs.length>40)e.secs.shift();e.secEnd=t+rr(S[name][1],S[name][2])}
function secAt(e,t){for(let i=e.secs.length-1;i>=0;i--)if(e.secs[i].start<=t)return e.secs[i];return null}
function Engine(G,name,t0,fade){
 const c=G.ctx,cfg=MOODS[name],e={G,ctx:c,kit:G.kit,cfg,name,raga:RAGAS[cfg.raga],dead:false,secs:[],sec:null,ch:{}};
 e.dry=c.createGain();e.wet=c.createGain();
 for(const g of [e.dry,e.wet]){g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(1,t0+fade)}
 e.dry.connect(G.in);e.wet.connect(G.revIn);
 for(const k in CHANS)e.ch[k]=chan(e,CHANS[k]);
 if(G.solo)for(const k in e.ch)if(!G.solo.includes(k))e.ch[k].g.gain.value=0;
 e.gen=Gen(e.raga,cfg.lo,cfg.hi);e.t0=t0;e.dn=t0+.05;e.ds=0;e.mn=t0+rr(1.2,3);e.pn=t0;e.cyc=0;
 newSection(e,t0,cfg.first);return e}
const RUN={alap:runAlap,palap:runPAlap,shim:runShim,rest:runRest,gat:(e,t)=>runGat(e,t,e.cfg.pluck),gat2:(e,t)=>runGat(e,t,e.cfg.pluck2||e.cfg.pluck)};
function percCycle(e,t,mode){
 const P=e.cfg.perc,B=e.cfg.beat;let pat;
 if(mode===2){if(R()<.55)pat=[[0,'L',.45]];else return}
 else if(P==='naqqara'){pat=R()<.3?PAT.naqqara[1]:pick(PAT.naqqara);
  if(e.cyc%4===3&&R()<.5){pat=pat.filter(x=>x[0]<6);for(let k=0;k<12;k++)pat=pat.concat([[6+k/6,k%2?'H':'L',.25+k*.04]])}}
 else if(P==='tabla')pat=e.cyc%4===3&&R()<.6?PAT.tablaFill:pick(PAT.tabla);
 else pat=e.cyc%4===3&&R()<.6?PAT.dafFill:pick(PAT.daf);
 for(const [b,s,v] of pat)stroke(e,t+b*B+rr(-.008,.008),s,v*rr(.85,1.05))}
function sched(e,until){
 if(e.dead)return;const d=e.cfg.drone,str=[e.raga.drone,0,0,-12],sg=[.85,.7,.7,1];
 while(e.dn<until){tanpura(e,e.dn,hz(str[e.ds%4]),sg[e.ds%4]*d.g);e.dn+=d.rate*rr(.96,1.04);e.ds++}
 let g=0;while(e.mn<until&&g++<20){if(e.mn>=e.secEnd)newSection(e,e.mn);e.mn=RUN[e.sec.run](e,e.mn)}
 if(e.cfg.perc){const cyc=e.cfg.beat*e.cfg.cycle;while(e.pn<until&&e.pn<e.mn){const s=secAt(e,e.pn);if(s&&s.perc)percCycle(e,e.pn,s.perc);e.pn+=cyc;e.cyc++}}}


/* ---------- recorded score: shuffled clips of a mood, cross-faded (audio/music, see MUSIC_FILES) ---------- */
const XF=5;
function Player(G,name,t0,fade){
 const c=G.ctx,files=MUSIC_FILES[name].slice(),p={G,ctx:c,player:true,dead:false,els:[],last:-1};
 p.dry=c.createGain();p.wet=c.createGain();p.dry.gain.setValueAtTime(0,t0);p.dry.gain.linearRampToValueAtTime(1,t0+fade);
 p.dry.connect(G.in);p.wet.connect(G.revIn);
 function play(){
  if(p.dead)return;let i;do i=Math.floor(R()*files.length);while(files.length>1&&i===p.last);p.last=i;
  const a=new Audio('audio/music/'+files[i]);a.preload='auto';
  const g=c.createGain(),n=c.currentTime;g.gain.setValueAtTime(0,n);
  let src;try{src=c.createMediaElementSource(a);src.connect(g);g.connect(p.dry)}catch(_){}
  const el={a,g,chained:false};p.els.push(el);
  a.addEventListener('playing',()=>{const t=c.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(1,t+(p.els.length>1?XF:1.5))},{once:true});
  a.ontimeupdate=()=>{if(!el.chained&&a.duration&&a.duration-a.currentTime<XF+.5){el.chained=true;play();const t=c.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+XF)}};
  a.onended=()=>drop(el);a.onerror=()=>{drop(el);if(!el.chained){el.chained=true;setTimeout(play,1500)}};
  const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{})}
 function drop(el){try{el.a.pause();el.g.disconnect()}catch(_){}p.els=p.els.filter(x=>x!==el)}
 p.kill=()=>{p.els.slice().forEach(drop)};
 play();return p}
const make=(G,n,t0,f)=>typeof MUSIC_FILES!=='undefined'&&MUSIC_FILES[n]&&MUSIC_FILES[n].length?Player(G,n,t0,f):Engine(G,n,t0,f);
/* ---------- master graph ---------- */
function Graph(ctx){
 const G={ctx,kit:Kit(ctx),log:null,solo:null},g=v=>{const n=ctx.createGain();n.gain.value=v;return n};
 G.in=g(1);G.revIn=g(1);G.rev=ctx.createConvolver();G.rev.buffer=G.kit.ir;G.revOut=g(.55);
 G.hp=ctx.createBiquadFilter();G.hp.type='highpass';G.hp.frequency.value=32;G.hp.Q.value=.7;
 G.lp=ctx.createBiquadFilter();G.lp.type='lowpass';G.lp.frequency.value=7000;G.lp.Q.value=.5;
 G.duck=g(1);G.stBus=g(1);G.stDuck=g(1);G.stWet=g(.35);G.mute=g(1);G.run=g(1);G.vol=g(1);
 G.lim=ctx.createDynamicsCompressor();G.lim.threshold.value=-2;G.lim.knee.value=1;G.lim.ratio.value=20;G.lim.attack.value=.003;G.lim.release.value=.25;
 G.revIn.connect(G.rev);G.rev.connect(G.revOut);G.in.connect(G.hp);G.revOut.connect(G.hp);G.hp.connect(G.lp);G.lp.connect(G.duck);G.duck.connect(G.mute);
 const slp=ctx.createBiquadFilter();slp.type='lowpass';slp.frequency.value=7000;slp.Q.value=.5;
 G.stBus.connect(slp);slp.connect(G.stDuck);G.stDuck.connect(G.mute);G.stWet.connect(G.revIn);
 G.mute.connect(G.run);G.run.connect(G.vol);G.vol.connect(G.lim);G.lim.connect(ctx.destination);
 const st={G,ctx,kit:G.kit,ch:{},raga:RAGAS.yaman,dry:G.stBus,wet:G.stWet};
 st.ch.santoor=chan(st,{g:.3,send:.6,pan:.15,f:[['highpass',150,.7],['lowpass',5000,.6]]});
 st.ch.perc=chan(st,{g:.2,send:.25,pan:-.1,f:[['lowpass',4500,.6]]});
 st.ch.bell=chan(st,{g:.16,send:.7,pan:0,f:[['lowpass',5000,.6]]});
 st.ch.tarb=chan(st,{g:.05,send:.9,pan:0,f:[['lowpass',3800,.6]]});
 G.st=st;return G}

function sting(G,kind,t,moodName){
 const s=G.st,r=RAGAS[MOODS[moodName].raga];s.raga=r;const lad=[];for(let x=12;x<=28;x++)if(r.asc.includes(pc(x)))lad.push(x);
 if(kind==='chapter'){let tt=t;for(let i=0;i<9;i++){hit(s,tt,DR[i%2?'H':'L'],.22+.5*i/9);tt+=.14-i*.009}
  hit(s,tt+.02,DR.L,.75);const run=lad.filter(x=>x<=24).slice(-5);run.forEach((p,i)=>pluck(s,'santoor',tt+.12+i*.075,p,.5+i*.07,false,t+2.4))}
 else if(kind==='seal'){const c=s.ctx,f=hz(-12),end=t+2.4;
  [[1,1,1.8],[1.48,.55,1.4],[2.01,.5,1.2],[2.53,.35,1],[3.1,.25,.8],[3.93,.15,.6],[4.62,.1,.5]].forEach(([q,a,d],i)=>{
   const o=c.createOscillator(),g=c.createGain();o.frequency.value=f*q*(1+rr(-.002,.002));g.gain.setValueAtTime(0,t);
   g.gain.linearRampToValueAtTime(a*.5,t+.01+i*.03);g.gain.exponentialRampToValueAtTime(a*.5*Math.max(.002,Math.exp(-2.3/d)),end-.15);g.gain.linearRampToValueAtTime(0,end);
   o.connect(g);g.connect(s.ch.bell.in);o.start(t);o.stop(end+.02)});
  hit(s,t,DR.L,.5);bell(s,t+.02,hz(12),.25,2.2,end-.05)}
 else{const i0=Math.floor(R()*Math.max(1,lad.length-4)),run=lad.slice(i0,i0+4);
  run.forEach((p,i)=>pluck(s,'santoor',t+i*.08,p,.6-i*.07,false,t+2.2));bell(s,t+.3,hz(run[run.length-1]+12),.1,1.6,t+2.2)}}

/* ---------- public API ---------- */
let G=null,cur=null,mood='opening',started=false,muted=false,ducked=false,timer=null,vol=.5;
try{const v=parseFloat(localStorage.getItem(VKEY));if(isFinite(v))vol=Math.min(1,Math.max(0,v))}catch(_){}
const volGain=v=>2*v*v; // 0.5 -> 0.5 (-6 dB), 1 -> 2 (+6 dB); limiter catches peaks
function retire(e,f){if(!e)return;e.dead=true;try{const now=e.ctx.currentTime;for(const g of [e.dry,e.wet]){g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+f)}
 setTimeout(()=>{try{e.kill&&e.kill();e.dry.disconnect();e.wet.disconnect()}catch(_){}},(f+.4)*1000)}catch(_){}}
function tick(){try{if(G&&cur&&started&&!cur.player)sched(cur,G.ctx.currentTime+3)}catch(_){}}
const ramp=(p,v,tc)=>{try{const n=G.ctx.currentTime;p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);p.setTargetAtTime(v,n,tc)}catch(_){}};
const safe=f=>function(){try{return f.apply(null,arguments)}catch(_){}};
return {
 start:safe(()=>{
  if(!G){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;G=Graph(new AC({latencyHint:'playback'}));G.vol.gain.value=volGain(vol);G.mute.gain.value=muted?0:1;G.duck.gain.value=ducked?.25:1}
  const p=G.ctx.resume&&G.ctx.resume();if(p&&p.catch)p.catch(()=>{});
  if(started)return;started=true;ramp(G.run.gain,1,.15);
  if(!cur)cur=make(G,mood,G.ctx.currentTime+.1,2.5);
  tick();clearInterval(timer);timer=setInterval(tick,250)}),
 stop:safe(()=>{if(!started)return;started=false;clearInterval(timer);timer=null;if(!G)return;ramp(G.run.gain,0,.15);
  const e=cur;cur=null;retire(e,.6);setTimeout(()=>{try{if(!started&&G.ctx.state==='running')G.ctx.suspend().catch(()=>{})}catch(_){}},900)}),
 setMood:safe(n=>{n=MOODS[n]?n:'court';if(n===mood&&(cur||!started))return;mood=n;
  if(started&&G){retire(cur,FADE);cur=make(G,mood,G.ctx.currentTime+.05,FADE);tick()}}),
 setVolume:safe(v=>{v=+v;if(!isFinite(v))return;vol=Math.min(1,Math.max(0,v));try{localStorage.setItem(VKEY,String(vol))}catch(_){}if(G)ramp(G.vol.gain,volGain(vol),.08)}),
 getVolume:()=>vol,
 mute:safe(b=>{muted=!!b;if(G)ramp(G.mute.gain,muted?0:1,.12)}),
 isOn:()=>started&&!muted,
 duck:safe(b=>{ducked=!!b;if(G){ramp(G.duck.gain,ducked?.25:1,ducked?.2:.5);ramp(G.stDuck.gain,ducked?.55:1,ducked?.2:.5)}}),
 sting:safe(k=>{if(!started||muted||!G)return;sting(G,k==='chapter'||k==='seal'?k:'reveal',G.ctx.currentTime+.03,mood)}),
 get mood(){return mood},
 moods:Object.keys(MOODS),
 /* test hooks: render offline without touching the live context */
 _render(name,sec,opt){opt=opt||{};const sr=opt.sr||44100,c=new OfflineAudioContext(2,Math.ceil(sec*sr),sr),g=Graph(c);g.log=[];g.solo=opt.solo||null;
  if(opt.dry)g.revOut.gain.value=0;const e=Engine(g,MOODS[name]?name:'court',0,.3);sched(e,sec);return c.startRendering().then(buf=>({buf,log:g.log,secs:e.secs.map(s=>[s.name,+s.start.toFixed(1)])}))},
 _renderSting(kind,name,sec){const sr=44100,c=new OfflineAudioContext(2,Math.ceil((sec||4)*sr),sr),g=Graph(c);sting(g,kind,.05,name||'court');return c.startRendering()},
 _ragas:RAGAS,_moods:MOODS,_SA:SA
};
})();
