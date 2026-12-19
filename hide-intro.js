/* Hido V1.2 – original 16-frame art, decoded once, explicitly held frame by frame. */
(function(root){
'use strict';
const FRAME_DURATIONS=[450,150,250,170,170,150,150,170,240,260,180,190,180,180,220,900];
const READY_DURATION=1500;
const ANIMATION_DURATION=FRAME_DURATIONS.reduce((a,b)=>a+b,0);
const SHEET='assets/hido-hide-v12.webp?v=12';
function frameAt(ms){let elapsed=0;for(let i=0;i<FRAME_DURATIONS.length;i++){elapsed+=FRAME_DURATIONS[i];if(ms<elapsed)return i;}return 15;}
function framePosition(i){return 'translate('+(-25*(i%4))+'%, '+(-25*Math.floor(i/4))+'%)';}
let imagePromise;
function loadImage(){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    let done=false;
    const finish=(err)=>{if(done)return;done=true;clearTimeout(timeout);err?reject(err):resolve(img);};
    const timeout=setTimeout(()=>finish(new Error('Az animáció betöltése túl sokáig tartott.')),10000);
    img.onload=()=>{if(img.naturalWidth!==1344||img.naturalHeight!==1536){finish(new Error('Hibás animációs kép.'));return;}if(img.decode)img.decode().then(()=>finish(),()=>finish());else finish();};
    img.onerror=()=>finish(new Error('Az animáció képe nem érhető el.'));
    img.src=SHEET;
  });
}
function preload(){
  if(!imagePromise)imagePromise=loadImage().catch(e=>{imagePromise=null;throw e;});
  return imagePromise;
}
function visible(){return new Promise(resolve=>{if(!document.hidden){resolve();return;}const check=()=>{if(!document.hidden){document.removeEventListener('visibilitychange',check);resolve();}};document.addEventListener('visibilitychange',check);});}
// Preserve every frame even when a slow phone or backgrounded tab interrupts playback.
function hold(ms){return new Promise(resolve=>{
  let remaining=ms, started=0, timer=null;
  const finish=()=>{if(timer!==null)clearTimeout(timer);document.removeEventListener('visibilitychange',change);resolve();};
  const resume=()=>{started=performance.now();timer=setTimeout(finish,Math.max(0,remaining));};
  const change=()=>{if(document.hidden){if(timer!==null){clearTimeout(timer);timer=null;remaining=Math.max(0,remaining-(performance.now()-started));}}else if(timer===null)resume();};
  document.addEventListener('visibilitychange',change);
  if(!document.hidden)resume();
});}
async function play(){
  const screen=document.createElement('section');
  screen.className='hido-intro';screen.tabIndex=-1;
  screen.setAttribute('role','dialog');screen.setAttribute('aria-modal','true');screen.setAttribute('aria-label','Hido elbújik');
  const content=document.createElement('div');content.className='hido-intro-content';
  const sprite=document.createElement('div');sprite.className='hido-intro-sprite';
  sprite.setAttribute('role','img');sprite.setAttribute('aria-label','Hido beugrik a bokorba, majd OK-jelet mutat.');
  const message=document.createElement('div');message.className='hido-intro-message';message.setAttribute('role','status');message.textContent='Hido elbújik…';
  content.append(sprite,message);screen.append(content);
  const blocked=Array.from(document.querySelectorAll('body > header,body > main,body > nav,body > footer'));
  blocked.forEach(node=>node.inert=true);
  document.body.append(screen);document.body.classList.add('intro-running');screen.focus({preventScroll:true});
  try{
    let img;
    for(;;){
      try{img=await preload();break;}
      catch(e){
        message.textContent='Az animáció nem töltődött be.';
        const actions=document.createElement('div');actions.className='intro-actions';
        const retry=document.createElement('button');retry.className='primary';retry.textContent='Újrapróbálás';
        const skip=document.createElement('button');skip.className='outline';skip.textContent='Indítás animáció nélkül';
        actions.append(retry,skip);content.append(actions);
        const again=await new Promise(resolve=>{retry.onclick=()=>resolve(true);skip.onclick=()=>resolve(false);});
        actions.remove();if(!again)break;message.textContent='Hido elbújik…';
      }
    }
    if(img){
      img.alt='';img.className='hido-atlas';img.draggable=false;sprite.append(img);
      for(let i=0;i<FRAME_DURATIONS.length;i++){
        await visible();
        img.style.transform=framePosition(i);sprite.dataset.frame=String(i);
        await hold(FRAME_DURATIONS[i]);
      }
    }else{sprite.hidden=true;}
    await visible();
    screen.classList.add('intro-ready');screen.setAttribute('aria-label','Indulhat a játék!');
    message.textContent='INDULHAT A JÁTÉK!';
    await hold(READY_DURATION);
    await visible();
  }finally{
    screen.remove();document.body.classList.remove('intro-running');blocked.forEach(node=>node.inert=false);
  }
}
const api={FRAME_DURATIONS,READY_DURATION,ANIMATION_DURATION,frameAt,framePosition,preload,play};
if(typeof module!=='undefined')module.exports=api;
else{root.HidoIntro=api;preload().catch(()=>{});}
})(typeof globalThis!=='undefined'?globalThis:this);
