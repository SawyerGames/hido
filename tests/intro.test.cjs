const assert=require('node:assert/strict'),I=require('../hide-intro.js');
assert.equal(I.FRAME_DURATIONS.length,16);
let t=0;
for(const [i,d] of I.FRAME_DURATIONS.entries()){assert.equal(I.frameAt(t),i);assert.equal(I.frameAt(t+d-1),i);t+=d;}
assert.equal(I.frameAt(t+100),15);
assert.deepEqual(I.frameRect(0),[0,0,432,400]);
assert.deepEqual(I.frameRect(15),[1296,1200,432,400]);
assert.deepEqual(I.frameRect(16),[0,1600,432,400]);
assert.deepEqual(I.frameRect(17),[432,1600,432,400]);
const jump=I.FRAME_DURATIONS.slice(0,3).reduce((a,b)=>a+b,0);
assert.equal(I.poseAt(jump).jumpY,65);
assert(I.poseAt(jump+150).jumpY<I.poseAt(jump+30).jumpY);
assert(I.poseAt(jump+274).jumpY<0);
assert.equal(I.ANIMATION_DURATION,t);
assert.equal(I.READY_DURATION,1500);
console.log('All key poses, canvas frame rectangles, jump easing and timings passed; total:',t+I.READY_DURATION,'ms.');
