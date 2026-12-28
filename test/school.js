// schoolTest(lessons): a robot pilot does every step of the lessons. postTest(kinds): it brings one parcel of every kind.
const V=(...a)=>new G.THREE.Vector3(...a),dt=1/60,inp=G.inp,rnd=x=>+x.toFixed(1);
let shot=async()=>{};
const toward=(p,up=0)=>{const P=G.P,d=V().subVectors(p,P.pos);d.y+=up;const h=Math.hypot(d.x,d.z);inp.yaw=Math.atan2(-d.x,-d.z);inp.pitch=Math.max(-.6,Math.min(.6,Math.atan2(d.y,h)));
 let m=1e9;for(const t of[1,2,3.5,5,8,11])m=Math.min(m,P.pos.y+Math.min(0,P.vel.y*t)-Math.max(0,G.groundH(P.pos.x+P.vel.x*t,P.pos.z+P.vel.z*t)));
 // too low for the hills ahead: climb, and turn away from the steep ones
 if(m<120){inp.pitch=.9;if(m<-150)inp.yaw=Math.atan2(-P.f.x,-P.f.z)+1}};
// Realistic: hold a bank angle and a climb with the stick
const stick=(bank,climb,pull=0)=>{const P=G.P,X=V(1,0,0).applyQuaternion(P.q),U=V(0,1,0).applyQuaternion(P.q),b=Math.atan2(-X.y,U.y);inp.rx=Math.max(-1,Math.min(1,(bank-b)*1.6-P.w.z*-.2));inp.ry=Math.max(-.6,Math.min(.8,pull||(climb-P.f.y)*3))};
const free=()=>{inp.k={};inp.rx=inp.ry=0;inp.ab=false;inp.gun=false};
// clear of every hill within four kilometres
const safeY=()=>{const P=G.P.pos;let h=0;for(let r=800;r<=4000;r+=800)for(let i=0;i<12;i++)h=Math.max(h,G.groundH(P.x+Math.sin(i*.524)*r,P.z+Math.cos(i*.524)*r));return h+350};
const realTo=q=>{const P=G.P,y=Math.atan2(-(q.x-P.pos.x),-(q.z-P.pos.z)),a=Math.atan2(-P.f.x,-P.f.z),d=((y-a+9.4248)%6.28318+6.28318)%6.28318-3.14159;let m=1e9;for(const t of[2,5,9,13])m=Math.min(m,P.pos.y-Math.max(0,G.groundH(P.pos.x+P.vel.x*t,P.pos.z+P.vel.z*t)));const u=m<250?.35:Math.max(-.15,Math.min(.3,(safeY()-P.pos.y)/900));m>250&&Math.abs(d)>.2?stick(-Math.sign(d)*Math.max(.9,Math.min(1.9,1.25+(P.f.y-u)*1.6)),u,.42):stick(m<250?0:Math.max(-1,Math.min(1,-d*4)),u)};
// Realistic: roll until the point is straight up in the glass, then pull toward it
const stickTo=p=>{const P=G.P,d=V().subVectors(p,P.pos).normalize(),l=d.clone().applyQuaternion(P.q.clone().invert()),off=Math.acos(Math.max(-1,Math.min(1,-l.z)));let m=1e9;for(const t of[2,4,7,10])m=Math.min(m,P.pos.y-Math.max(0,G.groundH(P.pos.x+P.vel.x*t,P.pos.z+P.vel.z*t)));
 if(m<180)return stick(0,.35);if(off<.05)return stick(0,d.y+.06);const r=Math.atan2(l.x,l.y);inp.rx=Math.max(-1,Math.min(1,r*1.5+P.w.z*.2));inp.ry=Math.abs(r)<.7?Math.max(.12,Math.min(.62,off*2.2)):0};
