/* Hido V1.1 – original 16-frame hide animation. */
(function(root){
'use strict';
const FRAME_DURATIONS=[450,140,210,130,130,120,120,130,210,240,160,170,170,160,180,850];
const READY_DURATION=1200;
const ANIMATION_DURATION=FRAME_DURATIONS.reduce((total,n)=>total+n,0);
const SHEET='assets/hido-hide-sprites.png';
function frameAt(ms){
  let elapsed=0;
  for(let i=0;i<FRAME_DURATIONS.length;i++){elapsed+=FRAME_DURATIONS[i];if(ms<elapsed)return i;}
  return FRAME_DURATIONS.length-1;
}
function framePosition(i){return ((i%4)*100/3)+'% '+(Math.floor(i/4)*100/3)+'%';}
let preloadPromise=null;
function preload(){
  if(!preloadPromise){preloadPromise=new Promise(resolve=>{
    const img=new Image();
    img.onload=()=>{if(img.decode){img.decode().then(()=>resolve(true),()=>resolve(true));}else resolve(true);};
    img.onerror=()=>resolve(false);
    img.src=SHEET;
  });}
  return preloadPromise;
}
function play(){
  return new Promise(resolve=>{
    const screen=document.createElement('section');
    screen.className='hido-intro';screen.tabIndex=-1;
    screen.setAttribute('role','dialog');screen.setAttribute('aria-modal','true');screen.setAttribute('aria-label','Hido elbújik');
    const content=document.createElement('div');
    content.className='hido-intro-content';
    const sprite=document.createElement('div');sprite.className='hido-intro-sprite';sprite.setAttribute('role','img');sprite.setAttribute('aria-label','Hido beugrik a bokorba, majd OK-jelet mutat.');
    const message=document.createElement('div');message.className='hido-intro-message';message.setAttribute('role','status');message.setAttribute('aria-live','polite');message.textContent='Hido elbújik…';
    content.append(sprite,message);screen.append(content);
    const blocked=Array.from(document.querySelectorAll('body > header,body > main,body > nav,body > footer'));
    blocked.forEach(node=>node.inert=true);
    document.body.append(screen);screen.focus({preventScroll:true});document.body.classList.add('intro-running');
    let ended=false;
    const finish=()=>{if(ended)return;ended=true;screen.remove();document.body.classList.remove('intro-running');blocked.forEach(node=>node.inert=false);resolve();};
    const showReady=()=>{screen.classList.add('intro-ready');screen.setAttribute('aria-label','Indulhat a játék!');message.textContent='INDULHAT A JÁTÉK!';};
    const showFrame=i=>{sprite.style.backgroundPosition=framePosition(i);};
    const run=(loaded)=>{
      if(!loaded){sprite.classList.add('intro-fallback');}
      const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(reduced||!loaded){if(loaded)showFrame(15);showReady();setTimeout(finish,READY_DURATION);return;}
      let startedAt=null,shown=-1,readyAt=null;
      function tick(t){
        if(startedAt===null)startedAt=t;
        const elapsed=Math.max(0,t-startedAt);
        const f=frameAt(elapsed);
        if(f!==shown){showFrame(f);shown=f;}
        if(elapsed>=ANIMATION_DURATION&&readyAt===null){readyAt=t;showReady();}
        // Preserve the full READY message even if a device was busy or the tab was backgrounded.
        if(readyAt!==null&&t-readyAt>=READY_DURATION){finish();return;}
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };
    // No game time runs during the intro. Slow or unavailable images must not trap the player.
    let settled=false;
    const launch=value=>{if(settled)return;settled=true;run(value);};
    const timeout=setTimeout(()=>launch(false),5000);
    preload().then(loaded=>{clearTimeout(timeout);launch(loaded);});
  });
}
const api={FRAME_DURATIONS,READY_DURATION,ANIMATION_DURATION,frameAt,framePosition,preload,play};
if(typeof module!=='undefined')module.exports=api;
else {root.HidoIntro=api;preload();}
})(typeof globalThis!=='undefined'?globalThis:this);
