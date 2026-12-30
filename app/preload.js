const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desktop',{quit:()=>ipcRenderer.send('quit'),vr:process.platform=='win32'?()=>ipcRenderer.send('vr'):null,test:process.argv.includes('--fs-test')});
