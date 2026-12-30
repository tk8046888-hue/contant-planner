
const $=s=>document.querySelector(s), paths=[
'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4',
'M4 3h12v14H4z M8 7h4 M8 11h4 M9 21h11V8',
'M3 7h18v14H3z M9 7V4h6v3 M3 12q9 4 18 0 M12 13v2',
'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',
'M12 16V3 M7 8l5-5 5 5 M4 16v5h16v-5',
'M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15',
'M5 12h14 M12 5v14','M6 18L18 6H8 M18 6v10','M18 6L6 18V8 M6 18h10',
'M3 6h18v14H3z M3 6l14-3v3 M21 11h-6v4h6',
'M12 2a10 10 0 1 0 .01 0 M12 6v6l4 2']
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'
$('#flower').innerHTML=Array.from({length:8},(_,i)=>'<ellipse cy="-10" rx="5.8" ry="10" fill="#a48ae7" transform="rotate('+i*45+')"/>').join('')+'<circle r="5" fill="#332c43"/>'
const pages=['Finances','Calendar','Social posts','Brand deals'],types=['Income','Expense','Post','Deal','Idea','Script','Hashtags'],months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],now=new Date(),pad=n=>String(n).padStart(2,'0'),date=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-'),today=date(now),offset=n=>date(new Date(now.getFullYear(),now.getMonth(),now.getDate()+n)),cash=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2}),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let page=0,shift=0,data=[],key=window.plannerKey||'bloom.creator.v1',month,filter='All'
const day=n=>today.slice(0,8)+pad(Math.min(now.getDate(),n))
function demo(type,title,amount,when,detail,status=''){data.push({type,title,amount,when,detail,status,sample:true})}
demo('Income','Glossier campaign',3200,day(24),'Sponsorship')
demo('Expense','Adobe Creative Cloud',60,day(21),'Software')
demo('Income','YouTube AdSense',1850,day(18),'Ad revenue')
demo('Expense','Studio rental',580,day(12),'Production')
demo('Income','Preset collection',1400,day(8),'Digital products')
demo('Expense','Camera lens',600,day(5),'Equipment')
for(let i=1;i<=5;i++){
let d=date(new Date(now.getFullYear(),now.getMonth()-i,10))
demo('Income','Creator earnings',[0,5200,5900,3650,4500,3100][i],d,'Monthly earnings')
demo('Expense','Production costs',[0,1650,950,1200,850,650][i],d,'Production')}
demo('Post','Morning routine reel',0,today,'Instagram','Scheduled')
demo('Post','Studio tour vlog',0,offset(2),'YouTube','Editing')
demo('Post','Three styling tips',0,offset(4),'TikTok','Draft')
demo('Deal','Rare Beauty',1500,offset(1),'Product launch reel','Signed')
demo('Deal','Notion',900,offset(6),'Sponsored tutorial','Invoiced')
const starterData=JSON.stringify(data)
try{let saved=localStorage.getItem(key);if(saved)data=JSON.parse(saved)}catch{$('#warning').textContent='Storage unavailable. Export a backup before closing.'}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{$('#warning').textContent='Changes only saved in memory. Export before closing.'}render()}
function toggleMenu(open=!$('aside').classList.contains('expanded')){
 $('aside').classList.toggle('expanded',open)
 $('#menuButton').setAttribute('aria-expanded',String(open))
}
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&$('aside').classList.contains('expanded')){
 toggleMenu(false);$('#menuButton').focus()
 }
})
function go(i){
 toggleMenu(false);page=i;filter='All';render()
 window.scrollTo(0,0)
}
function period(i=0){return new Date(now.getFullYear(),now.getMonth()+shift+i,1)}
const sum=a=>a.reduce((s,x)=>s+Math.round(x.amount*100),0)/100
function totals(i){let a=data.filter(x=>x.when.startsWith(date(period(i)).slice(0,7)));return ['Income','Expense'].map(t=>sum(a.filter(x=>x.type===t)))}
function graph(){
let a=Array.from({length:6},(_,i)=>totals(i-5)),step=Math.max(1,Math.ceil(Math.max(...a.flat())/4000)*1000)
return '<section><h2>Cash flow</h2><div class="legend"><i class="dot"></i>Income　 <i class="dot" style="background:#ffaf94"></i>Expenses</div><div class="chart">'+Array.from({length:5},(_,i)=>'<div class="line" style="bottom:'+25*i+'%"><small>$'+(i&&step>=1000?step*i/1000+'k':i*step)+'</small></div>').join('')+a.map(([v,w],i)=>'<div class="bar" title="Income '+cash(v)+' • Expenses '+cash(w)+'"><div style="height:'+v*25/step+'%"></div><div style="background:#ffaf94;height:'+w*25/step+'%"></div><small>'+months[period(i-5).getMonth()]+'</small></div>').join('')+'</div></section>'}
function list(a){return a.map(x=>{
let i=types.indexOf(x.type),income=i===0,post=i===2
return '<button class="entry" onclick="edit('+data.indexOf(x)+')"><i class="badge '+(income?'green':i===1?'pink':'')+'">'+icon([9,8,2,3][i])+'</i><span>'+esc(x.title)+'<small>'+esc(x.detail)+' · '+new Date(x.when+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})+'</small></span>'+(x.status?'<em class="'+(['Paid','Published','Scheduled'].includes(x.status)?'green':'')+'">'+esc(x.status)+'</em>':'')+(post?'':'<b class="'+(income?'':'')+'" style="color:'+(income?'#27795f':'inherit')+'">'+(income?'+':i===1?'−':'')+cash(x.amount)+'</b>')+'</button>'}).join('')||'<div class="empty">No entries to show</div>'}
function render(){if(locked)return;
$('nav').innerHTML=pages.map((p,i)=>'<button class="'+(i===page?'active':'')+'" onclick="go('+i+')">'+icon(i)+p+'</button>').join('')
drawTools()
releaseMedia();if(page===8)return gallery();if(page>=4)return studio()
month=date(period()).slice(0,7)
let a=data.filter(x=>x.when.startsWith(month)).sort((x,y)=>x.when.localeCompare(y.when)),content=data.filter(x=>['Deal','Post'].includes(x.type)).sort((x,y)=>x.when.localeCompare(y.when)),up=content.filter(x=>x.when>=today&&!['Published','Paid'].includes(x.status))
let html='<header><div><h1>'+['Financial overview','Content calendar','Social posts','Brand deals'][page]+'</h1><div class="muted">'+['Track your earnings and expenses.','Plan posts and campaign deadlines.','Manage content across your channels.','Track partnerships and payments.'][page]+'</div></div><div class="flex">'+(page<2?'<div class="flex"><button aria-label="Previous month" onclick="shift--;render()">‹</button><button title="Return to current month" onclick="shift=0;render()">'+icon(1)+period().toLocaleDateString('en-US',{month:'long',year:'numeric'})+'</button><button aria-label="Next month" onclick="shift++;render()">›</button></div>':'')+'<button class="primary" onclick="edit()">'+icon(7)+['Add transaction','Add event','Add post','Add deal'][page]+'</button></div></header>'
if(!page){
let [inc,out]=totals(0),pending=data.filter(x=>x.type==='Deal'&&['Signed','Invoiced'].includes(x.status))
html+='<div class="cards">'+['Total income','Expenses','Net profit','Pending'].map((t,i)=>'<article style="--bg:'+['#e6defb','#ffe2d6','#d9efe5','#fff0c9'][i]+'"><div class="row">'+t+'<i>'+icon([9,8,10,11][i])+'</i></div><strong>'+cash([inc,out,inc-out,sum(pending)][i])+'</strong><small>'+(i===3?pending.length+' unpaid deals · all dates':period().toLocaleDateString('en-US',{month:'long',year:'numeric'}))+'</small></article>').join('')+'</div><div class="panels">'+graph()+'<section><div class="row"><h2>Coming up</h2><button class="link" onclick="shift=0;go(1)">Calendar →</button></div>'+list(up.slice(0,4))+'</section></div><section><div class="row"><h2>Transactions</h2><select aria-label="Filter transactions" style="width:auto" onchange="filter=this.value;render()">'+['All','Income','Expense'].map(t=>'<option '+(filter===t?'selected':'')+'>'+t+'</option>').join('')+'</select></div>'+list(a.reverse().filter(x=>types.indexOf(x.type)<2&&(filter==='All'||filter===x.type)))+'</section>'
}else if(page===1){
let events=a.filter(x=>content.includes(x))
html+='<section><div class="week">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(t=>'<small>'+t+'</small>').join('')+'<div></div>'.repeat(period().getDay())
for(let n=1;n<=new Date(period(1)-1).getDate();n++){
let d=month+'-'+pad(n)
html+='<div class="day '+(d===today?'today':'')+'"><button onclick="edit(-1,\''+d+'\')">'+n+'</button>'+events.filter(x=>x.when===d).map(x=>'<button class="event" onclick="edit('+data.indexOf(x)+')">'+esc(x.title)+'</button>').join('')+'</div>'}
html+='</div><h2>Monthly agenda</h2>'+list(events)+'</section>'
}else html+='<section><h2>All '+(page===2?'posts':'partnerships')+'</h2>'+list(content.filter(x=>x.type===types[page]))+'</section>'
$('#view').innerHTML=html
}
const dialog=$('dialog'),form=$('form'),states=[[],[],['Idea','Draft','Editing','Scheduled','Published'],['Pitch','Signed','Invoiced','Paid'],['Saved','Developing','Used'],['Draft','Ready','Recorded'],['Saved']]
function edit(index=-1,d=page<2&&!today.startsWith(month)?month+'-01':today){

let x=data[index]||{type:types[page?Math.max(page,2):0],when:d,title:'',amount:'',detail:''}
let options=types.slice(page?2:0,page?4:2)
if(page>1)options=[types[page]]
form.innerHTML='<div class="row"><h2>'+(index<0?'New':'Edit')+' entry</h2><button type="button" onclick="dialog.close()">×</button></div><label>Type<select name="type">'+options.map(t=>'<option '+(x.type===t?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Title or brand<input name="title" required pattern=".*\\S.*" value="'+esc(x.title)+'"></label><label>Date<input name="when" required type="date" value="'+x.when+'"></label><label>Amount (USD)<input name="amount" type="number" min="0" step=".01" required value="'+x.amount+'"></label><label><span></span><input name="detail" value="'+esc(x.detail)+'"></label><label>Status<select name="status"></select></label><div class="row">'+(index>=0?'<button type="button" id="remove">Delete</button>':'')+'<button class="primary">Save entry</button></div>'
if(page>=4){const area=document.createElement('textarea');area.name='detail';area.rows=7;area.value=x.detail;form.elements.detail.replaceWith(area)}let f=form.elements
function update(){
let i=types.indexOf(f.type.value)
f.amount.parentElement.hidden=f.amount.disabled=i===2||i>=4
$('form span').textContent=['Category','Category','Platform','Deliverable','Idea notes','Script text','Hashtag group'][i]
f.status.parentElement.hidden=i<2
f.status.innerHTML=states[i].map(t=>'<option '+(t===x.status?'selected':'')+'>'+t+'</option>').join('')}
f.type.onchange=update;update()
if(index>=0)$('#remove').onclick=()=>{if(confirm('Delete this entry?')){data.splice(index,1);dialog.close();save()}}
form.onsubmit=e=>{e.preventDefault();let obj=Object.fromEntries(new FormData(form));obj.amount=Number(obj.amount||0);obj.status=obj.status||''
if(window.demoEdition&&(index<0||data[index].sample)&&data.filter(x=>!x.sample).length>=5)return demoLimit()
if(index<0)data.push(obj);else data[index]=obj
if(page<2)shift=(Number(obj.when.slice(0,4))-now.getFullYear())*12+Number(obj.when.slice(5,7))-now.getMonth()-1
filter='All';dialog.close();save()}
dialog.showModal()}
async function action(i){
if(window.demoEdition&&i<2)return demoLimit()
if(i===0){let backup;try{backup=await makeBackup()}catch{alert('Could not export media. Check storage and file sizes.');return}let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(backup)],{type:'application/json'}));a.download='Bloom-'+today+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
if(i===1)$('#upload').click()
if(i===2&&confirm('Remove all unedited sample entries?')){data=data.filter(x=>!x.sample);save()}}
function validateEntries(a){
 if(!Array.isArray(a)||!a.every(x=>types.includes(x.type)&&typeof x.title==='string'&&typeof x.detail==='string'&&Number.isFinite(x.amount)&&x.amount>=0&&typeof x.when==='string'&&/^\d{4}-\d\d-\d\d$/.test(x.when)&&date(new Date(x.when+'T12:00'))===x.when&&(types.indexOf(x.type)<2?x.status==='':states[types.indexOf(x.type)].includes(x.status))))throw Error('Invalid entries')
}
$('#upload').onchange=async e=>{try{
let a=JSON.parse(await e.target.files[0].text()),media=null,styleBackup=null;if(a?.version===2){if(a.appearance)styleBackup=validateLook(a.appearance);media=decodeGallery(a.media);a=a.entries}
validateEntries(a)
const message='Replace current entries with '+a.length+' backed-up entries? '+(media?'Gallery will be replaced with '+media.length+' files. ':'Gallery will stay unchanged. ')+(styleBackup?'Name, logo and theme will also be restored. ':'Appearance will stay unchanged. ')+'Your screen lock will stay unchanged.'
if(locked||!confirm(message)){e.target.value='';return}
const oldEntries=localStorage.getItem(key),oldStyle=localStorage.getItem(styleKey)
try{
 localStorage.setItem(key,JSON.stringify(a))
 if(styleBackup)localStorage.setItem(styleKey,JSON.stringify(styleBackup))
 if(media)await storeMedia(s=>{s.clear();media.forEach(x=>s.add(x))})
}catch(err){
 for(const [k,v] of [[key,oldEntries],[styleKey,oldStyle]])if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)
 e.target.value='';alert('Restore failed. Check available browser storage and try again.')
 return
}
data=a;undoReset=null
if(styleBackup){look=styleBackup;paint()}
mediaFilter='All';shift=0;filter='All';render()
alert('Backup restored successfully.')
}catch{alert('Invalid Bloom backup.')}e.target.value=''}