// Realistic: land by hand
const land=(tx,k,t)=>{const P=G.P,A=G.Le.app,l=G.stLoc(A.q,P.pos),c=l.c*A.g,d=-A.off-l.s*A.g,V_=Math.max(P.vel.length(),30),want=/slower than/.test(tx)?105:84,e=P.pos.y-A.q.y-2-Math.max(0,d)*.0524;
 if(P.gnd){k.KeyS=1;return}k.KeyW=P.speed<want-2?1:0;k.KeyS=P.speed>want+3?1:0;if(/wheels down/.test(tx)&&Math.floor(t*60)==20)G.gearKey();if(/flaps are/.test(tx)&&Math.floor(t*60)%40==20&&P.ft<.9)G.flapKey();
 let sl=-.0524-Math.max(-.07,Math.min(.07,e*.0016));if(P.agl<16){sl=-.018;k.KeyW=0;k.KeyS=P.thr>0?1:0}
 const cs=A.q,course=-cs.a+(A.g<0?Math.PI:0)+Math.max(-.35,Math.min(.35,c*.0016)),a=Math.atan2(-P.vel.x,-P.vel.z),dd=((course-a+9.4248)%6.28318+6.28318)%6.28318-3.14159;
 stick(P.agl<10?0:Math.max(-.5,Math.min(.5,-dd*2.2)),P.f.y+(sl-P.vel.y/V_)*1.3)};
