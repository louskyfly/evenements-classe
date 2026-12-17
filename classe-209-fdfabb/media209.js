/* Media209 — vrais médias libres pour le Loup-Garou 209.
   Vidéo feu de camp : Mixkit Stock Video Free License (gratuite, sans attribution obligatoire).
   Sons : enregistrements réels Wikimedia Commons (domaine public / CC), voir CREDITS en bas. */
"use strict";
window.Media209=(function(){
const FP="https://commons.wikimedia.org/wiki/Special:FilePath/";
const VIDEO_FEU="https://assets.mixkit.co/videos/38828/38828-720.mp4"; /* Large campfire in the middle of nature, Mixkit, usage personnel/éducatif */
const POSTER_FEU="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Campfire_and_sparks_in_Anttoora_3.jpg/1280px-Campfire_and_sparks_in_Anttoora_3.jpg";
const W="https://upload.wikimedia.org/wikipedia/commons/transcoded/";
const SONS={
  feu:      {url:W+"b/b1/Campfire_sound_ambience.ogg/Campfire_sound_ambience.ogg.mp3", boucle:true, vol:.5},
  nuit:     {url:W+"8/87/Wolf_howls.ogg/Wolf_howls.ogg.mp3", vol:.45, max:9000},
  chouette: {url:W+"a/a4/Owlcall.ogg/Owlcall.ogg.mp3", vol:.4, max:8000},
  matin:    {url:W+"f/f4/Birds_singing_in_Fribourg_01.ogg/Birds_singing_in_Fribourg_01.ogg.mp3", vol:.5, max:9000},
  cloche:   {url:W+"7/7a/Schruns-Kirchenglocken.ogg/Schruns-Kirchenglocken.ogg.mp3", vol:.5, gain:.16, max:2600}, /* fond discret, demande de lou */
  mort:     {url:W+"8/87/Wolf_howls.ogg/Wolf_howls.ogg.mp3", vol:.55, max:7000},
  griffes:  {url:W+"8/80/Bones_breaking_wood_fire_ice_crackling.ogg/Bones_breaking_wood_fire_ice_crackling.ogg.mp3", vol:.55, max:2600},
  victoire: {url:W+"3/32/Sound_Effects_-_Applause_after_a_concert.ogg/Sound_Effects_-_Applause_after_a_concert.ogg.mp3", vol:.5, max:7000},
  vote:     {url:W+"b/b4/Sting.ogg/Sting.ogg.mp3", vol:.5}
};
let actif=false, volumeGlobal=.5, deblocage=null; const lecteurs={};
function lecteur(nom){
  if(lecteurs[nom])return lecteurs[nom];
  const s=SONS[nom]; if(!s)return null;
  const a=new Audio(s.url); a.preload="auto"; a.loop=!!s.boucle;
  a.volume=Math.min(1,volumeGlobal*(s.gain||1)); /* volume du jeu ~50 % par défaut, gain par son si défini */
  lecteurs[nom]=a; return a;
}
/* iPad/iPhone : Safari n'autorise un son que s'il a été lancé pendant un toucher.
   On débloque donc CHAQUE lecteur dans le geste du bouton « Activer le son »
   (lecture muette éclair puis pause), sinon les play() différés sont refusés. */
function activer(){
  actif=true;
  const promesses=Object.keys(SONS).map(n=>{
    const a=lecteur(n); if(!a)return Promise.resolve(false);
    try{
      a.muted=true;
      const p=a.play();
      return Promise.resolve(p).then(()=>{try{a.pause();a.currentTime=0;}catch(e){}
        a.muted=false;return true;}).catch(()=>{a.muted=false;return false;});
    }catch(e){a.muted=false;return Promise.resolve(false);}
  });
  deblocage=Promise.all(promesses).then(r=>r.some(Boolean));
  return deblocage;
}
function couper(){actif=false;Object.values(lecteurs).forEach(a=>{try{a.pause();}catch(e){}});}
function estActif(){return actif;}
function setVolume(v){volumeGlobal=Math.max(0,Math.min(1,v));
  Object.entries(lecteurs).forEach(([nom,a])=>{a.volume=Math.min(1,volumeGlobal*((SONS[nom]&&SONS[nom].gain)||1));});}
function jouer(nom,delai){
  if(!actif)return; const a=lecteur(nom); if(!a)return;
  const go=()=>{if(!actif)return;try{if(!a.loop)a.currentTime=0;a.play().catch(()=>{});
    if(SONS[nom].max){clearTimeout(a._stop);a._stop=setTimeout(()=>{try{a.pause();}catch(e){}},SONS[nom].max);}}catch(e){}};
  const lance=()=>{if(delai)setTimeout(go,delai); else go();};
  if(deblocage)deblocage.then(lance); else lance();
}
function boucle(nom,on){
  const a=lecteur(nom); if(!a)return;
  if(on&&actif){const go=()=>{if(actif)a.play().catch(()=>{});};
    if(deblocage)deblocage.then(go); else go();}
  else {try{a.pause();}catch(e){}}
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
  /* Lisière de forêt en silhouettes : clairière sombre, feu bien au centre, comme la série. */
  const foret=document.createElement("div"); foret.className="foret209"; foret.setAttribute("aria-hidden","true");
  foret.innerHTML=`<svg viewBox="0 0 100 56" preserveAspectRatio="none">
    <path d="M0 56 L0 10 L3 22 L5 4 L8 20 L10 8 L13 26 L15 12 L17 34 L19 56 Z"/>
    <path d="M100 56 L100 8 L97 22 L95 3 L92 20 L90 7 L87 27 L85 13 L83 35 L81 56 Z"/>
    <path d="M0 56 L19 56 L34 50 L66 50 L81 56 L100 56 L100 56 L0 56Z" opacity=".55"/></svg>`;
  v.after(foret);
  const p=v.play(); if(p)p.catch(()=>{});
  return v;
}
/* Griffes en diagonale : 4 entailles qui déchirent l'écran du haut-droite vers le bas-gauche,
   traces rouges lumineuses qui restent puis s'estompent, léger tremblement. */
function griffesHTML(mot){
  /* Vraies griffures : 4 entailles diagonales effilées, extrémités en triangle pointu
     aux deux bouts, bords déchirés en dents, cœur lumineux. */
  function entaille(i){
    const x0=84-i*14, y0=3+i, x1=48-i*14, y1=95, N=14, gauche=[], droite=[];
    for(let k=0;k<=N;k++){
      const t=k/N, cx=x0+(x1-x0)*t+Math.sin(t*Math.PI)*-4, cy=y0+(y1-y0)*t;
      const demi=3.1*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,t))),0.65);
      const dent=(k%2? .55:-.35)*(demi>0.4?1:0);
      gauche.push((cx-demi+dent).toFixed(1)+"," +cy.toFixed(1));
      droite.unshift((cx+demi-dent).toFixed(1)+","+cy.toFixed(1));
    }
    const pts=gauche.concat(droite).join(" ");
    const coeur=gauche.map((p,k)=>{const [x,y]=p.split(",");return (+x+ (droite[N-k].split(",")[0]-x)*.38).toFixed(1)+","+y;})
      .concat(droite.map((p,k)=>{const [x,y]=p.split(",");return (+x-(x-gauche[N-k].split(",")[0])*.38).toFixed(1)+","+y;})).join(" ");
    const d=(i*0.09).toFixed(2);
    return `<polygon class="entaille-ombre" style="animation-delay:${d}s" points="${pts}"/>
      <polygon class="entaille" style="animation-delay:${d}s" points="${pts}"/>
      <polygon class="entaille-coeur" style="animation-delay:${d}s" points="${coeur}"/>`;
  }
  return `<div class="scene griffes-scene">
    <svg class="griffes-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="griffeGrad" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ff7a4d"/><stop offset=".45" stop-color="#e00000"/>
        <stop offset="1" stop-color="#4d0000"/></linearGradient></defs>
      ${[0,1,2,3].map(entaille).join("")}</svg>
    <div class="mot griffes-mot">${mot||""}</div></div>`;
}
const CSS=`
.video-feu209{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 62%;z-index:0;pointer-events:none;filter:saturate(1.12) contrast(1.05)}
.foret209{position:absolute;inset:0;z-index:1;pointer-events:none}
.foret209 svg{width:100%;height:100%;display:block}
.foret209 path{fill:#02060f;opacity:.88}
.carte-beige209{background:linear-gradient(160deg,#f7e8c3,#ecd9a8 60%,#e2c98d);color:#3a2410;
  border:3px solid #8a6428;border-radius:22px;box-shadow:0 18px 50px #000c,inset 0 0 0 2px #fff8e1;
  padding:20px 30px;text-shadow:none;position:relative}
.carte-beige209::after{content:"🐺";position:absolute;top:-18px;right:-14px;width:52px;height:52px;
  display:grid;place-items:center;font-size:26px;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#e05252,#8f1414 70%);border:2px solid #6d0d0d;
  box-shadow:0 6px 16px #000a;transform:rotate(10deg)}
.griffes-scene{position:absolute;inset:0}
.griffes-svg{position:absolute;inset:7% 9%;width:82%;height:86%;overflow:visible}
.griffes-svg .entaille{fill:url(#griffeGrad);opacity:0;transform-origin:85% 0;
  filter:drop-shadow(0 0 14px rgba(255,30,10,.85));
  animation:entaille209 .55s cubic-bezier(.16,1.4,.3,1) forwards}
.griffes-svg .entaille-ombre{fill:#1a0000;opacity:0;transform:translate(.7vw,.9vh);
  animation:entailleOmbre209 .55s cubic-bezier(.16,1.4,.3,1) forwards}
.griffes-svg .entaille-coeur{fill:#ffd9c9;opacity:0;
  animation:entailleCoeur209 .55s cubic-bezier(.16,1.4,.3,1) forwards}
@keyframes entailleOmbre209{0%{opacity:0;clip-path:inset(0 0 100% 0)}35%{opacity:.75}100%{opacity:.75;clip-path:inset(0 0 0 0)}}
@keyframes entailleCoeur209{0%{opacity:0;clip-path:inset(0 0 100% 0)}40%{opacity:.85}100%{opacity:.55;clip-path:inset(0 0 0 0)}}
@keyframes entaille209{0%{opacity:0;clip-path:inset(0 0 100% 0);transform:translate(6vw,-4vh) scale(1.06)}
  35%{opacity:1}100%{opacity:.96;clip-path:inset(0 0 0 0);transform:translate(0,0) scale(1)}}
.griffes-mot{position:absolute;left:50%;transform:translateX(-50%);bottom:8vh;text-align:center;
  width:max-content;max-width:92vw;
  font:900 clamp(28px,6vw,64px) Georgia,serif;color:#5c0d0d;
  background:linear-gradient(160deg,#f7e8c3,#ecd9a8 60%,#e2c98d);
  border:3px solid #8a6428;border-radius:22px;padding:14px 34px;
  box-shadow:0 18px 50px #000c,inset 0 0 0 2px #fff8e1;
  animation:motMort209 .8s .35s ease-out both}
@keyframes motMort209{from{opacity:0;transform:translate(-50%,26px) scale(.92)}to{opacity:1;transform:translate(-50%,0)}}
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
const CREDITS="Vidéo feu : Mixkit « Large campfire in the middle of nature » (usage personnel/éducatif). Sons réels Wikimedia Commons : "+
 "feu Glaneur de sons (CC BY 3.0), loups US Fish & Wildlife Service (domaine public), "+
 "oiseaux Martin Thurnherr (CC BY-SA), cloches Helge Klaus Rieder (CC0), chouette L. Shyamal, "+
 "applaudissements Amada44 (CC0), craquements stephan et tambour Bart Nagel (domaine public).";
return {VIDEO_FEU,POSTER_FEU,SONS,CREDITS,activer,couper,estActif,setVolume,jouer,boucle,
        installerVideoFeu,griffesHTML,installerCSS,trembler};
})();
