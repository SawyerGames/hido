/* Hido V1.3 – centered original key poses and a separately animated jump layer. */
(function(root){
'use strict';
const WIDTH=432, HEIGHT=400, GROUND=384;
const FRAME_DURATIONS=[300,90,145,275,95,85,90,90,130,110,110,145,120,115,150,600];
const READY_DURATION=1500;
const ANIMATION_DURATION=FRAME_DURATIONS.reduce((a,b)=>a+b,0);
const SHEET='assets/hido-hide-v13.webp?v=13';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
function frameAt(ms){let elapsed=0;for(let i=0;i<FRAME_DURATIONS.length;i++){elapsed+=FRAME_DURATIONS[i];if(ms<elapsed)return i;}return 15;}
function poseAt(ms){
  const frame=frameAt(ms);
  const start=FRAME_DURATIONS.slice(0,frame).reduce((a,b)=>a+b,0);
  const progress=clamp((ms-start)/FRAME_DURATIONS[frame],0,1);
  // Squash/stretch anchored to the ground, with a separate continuous
  // airborne sprite during the jump. No frame blending or doubled faces.
  const scales=[[1,1],[1,1.02],[1.07,.96],[1,1],[1.02,.96],[1.055,.98],[1.05,.97],[1.035,.98],[1.025,.98],[.98,1.02],[.98,1.025],[.98,1.015],[1,1.015],[1,1.01],[1,1.02],[1.02,1]];
  const [a,b]=scales[frame],sy=lerp(a,b,smooth(progress)),sx=1+(1-sy)*.45;
  const jumpY=frame===3?lerp(65,-5,1-(1-progress)**2):0;
  return {frame,progress,sx,sy,jumpY};
}
function frameRect(i){return [WIDTH*(i%4),HEIGHT*Math.floor(i/4),WIDTH,HEIGHT]}
let imagePromise;
function loadImage(){
  return new Promise((resolve,reject)=>{
    const img=new Image();let done=false;
    const finish=(err)=>{if(done)return;done=true;clearTimeout(timeout);err?reject(err):resolve(img);};
    const timeout=setTimeout(()=>finish(new Error('Az animáció betöltése túl sokáig tartott.')),10000);
    img.onload=()=>{if(img.naturalWidth!==1728||img.naturalHeight!==2000){finish(new Error('Hibás animációs kép.'));return;}if(img.decode)img.decode().then(()=>finish(),()=>finish());else finish();};
    img.onerror=()=>finish(new Error('Az animáció képe nem érhető el.'));img.src=SHEET;
  });
}
function preload(){if(!imagePromise)imagePromise=loadImage().catch(e=>{imagePromise=null;throw e;});return imagePromise;}
function visible(){return new Promise(resolve=>{if(!document.hidden){resolve();return;}const check=()=>{if(!document.hidden){document.removeEventListener('visibilitychange',check);resolve();}};document.addEventListener('visibilitychange',check);});}
function hold(ms){return new Promise(resolve=>{
  let remaining=ms,started=0,timer=null;
  const finish=()=>{if(timer!==null)clearTimeout(timer);document.removeEventListener('visibilitychange',change);resolve();};
  const resume=()=>{started=performance.now();timer=setTimeout(finish,Math.max(0,remaining));};
  const change=()=>{if(document.hidden){if(timer!==null){clearTimeout(timer);timer=null;remaining=Math.max(0,remaining-(performance.now()-started));}}else if(timer===null)resume();};
  document.addEventListener('visibilitychange',change);if(!document.hidden)resume();
});}
function draw(ctx,img,ms){
  const p=poseAt(ms);
  ctx.clearRect(0,0,WIDTH,HEIGHT);
  const layer=(i,y=0)=>ctx.drawImage(img,...frameRect(i),0,y,WIDTH,HEIGHT);
  if(p.frame===3){
    layer(16,p.jumpY);layer(17);
  }else{
    ctx.save();ctx.translate(WIDTH/2,GROUND);ctx.scale(p.sx,p.sy);ctx.translate(-WIDTH/2,-GROUND);
    layer(p.frame);ctx.restore();
  }
  return p.frame;
}
function animate(canvas,img){
  const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return Promise.reject(new Error('Az animáció nem jeleníthető meg.'));
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){draw(ctx,img,ANIMATION_DURATION);canvas.dataset.frame='15';return Promise.resolve();}
  return new Promise(resolve=>{
    let elapsed=0,last=null,raf=0;
    const paint=now=>{
      if(document.hidden){last=null;return;}
      if(last!==null)elapsed+=Math.min(60,Math.max(0,now-last));
      last=now;
      canvas.dataset.frame=String(draw(ctx,img,Math.min(elapsed,ANIMATION_DURATION)));
      if(elapsed>=ANIMATION_DURATION){document.removeEventListener('visibilitychange',visibility);resolve();return;}
      raf=requestAnimationFrame(paint);
    };
    const visibility=()=>{cancelAnimationFrame(raf);last=null;if(!document.hidden)raf=requestAnimationFrame(paint);};
    document.addEventListener('visibilitychange',visibility);
    if(!document.hidden)raf=requestAnimationFrame(paint);
  });
}
async function play(){
  const screen=document.createElement('section');screen.className='hido-intro';screen.tabIndex=-1;
  screen.setAttribute('role','dialog');screen.setAttribute('aria-modal','true');screen.setAttribute('aria-label','Hido elbújik');
  const content=document.createElement('div');content.className='hido-intro-content';
  const sprite=document.createElement('canvas');sprite.className='hido-intro-sprite';sprite.width=WIDTH;sprite.height=HEIGHT;
  sprite.setAttribute('role','img');sprite.setAttribute('aria-label','Hido beugrik a bokorba, majd OK-jelet mutat.');
  const message=document.createElement('div');message.className='hido-intro-message';message.setAttribute('role','status');message.textContent='Hido elbújik…';
  content.append(sprite,message);screen.append(content);
  const blocked=Array.from(document.querySelectorAll('body > header,body > main,body > nav,body > footer'));
  blocked.forEach(node=>node.inert=true);
  document.body.append(screen);document.body.classList.add('intro-running');screen.focus({preventScroll:true});
  try{
    let img;
    for(;;){
      try{img=await preload();await visible();await animate(sprite,img);break;}
      catch(e){
        message.textContent='Az animáció nem töltődött be.';
        const actions=document.createElement('div');actions.className='intro-actions';
        const retry=document.createElement('button');retry.className='primary';retry.textContent='Újrapróbálás';
        const skip=document.createElement('button');skip.className='outline';skip.textContent='Indítás animáció nélkül';
        actions.append(retry,skip);content.append(actions);
        const again=await new Promise(resolve=>{retry.onclick=()=>resolve(true);skip.onclick=()=>resolve(false);});
        actions.remove();if(!again){img=null;break;}message.textContent='Hido elbújik…';
      }
    }
    if(!img)sprite.hidden=true;
    await visible();screen.classList.add('intro-ready');screen.setAttribute('aria-label','Indulhat a játék!');
    message.textContent='INDULHAT A JÁTÉK!';
    await hold(READY_DURATION);await visible();
  }finally{screen.remove();document.body.classList.remove('intro-running');blocked.forEach(node=>node.inert=false);}
}
const api={WIDTH,HEIGHT,FRAME_DURATIONS,READY_DURATION,ANIMATION_DURATION,frameAt,frameRect,poseAt,preload,play};
if(typeof module!=='undefined')module.exports=api;
else{root.HidoIntro=api;preload().catch(()=>{});}
})(typeof globalThis!=='undefined'?globalThis:this);