;

paths.push('M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4',
'M4 4h12v5 M4 4v16h7 M8 9h4 M8 13h2 M13 20l1-4 7-7 2 2-7 8z',
'M10 3L6 21 M18 3l-4 18 M4 9h17 M3 15h17',
'M12 3a9 9 0 1 0 .01 0 M12 9a3 3 0 1 0 .01 0 M12 1v3 M12 20v3 M1 12h3 M20 12h3 M4 4l2 2 M18 18l2 2 M4 20l2-2 M18 6l2-2',
'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3')
const names=['Idea bank','Scripts','Hashtag sets','Settings'],gate=$('#gate'),lockKey=key+'.lock'
let lock=null,dark=false
try{dark=localStorage.getItem(key+'.theme')==='dark';lock=JSON.parse(localStorage.getItem(lockKey))}catch{}
let locked=!!lock
document.documentElement.classList.toggle('dark',dark)
function drawTools(){
const tab=i=>`<button aria-label="${names[i-4]}" class="${page===i?'active':''}" onclick="go(${i})">${icon(i+8)}${names[i-4]}</button>`
$('nav').innerHTML+='<div class="label" style="margin-top:28px">CREATOR TOOLS</div>'+[4,5,6].map(tab).join('')+`<button class="${page===8?"active":""}" onclick="go(8)">${icon(17)}Creator gallery</button>`
$('footer').innerHTML=(lock?`<button aria-label="Lock now" onclick="lockNow()">${icon(16)}Lock now</button>`:'')+tab(7)
}
function studio(){
const i=page-4,items=data.filter(x=>x.type===types[page]).reverse()
$('#view').innerHTML=`<header><div><h1>${names[i]}</h1><div class="muted">${['Save hooks and ideas for your next post.','Write and organize your video scripts.','Group hashtags by topic or channel.','Customize Bloom on this device.'][i]}</div></div>
${page===7?'':`<button class="primary" onclick="edit()">${icon(7)}Add ${['idea','script','hashtag set'][i]}</button>`}</header>`+
(page===7?settings():items.length?'<div class="notes">'+items.map(x=>{
const id=data.indexOf(x)
return `<section><div class="row"><h2>${esc(x.title)}</h2><em>${esc(x.status)}</em></div><small>${x.when}</small><p class="note">${esc(x.detail)}</p><div class="row bottom"><button class="link" onclick="edit(${id})">Edit</button><button onclick="copyText(this,${id})">Copy</button></div></section>`
}).join('')+'</div>':'<section class="empty">Your collection is empty. Use the add button to start.</section>')
}
async function copyText(btn,id){
const value=data[id].detail||data[id].title
try{await navigator.clipboard.writeText(value);btn.textContent='Copied';setTimeout(()=>btn.textContent='Copy',1500)}catch{prompt('Copy this text',value)}
}
let undoReset=null
async function resetPlanner(undo=false){
 if(locked||undo&&!undoReset)return
 const controls=document.querySelectorAll('aside button,main button,main input')
 controls.forEach(el=>el.disabled=true)
 const previous={entries:data,appearance:look}
 const target=undo?undoReset:{entries:JSON.parse(starterData),appearance:defaultLook,media:[]}
 try{
 previous.media=await storeMedia()
 const oldEntries=localStorage.getItem(key),oldStyle=localStorage.getItem(styleKey)
 try{
 localStorage.setItem(key,JSON.stringify(target.entries))
 localStorage.setItem(styleKey,JSON.stringify(target.appearance))
 await storeMedia(s=>{s.clear();target.media.forEach(item=>s.add(item))})
 }catch(err){
 for(const [k,v] of [[key,oldEntries],[styleKey,oldStyle]])if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)
 throw err
 }
 data=target.entries;look=target.appearance
 if(undo)undoReset=null
 else if(!undoReset)undoReset=previous
 mediaFilter='All';shift=0;filter='All';paint();render()
 }catch{alert('Could not complete the reset. Check browser storage.')}
 finally{controls.forEach(el=>el.disabled=false)}
}
function settings(){
return `<div class="prefs"> <section><h2>Appearance</h2>
 <div class="displayModes" role="group" aria-label="Display theme">
 ${['Light','Dark'].map((mode,i)=>`<button class="${look.theme===mode?'active':''}" aria-pressed="${look.theme===mode}" onclick="applyLook({theme:'${mode}'})"><span aria-hidden="true">${i?'☾':'☀'}</span>${mode}</button>`).join('')}
 </div>
 <p>Color themes</p>
 <div class="palette">${Object.entries(palettes).slice(2).map(([name,[paper,accent,tint]])=>`<button class="${look.theme===name?'active':''}" aria-pressed="${look.theme===name}" onclick="applyLook({theme:'${name}'})"><i style="background:linear-gradient(115deg,${paper} 46%,${tint} 46% 72%,${accent} 72%)"></i>${name}</button>`).join('')}</div></section>${window.editionSettings?.()||""}${appearancePanel()}<section><div class="row"><h2>Screen lock</h2><em>${lock?lock.mode+' enabled':'Off'}</em></div>
<p>Lock your planner when it opens or use Lock now. This hides the screen only. Local data and backups remain unencrypted. Keep your code safe as there is no recovery option.</p>
<div class="flex">${lock?`<button class="primary" onclick="lockNow()">Lock now</button><button onclick="challenge('remove')">Remove lock</button>`:`<button onclick="challenge('setup','PIN')">${icon(16)}Set PIN</button><button onclick="challenge('setup','Pattern')">${icon(0)}Set pattern</button>`}</div></section>
<section><h2>Reset planner</h2><p>Reset immediately replaces all entries and gallery files with the original sample workspace and restores the Bloom name, logo and light theme. Your lock stays active if enabled.</p>
<div class="flex"><button class="primary" id="resetPlanner" onclick="resetPlanner()" >Reset now</button>${undoReset?'<button onclick="resetPlanner(true)">Undo reset</button>':''}</div>
<small role="status">${undoReset?'Reset complete. Undo replaces any new changes and is available until you reload or close this tab.':'No file or confirmation needed.'}</small></section>
<section><h2>Backup &amp; restore</h2><p>Save entries, gallery files and appearance in one JSON file. Choose a backup file to restore all saved entries, gallery files, view counts, name, logo and theme together. Your screen lock stays unchanged.</p><div class="flex"><button onclick="action(0)">${icon(4)}Export backup</button><button onclick="action(1)">${icon(5)}Restore all data</button></div></section>
${data.some(x=>x.sample)?`<section><h2>Sample data</h2><p>Remove unedited examples while keeping your own entries.</p><button onclick="action(2)">${icon(6)}Clear samples</button></section>`:''}</div>`
}
function lockNow(){
locked=true;releaseMedia();$('#view').replaceChildren();challenge('unlock')
}
async function verifier(value,salt){
const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(value),'PBKDF2',false,['deriveBits'])
const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:new Uint8Array(salt)},material,256)
return btoa(String.fromCharCode(...new Uint8Array(bits)))
}
function challenge(task,mode=lock?.mode){
const pattern=mode==='Pattern',setup=task==='setup'
let sequence='',first='',busy=false
gate.oncancel=e=>{if(locked||busy)e.preventDefault()}
gate.innerHTML=`<form><h2>${locked?'Unlock '+esc(look.name):setup?'Set '+mode:'Remove lock'}</h2>
<p>${pattern?'Tap or drag across at least four different dots in order.':'Enter a PIN of 4 to 8 digits.'}</p>
${pattern?`<div id="dots">${Array.from({length:9},(_,i)=>`<button type="button" aria-label="Dot ${i+1}" data-dot="${i+1}"></button>`).join('')}</div><button type="button" id="resetDots">Clear pattern</button>`:'<input type="password" id="pin" aria-label="PIN" inputmode="numeric" maxlength="8" pattern="[0-9]{4,8}" required autocomplete="off" autofocus>'}
<div id="error" role="alert"></div><div class="row">${locked?'':'<button type="button" id="cancel">Cancel</button>'}<button class="primary" type="submit">${locked?'Unlock':setup?'Continue':'Remove lock'}</button></div></form>`
const reset=()=>{
sequence=''
if(pattern)document.querySelectorAll('#dots button').forEach(b=>{b.className='';b.textContent=''})
else{$('#pin').value='';$('#pin').focus()}
}
if(pattern){
const dots=$('#dots')
function pick(b){
const n=b?.dataset.dot
if(n&&!sequence.includes(n)){sequence+=n;b.className='chosen';b.textContent=sequence.length}
}
dots.onpointerdown=e=>{dots.setPointerCapture(e.pointerId);pick(e.target)}
dots.onpointermove=e=>{if(dots.hasPointerCapture(e.pointerId))pick(document.elementFromPoint(e.clientX,e.clientY))}
dots.onclick=e=>pick(e.target)
$('#resetDots').onclick=reset
}
if(!locked)$('#cancel').onclick=()=>{if(!busy)gate.close()}
$('#gate form').onsubmit=async e=>{
e.preventDefault()
if(busy)return
const value=pattern?sequence:$('#pin').value
const error=$('#error')
error.textContent=''
if(value.length<4){error.textContent='Select at least four dots.';return}
if(setup&&!first){first=value;$('#gate h2').textContent='Confirm '+mode;$('#gate .primary').textContent='Enable lock';reset();return}
if(setup&&first!==value){error.textContent='Does not match. Try confirming again.';reset();return}
busy=true
try{
if(setup){
const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)))
const record={mode,salt,hash:await verifier(value,salt)}
localStorage.setItem(lockKey,JSON.stringify(record));lock=record
}else{
if(await verifier(value,lock.salt)!==lock.hash){reset();error.textContent='Incorrect '+mode+'. Try again.';return}
if(locked)locked=false
else{localStorage.removeItem(lockKey);lock=null}
}
gate.close();gate.replaceChildren();gate.oncancel=null;render()
}catch{error.textContent='Lock unavailable. Check browser storage and Web Crypto support.'}
finally{busy=false}
}
gate.showModal()
}



