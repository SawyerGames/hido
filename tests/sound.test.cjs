const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const tones=[],frequencies=[];
class AudioContext{
 constructor(){this.state='suspended';this.currentTime=0;this.destination={};}
 resume(){this.state='running';return Promise.resolve();}
 createOscillator(){return {frequency:{value:0},connect(){},start(){tones.push(this.type);frequencies.push(this.frequency.value)},stop(){}};}
 createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}};}
}
const window={AudioContext};vm.runInNewContext(fs.readFileSync(require.resolve('../sound.js'),'utf8'),{window});
assert.equal(window.HidoSound.play('hint'),false);
window.HidoSound.unlock();
assert(window.HidoSound.play('hint'));
assert.deepEqual(frequencies,[659,880]);
assert(window.HidoSound.play('task'));
assert.deepEqual(frequencies,[659,880,392,330,523]);
assert.equal(tones.length,5);
console.log('Passed: sound unlock and distinct hint/challenge tones (mock audio engine).');
