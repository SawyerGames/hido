(function(root){
const locations=[
{id:'daan',name:'Daan Forest Park',zh:'大安森林公園',district:'Da’an',lat:25.0297299,lon:121.5361368,mrt:'Daan Park',landmark:'Daan Park MRT',nature:'Erdős városi zöldterület',feature:'Nagy park, sétányokkal és tóval',source:'https://www.travel.taipei/en/attraction/details/524/'},
{id:'xiangshan',name:'Xiangshan Park',zh:'象山公園',district:'Xinyi',lat:25.0304,lon:121.5701,mrt:'Xiangshan',landmark:'Taipei 101',nature:'Fák és a hegy lábánál húzódó park',feature:'Hosszúkás park a hegy lábánál',source:'https://www.travel.taipei/en/attraction/details/703'},
{id:'rongxing',name:'Rongxing Garden Park',zh:'榮星花園公園',district:'Zhongshan',lat:25.063440,lon:121.539047,mrt:'Zhongshan Junior High School',landmark:'Zhongshan Junior High School MRT',nature:'Kerti sétányok és vizes élőhelyek',feature:'Park, virágokkal és kerti sétányokkal',source:'https://en.wikipedia.org/wiki/Rongxing_Garden_Park'},
{id:'expo',name:'Taipei Expo Park',zh:'花博公園',district:'Zhongshan',lat:25.070753,lon:121.52048,mrt:'Yuanshan',landmark:'Taipei Expo Dome',nature:'Nagy városi park és rendezvényterület',feature:'Egykori virágkiállítás területe',source:'https://eng.taiwan.net.tw/m1.aspx?id=A12-00102&sNo=0002016'}
];
const districts=['Beitou','Da’an','Datong','Nangang','Neihu','Shilin','Songshan','Wanhua','Wenshan','Xinyi','Zhongshan','Zhongzheng'];
const challenges=[
{id:'tree',title:'Egy különleges fa',text:'Fényképezzetek le egy fát! A kép egy nyilvános, biztonságos helyről készüljön.',emoji:'🌳',photo:true},
{id:'red',title:'Piros nyom',text:'Keressetek egy piros tárgyat, és készítsetek róla képet!',emoji:'🔴',photo:true},
{id:'park',title:'Zöld sziget',text:'Fényképezzetek le egy parkot vagy egy nyilvános zöldterületet a közeletekben!',emoji:'🌿',photo:true},
{id:'animal',title:'Állati találkozás',text:'Fényképezzetek le egy állatot vagy egy állatábrázolást. Ne zavarjátok az állatokat!',emoji:'🐾',photo:true},
{id:'heart',title:'Szívvadászat',text:'Keressetek egy szív alakú tárgyat vagy rajzoljatok egy szívet, és fotózzátok le!',emoji:'💗',photo:true},
{id:'sign',title:'Taipei betűi',text:'Fotózzatok egy nyilvános feliratot, amelyen kínai írásjegyek is láthatók!',emoji:'🪧',photo:true},
{id:'selfie',title:'Medvearc',text:'Utánozzátok Hido mosolyát, és készítsetek egy vicces csapatképet!',emoji:'🐻',photo:true},
{id:'riddle',title:'Hido rejtvénye',text:'Mi az, ami mindig előttetek van, mégsem tudjátok megérinteni? (Gondolkodjatok együtt, majd ellenőrizzétek.)',emoji:'🧩',answer:'A jövő.'},
{id:'colors',title:'Színvadászat',text:'Nevezzetek meg három különböző színű tárgyat, amelyet innen láttok!',emoji:'🎨'},
{id:'dance',title:'Hido tánca',text:'Álljatok meg egy biztonságos helyen, és találjatok ki együtt egy négymozdulatos táncot!',emoji:'💃'},
{id:'sounds',title:'Csendes detektív',text:'Figyeljetek a környezetetekre 30 másodpercig, és nevezzetek meg három hangot!',emoji:'👂'}
];
const clues=[
{id:'district',emoji:'📍',name:'Kerület tipp',desc:'Találjátok el a körzetet!'},
{id:'mrt',emoji:'🚇',name:'MRT',desc:'Egy közeli állomás'},
{id:'distance',emoji:'📏',name:'Távolság',desc:'Légvonalban, GPS alapján',gps:true},
{id:'direction',emoji:'🧭',name:'Irány',desc:'Merre keressetek?',gps:true},
{id:'nature',emoji:'🌿',name:'Környezet',desc:'Mi vesz körül engem?'},
{id:'landmark',emoji:'🏙️',name:'Támpont',desc:'Egy közeli ismert hely'},
{id:'feature',emoji:'🔎',name:'Részlet',desc:'Egy jellegzetesség'},
{id:'hotcold',emoji:'🌡️',name:'Hideg–meleg',desc:'Mennyire vagytok közel?',gps:true},
{id:'photo',emoji:'📷',name:'Helyszínfotó',desc:'Fotók feltöltése szükséges',coming:true},
{id:'treephoto',emoji:'🌳',name:'Legközelebbi fa',desc:'Fotók feltöltése szükséges',coming:true},
{id:'museum',emoji:'🏛️',name:'Múzeum',desc:'Adatbázis bővítése szükséges',coming:true}
];
const HINT=600, FIRST_WAIT=300, TASK=900, COOLDOWN=1800, RADIUS=100;
const elapsed=(s,now=Date.now())=>Math.max(0,Math.floor((Math.min(now,s.finishedAt||now)-s.startedAt)/1000*(s.mode==='demo'?60:1)));
const loc=s=>locations.find(l=>l.id===s.locationId);
const format=(sec)=>[Math.floor(sec/3600),Math.floor(sec%3600/60),Math.floor(sec%60)].map(n=>String(n).padStart(2,'0')).join(':');
const distance=(a,b)=>{const rad=Math.PI/180,dlat=(b.lat-a.lat)*rad,dlon=(b.lon-a.lon)*rad;const h=Math.sin(dlat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dlon/2)**2;return 6371000*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));};
const direction=(a,b)=>{const r=Math.PI/180,d=(b.lon-a.lon)*r,x=Math.sin(d)*Math.cos(b.lat*r),y=Math.cos(a.lat*r)*Math.sin(b.lat*r)-Math.sin(a.lat*r)*Math.cos(b.lat*r)*Math.cos(d);return ['észak','északkelet','kelet','délkelet','dél','délnyugat','nyugat','északnyugat'][Math.round(((Math.atan2(x,y)/r+360)%360)/45)%8];};
function create(mode,team,now=Date.now(),rng=Math.random){return {version:1,mode,team:team.trim()||'Hido keresői',startedAt:now,locationId:locations[Math.floor(rng()*locations.length)].id,lastHintAt:0,hints:[],used:{},taskCount:0,tasksDone:0,taskQueue:[],taskLog:[],lastTask:null,finishedAt:null};}
function ensureTaskLog(s){
  if(Array.isArray(s.taskLog))return false;
  // Older games only recorded the count and pending IDs, not completed challenge titles.
  s.taskLog=s.taskQueue.map((id,i)=>({id,at:(s.taskCount-s.taskQueue.length+i+1)*TASK,completedAt:null}));
  return true;
}
function hintInterval(s){return s.hints.length===0?0:s.hints.length===1?FIRST_WAIT:HINT;}
function hintRemaining(s,now=Date.now()){return Math.max(0,hintInterval(s)-(elapsed(s,now)-s.lastHintAt));}
function sync(s,now=Date.now(),rng=Math.random){if(!s||s.finishedAt)return false;const total=Math.floor(elapsed(s,now)/TASK);let changed=ensureTaskLog(s);while(s.taskCount<total){const options=challenges.filter(c=>c.id!==s.lastTask);const pick=options[Math.floor(rng()*options.length)];s.taskQueue.push(pick.id);s.lastTask=pick.id;s.taskCount++;s.taskLog.push({id:pick.id,at:s.taskCount*TASK,completedAt:null});changed=true;}return changed;}
function clueStatus(s,id,now=Date.now()){const c=clues.find(c=>c.id===id);if(!s||s.finishedAt||!c)return 'unavailable';if(c.coming)return 'coming';if(s.taskQueue.length)return 'challenge';const e=elapsed(s,now);if(s.used[id]!==undefined&&e-s.used[id]<COOLDOWN)return 'cooldown';if(hintRemaining(s,now)>0)return 'wait';return 'ready';}
function ask(s,id,{guess,position,now=Date.now()}={}){sync(s,now);if(clueStatus(s,id,now)!=='ready')return null;const l=loc(s);let msg;
switch(id){case'district':if(!districts.includes(guess))return null;msg=guess===l.district?'Eltaláltátok! A(z) '+guess+' kerületben bújtam el.':'Nem talált! Nem a(z) '+guess+' kerületben vagyok.';break;case'mrt':msg='Egy közeli MRT-állomás: '+l.mrt+'.';break;case'nature':msg='Ilyen hely vesz körül: '+l.nature.toLowerCase()+'.';break;case'landmark':msg='Egy közeli támpont: '+l.landmark+'.';break;case'feature':msg='A hely jellegzetessége: '+l.feature.toLowerCase()+'.';break;case'distance':case'direction':case'hotcold':if(!position)return null;{const d=distance(position,l);msg=id==='distance'?'Nagyjából '+(d>=1000?(d/1000).toFixed(1)+' km':Math.round(d/10)*10+' m')+' választ el minket.':id==='direction'?'Nagyjából '+direction(position,l)+' felé keressetek!':d<100?'Forró!':d<500?'Melegszik!':d<2000?'Langyos.':'Hideg! Még távol vagytok.';}break;default:return null;}
const t=elapsed(s,now);s.used[id]=t;s.lastHintAt=t;const h={id,name:clues.find(c=>c.id===id).name,message:msg,at:t};s.hints.push(h);return h;}
function completeTask(s,now=Date.now()){sync(s,now);if(!s.taskQueue.length||s.finishedAt)return false;s.taskQueue.shift();const entry=s.taskLog.find(t=>t.completedAt===null);if(entry)entry.completedAt=elapsed(s,now);s.tasksDone++;return true;}
function found(s,position,now=Date.now()){sync(s,now);if(s.finishedAt)return {ok:false,reason:'finished'};if(s.taskQueue.length)return {ok:false,reason:'challenge'};if(s.mode==='demo'){s.finishedAt=now;return {ok:true};}if(!position||!Number.isFinite(position.accuracy)||position.accuracy>80)return {ok:false,reason:'accuracy'};const d=distance(position,loc(s));if(d+position.accuracy>RADIUS)return {ok:false,reason:'distance'};s.finishedAt=now;return {ok:true};}
const api={locations,districts,challenges,clues,HINT,FIRST_WAIT,TASK,COOLDOWN,RADIUS,elapsed,loc,format,distance,direction,create,ensureTaskLog,hintInterval,hintRemaining,sync,clueStatus,ask,completeTask,found};
if(typeof module!=='undefined')module.exports=api;else root.HidoGame=api;
})(typeof globalThis!=='undefined'?globalThis:this);
