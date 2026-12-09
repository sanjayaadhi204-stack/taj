const {app,BrowserWindow}=require('electron');
function create(){const w=new BrowserWindow({width:1280,height:720,backgroundColor:'#0d0b12',autoHideMenuBar:true,icon:__dirname+'/icon.png',title:'DANGER'});w.loadFile('index.html')}
app.whenReady().then(()=>{create();app.on('activate',()=>BrowserWindow.getAllWindows().length||create())});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