paths.push('M3 4h18v16H3z M3 16l6-6 5 5 3-3 4 4 M16 8h.1')
let urls=[],generation=0,mediaFilter='All',galleryItems=[]
function releaseMedia(){
 generation++
 urls.forEach(url=>URL.revokeObjectURL(url))
 urls=[];galleryItems=[]
}
function storeMedia(write){
 return new Promise((resolve,reject)=>{
 const open=indexedDB.open(key+'.gallery',1)
 open.onupgradeneeded=()=>open.result.createObjectStore('media',{keyPath:'id',autoIncrement:true})
 open.onerror=()=>reject(open.error)
 open.onsuccess=()=>{
 const db=open.result,tx=db.transaction('media',write?'readwrite':'readonly'),store=tx.objectStore('media')
 let request
 tx.oncomplete=()=>resolve(request?.result)
 tx.onabort=()=>reject(tx.error)
 try{if(write)write(store);else request=store.getAll()}catch(err){tx.abort();reject(err)}
 db.close()
 }
 })
}
const mediaType=/^(image\/(jpeg|png|webp|avif|gif)|video\/(mp4|webm|ogg|quicktime))$/
async function makeBackup(){
 const media=[]
 for(const {title,platform,views,file} of await storeMedia()){
 const src=await new Promise((resolve,reject)=>{
 const reader=new FileReader()
 reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)
 })
 media.push({title,platform,views,src})
 }
 return {version:2,entries:data,media,appearance:look}
}
function decodeGallery(media){
 return media.map(({title,platform,views,src})=>{
 const comma=src.indexOf(','),type=src.slice(5,comma-7)
 if(!mediaType.test(type)||!src.startsWith('data:'+type+';base64,')||typeof title!=='string'||typeof platform!=='string'||!Number.isSafeInteger(views)||views<0)throw Error()
 const bytes=Uint8Array.from(atob(src.slice(comma+1)),c=>c.charCodeAt(0))
 return {title,platform,views,file:new Blob([bytes],{type})}
 })
}
async function gallery(){
 const current=generation
 $('#view').innerHTML=`<header><div><h1>Creator gallery</h1><div class="muted">Videos and photos ranked by views. Update counts manually.</div></div><button class="primary" onclick="editMedia()">${icon(7)}Add media</button></header>
 <div class="row" style="margin-bottom:20px"><div class="flex">${['All','Videos','Photos'].map(t=>`<button class="${mediaFilter===t?'active':''}" onclick="mediaFilter='${t}';render()">${t}</button>`).join('')}</div><b id="totalViews"></b></div><div class="notes" id="gallery">Loading…</div>`
 try{
 const files=await storeMedia()
 if(current!==generation)return
 galleryItems=files.filter(x=>mediaFilter==='All'||(x.file.type.startsWith('video/')?'Videos':'Photos')===mediaFilter).sort((a,b)=>b.views-a.views||b.id-a.id)
 $('#totalViews').textContent=galleryItems.reduce((n,x)=>n+x.views,0).toLocaleString()+' total views'
 $('#gallery').innerHTML=galleryItems.map((x,i)=>{
 const url=URL.createObjectURL(x.file);urls.push(url)
 const video=x.file.type.startsWith('video/')
 return `<section><div class="row"><em class="${i===0?'green':''}">${i===0?'Most viewed':'#'+(i+1)}</em><strong>${x.views.toLocaleString()} views</strong></div>
 ${video?`<video controls playsinline preload="metadata" src="${url}"></video>`:`<a href="${url}" target="_blank" rel="noopener"><img loading="lazy" alt="${esc(x.title)}" src="${url}"></a>`}
 <h2>${esc(x.title)}</h2><div class="row"><small>${video?'Video':'Photo'} · ${esc(x.platform)}</small><button class="link" onclick="editMedia(${i})">Edit</button></div></section>`
 }).join('')||'<section class="empty">No media here yet. Add a video or photo and enter its views.</section>'
 }catch{if(current===generation)$('#gallery').textContent='Gallery storage is unavailable in this browser.'}
}
function editMedia(i){
if(window.demoEdition)return demoLimit()
 const item=galleryItems[i]
 form.innerHTML=`<div class="row"><h2>${item?'Edit':'Add'} media</h2><button type="button" onclick="dialog.close()">×</button></div>
 ${item?'':'<label>Video or photo<input required type="file" name="media" accept="video/mp4,video/webm,video/ogg,video/quicktime,image/jpeg,image/png,image/webp,image/avif,image/gif"></label>'}
 <label>Title<input required name="caption" value="${esc(item?.title||'')}"></label>
 <label>Platform<input required name="platform" placeholder="Instagram, TikTok, YouTube…" value="${esc(item?.platform||'')}"></label>
 <label>Views<input required name="views" type="number" min="0" max="9007199254740991" step="1" value="${item?.views??0}"></label>
 <small>Files stay in this browser and are included in backups.</small>
 <div class="row">${item?'<button type="button" id="deleteMedia">Delete</button>':''}<button class="primary">Save media</button></div>`
 const f=form.elements
 async function commit(change){
 try{await storeMedia(change);dialog.close();mediaFilter='All';render()}catch{alert('Could not save. Check available browser storage.')}
 }
 if(item)$('#deleteMedia').onclick=()=>{if(confirm('Delete this media and its view count?'))commit(s=>s.delete(item.id))}
 else f.media.onchange=()=>{if(!f.caption.value)f.caption.value=f.media.files[0]?.name.replace(/\.[^.]+$/,'')||''}
 form.onsubmit=e=>{
 e.preventDefault()
 const file=item?.file||f.media.files[0]
 if(!mediaType.test(file.type))return alert('Choose a supported video or photo.')
 const record={...item,file,title:f.caption.value,platform:f.platform.value,views:Number(f.views.value)}
 return commit(s=>s.put(record))
 }
 dialog.showModal()
}


