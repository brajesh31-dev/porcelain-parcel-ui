import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve(process.env.SITE_ROOT||'.');
const browser=process.env.CHROME_PATH||process.env.CHROMIUM_BIN||'chromium';
const profile=await mkdtemp(join(tmpdir(),'parcel-browser-'));
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const server=createServer(async(req,res)=>{
  try{
    const pathname=new URL(req.url,'http://localhost').pathname;
    const file=resolve(root,'.'+pathname+(pathname.endsWith('/')?'index.html':''));
    if(!file.startsWith(root+sep))return res.writeHead(403).end();
    const types={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml'};
    const bytes=await readFile(file);
    res.writeHead(200,{'Content-Type':types[file.split('.').at(-1)]||'text/plain'}).end(bytes);
  }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const chrome=spawn(browser,['--no-sandbox','--headless','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
let stderr='',launchError,ws;
chrome.stderr.on('data',data=>{stderr=(stderr+data).slice(-4000);});
chrome.on('error',error=>{launchError=error;});
try{
  let port;
  for(let i=0;i<300 && !port;i++){
    if(launchError)throw launchError;
    if(chrome.exitCode!==null)throw Error('Chromium exited: '+stderr);
    await delay(100);
    port=(await readFile(join(profile,'DevToolsActivePort'),'utf8').catch(()=>'' )).split('\n')[0];
  }
  assert(port,'Chromium did not start: '+stderr);
  const [tab]=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  ws=new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok,fail)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',fail,{once:true});});
  let id=0;const queue=new Map(),exceptions=[];
  ws.addEventListener('message',event=>{
    const data=JSON.parse(event.data),slot=queue.get(data.id);
    if(data.method==='Runtime.exceptionThrown')exceptions.push(data.params.exceptionDetails.text);
    if(!slot)return;
    queue.delete(data.id);
    if(data.error)slot.reject(new Error(data.error.message));else slot.resolve(data.result);
  });
  const cdp=(method,params={})=>new Promise((resolve,reject)=>{
    queue.set(++id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));
  });
  const run=async expression=>{
    const r=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  let visit=0;
  const open=async path=>{
    const query="?qa="+(++visit);
    await cdp('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+path+query});
    for(let i=0;i<100;i++){
      await delay(40);
      if(await run('location.pathname==='+JSON.stringify(path)+'&&location.search==='+JSON.stringify(query)+'&&document.readyState==="complete"'))return;
    }
    throw Error('Page never loaded: '+path);
  };
  await cdp('Runtime.enable');await cdp('Page.bringToFront');await cdp('Emulation.setFocusEmulationEnabled',{enabled:true});
  const tags=['carton-fit','padding-plan','dimensional-weight'];
  await open('/');
  assert.equal(await run(JSON.stringify(tags)+".every(s=>document.querySelector('parcel-'+s)?.shadowRoot)"),true);
  const isolate=async slug=>{
   await open('/'+slug+'/');assert.deepEqual(await run(JSON.stringify(tags)+".filter(s=>customElements.get('parcel-'+s))"),[slug]);
   await run(`window.widget=document.querySelector('parcel-${slug}');window.panel=widget.shadowRoot;window.el=s=>panel.querySelector(s);`);
   assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true);
  };
  const key=async(key,code,n)=>{
   for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key,code,windowsVirtualKeyCode:n});
  };
  const capture=async name=>{
   if(!process.env.SCREENSHOT_DIR)return;
   const {writeFile}=await import('node:fs/promises');
   await run('el("svg").scrollIntoView({block:"center"})');await delay(100);
   const shot=await cdp('Page.captureScreenshot',{format:'png'});
   await writeFile(join(process.env.SCREENSHOT_DIR,'parcel-'+name+'.png'),Buffer.from(shot.data,'base64'));
  };
  const orient=async n=>{
   await run("el('select').focus()");await key('Home','Home',36);
   for(let i=0;i<n;i++)await key('ArrowDown','ArrowDown',40);
   await key('Enter','Enter',13);
  };
  await isolate('carton-fit');
  await run("window.commits=[];widget.addEventListener('parcel-fit-commit',e=>commits.push([e.detail.index,e.composed]));");
  await orient(2);
  assert.equal(await run('widget.preview.index'),2);assert.equal(await run('widget.selected.index'),0);
  assert.equal(await run("el('.commit').disabled"),true);assert.match(await run("el('.status').textContent"),/Does not fit/);
  await key('Escape','Escape',27);assert.equal(await run('widget.preview.index'),0);
  await orient(4);
  assert.deepEqual(await run('widget.preview.clearance'),[10,15,25]);assert.equal(await run('widget.selected.index'),0);
  assert.equal(await run("getComputedStyle(el('.cargo')).transitionDelay"),'0.07s');
  await capture('carton-fit');
  await run("el('.commit').focus()");await key(' ','Space',32);
  assert.deepEqual(await run('commits'),[[4,true]]);assert.equal(await run('widget.selected.index'),4);
  await isolate('padding-plan');
  assert.deepEqual(await run('widget.result.footprint'),[210,144]);
  await run("el('.padX').focus()");await key('ArrowUp','ArrowUp',38);
  assert.deepEqual(await run('widget.result.footprint'),[212,144]);
  await run('widget.measurements={padX:30}');assert.equal(await run('widget.result.fits'),false);
  assert.equal(await run("getComputedStyle(el('.padding')).transitionDelay"),'0.06s');
  await capture('padding-plan');
  await isolate('dimensional-weight');
  assert.equal(await run('widget.result.options[0].limitedBy'),'size');
  await run("el('[data-key=mass]').focus()");await key('ArrowUp','ArrowUp',38);
  assert.equal(await run('widget.result.mass'),2.16);
  await run('widget.inputs={mass:5}');assert.equal(await run('widget.result.options[1].limitedBy'),'mass');
  assert.equal(await run("getComputedStyle(el('.ruler1')).transitionDelay"),'0.09s');
  await capture('dimensional-weight');
  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  const tapCases=Object.freeze({
    cancel:["el('.cancel').scrollIntoView({block:'center'})","(()=>{const r=el('.cancel').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"],
    commit:["el('.commit').scrollIntoView({block:'center'})","(()=>{const r=el('.commit').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"],
    padding:["el('.padY').scrollIntoView({block:'center'})","(()=>{const r=el('.padY').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"],
    divisor:["el('[data-key=divisorA]').scrollIntoView({block:'center'})","(()=>{const r=el('[data-key=divisorA]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"]
  });
  const tap=async name=>{
   const [scroll,measure]=tapCases[name];await run(scroll);await delay(110);
   const pos=await run(measure);
   await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...pos,id:0}]});
   await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await delay(90);
  };
  await isolate('carton-fit');
  await orient(4);await tap('cancel');
  assert.equal(await run('widget.preview.index'),0);
  await orient(4);await tap('commit');
  assert.equal(await run('widget.selected.index'),4);
  assert.equal(await run("getComputedStyle(el('.lid')).transitionDuration"),'0s');
  await isolate('padding-plan');await tap('padding');
  assert.equal(await run("panel.activeElement===el('.padY')"),true);
  await key('ArrowDown','ArrowDown',40);
  assert.deepEqual(await run('widget.result.footprint'),[210,142]);
  assert.equal(await run("getComputedStyle(el('.padding')).transitionDuration"),'0s');
  await isolate('dimensional-weight');await tap('divisor');
  assert.equal(await run("panel.activeElement===el('[data-key=divisorA]')"),true);
  await key('ArrowUp','ArrowUp',38);
  assert.equal(await run('widget.result.options[0].divisor'),5001);
  assert.equal(await run("getComputedStyle(el('.ruler0')).transitionDuration"),'0s');
  assert.deepEqual(exceptions,[]);
  console.log('Chromium gallery + standalone routes: desktop keyboard, staged proofs, 390px real touch, native editing and reduced motion passed.');
}finally{
  ws?.close();chrome.kill();await new Promise(r=>server.close(r));
  for(let i=0;i<4;i++){try{await rm(profile,{recursive:true,force:true});break;}catch{await delay(80);}}
}
