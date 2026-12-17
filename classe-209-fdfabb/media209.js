/* Media209 — vrais médias libres pour le Loup-Garou 209.
   Vidéo feu de camp : Mixkit Stock Video Free License (gratuite, sans attribution obligatoire).
   Sons : enregistrements réels Wikimedia Commons (domaine public / CC), voir CREDITS en bas. */
"use strict";
window.Media209=(function(){
const FP="https://commons.wikimedia.org/wiki/Special:FilePath/";
const VIDEO_FEU="https://assets.mixkit.co/videos/51633/51633-720.mp4";
const POSTER_FEU="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Campfire_and_sparks_in_Anttoora_3.jpg/1280px-Campfire_and_sparks_in_Anttoora_3.jpg";
const W="https://upload.wikimedia.org/wikipedia/commons/transcoded/";
const SONS={
  feu:      {url:W+"b/b1/Campfire_sound_ambience.ogg/Campfire_sound_ambience.ogg.mp3", boucle:true, vol:.5},
  nuit:     {url:W+"8/87/Wolf_howls.ogg/Wolf_howls.ogg.mp3", vol:.45, max:9000},
  chouette: {url:W+"a/a4/Owlcall.ogg/Owlcall.ogg.mp3", vol:.4, max:8000},
  matin:    {url:W+"f/f4/Birds_singing_in_Fribourg_01.ogg/Birds_singing_in_Fribourg_01.ogg.mp3", vol:.5, max:9000},
  cloche:   {url:W+"7/7a/Schruns-Kirchenglocken.ogg/Schruns-Kirchenglocken.ogg.mp3", vol:.5, max:6000},
  mort:     {url:W+"8/87/Wolf_howls.ogg/Wolf_howls.ogg.mp3", vol:.55, max:7000},
  griffes:  {url:W+"8/80/Bones_breaking_wood_fire_ice_crackling.ogg/Bones_breaking_wood_fire_ice_crackling.ogg.mp3", vol:.55, max:2600},
  victoire: {url:W+"3/32/Sound_Effects_-_Applause_after_a_concert.ogg/Sound_Effects_-_Applause_after_a_concert.ogg.mp3", vol:.5, max:7000},
  vote:     {url:W+"b/b4/Sting.ogg/Sting.ogg.mp3", vol:.5}
};
let actif=false, volumeGlobal=.5; const lecteurs={};
function lecteur(nom){
  if(lecteurs[nom])return lecteurs[nom];
  const s=SONS[nom]; if(!s)return null;
  const a=new Audio(s.url); a.preload="auto"; a.loop=!!s.boucle;
  a.volume=Math.min(1,(s.vol||.5)*volumeGlobal*2*.5);
  lecteurs[nom]=a; return a;
}
function activer(){actif=true;Object.keys(SONS).forEach(n=>{try{lecteur(n).load();}catch(e){}});}
function couper(){actif=false;Object.values(lecteurs).forEach(a=>{try{a.pause();}catch(e){}});}
function estActif(){return actif;}
function setVolume(v){volumeGlobal=Math.max(0,Math.min(1,v));
  Object.entries(lecteurs).forEach(([n,a])=>{a.volume=Math.min(1,(SONS[n].vol||.5)*volumeGlobal);});}
function jouer(nom,delai){
  if(!actif)return; const a=lecteur(nom); if(!a)return;
  const go=()=>{try{if(!a.loop)a.currentTime=0;a.play().catch(()=>{});
    if(SONS[nom].max){clearTimeout(a._stop);a._stop=setTimeout(()=>{try{a.pause();}catch(e){}},SONS[nom].max);}}catch(e){}};
  if(delai)setTimeout(go,delai); else go();
}
function boucle(nom,on){
  const a=lecteur(nom); if(!a)return;
  if(on&&actif){a.play().catch(()=>{});} else {try{a.pause();}catch(e){}}
}
/* Vidéo feu de camp plein fond, boucle fluide, image de secours si elle ne charge pas. */
function installerVideoFeu(parent){
  const v=document.createElement("video");
  v.src=VIDEO_FEU; v.poster=POSTER_FEU;
  v.autoplay=true; v.muted=true; v.loop=true; v.playsInline=true;
  v.setAttribute("playsinline",""); v.setAttribute("aria-hidden","true");
  v.className="video-feu209";
  v.onerror=()=>{v.style.display="none";};
  parent.prepend(v);
  const p=v.play(); if(p)p.catch(()=>{});
  return v;
}
/* Griffes en diagonale : 4 entailles qui déchirent l'écran du haut-droite vers le bas-gauche,
   traces rouges lumineuses qui restent puis s'estompent, léger tremblement. */
function griffesHTML(mot){
  const entailles=[0,1,2,3].map(i=>{
    const x=78-i*17, d=(i*0.09).toFixed(2);
    return `<path class="entaille" style="animation-delay:${d}s"
      d="M ${x+16} -6 C ${x+2} 26, ${x-14} 58, ${x-30} 106 L ${x-22} 106 C ${x-8} 60, ${x+8} 28, ${x+24} -6 Z"/>`;
  }).join("");
  return `<div class="scene griffes-scene">
    <svg class="griffes-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="griffeGrad" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ff5a3c"/><stop offset=".55" stop-color="#d40000"/>
        <stop offset="1" stop-color="#5c0000"/></linearGradient></defs>
      ${entailles}</svg>
    <div class="mot griffes-mot">${mot||""}</div></div>`;
}
const CSS=`
.video-feu209{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;pointer-events:none}
.griffes-scene{position:absolute;inset:0}
.griffes-svg{position:absolute;inset:0;width:100%;height:100%}
.griffes-svg .entaille{fill:url(#griffeGrad);opacity:0;transform-origin:85% 0;
  filter:drop-shadow(0 0 14px rgba(255,30,10,.85)) drop-shadow(0 0 3px #fff2);
  animation:entaille209 .55s cubic-bezier(.16,1.4,.3,1) forwards}
@keyframes entaille209{0%{opacity:0;clip-path:inset(0 0 100% 0);transform:translate(6vw,-4vh) scale(1.06)}
  35%{opacity:1}100%{opacity:.96;clip-path:inset(0 0 0 0);transform:translate(0,0) scale(1)}}
.griffes-mot{position:absolute;left:0;right:0;bottom:9vh;text-align:center;
  font:900 clamp(30px,7vw,72px) Georgia,serif;color:#fff3d6;
  text-shadow:0 0 24px #d40000,0 4px 18px #000;animation:motMort209 .8s .35s ease-out both}
@keyframes motMort209{from{opacity:0;transform:translateY(26px) scale(.92)}to{opacity:1;transform:none}}
body.tremble209{animation:tremble209 .55s ease-in-out}
@keyframes tremble209{0%,100%{transform:translate(0)}18%{transform:translate(-9px,4px) rotate(-.4deg)}
  38%{transform:translate(8px,-3px) rotate(.4deg)}58%{transform:translate(-6px,-2px)}
  78%{transform:translate(4px,2px)}}
@media (prefers-reduced-motion:reduce){body.tremble209{animation:none}
  .griffes-svg .entaille{animation-duration:.01s}.griffes-mot{animation:none}}`;
function installerCSS(){
  if(document.getElementById("media209-css"))return;
  const s=document.createElement("style");s.id="media209-css";s.textContent=CSS;
  document.head.appendChild(s);
}
function trembler(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  document.body.classList.remove("tremble209");void document.body.offsetWidth;
  document.body.classList.add("tremble209");
  setTimeout(()=>document.body.classList.remove("tremble209"),600);
}
const CREDITS="Vidéo feu : Mixkit (licence libre). Sons réels Wikimedia Commons : "+
 "feu Glaneur de sons (CC BY 3.0), loups US Fish & Wildlife Service (domaine public), "+
 "oiseaux Martin Thurnherr (CC BY-SA), cloches Helge Klaus Rieder (CC0), chouette L. Shyamal, "+
 "applaudissements Amada44 (CC0), craquements stephan et tambour Bart Nagel (domaine public).";
return {VIDEO_FEU,POSTER_FEU,SONS,CREDITS,activer,couper,estActif,setVolume,jouer,boucle,
        installerVideoFeu,griffesHTML,installerCSS,trembler};
})();