;

const palettes={
 Light:['#faf9f6','#694da2','#eee9ff'],
 Dark:['#17161d','#c5adff','#473765'],
 Rose:['#fff3f6','#a43864','#fbe0eb'],
 Sage:['#edf6ee','#286749','#d5eddd'],
 Ocean:['#edf6ff','#235d99','#d8eaff'],
 Sunset:['#fff3e6','#a54520','#ffe1c6']
}
const originalFlower=$('#flower').outerHTML
const defaultLook={name:'Bloom',theme:'Light',logo:''}
const styleKey=key+'.appearance'
let look={...defaultLook,theme:dark?'Dark':'Light'}
function validateLook(x){
 if(!Object.hasOwn(palettes,x.theme)||typeof x.name!=='string'||!x.name.trim()||x.name.length>36)throw Error()
 for(const src of [x.logo])if(typeof src!=='string'||src.length>1800000||(src&&!/^data:image\/(png|webp|jpeg);base64,[a-zA-Z0-9+/]+=*$/.test(src)))throw Error()
 return {name:x.name,theme:x.theme,logo:x.logo}
}
try{const saved=localStorage.getItem(styleKey);if(saved)look=validateLook(JSON.parse(saved))}catch{}
function paint(){
 const root=document.documentElement,[paper,accent,tint]=palettes[look.theme]
 dark=look.theme==='Dark'
 root.classList.toggle('dark',dark)
 root.style.setProperty('--accent',accent)
 root.style.setProperty('--tint',tint)
 root.style.setProperty('--paper',paper)
 document.body.style.backgroundColor=paper
 $('.logo').innerHTML=(look.logo?'<img alt="" src="'+look.logo+'">':originalFlower)+'<span>'+esc(look.name)+'</span>'
 $('.logo').title=look.name
 $('.logo').style.fontSize=look.name.length>9?'18px':look.name.length>6?'22px':''
 document.title=look.name+' • Creator planner'
}
function applyLook(change){
 const next=validateLook({...look,...change})
 try{localStorage.setItem(styleKey,JSON.stringify(next))}
 catch{alert('Could not save appearance. Check browser storage or choose a smaller image.');return}
 look=next;paint();render()
}
function appearancePanel(){
 return `<section><h2>Workspace identity</h2><p>Personalize your sidebar and browser tab.</p>
 <div class="flex">${look.logo?'<img id="brandPreview" alt="Current logo" src="'+look.logo+'">':originalFlower.replace('id="flower"','id="brandPreview"')}
 <input id="brandName" maxlength="36" aria-label="Workspace name" value="${esc(look.name)}" onkeydown="if(event.key==='Enter')saveBrand()">
 <button class="primary" onclick="saveBrand()">Save name</button></div>
 <div class="flex" style="margin-top:12px">${uploadControl('logo','Change logo')}${look.logo?'<button onclick="applyLook({logo:defaultLook.logo})">Default logo</button>':''}</div></section>

`
}
function saveBrand(){
 const name=$('#brandName').value.trim()
 if(!name)return alert('Enter a workspace name.')
 applyLook({name})
}
function uploadControl(field,label){
 return `<button onclick="this.nextElementSibling.click()">${icon(5)}${label}</button><input hidden type="file" accept="image/png,image/jpeg,image/webp,image/avif" onchange="chooseImage(this,'${field}')">`
}
async function chooseImage(input,field){
 const file=input.files[0]
 if(!file)return
 try{
 const image=await createImageBitmap(file)
 const canvas=document.createElement('canvas'),scale=Math.min(1,320/Math.max(image.width,image.height))
 canvas.width=Math.max(1,Math.round(image.width*scale))
 canvas.height=Math.max(1,Math.round(image.height*scale))
 canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height)
 image.close()
 const src=canvas.toDataURL('image/webp',.84)
 if(src.length>1800000)throw Error()
 applyLook({[field]:src})
 }catch{alert('Choose a smaller PNG, JPEG, WebP or AVIF image.')}
 finally{input.value=''}
}
paint()
if(locked)lockNow();else render()

