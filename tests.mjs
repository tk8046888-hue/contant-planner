import {chromium} from 'playwright-core'
import fs from 'node:fs'
import http from 'node:http'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {extname} from 'node:path'
const build=(edition,env={})=>execFileSync(process.execPath,['build.mjs',edition],{env:{...process.env,...env},stdio:'inherit'})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':'/usr/bin/google-chrome'),headless:true})
const errors=[]
async function run(edition){
 const config=JSON.parse(fs.readFileSync('vercel.'+edition+'.json','utf8'))
 build(edition)
 const base=edition==='buyer'?'/contant-planner':''
 const server=http.createServer((req,res)=>{
  if(!req.url.startsWith(base+'/')){res.writeHead(404).end();return}
  const path=req.url===base+'/'?'/index.html':req.url.slice(base.length)
  if(!/^\/[\w.-]+$/.test(path)||!fs.existsSync(config.outputDirectory+path)){res.writeHead(404);res.end();return}
  const type={'.html':'text/html; charset=utf-8','.js':'application/javascript','.png':'image/png','.webmanifest':'application/manifest+json'}[extname(path)]
  for(const h of config.headers[0].headers)res.setHeader(h.key,h.value)
  res.setHeader('Content-Type',type)
  res.end(fs.readFileSync(config.outputDirectory+path))
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const context=await browser.newContext({viewport:{width:375,height:740}})
 try{
 const page=await context.newPage()
 page.setDefaultTimeout(8000)
 page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
 page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,150))})
 let alerts=[]
 page.on('dialog',async d=>{alerts.push(d.message());await d.accept()})
 await page.goto('http://127.0.0.1:'+server.address().port+base+'/')
 await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
 await page.waitForSelector('h1')
 await page.evaluate(()=>go(7))
 await page.waitForSelector('button:text("Install app")')
 for(const mode of ['Dark','Light']){
  await page.getByRole('button',{name:mode,exact:true}).click()
  await page.reload()
  await page.waitForSelector('h1')
  await page.evaluate(()=>go(7))
  assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('dark')),mode==='Dark')
  assert.equal(await page.getByRole('button',{name:mode,exact:true}).getAttribute('aria-pressed'),'true')
 }
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 await page.evaluate(()=>go(0))
 const add=async()=>{
  await page.getByText('Add transaction').click()
  await page.fill('input[name=title]','Planner test')
  await page.fill('input[name=amount]','123')
  await page.getByText('Save entry').click()
 }
 await add()
 if(edition==='demo'){
  for(let i=1;i<5;i++)await add()
  await add()
  await page.evaluate(()=>{dialog.close();editMedia();action(0)})
  assert.equal(await page.evaluate(()=>data.filter(x=>!x.sample).length),5)
  assert.equal(alerts.length,3)
 }
 await context.setOffline(true)
 await page.reload()
 await page.waitForSelector('h1')
 assert.equal(await page.evaluate(()=>data.at(-1).title),'Planner test')
 if(edition==='buyer'){
  await page.evaluate(()=>go(7))
  await page.locator('#resetPlanner').click()
  await page.getByText('Undo reset').click()
  await page.waitForFunction(()=>data.at(-1).title==='Planner test')
 }
 assert.deepEqual(errors,[])
 console.log('PASS',edition)
 }finally{await context.close();server.close()}
}
try{for(const edition of ['demo','buyer'])await run(edition)}
finally{await browser.close()}
