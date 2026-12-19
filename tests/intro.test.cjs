const assert=require('node:assert/strict');
const I=require('../hide-intro.js');
assert.equal(I.FRAME_DURATIONS.length,16);
let t=0;
for(const [i,d] of I.FRAME_DURATIONS.entries()){assert.equal(I.frameAt(t),i);assert.equal(I.frameAt(t+d-1),i);t+=d;}
assert.equal(I.frameAt(t+100),15);
assert.equal(I.framePosition(0),'0% 0%');
assert.equal(I.framePosition(15),'100% 100%');
assert.equal(I.ANIMATION_DURATION,3570);
assert.equal(I.READY_DURATION,1200);
console.log('All 16 animation frame timings and hold durations passed.');
