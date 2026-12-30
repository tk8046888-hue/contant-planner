import fs from 'node:fs'
import {createHash} from 'node:crypto'

import {PNG} from 'pngjs'
const edition=process.argv[2]
const label={demo:'Free Demo',buyer:'Buyer'}[edition]
if(!label||!['demo','buyer'].includes(edition))throw Error('Unknown edition')
const dir='dist/'+edition+'/'
fs.mkdirSync(dir,{recursive:true})
const read=name=>fs.readFileSync(name,'utf8').replace(/^\uFEFF/,'')
const write=(name,value)=>fs.writeFileSync(dir+name,value)
const name='Bloom Budget Planner · '+label
const icons=[]
for(const size of [180,192,512]){
 const image=new PNG({width:size,height:size})
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const r=Math.hypot(x-size/2,y-size/2)/size
  const angle=Math.atan2(y-size/2,x-size/2)
  const flower=r<.316+.071*Math.cos(8*angle)
  image.data.set([...(r<.096?[48,43,64]:flower?[164,138,231]:[250,249,246]),255],4*(y*size+x))
 }
 const src='icon-'+size+'.png'
 write(src,PNG.sync.write(image))
 if(size!==180)icons.push({src,sizes:size+'x'+size,type:'image/png',purpose:'any'})
 if(size===512)icons.push({...icons.at(-1),purpose:'maskable'})
}
write('manifest.webmanifest',JSON.stringify({id:'./'+edition,start_url:'./',scope:'./',display:'standalone',name,short_name:'Bloom '+label,background_color:'#faf9f6',theme_color:'#302b40',icons}))
let scripts=[]
const html=read('index.html').replace(/<script>([\s\S]*?)<\/script>/g,(_,js)=>{scripts.push(js);return ''})
 .replace('<title>', '<link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./icon-180.png"><link rel="icon" href="./icon-192.png"><meta name="theme-color" content="#302b40"><meta name="apple-mobile-web-app-capable" content="yes"><title>')
 .replace('</html>','<script src="./boot.js"></script></html>')
write('index.html',html)
write('planner.js',scripts.join('\n;\n'))
write('boot.js','const EDITION='+JSON.stringify(edition)+';\n'+read('boot.js'))
const assets=['/','/index.html','/planner.js','/boot.js','/manifest.webmanifest','/icon-180.png','/icon-192.png','/icon-512.png']
const hash=createHash('sha256').update(read('sw.js'))
for(const path of assets.slice(1))hash.update(fs.readFileSync(dir+path.slice(1)))
write('sw.js','const assets='+JSON.stringify(assets)+'.map(p=>new URL(p.slice(1),self.registration.scope).pathname), cacheName="bloom-'+edition+'-'+hash.digest('hex').slice(0,16)+'";\n'+read('sw.js'))
console.log('Built '+dir)
const {headers}=JSON.parse(read('vercel.'+edition+'.json'))
write('vercel.json',JSON.stringify({framework:null,buildCommand:null,headers},null,2))
