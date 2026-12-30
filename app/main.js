// Fjord Strike desktop window: serves the bundled game files from inside the .exe, no internet needed.
const {app,BrowserWindow,shell,screen,protocol,net,session,ipcMain,Menu}=require('electron'),path=require('path'),{pathToFileURL}=require('url');
const test=process.argv.includes('--test'),windowed=process.argv.includes('--windowed'),root=path.join(__dirname,'www');
app.commandLine.appendSwitch('force_high_performance_gpu');
// Windows: some AMD drivers crash inside their Direct3D 11 part (amdxx64.dll) every few minutes. Going through Direct3D 12 does not use that part.
// If the graphics still stop twice, the other way is used from the next start.
const fs=require('fs'),gfxFile=()=>path.join(app.getPath('userData'),'graphics.txt');let gfx='';
function amdOnly(){try{const r=require('child_process').execFileSync('reg',['query','HKLM\\SYSTEM\\CurrentControlSet\\Control\\Class\\{4d36e968-e325-11ce-bfc1-08002be10318}','/s','/v','MatchingDeviceId'],{encoding:'utf8',timeout:3000,windowsHide:true,stdio:['ignore','pipe','ignore']});return/ven_1002/i.test(r)&&!/ven_10de/i.test(r)}catch(e){return/ven_1002/i.test(e.stdout||'')&&!/ven_10de/i.test(e.stdout||'')}}
function pickGfx(){if(process.platform!='win32'||app.commandLine.hasSwitch('use-angle'))return;try{gfx=fs.readFileSync(gfxFile(),'utf8').trim()}catch{}if(gfx!='d3d11'&&gfx!='d3d11on12')gfx=amdOnly()?'d3d11on12':'d3d11';if(gfx=='d3d11on12')app.commandLine.appendSwitch('use-angle',gfx);
 let n=0;app.on('child-process-gone',(e,d)=>{if(d.type=='GPU'&&d.reason!='clean-exit'&&d.reason!='killed'&&++n==2)try{fs.writeFileSync(gfxFile(),gfx=='d3d11'?'d3d11on12':'d3d11')}catch{}})}
// after a graphics crash the page loads again and needs the graphics back (it stops by itself after a few tries)
app.disableDomainBlockingFor3DAPIs();app.commandLine.appendSwitch('disable-gpu-process-crash-limit');
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
if(test){app.commandLine.appendSwitch('disable-features','CalculateNativeWinOcclusion');app.setPath('userData',path.join(app.getPath('temp'),'fjord-strike-test'+(process.env.FS_T||'')))}
pickGfx();
protocol.registerSchemesAsPrivileged([{scheme:'game',privileges:{standard:true,secure:true,supportFetchAPI:true}}]);
if(!app.requestSingleInstanceLock())app.quit();
app.whenReady().then(()=>{
 Menu.setApplicationMenu(null);
 protocol.handle('game',q=>{const p=path.normalize(path.join(root,decodeURIComponent(new URL(q.url).pathname)));return p.startsWith(root+path.sep)?net.fetch(pathToFileURL(p).toString()):new Response('',{status:403})});
 session.defaultSession.setPermissionRequestHandler((w,p,cb)=>cb(p==='pointerLock'||p==='fullscreen'));
 const full=screen.getPrimaryDisplay().bounds;
 const win=new BrowserWindow({...(windowed?{width:1280,height:720,useContentSize:true,...(test?{x:-6000,y:0,skipTaskbar:true,focusable:false}:{})}:{...full,frame:false,fullscreen:true}),show:false,backgroundColor:'#10161d',title:'Fjord Strike',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true,nodeIntegration:false,backgroundThrottling:false,additionalArguments:test?['--fs-test']:[]}});
 win.once('ready-to-show',()=>{if(test&&windowed)return win.showInactive();win.show();if(!windowed){win.setFullScreen(true);win.moveTop()}win.focus()});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',(e,u)=>{if(!String(e.url||u).startsWith('game://app/'))e.preventDefault()});
 win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&(i.key==='F11'||(i.alt&&i.key==='Enter'))){win.setFullScreen(!win.isFullScreen());e.preventDefault()}});
 let fell=0;win.webContents.on('render-process-gone',(e,d)=>{if(d.reason!='clean-exit'&&++fell<4)setTimeout(()=>win.isDestroyed()||win.reload(),1000)});
 app.on('second-instance',()=>{if(win.isMinimized())win.restore();win.focus()});
 ipcMain.on('quit',()=>app.quit());ipcMain.on('vr',vrPage);win.loadURL('game://app/index.html')});
// VR: this window has no headset support, but Chrome and Edge do. Hand them the same game files from this computer. Only this computer can reach the address.
const http=require('http'),KIND={'.html':'text/html; charset=utf-8','.js':'text/javascript','.woff2':'font/woff2','.txt':'text/plain'};let vrUrl=null;
function vrOpen(){const env=process.env,at=[...[env.ProgramFiles,env['ProgramFiles(x86)'],env.LOCALAPPDATA].filter(Boolean).map(d=>path.join(d,'Google','Chrome','Application','chrome.exe')),...[env['ProgramFiles(x86)'],env.ProgramFiles].filter(Boolean).map(d=>path.join(d,'Microsoft','Edge','Application','msedge.exe'))].find(f=>fs.existsSync(f));
 if(test){console.log('VR page '+vrUrl+' in '+at);return}if(at)require('child_process').spawn(at,[vrUrl],{detached:true,stdio:'ignore'}).on('error',()=>shell.openExternal(vrUrl)).unref();else shell.openExternal(vrUrl)}
function vrPage(){if(vrUrl)return vrOpen();const s=http.createServer((q,r)=>{let p;try{p=path.normalize(path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname)))}catch{r.writeHead(400);return r.end()}if(p==root+path.sep||p==root)p=path.join(root,'index.html');
  if(q.method!='GET'||q.headers.host!=='127.0.0.1:'+s.address().port||!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':KIND[path.extname(p)]||'application/octet-stream','cache-control':'no-cache','x-content-type-options':'nosniff'});r.end(e?'':d)})});
 // always the same address when it is free, so the browser remembers your coins and settings
 let n=0;s.on('error',()=>{if(++n<4)s.listen(n<3?47816+n:0,'127.0.0.1')});s.on('listening',()=>{vrUrl='http://127.0.0.1:'+s.address().port+'/';vrOpen()});s.listen(47816,'127.0.0.1')}
app.on('window-all-closed',()=>app.quit());
