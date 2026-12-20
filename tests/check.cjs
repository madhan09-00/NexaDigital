const {chromium}=require('../.audit-tools/browser/node_modules/playwright-core')
const assert=require('node:assert/strict')
const {pathToFileURL,fileURLToPath}=require('node:url')
const fs=require('node:fs')
async function test(channel){
 const b=await chromium.launch({channel})
 try{
 const p=await b.newPage({reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.setDefaultTimeout(4000)
 for(const name of ['index','about','services','portfolio','faq','contact','404']){
 await p.goto(pathToFileURL(name+'.html').href)
 for(const url of await p.$$eval('a,script[src],img,link',els=>els.map(el=>el.href||el.src)))assert(fs.existsSync(fileURLToPath(url)),url)
 for(const width of [1920,1280,1024,821,768,390,320]){
 await p.setViewportSize({width,height:800})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+width)
 }
 await p.click('#toggle')
 assert(await p.isVisible('nav'))
 await p.keyboard.press('Escape')
 assert(!await p.isVisible('nav'))
 if(name==='index'){
 await p.click('#theme')
 await p.reload()
 assert(await p.isVisible('html.light'))
 await p.click('#theme')
 }
 if(name==='portfolio'){
 await p.click('.filter:nth-child(2)')
 assert.equal(await p.locator('article:visible').count(),2)
 await p.locator('article button').first().press('Enter')
 assert(await p.isVisible('dialog'))
 await p.keyboard.press('Escape')
 assert(!await p.isVisible('dialog'))
 }
 if(name==='faq'){
 await p.click('.filter:nth-child(2)')
 await p.fill('input','combine')
 assert.equal(await p.locator('.qa:visible').count(),1)
 await p.locator('.qa button').first().press('Space')
 assert(await p.isVisible('.qa [aria-hidden=false]'))
 }
 if(name==='contact'){
 await p.evaluate(()=>{
   window.requests=[]
   const pending=new Promise(resolve=>{window.release=resolve})
   window.fetch=async(url,options)=>{
     requests.push({url,method:options.method.toUpperCase(),data:Object.fromEntries(options.body)})
     await pending
     return new Response("{}",{status:requests.length===1?422:200})
   }
 })
 const storage=await p.evaluate(()=>JSON.stringify(localStorage))
 await p.click('form button')
 assert(await p.isVisible('input:invalid'))
 await p.fill('[name=name]','Example')
 await p.fill('[name=email]','test@example.com')
 await p.selectOption('select',{index:1})
 await p.fill('textarea','   ')
 await p.check('[name=consent]')
 await p.click('form button')
 assert.equal(await p.evaluate(()=>requests.length),0)
 await p.fill('textarea','Demo')
 await p.fill('[name=phone]','invalid')
 assert(await p.isVisible('[name=phone]:invalid'))
 await p.fill('[name=phone]','(555) 010-1234')
 await p.click('form button')
 assert(await p.isDisabled('form button'))
 assert.match(await p.textContent('form button'),/Sending/)
 await p.evaluate(()=>document.querySelector('form').requestSubmit())
 await p.evaluate(()=>release())
 await p.waitForSelector('form button:enabled')
 assert.equal(await p.evaluate(()=>requests.length),1)
 assert.equal(await p.evaluate(()=>requests[0].url),'https://formspree.io/f/mjyravoj')
 assert.equal(await p.evaluate(()=>requests[0].method),'POST')
 assert.match(await p.evaluate(()=>requests[0].data.email),/test@example.com/)
 assert.match(await p.textContent('output'),/could not be confirmed/)
 assert.equal(await p.inputValue('textarea'),'Demo')
 await p.click('form button')
 await p.waitForSelector('form button:enabled')
 assert.equal(await p.evaluate(()=>requests.length),2)
 assert.match(await p.textContent('output'),/accepted/)
 assert.equal(await p.inputValue('textarea'),'')
 assert.equal(await p.evaluate(()=>JSON.stringify(localStorage)),storage)
 }
 }
 assert.deepEqual(errors,[])
 console.log(channel,'passed')
 }finally{await b.close()}
}
Promise.allSettled(['chrome','msedge'].map(test)).then(results=>results.forEach(r=>{if(r.reason){console.error(r.reason);process.exitCode=1}}))
