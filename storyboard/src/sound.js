/* ======================================================================
   Sound: background music (music.js) and the narrator's voice (audio/voice).
   Both are optional and remembered between visits.
   ====================================================================== */
const PREF={music:localStorage.getItem('mughal-music')!=='off',voice:localStorage.getItem('mughal-voice')!=='off'};
const hasMusic=typeof Music!=='undefined';
const VFILES=(typeof VOICE!=='undefined'&&VOICE.files)||{};
/* which music suits which chapter */
const MOOD={world:'opening',birth:'youth',timurids:'youth',india1483:'opening',akhsi:'youth',fergana:'youth',kabul:'youth',
 panipat:'war',khanwa:'war',humayun:'war',sur:'court',akbar1:'war',akbar2:'court',akbar3:'court',jahangir:'court',shahjahan:'court',
 architecture:'taj',succession:'war',rebels:'decline',deccan:'war',decline:'decline',summary:'decline'};
const snd={
 audio:null,id:null,onend:null,started:false,
 safe(f){try{f()}catch(e){}},
 /* called from a click: start the music engine if wanted */
 wake(){if(this.started)return;this.started=true;if(hasMusic&&PREF.music)this.safe(()=>{Music.start();Music.setMood(MOOD[ALL[Math.max(cur,0)].id]||'court')})},
 mood(id){if(hasMusic&&PREF.music&&this.started)this.safe(()=>Music.setMood(MOOD[id]||'court'))},
 sting(k){if(hasMusic&&PREF.music&&this.started)this.safe(()=>Music.sting(k))},
 /* the narrator */
 say(id,then){this.hush();this.onend=then||null;const f=VFILES[id];if(!PREF.voice||!f){return false}
  const a=new Audio('audio/voice/'+(f.file||f));a.preload='auto';this.audio=a;this.id=id;
  a.onended=()=>{if(this.audio===a){this.audio=null;this.id=null;voiceUI();if(hasMusic)this.safe(()=>Music.duck(false));const t=this.onend;this.onend=null;t&&t()}};
  a.onerror=()=>{if(this.audio===a){this.audio=null;this.id=null;voiceUI();if(hasMusic)this.safe(()=>Music.duck(false));const t=this.onend;this.onend=null;t&&t()}};
  if(hasMusic&&this.started)this.safe(()=>Music.duck(true));
  const p=a.play();if(p&&p.catch)p.catch(()=>{if(this.audio===a){this.audio=null;if(hasMusic)this.safe(()=>Music.duck(false))}});
  voiceUI();return true},
 hush(){if(this.audio){this.audio.onended=null;this.audio.pause();this.audio=null;this.id=null;if(hasMusic)this.safe(()=>Music.duck(false))}this.onend=null;voiceUI()},
 speaking(){return !!this.audio&&!this.audio.paused}
};
/* header buttons */
function soundUI(){const m=$('mus'),v=$('voi');if(m){m.setAttribute('aria-pressed',PREF.music);m.classList.toggle('off',!PREF.music);m.hidden=!hasMusic}
 if(v){v.setAttribute('aria-pressed',PREF.voice);v.classList.toggle('off',!PREF.voice);v.hidden=!Object.keys(VFILES).length}
 document.querySelectorAll('[data-pref]').forEach(b=>{const k=b.dataset.pref;b.setAttribute('aria-pressed',PREF[k]);b.classList.toggle('off',!PREF[k])})}
function voiceUI(){const v=$('voi');if(v)v.classList.toggle('talk',snd.speaking())}
function setPref(k,on){PREF[k]=on;try{localStorage.setItem('mughal-'+k,on?'on':'off')}catch(e){}
 if(k==='music'&&hasMusic){if(on){snd.started=false;snd.wake()}else snd.safe(()=>Music.stop())}
 if(k==='voice'&&!on)snd.hush();
 soundUI()}
$('mus').onclick=()=>{setPref('music',!PREF.music)};
$('voi').onclick=()=>{if(snd.speaking()){snd.hush();return}setPref('voice',!PREF.voice);if(PREF.voice)sayCurrent()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pref]');if(b){e.preventDefault();setPref(b.dataset.pref,!PREF[b.dataset.pref])}});
/* the first click anywhere may start the music */
addEventListener('pointerdown',()=>snd.wake(),{once:true});
addEventListener('keydown',()=>snd.wake(),{once:true});
/* re-read the newest line */
function sayCurrent(){if(cur<=0)return;const sc=ALL[cur];if(done)snd.say(sc.id+'-'+(done-1));else snd.say(sc.id+'-intro')}
/* how long Narrate waits: for the voice to finish, or a reading time */
function narrWait(ms){clearTimeout(narrT);
 if(snd.speaking()){const id=snd.id;startProg(Math.max(1500,(snd.audio.duration-snd.audio.currentTime||ms/1000)*1000+1200));snd.onend=()=>{if(narrate)narrT=setTimeout(advance,1200)};return}
 narrT=setTimeout(advance,ms);startProg(ms)}
soundUI();

/* dialogs keep the keyboard inside them, and give focus back when they close */
const DLG=['titlep','scrollw','sidew','lb','tajw'];let lastFocus=null;
document.addEventListener('focusin',e=>{if(!DLG.some(id=>!$(id).hidden&&$(id).contains(e.target)))lastFocus=e.target});
addEventListener('keydown',e=>{if(e.key!=='Tab')return;const d=DLG.map($).find(x=>!x.hidden);if(!d)return;
 const f=[...d.querySelectorAll('button,[href],[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);if(!f.length)return;
 const a=f[0],z=f[f.length-1];if(!d.contains(document.activeElement)){e.preventDefault();a.focus();return}
 if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}},true);
new MutationObserver(ms=>{for(const m of ms){const d=m.target;if(DLG.includes(d.id)&&d.hidden&&lastFocus&&document.contains(lastFocus)&&!document.activeElement?.closest?.('#'+DLG.join(',#'))){try{lastFocus.focus({preventScroll:true})}catch(e){}}}})
 .observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});
