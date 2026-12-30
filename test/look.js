// Takes pictures of the same places every time and measures the speed, silently, in a hidden browser.
// node test/look.js <folder for pictures> [map] [port] [view,view] [extra JavaScript run before the pictures]
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const [, , out, map = 'fjord', port = '9401', only = '', extra = ''] = process.argv, web = +port + 500, root = path.join(__dirname, '..');
fs.mkdirSync(out, { recursive: true });
const srv = http.createServer((q, r) => { if (q.url.split('?')[0] != '/') { r.statusCode = 404; return r.end() } r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(fs.readFileSync(path.join(root, process.env.PAGE || 'index.html'))) }).listen(web, '127.0.0.1');
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(f => fs.existsSync(f));
const prof = path.join(require('os').tmpdir(), 'fs-look-' + port);
const kid = spawn(exe, ['--headless=new', '--mute-audio', '--window-size=' + (process.env.SIZE || '1600,900'), '--no-first-run', '--disable-gpu-vsync', '--disable-frame-rate-limit', '--user-data-dir=' + prof, '--remote-debugging-port=' + port, 'about:blank'], { stdio: 'ignore' });
const calm = setInterval(() => { if (process.env.CALM) try { spawn('powershell', ['-NoProfile', '-Command', `Get-CimInstance Win32_Process -Filter "name='msedge.exe'" | ?{$_.CommandLine -like '*fs-look-${port}*'} | %{ (Get-Process -Id $_.ProcessId).PriorityClass='Idle' }`], { stdio: 'ignore' }) } catch { } clearInterval(calm) }, 1500);
const sleep = ms => new Promise(r => setTimeout(r, ms)), end = c => { kid.kill(); srv.close(); setTimeout(() => process.exit(c), 400) };
setTimeout(() => { console.log('TIMEOUT'); end(2) }, (+process.env.LIM || 110) * 1000);
(async () => {
  let page; while (!page) { await sleep(250); try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type == 'page') } catch { } }
  const ws = new WebSocket(page.webSocketDebuggerUrl), wait = {}, errors = []; let id = 0; await new Promise(r => ws.onopen = r);
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) wait[m.id]?.(m); else if (m.method == 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description?.slice(0, 400)); else if (m.method == 'Runtime.consoleAPICalled' && /error|warning/.test(m.params.type)) { const s = m.params.args.map(a => a.value || a.description).join(' '); if (!/f_pattern/.test(s)) errors.push(s.slice(0, 1500)) } };
  const send = (method, params = {}) => new Promise(r => { wait[++id] = r; ws.send(JSON.stringify({ id, method, params })) });
  const js = async x => { const r = (await send('Runtime.evaluate', { expression: `(async()=>{${x}})()`, awaitPromise: true, returnByValue: true, userGesture: true })).result; if (r?.exceptionDetails) errors.push('test: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text).slice(0, 400)); return r?.result?.value };
  await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.fs_map='${map}';localStorage.fs_q='${process.env.Q || 'high'}';localStorage.fs_ws='${process.env.WS || 'huge'}';${process.env.RT ? `localStorage.fs_rt='${process.env.RT}';` : ''}window.name='fsmap:${map}:${process.env.WS || 'huge'}'}catch{}` });
  const t0 = Date.now(); await send('Page.navigate', { url: `http://localhost:${web}/` });
  while (!await js(`return !!window.G&&G.mode=='menu'`)) { if (errors.length > 3) { console.log(errors.join('\n')); return end(1) } await sleep(400) }
  console.log(map, 'menu after', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await js(`G.gm='free';G.fly='easy';G.from='air';G.play();document.getElementById('hud').style.visibility='hidden';window.V_=(x,y,z,tx,ty,tz,f=60)=>{const c=G.camera;c.fov=f;c.position.set(x,y,z);c.lookAt(tx,ty,tz);c.updateProjectionMatrix()};
   window.hold=null;const u=G.update;window.still=f=>{window.hold=f};const cs=()=>{if(window.hold)window.hold();requestAnimationFrame(cs)};G.hook=()=>window.hold&&window.hold()`);
  if (extra) console.log('extra:', JSON.stringify(await js(extra)));
  // every view puts the plane and the camera somewhere; the game itself is paused so nothing moves
  const VIEWS = {
    jet: `const P=G.P,h=Math.max(0,G.groundH(P.pos.x,P.pos.z));P.pos.y=h+140;P.show(.016);return()=>V_(P.pos.x+13,P.pos.y+5,P.pos.z+15,P.pos.x,P.pos.y,P.pos.z,46)`,
    base: `const p=G.rwPos(232,-150),R=G.RW;return()=>{const a=G.rwPos(190,-20),b=G.rwPos(270,130);V_(a.x,R.y+7,a.z,b.x,R.y+5,b.z,62)}`,
    ground: `let b,bd=1e9;for(let i=200;i<9000;i++){const x=Math.sin(i*1.7)*i*1.5,z=Math.cos(i*2.3)*i*1.5,h=G.groundH(x,z),q=G.groundH(x+30,z),s=G.groundH(x+90,z+20);if(h>60&&h<700&&q-h>2&&q-h<7&&s-h>14&&s-h<34&&G.U.uS.value.image.data[(((z/G.SIZE+.5)*G.SN|0)*G.SN+((x/G.SIZE+.5)*G.SN|0))*4]>200){b=[x,h,z];break}}if(!b)return null;return()=>V_(b[0],b[1]+3,b[2],b[0]+30,b[1]+9,b[2]+6,62)`,
    woods: `const D=G.U.uNoise.value.image.data,t=(x,z)=>{const a=((Math.floor(x*512)%512)+512)%512,b=((Math.floor(z*512)%512)+512)%512;return D[(b*512+a)*4]/255},lo=G.mapK=='canyon'?0:.62;for(let i=200;i<9000;i++){const x=Math.sin(i*1.7)*i*1.4,z=Math.cos(i*2.3)*i*1.4,h=G.groundH(x,z),n=t(x/5200,z/5200)+.35*(t(x/900,z/900)-.5);if(h<30||h>190||n<lo||n>lo+.1&&lo)continue;let ok=1;for(let k=0;k<8;k++){const g=G.groundH(x+Math.sin(k*.785)*40,z+Math.cos(k*.785)*40);if(Math.abs(g-h)>9)ok=0}if(!ok||G.U.uS.value.image.data[(((z/G.SIZE+.5)*G.SN|0)*G.SN+((x/G.SIZE+.5)*G.SN|0))*4]<200)continue;const s=G.U.uSun.value,l=Math.hypot(s.x,s.z),X=x+(s.x*.4+s.z)/l*60,Z=z+(s.z*.4-s.x)/l*60;return()=>V_(x,h+2.2,z,X,G.groundH(X,Z)+7,Z,62)}`,
    valley: `const q=G.ST[1];return()=>V_(q.x-1500,q.y+420,q.z-1500,q.x+900,q.y+40,q.z+900,58)`,
    shore: `let b;for(let i=300;i<9000;i++){const x=Math.sin(i*.37)*i*1.6,z=Math.cos(i*.41)*i*1.6;if(G.groundH(x,z)<-6&&G.groundH(x,z)>-30&&G.groundH(x+130,z)>8&&G.groundH(x+130,z)<40){b=[x,z];break}}return()=>V_(b[0],9,b[1],b[0]+130,14,b[1]+10,60)`,
    village: `const v=G.villages?.[0];if(!v)return null;return()=>V_(v.x+150,v.y+42,v.z+120,v.x,v.y+4,v.z,52)`,
    road: `const v=G.villages?.[0],r=v&&v.rd&&v.rd[0];if(!r)return null;const i=r.length>>1,a=r[Math.max(0,i-9)],b=r[Math.min(r.length-1,i+9)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),X=a[0]-(b[1]-a[1])/l*4.4,Z=a[1]+(b[0]-a[0])/l*4.4;return()=>V_(X,G.groundH(X,Z)+2.1,Z,b[0],G.groundH(b[0],b[1])+1.6,b[1],62)`,
    apron: `const R=G.RW;return()=>{const a=G.rwPos(214,126),b=G.rwPos(250,60);V_(a.x,R.y+3.2,a.z,b.x,R.y+1.5,b.z,60)}`,
    cars: `const v=G.villages?.[0],c=v&&v.cars.find(c=>c.p)||v&&v.cars[0];if(!c)return null;const X=c.p?c.p[0]:v.x,Z=c.p?c.p[1]:v.z;return()=>V_(X+4.5,G.groundH(X+4.5,Z+4.5)+1.9,Z+4.5,X,G.groundH(X,Z)+.7,Z,55)`,
    crew: `return()=>{const a=G.rwPos(207,297),b=G.rwPos(196,287),R=G.RW;V_(a.x,R.y+2.2,a.z,b.x,R.y+1.3,b.z,60)}`,
    truck: `return()=>{const q=G.lifeV.fuel.a.iP,R=G.RW,a=G.rwPos(245,0);if(!q||!G.lifeV.fuel.i)return V_(a.x,R.y+5,a.z,a.x+1,R.y+4,a.z,60);const x=q.getX(0),z=q.getZ(0);V_(x+9,R.y+3,z+7,x,R.y+1.4,z,55)}`,
    street: `const v=G.villages?.[0],h=v&&v.h[0];if(!v)return null;return()=>V_(h.x+24,G.groundH(h.x+24,h.z+20)+3,h.z+20,h.x,h.y+3,h.z,58)`
  };
  for (const n of (only || Object.keys(VIEWS).join()).split(',')) {
    if (n == 'none') continue; const ok = await js(`G.setMode('pause');const f=(()=>{${VIEWS[n]}})();if(!f)return false;window.still(f);return true`); if (!ok) { console.log(n, 'not there'); continue }
    await sleep(1300);
    // time for one picture, drawn as fast as the graphics card can
    const ms = await js(`const g=document.getElementById('gl').getContext('webgl2'),b=new Uint8Array(4),fin=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b);G.draw();fin();const t=performance.now();for(let i=0;i<30;i++){window.hold();G.draw();fin()}return((performance.now()-t)/30).toFixed(2)+' ms, picture '+G.size.join('x')`);
    const im = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 }); fs.writeFileSync(path.join(out, map + '_' + n + '.jpg'), Buffer.from(im.result.data, 'base64')); console.log(map, n, ms);
  }
  console.log('errors', [...new Set(errors)].slice(0, 6).join('\n') || 'none'); end(errors.length ? 1 : 0);
})();
