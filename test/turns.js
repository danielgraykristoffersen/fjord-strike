// turnTest(): how fast the nose of the enemies turns, next to the best the player's own plane can do. Angles in degrees a second.
function turnTest(){const D=57.2958,V=G.THREE.Vector3,fw=q=>new V(0,0,-1).applyQuaternion(q),out={},dt=1/60,mean=a=>a.reduce((x,y)=>x+y,0)/Math.max(1,a.length);
 const begin=(fly,plane)=>{G.toMenu();G.setPlane(plane);G.gm='dog';G.level='insane';G.fly=fly;G.from='air';G.play()};
 // the best turn of the player: tries several ways to pull, keeps the fastest 4 seconds
 const best=(fly,plane,v)=>{let top=0;for(const y of fly=='real'?[.6,.7,.8,.9,1]:[1]){begin(fly,plane);const P=G.P;P.pos.set(0,2500,0);P.q.identity();P.vel.set(0,0,-v);P.speed=v;P.thr=P.eng=1;P.ab=1;P.gp=P.gt=P.fp=P.ft=0;let f=fw(P.q),a=0;P.gl=0;
   for(let i=0;i<60*5.5;i++){if(fly=='real'){const X=new V(1,0,0).applyQuaternion(P.q),U=new V(0,1,0).applyQuaternion(P.q),bank=Math.atan2(-X.y,U.y);P.gl=Math.min(1,Math.max(0,P.gl+(P.G>6.2?(P.G-6.2)*.115:-.42)*dt));P.real(dt,Math.max(-1,Math.min(1,(1.38-bank)*2)),(P.gl>.85?.45:1)*(i>60?y:0),0,false)}
    else{const h=fw(P.q);P.steer(new V(-h.z,0,h.x).normalize(),dt);P.move(dt)}
    const g=fw(P.q);if(i>=90)a+=f.angleTo(g);f=g}top=Math.max(top,a*D/4)}return top};
 // the enemies: the player is moved along a low circle over the land and cannot be hurt
 const foes=(fly,plane,v,hurt)=>{begin(fly,plane);let peak=0,over=0,worst=0,n=0,hits=0,born=0;const all=[],old=new Map(),seen=new Set(),win=new Map();
  for(let i=0;i<60*75;i++){const P=G.P,a=i*dt*v/4500,x=Math.sin(a)*4500,z=Math.cos(a)*4500;P.pos.set(x,Math.max(0,G.groundH(x,z))+450,z);P.vel.set(Math.cos(a)*v,0,-Math.sin(a)*v);P.speed=v;P.q.setFromUnitVectors(new V(0,0,-1),P.vel.clone().normalize());P.f.copy(fw(P.q));P.hp=100;P.alive=true;P.fuel=1;if(hurt)P.dm={...P.dm,p:.5,l:.6};
   const c0=G.turnCap?G.turnCap().x:9;G.update(dt);if(G.mode!='play')return'stopped: '+G.mode;const cap=Math.max(c0,G.turnCap?G.turnCap().x:9);
   for(const e of G.foes){if(!seen.has(e)){seen.add(e);born++}if(!e.alive){if(!e.cnt){e.cnt=1;hits++}continue}const q=fw(e.q),o=old.get(e);if(o){const r=o.angleTo(q)/dt;peak=Math.max(peak,r);if(r>cap*1.03+.01)over++;worst=Math.max(worst,r/cap);n++;all.push(r)}old.set(e,q)}}
  all.sort((a,b)=>a-b);return{peak:+(peak*D).toFixed(1),p99:+(all[all.length*.99|0]*D).toFixed(1),mean:+(mean(all)*D).toFixed(1),overCap:over,worst:+worst.toFixed(2),foes:born,crashed:hits}};
 for(const [fly,plane,v,h] of TURNS){const k=[fly,plane,v,h?'hurt':''].join(' ').trim(),b=best(fly,plane,v);out[k]={you:+b.toFixed(1),...foes(fly,plane,v,h)}}
 G.toMenu();return out}
