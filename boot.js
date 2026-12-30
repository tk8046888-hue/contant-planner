const EDITION="buyer";
let promptEvent
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e})
window.addEventListener('appinstalled',()=>{promptEvent=null})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{document.querySelector('#warning').textContent='Offline installation unavailable. Use HTTPS or localhost.'})
window.installPlanner=async()=>{
 if(promptEvent){const e=promptEvent;promptEvent=null;await e.prompt();return}
 alert('On iPhone or iPad, open in Safari and choose Share → Add to Home Screen. On Mac, use Safari → File → Add to Dock. In Chrome or Edge, use Install app in the browser menu. Installation requires HTTPS and a supported browser.')
}
window.demoEdition=EDITION==='demo'
window.demoLimit=()=>alert('Free Demo includes five personal entries. Gallery uploads and backup tools are available in the full versions.')
window.editionSettings=()=> 
 (matchMedia('(display-mode: standalone)').matches||navigator.standalone?'':'<section><h2>Install planner</h2><p>Open Bloom from your home screen and work offline.</p><button onclick="installPlanner()">Install app</button></section>')
function start(){
 const script=document.createElement('script')
 script.src='./planner.js'
 script.onerror=()=>{document.querySelector('#warning').textContent='Unable to load planner. Reconnect and reload.'}
 document.body.append(script)
}
{
 if(EDITION==='demo'){
  window.plannerKey='bloom.demo.v1'
  document.querySelector('#warning').textContent='Free Demo · 5 personal entries · Gallery uploads and backups require the full version.'
 }
 start()
}
