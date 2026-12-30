import {chromium} from 'playwright-core'
import fs from 'node:fs'
import http from 'node:http'
import {extname} from 'node:path'
const dir='Etsy-Bloom'
fs.mkdirSync(dir,{recursive:true})
const server=http.createServer((req,res)=>{
 if(req.url==='/stage'){res.end('<!doctype html><meta charset="utf-8"><body></body>');return}
 const name=req.url==='/'?'index.html':req.url.slice(1)
 if(!/^[\w.-]+$/.test(name)||!fs.existsSync('dist/buyer/'+name)){res.writeHead(404).end();return}
 res.setHeader('Content-Type',({'.js':'text/javascript','.html':'text/html','.png':'image/png','.webmanifest':'application/manifest+json'})[extname(name)]||'application/octet-stream')
 res.end(fs.readFileSync('dist/buyer/'+name))
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'})
try{
const page=await browser.newPage({viewport:{width:1500,height:1200},deviceScaleFactor:2})
await page.goto('http://127.0.0.1:'+server.address().port+'/stage')
await page.addStyleTag({content:`
*{box-sizing:border-box}body{margin:0;overflow:hidden;color:var(--ink);background:var(--bg);font:26px "Segoe UI",sans-serif}
.top{position:absolute;left:86px;right:86px;top:52px;display:flex;align-items:center;justify-content:space-between}
.brand{font:bold 39px Georgia;letter-spacing:-2px;display:flex;align-items:center;gap:10px}
.brand svg{width:48px;height:48px}
.tag,.num{font:600 17px "Segoe UI";text-transform:uppercase;letter-spacing:4px}
.num{display:flex;align-items:center;gap:24px}.num:before{content:"";height:1px;width:82px;background:currentColor}
.flower{position:absolute;width:1050px;opacity:.2;right:-390px;bottom:-370px;transform:rotate(12deg)}
.flower.small{width:660px;right:auto;bottom:auto;left:-380px;top:-240px;opacity:.14}
h1{font:normal 92px/1.03 Georgia;letter-spacing:-5px;margin:0}i{color:var(--accent)}
.copy{position:absolute;top:139px;text-align:center;width:100%}
.copy p{margin:20px auto 0;font-size:30px;letter-spacing:.1px}
.copy.left{left:98px;top:295px;width:575px;text-align:left}
.left h1{font-size:90px;line-height:1.06}
.left p{max-width:490px;margin:35px 0 45px;line-height:1.48;font-size:30px}
.chip{display:inline-flex;align-items:center;gap:14px;border-top:1px solid currentColor;padding-top:24px;font-size:22px;font-weight:600}
.box{position:absolute;border-radius:30px;box-shadow:0 38px 70px -22px #20183055,0 6px 16px #29183115;background:#fff9;padding:10px;border:1px solid #fff9}
.inner{overflow:hidden;border-radius:20px;width:100%;height:100%;position:relative;background:#faf9f6}
iframe{position:absolute;top:0;left:0;transform-origin:0 0;border:0}
.phone{padding:12px;background:#25222c;border:2px solid #5b5667;border-radius:52px;box-shadow:0 28px 60px #180d343d}
.phone .inner{border-radius:39px}
.foot{position:absolute;bottom:48px;width:100%;text-align:center;font-size:21px;font-weight:600;letter-spacing:1px}
`})
const slides=[
 ['creator-planner','Digital planner','Content <i>Creator</i> Planner','Budget tracking, content planning and brand deals in one place.',0,0],
 ['finances','Money management','See where your <i>money goes</i>','Compare six months of income and expenses at a glance.',0,1],
 ['calendar','Content calendar','Your month, <i>mapped out</i>','See upcoming posts and campaign deadlines on one calendar.',1,2],
 ['social-posts','Social posts','From <i>idea</i><br>to published','Keep your Instagram, TikTok and YouTube posts together. Update each status as you go.',2,3,'Draft   /   Editing   /   Scheduled'],
 ['brand-deals','Partnerships','Stay on top of <i>brand deals</i>','Track deliverables, fees and payment status from pitch to payday.',3,0],
 ['idea-bank','Idea bank','Save your<br><i>next big idea</i>','Capture hooks, video concepts and creative notes before you forget them.',4,1,'Save, develop and reuse ideas'],
 ['scripts','Video scripts','Give every video <i>a plan</i>','Draft scripts, mark them ready and copy the text when it’s time to record.',5,2],
 ['hashtag-sets','Hashtag sets','Your tags,<br><i>ready to go</i>','Group hashtags by topic or platform. Copy a whole set for your next caption.',6,0,'One tap to copy a saved set'],
 ['themes','Personalization','Make Bloom <i>your own</i>','Choose light, dark or a color theme. Add your own name and logo.',7,3],
 ['offline','Offline access','Plan on <i>your device</i>','Install from your browser. Work offline with no account required.',0,1]
]
const colors=[['#ebe5ff','#2d2342','#7351ad'],['#30263f','#fff9f1','#d1b6ff'],['#fff0e3','#38252e','#a34b38'],['#dcefe6','#172f29','#36765b']]
const thumbs=[]
for(let j=0;j<slides.length;j++){
 const [slug,tag,title,sub,section,palette,chip]=slides[j]
 const boxes=[]
 function box(x,y,w,h,vw,scale,section,theme='Light',crop=0,phone=false){boxes.push({x,y,w,h,vw,scale,section,theme,crop,phone})}
 if(j===0){box(85,360,1230,726,1230,.983,0);box(1080,452,331,662,390,.777,2,'Light',0,true)}
 else if(chip){box(680,198,730,827,921,.973,section,'Light',188)}
 else if(j===8){box(95,355,635,691,460,1.332,7);box(770,355,635,691,460,1.332,7,'Dark')}
 else if(j===9){[0,1,3].forEach((n,k)=>box(143+k*424,340,366,758,390,.868,n,['Light','Ocean','Dark'][k],0,true))}
 else if(j===1){box(110,355,1280,787,1380,1.101,0,'Light',230)}
 else if(j===2){box(95,331,1310,735,1470,1.033,1,'Light',222)}
 else {box(110,355,1280,730,1150,1.402,section,'Light',236)}
 await page.evaluate(({boxes,colors,tag,title,sub,j,chip})=>{
 document.body.style.cssText='--bg:'+colors[0]+';--ink:'+colors[1]+';--accent:'+colors[2]
 document.body.innerHTML=`<div class="flower"></div><div class="flower small"></div><div class="top"><div class="brand">Bloom</div><div class="num">${tag}</div></div><div class="copy ${chip?'left':''}"><h1>${title}</h1><p>${sub}</p>${chip?'<div class="chip">'+chip+'</div>':''}</div>`+
 boxes.map(b=>`<div class="box ${b.phone?'phone':''}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px"><div class="inner"><iframe src="/" style="width:${b.vw}px;height:${Math.ceil(b.h/b.scale)+20}px;transform:scale(${b.scale}) translateX(-${b.crop}px)"></iframe></div></div>`).join('')+
 (j===9?'<div class="foot">Local storage　 · 　Manual backups　 · 　No subscription</div>':'')
 },{boxes,colors:colors[palette],tag,title,sub,j,chip})
 for(const [k,b] of boxes.entries()){
 const frame=await (await page.locator('iframe').nth(k).elementHandle()).contentFrame()
 await frame.waitForSelector('h1')
 await frame.evaluate(({section,theme,j})=>{
 const monthDay=n=>today.slice(0,8)+String(n).padStart(2,'0')
 const insert=(type,title,detail,status,d,amount=0)=>demo(type,title,amount,monthDay(d),detail,status)
 data=data.filter(x=>!['Post','Deal'].includes(x.type))
 ;[['Morning routine','Instagram','Published',2],['Studio tour','YouTube','Published',6],['Styling tips','TikTok','Editing',10],['Weekly vlog','YouTube','Scheduled',15],['Desk refresh','Instagram','Draft',18],['Coffee break','TikTok','Idea',22],['Photo diary','Instagram','Draft',26]].forEach(a=>insert('Post',...a))
 ;[['Luna Studio','Product photography','Paid',4,1200],['Olive & Co.','Sponsored reel','Invoiced',9,900],['Studio North','YouTube integration','Signed',14,1500],['Sunday Skin','Skincare tutorial','Pitch',20,800],['Good Days','Lifestyle photos','Paid',24,650],['Aura Home','Unboxing video','Signed',28,1100]].forEach(a=>insert('Deal',...a))
 if(j===4)data=data.filter(x=>x.type!=='Deal'||Number(x.when.slice(-2))<=20)
 if(j===0||j===1||j===9){
 demo('Post','Studio tour vlog',0,today,'YouTube','Editing')
 demo('Post','Morning routine reel',0,offset(1),'Instagram','Scheduled')
 demo('Deal','Olive & Co.',900,offset(2),'Sponsored reel','Invoiced')
 demo('Post','Three styling tips',0,offset(3),'TikTok','Draft')
 }
 const notes={
  Idea:[['A week in photos','Seven small moments that made this week feel special. Open with the best shot.','Saved'],['Behind the lens','Show the setup first, then reveal the final photo. Film both from the same angle.','Developing'],['My editing routine','A screen recording of my three favorite edits for warmer, softer photos.','Used'],['Desk makeover','Start with the before shot and finish with a slow pan of the new setup.','Saved'],['Film with me','A quick look at everything in my camera bag.','Saved'],['Sunday reset','Plan next week’s posts over coffee.','Developing']],
  Script:[['Studio tour','HOOK\nThis tiny room is where I film every video.\n\nSHOT 1\nStart at the door and pan to the desk.\n\nCLOSE\nWhich corner would you use?','Ready'],['Coffee ritual','OPENING\nThe first five minutes of my day.\n\nVOICEOVER\nBefore I check my phone, I make coffee and write down one idea.\n\nSHOT\nClose-up of the notebook.','Draft'],['Photo tips','HOOK\nYou can get this shot with a window and a white sheet.\n\nDEMO\nShow the light before and after.','Recorded'],['What’s in my bag','OPENING\nHere are three things I always pack for a shoot.\n\nB-ROLL\nUnpack the camera and tripod.','Ready']],
  Hashtags:[['Behind the scenes','#BehindTheScenes #StudioLife #ContentCreator #FilmWithMe','Saved'],['Daily style','#EverydayStyle #OutfitIdeas #StyleDiary #CapsuleWardrobe','Saved'],['Photography','#PhotoTips #NaturalLight #Portraits #CreativeProcess','Saved'],['Home & lifestyle','#SlowLiving #HomeInspo #MorningRoutine #DailyVlog','Saved'],['Travel diaries','#TravelDiary #CityGuide #WeekendAway #WanderMore','Saved'],['Creator tips','#VideoTips #EditingTips #CreatorCommunity #HowTo','Saved']]
 }
 for(const [type,items] of Object.entries(notes))items.reverse().forEach(([t,d,s],i)=>insert(type,t,d,s,5+i))
 look={...look,theme};paint();go(section)
 },{...b,j})
 }
 await page.evaluate(()=>{
 const mark=document.querySelector('iframe').contentDocument.querySelector('#flower').outerHTML
 document.querySelector('.brand').insertAdjacentHTML('afterbegin',mark)
 document.querySelectorAll('.flower').forEach(e=>e.innerHTML=mark)
 })
 await page.evaluate(()=>document.fonts.ready)
 const path=dir+'/'+String(j+1).padStart(2,'0')+'-'+slug+'.jpg'
 await page.screenshot({path,type:'jpeg',quality:96})
 thumbs.push('data:image/jpeg;base64,'+fs.readFileSync(path).toString('base64'))
 console.log(path)
}
const sheet=await browser.newPage({viewport:{width:1200,height:1280}})
await sheet.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(3,1fr)">'+thumbs.map(src=>'<img width="400" src="'+src+'">').join(''))
await sheet.screenshot({path:'Etsy-preview.jpg',clip:{x:0,y:0,width:1200,height:1280},quality:90})
}finally{await browser.close();server.close()}




