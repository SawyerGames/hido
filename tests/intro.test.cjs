const assert=require('node:assert/strict'),I=require('../hide-intro.js');
assert.equal(I.FRAME_DURATIONS.length,16);
let t=0;
for(const [i,d] of I.FRAME_DURATIONS.entries()){assert.equal(I.frameAt(t),i);assert.equal(I.frameAt(t+d-1),i);t+=d;}
assert.equal(I.frameAt(t+100),15);
assert.equal(I.framePosition(0),'translate(0%, 0%)');
assert.equal(I.framePosition(15),'translate(-75%, -75%)');
assert.equal(I.ANIMATION_DURATION,t);
assert.equal(I.READY_DURATION,1500);
console.log('All 16 animation frames and timings passed, total:',t+I.READY_DURATION,'ms.');