function pilot(id,i,S){free();const P=G.P,k=inp.k,t=S.t,src=String(G.Le.st.t)+String(G.Le.st.ok);
 if(G.LES[id].fly=='real'&&id!='rmore'){const tx=String(G.Le.st.t(S));
  if(G.Le.st.app)return land(tx,k,t);
  if(/full power/.test(src)){k.KeyW=1;return}
  if(/lift the nose/.test(src)){k.KeyW=1;inp.ry=P.speed>75&&P.f.y<.14?.45:0;return}
  if(/lands by itself/.test(src)){if(P.auto||P.gnd)return;if(Math.floor(t*60)%60==30)G.useKey();return stick(0,.03)}
  k.KeyW=P.speed<230?1:0;
  if(/pull in the wheels/.test(src)&&Math.floor(t*60)==20)G.gearKey();if(/flaps are up/.test(src)&&Math.floor(t*60)%60==20)G.flapKey();
  if(/STALL/.test(tx)){k.KeyW=0;k.KeyS=1;return P.speed>140?stick(0,.05):(stick(0,0,1),inp.ry=1)}
  if(/point the nose down/.test(tx)){k.KeyW=1;return stick(0,-.2)}
  if(/1500 metres/.test(tx)){k.KeyW=1;return stick(0,P.speed>170?.3:.05)}
  if(/900 km/.test(tx)){k.KeyW=1;k.ShiftLeft=1;return stick(0,.02)}
  if(/other side/.test(tx)){return stick(-1.05*G.Le.dir,0,.5)}
  if(S.goal)return stickTo(S.goal);
  const e=G.foes.find(e=>e.alive);if(e&&/target|real enemy/i.test(src)){const d=e.pos.distanceTo(P.pos),L=V().copy(e.pos).addScaledVector(V().subVectors(e.vel,P.vel),d/1250);k.KeyW=P.speed<(d>1500?260:170)?1:0;k.KeyS=P.speed>(d>1500?290:200)?1:0;stickTo(L);if(/LOCK/.test(src)){if(Math.floor(t*60)%30==0&&G.mslN>0)G.fireP()}else if(d<1000&&P.f.angleTo(V().subVectors(L,P.pos))<.08)k.Space=1;return}
  if(/to shoot`/.test(src))k.Space=1;
  if(/missile is after/.test(src)){const m=G.mis.find(m=>m.t===P);if(m&&m.p.distanceTo(P.pos)<700&&G.flN>0&&!pilot.f){G.flareP();pilot.f=1}if(!m)pilot.f=0;return m?stick(1.2,0,.5):stick(0,.03)}
  if(/Climb to/.test(src)||/wheels|flaps/.test(src))return stick(0,.2);
  if(/to lean/.test(src))return stick(1.1,0);
  if(/Keep leaning/.test(src))return stick(1.05,0,.5);
  if(/rudder/.test(src)){k.KeyA=1;return stick(0,.05)}
  if(/slow down/.test(src)){k.KeyW=0;k.KeyS=1;return stick(0,.03)}
  return stick(0,.03)}
 if(P.pos.y-Math.max(0,G.groundH(P.pos.x,P.pos.z))<250&&!P.parked&&!P.auto)inp.pitch=.3;
 if(/to steer/.test(src))inp.yaw+=dt*.7;
 else if(/to climb/.test(src))inp.pitch=.4;
 else if(/nose down/.test(src))inp.pitch=-.3;
 else{if(!S.goal&&!G.Dz&&!G.foes.length&&!P.parked&&!G.FT)inp.pitch=Math.max(inp.pitch*.98,0);
  if(/go faster/.test(src))k.KeyW=1;if(/to slow down/.test(src))k.KeyS=1;if(/afterburner/.test(src))k.ShiftLeft=1;if(/to roll/.test(src))k.KeyD=1;
  if(S.goal)toward(S.goal,/Find the/.test(src)?90:0);
  if(/to shoot`/.test(src))k.Space=1;
  const e=G.foes.find(e=>e.alive);if(e&&/target|real enemy/i.test(src)){const d=e.pos.distanceTo(P.pos),L=V().copy(e.pos).addScaledVector(V().subVectors(e.vel,P.vel),d/1250);toward(L);if(/LOCK/.test(src)){k.KeyS=1;if(Math.floor(t*60)%30==0&&G.mslN>0)G.fireP()}else{k.KeyS=d<900?1:0;k.KeyW=d>1600?1:0;if(d<1000&&P.f.angleTo(V().subVectors(L,P.pos))<.08)k.Space=1}}
  if(/missile is after/.test(src)){const m=G.mis.find(m=>m.t===P);if(m&&m.p.distanceTo(P.pos)<700&&G.flN>0&&!pilot.f){G.flareP();pilot.f=1}if(!m)pilot.f=0;if(m)inp.yaw+=dt*1.2}
  if(/to land`/.test(src)&&Math.floor(t*60)==40||/to get out/.test(src)&&Math.floor(t*60)==40)G.useKey();
  if(/to walk/.test(src)){k.KeyW=1}if(/to jump/.test(src))k.Space=Math.floor(t*60)%30<5?1:0;
  if(/Go to your plane/.test(src)&&G.FT){const F=G.FT;if(G.atPlane())return'shop';F.cy=Math.atan2(-(P.pos.x-F.p.x),-(P.pos.z-F.p.z));k.KeyW=1}
  if(/to get in/.test(src)&&Math.floor(t*60)==40)G.footIn();if(/to take off/.test(src))k.KeyW=1;
  if(/cockpit|outside/.test(src)&&Math.floor(t*60)==40)G.viewCam(inp.cam^1);if(/look behind/.test(src))k.KeyX=1;if(/look around/.test(src))k.KeyQ=1;if(/smoke on or off/.test(src)&&Math.floor(t*60)==40)G.pressSmoke();
  if(/Drop a parcel/.test(src))dropFly()}}
function dropFly(){const P=G.P,z=G.Dz;if(!z)return;const d=Math.hypot(z.p.x-P.pos.x,z.p.z-P.pos.z),far=V(z.p.x,Math.max(z.p.y+330,0),z.p.z);if(!dropFly.away){toward(far);if(z.now&&(dropFly.t??0)<G.T){G.fireP();dropFly.t=G.T+2}if(d<450)dropFly.away=1}else{inp.pitch=.05;const gy=Math.max(0,G.groundH(P.pos.x+P.vel.x*3,P.pos.z+P.vel.z*3));if(P.pos.y<gy+300)inp.pitch=.35;if(d>2600)dropFly.away=0}}
async function schoolTest(L=Object.keys(G.LES)){const out={};G.pressSmoke??=()=>{};
 for(const id of L){G.toMenu();G.gm='learn';G.le=id;G.play();free();dropFly.away=0;const steps=[];let last=-1,t=0,crash=0,sum=0;while(t<420&&G.mode!='over'){if(G.mode=='dying')crash++;const Le=G.Le;
   if(G.mode=='play'&&Le&&!Le.over){if(Le.i!=last){if(last>=0)steps.push(last+':'+rnd(sum));last=Le.i;sum=0}if(Le.wait>0){free();if(Le.st.app)land('',inp.k,0);else if(G.LES[id].fly=='real'&&!G.P.gnd&&!G.P.auto&&!G.FT)stick(0,.05)}else if(pilot(id,Le.i,Le.S)=='shop'){G.useKey();const m=G.mode;for(let i=0;i<30;i++)G.update(dt);G.closeShop();if(m!='shop')steps.push('no shop!')}
     if(!(Le.wait>0)&&!Le.shot&&Le.S.t>.8&&(Le.shot=0,Le.seen!=Le.i)){Le.seen=Le.i;await shot(id+Le.i)}}
   G.update(dt);t+=dt;sum+=dt;if(Math.floor(t*60)%1800==0)await new Promise(r=>setTimeout(r,0))}
  steps.push(last+':'+rnd(sum));if(G.mode=='over')await shot(id+'_end');out[id]=(G.mode=='over'&&G.P.won?'DONE ':'STUCK ')+rnd(t)+' s, crashes '+(crash?Math.ceil(crash/700):0)+' | '+steps.join(' ')+(G.mode=='over'?'':' at '+(G.Le?.st?.t(G.Le.S)))}
 out.flyBack=(G.toMenu(),document.querySelector('#fly_ [aria-pressed=true]').textContent);return out}
async function postTest(fly='easy',kinds=Object.keys(G.GOODS)){const out={};
 for(const kind of kinds){G.toMenu();G.gm='post';G.fly=fly;G.level='easy';G.play();free();G.update(dt);G.newJob(kind);const J=G.Po.job,c0=G.coins,r0=G.P.rate.x;await shot('post_'+kind);let t=0,left=0,h=0;dropFly.away=0;let seen=0;
  while(t<520&&G.mode=='play'&&!G.Po.done){const P=G.P;free();if(!J.air){inp.k.KeyW=1;if(fly=='real')inp.ry=P.speed>78&&P.f.y<.16?.45:0}else if(fly=='real'&&(J.to||G.Dz)&&!P.auto&&!P.gnd){inp.k.KeyW=P.speed<220?1:0;if(P.gt>.5&&P.agl>60)G.gearKey();if(P.ft>.1)P.ft=0;if(J.to)realTo(J.to);else{const z=G.Dz.p,d=Math.hypot(z.x-P.pos.x,z.z-P.pos.z),V_=V(z.x-P.pos.x,0,z.z-P.pos.z).normalize();
     // missed: fly straight away, then come back with room to line up
     if(d<900&&V_.dot(P.f)<.2)dropFly.out=1;if(d>5500)dropFly.out=0;dropFly.out?stick(0,P.pos.y-Math.max(0,G.groundH(P.pos.x+P.vel.x*6,P.pos.z+P.vel.z*6))<350?.35:Math.max(-.15,Math.min(.3,(safeY()-P.pos.y)/900))):realTo(z)}if(G.Dz?.now&&(dropFly.t??0)<G.T){G.fireP();dropFly.t=G.T+20}if(J.to&&G.nearSt().q===J.to&&G.nearSt().d<6000)G.useKey()}else if(!P.auto){if(J.to){toward(V(J.to.x,Math.max(J.to.y+700,900),J.to.z));if(G.nearSt().q===J.to&&G.nearSt().d<5000&&!P.parked)G.useKey();if(P.pos.y<2000&&P.vel.y<0){}}else dropFly();if(!seen&&J.t>6){seen=1;await shot('post_'+kind+'_air')}if(G.Dz?.now&&seen<2){seen=2;await shot('post_'+kind+'_now')}}
   h=Math.max(h,J.air?1-P.rate.x/r0:0);G.update(dt);t+=dt;if(Math.floor(t*60)%1800==0)await new Promise(r=>setTimeout(r,0))}
  const r=`${J.to?J.to.n+' '+rnd(J.d/1000)+' km':J.n+' camps, hit '+J.left}, clock ${rnd(J.t)}${J.max&&J.g.hot?' of '+J.max:''}, ${G.Po?.done?'paid '+(G.coins-c0):'NOT DONE '+G.mode+' '+(G.P.why||'')}${J.g.egg?', eggs '+J.eggs:''}${J.g.big?', turning -'+Math.round(h*100)+'%':''}`;
  // the next job comes by itself on the ground, in the air you are asked to land
  let n='';for(let i=0;i<60*5;i++)G.update(dt);n=G.Po?.job?'next '+G.Po.job.k:'no job yet, '+(G.onGround()?'BAD':'in the air');out[kind]=r+', rate back '+(Math.abs(G.P.rate.x-r0)<1e-6||!!G.Po?.job)+', '+n}
 G.toMenu();return out}
