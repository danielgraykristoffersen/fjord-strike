/* Paste into the console on http://localhost:5178 (or run it there with a tool): checks parts, bullets, missiles and changing the plane where you land. */
window.partsTest=async()=>{const R={},bad=[],ok=(n,v)=>{if(!v)bad.push(n)},step=(s,f)=>{for(let i=0;i<s*60;i++){if(f&&f(i)===false)return i/60;G.update(1/60)}return s};
 const fly=(a={},gm='free',f='easy',k='raven')=>{G.toMenu();G.setPlane(k);const D=G.paintOf(k);D.k=G.cleanKit({a});G.setPlane(k);G.gm=gm;G.fly=f;G.from='air';G.play();step(.5);return G.P};
 // every part changes something, and says so
 G.toMenu();const keep=JSON.stringify(G.paintOf('raven').k),stat=A=>['top','acc','turn','roll','grip','hull','wing','bt','abk','guns','lock','ram','luck','fuel','mass','ski'].map(k=>A[k]??1).concat(A.nf??3).join();const base=stat(fly().sp);let n=0;
 for(const k in G.PFX)for(const v in G.PFX[k]){n++;ok('no change: '+v,stat(fly({[k]:v}).sp)!=base);ok('no text: '+v,G.partSays(k,v))}R.parts=n;
 for(const k in G.PARTS)for(const v in G.PARTS[k][1])if(v!='none')ok('no effect listed: '+v,G.PFX[k]?.[v]);
 // measured in the air, not read from the numbers
 const speed=a=>{const p=fly(a);G.inp.pitch=0;p.pos.y=2500;p.thr=1;G.inp.k.KeyW=true;step(25);G.inp.k={};return Math.round(p.speed*3.6)},turn=(a,f)=>{const p=fly(a,'free',f);p.pos.y=2500;let s=0,o=p.f.clone();step(4,()=>{G.inp.yaw=Math.atan2(-p.f.x,-p.f.z)+1.5;G.inp.pitch=0;s+=o.angleTo(p.f);o.copy(p.f)});return Math.round(s*57.3/4)};
 R.speed={plain:speed(),needle:speed({nose:'needle'}),duck:speed({top:'duck'}),rotor:speed({top:'rotor'})};R.turn={plain:turn(),canards:turn({front:'big'}),bomb:turn({belly:'bomb'})};
 ok('needle faster',R.speed.needle>R.speed.plain);ok('duck slower',R.speed.duck<R.speed.plain);ok('front wings turn better',R.turn.canards>R.turn.plain);ok('bomb turns worse',R.turn.bomb<R.turn.plain);
 // bullets
 const shots=a=>{const p=fly(a),o=G.ammoN;G.inp.k.Space=true;step(1);G.inp.k={};return o-G.ammoN};R.shots={one:shots(),two:shots({nose:'guns'}),three:shots({nose:'guns',belly:'gun'})};ok('2 guns',Math.abs(R.shots.two/R.shots.one-2)<.15);ok('3 guns',Math.abs(R.shots.three/R.shots.one-3)<.2);
 for(const f of['easy','real']){const p=fly({nose:'guns'},'free',f),full=G.ammoN,mis=G.mslN;p.pos.y=3000;G.fireP();ok(f+' no lock, no shot',G.mslN==mis);G.mslN=0;G.ammoN=5;G.inp.k.Space=true;step(1);G.inp.k={};ok(f+' stops at 0',G.ammoN===0);step(40,()=>{p.pos.y=3000});ok(f+' nothing comes back in the air',G.mslN==0&&G.ammoN==0);
  G.autoLand(G.ST[0]);step(230,()=>!!p.auto);step(3);ok(f+' refilled by landing',G.P.alive&&p.gnd&&G.mslN==mis&&G.ammoN==full)}
 // a fight: a cleared wave gives nothing, and you may land and change plane in the middle of it
 {const p=fly({},'dog');G.mslN=0;G.ammoN=10;G.foes.forEach(e=>G.kill(e,true));step(3);ok('a cleared wave gives no missiles',G.mslN==0&&G.ammoN==10);step(15);const f=G.foes.filter(e=>e.alive).length;R.foes=f;ok('next wave',f>0);p.hp=100;
  G.autoLand(G.ST[0]);step(170,()=>{p.hp=100;return!p.parked});step(1);const h=p.hp;G.getOut();step(20);ok('safe on the ground',G.P.alive&&G.P.hp==h);R.dist=Math.round(Math.min(...G.foes.map(e=>e.pos.distanceTo(p.pos))));
  G.footUse();step(1);ok('workshop opens',G.mode=='shop');G.setPlane('ox');step(1);G.closeShop();step(1);ok('new plane, same fight',G.P.sp.gun==G.airOf('ox',G.paintOf('ox')).gun);ok('stands there again',G.mode=='play'&&!!G.FT&&G.P.parked);ok('same enemies',G.foes.filter(e=>e.alive).length==f);ok('full after change',G.ammoN==G.ammoMax()&&G.mslN==G.P.sp.mp.length);
  G.footIn();step(1);ok('in again',!G.FT);G.inp.k.KeyW=true;step(20,()=>!(!G.P.gnd&&!G.P.parked&&!G.P.auto));G.inp.k={};ok('took off',G.P.alive&&!G.P.parked)}
 G.toMenu();G.setPlane('raven');G.paintOf('raven').k=G.cleanKit(JSON.parse(keep));G.setPlane('raven');R.bad=bad;return R};
