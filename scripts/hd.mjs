import { chromium } from 'playwright-core'
export async function keyra(slod, fall, pre) {
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1280,height:720}})
const v=[];p.on('pageerror',e=>v.push(e.message));p.on('console',m=>m.type()==='error'&&v.push(m.text()))
let n=0;const s=()=>p.screenshot({path:`${pre}${n++}.png`}),T=t=>p.locator('.leiksvid button',{hasText:t}).first().click({timeout:8000}),w=t=>p.waitForTimeout(t)
await p.goto('http://127.0.0.1:4199/#/'+slod);await w(4000)
try{await fall({p,s,T,w})}catch(e){v.push(String(e).slice(0,400));await s()}
console.log(n,v);await b.close()}
