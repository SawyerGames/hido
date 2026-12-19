/* Two original short alert melodies; Web Audio unlocked by a player gesture. */
(function(root){
'use strict';
let ctx;
function unlock(){
  try{const Audio=root.AudioContext||root.webkitAudioContext;if(!Audio)return;
    if(!ctx||ctx.state==='closed')ctx=new Audio();
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch{}
}
function play(type){
  if(!ctx||ctx.state!=='running')return false;
  const melody=type==='task'?[[392,0,.19],[330,.23,.19],[523,.46,.28]]:[[659,0,.15],[880,.18,.25]];
  try{
    const now=ctx.currentTime+.02;
    for(const [freq,offset,duration] of melody){
      const osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type='sine';osc.frequency.value=freq;
      gain.gain.setValueAtTime(.0001,now+offset);
      gain.gain.exponentialRampToValueAtTime(.22,now+offset+.025);
      gain.gain.exponentialRampToValueAtTime(.0001,now+offset+duration);
      osc.connect(gain);gain.connect(ctx.destination);
      osc.start(now+offset);osc.stop(now+offset+duration+.01);
    }
    return true;
  }catch{return false;}
}
root.HidoSound={unlock,play};
})(window);
