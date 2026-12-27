// Copies the game into www/ with the 3D engine and fonts beside it, so the .exe works offline.
const fs=require('fs'),p=require('path'),W=p.join(__dirname,'www'),M=p.join(__dirname,'node_modules');fs.mkdirSync(W,{recursive:true});
let h=fs.readFileSync(p.join(__dirname,'..','index.html'),'utf8');const sub=(a,b)=>{if(!h.includes(a))throw Error('missing '+a);h=h.replace(a,()=>b)};
sub('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js','./three.module.min.js');fs.copyFileSync(p.join(M,'three/build/three.module.min.js'),p.join(W,'three.module.min.js'));
let css='';for(const[n,f,w]of[['B612','b612',400],['B612','b612',700],['B612 Mono','b612-mono',400],['B612 Mono','b612-mono',700],['Saira Extra Condensed','saira-extra-condensed',600],['Saira Extra Condensed','saira-extra-condensed',800]]){const x=`${f}-latin-${w}-normal.woff2`;fs.copyFileSync(p.join(M,'@fontsource',f,'files',x),p.join(W,x));css+=`@font-face{font-family:"${n}";font-weight:${w};src:url(./${x})}\n`}
h=h.replace(/<link rel="stylesheet" href="https:\/\/fonts[^>]+>\r?\n<style>/,()=>'<style>\n'+css);
sub('https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js','./peerjs.min.js');
// the only outside address the game may talk to is the small service that finds online rooms
sub('<meta charset','<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\' \'unsafe-inline\' blob:; worker-src \'self\' blob:; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; font-src \'self\'; connect-src \'self\' blob: data: https://0.peerjs.com wss://0.peerjs.com"><meta charset');
fs.copyFileSync(p.join(M,'peerjs/dist/peerjs.min.js'),p.join(W,'peerjs.min.js'));fs.copyFileSync(p.join(M,'peerjs/LICENSE'),p.join(W,'peerjs-LICENSE.txt'));
fs.copyFileSync(p.join(M,'three/LICENSE'),p.join(W,'three-LICENSE.txt'));if(/https:\/\/(cdn|fonts)/.test(h))throw Error('still online');fs.writeFileSync(p.join(W,'index.html'),h);console.log('www ready');
