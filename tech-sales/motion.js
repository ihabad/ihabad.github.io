(()=>{
const all=(s,scope=document)=>[...scope.querySelectorAll(s)], header=Q('header'), nav=Q('nav'), hero=Q('.hero'),timeline=Q('#about>div:last-child')
header.removeAttribute('id')
document.body.id='top'
const icon=(path,color='currentColor')=>`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" stroke="${color}" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`
const float=Q('header .btn')
float.id='assistant'
float.innerHTML=icon('M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4V6a2 2 0 0 1 2-2M12 7q0 4 4 4-4 0-4 4 0-4-4-4 4 0 4-4')+'<span>'+ask+'</span>'
float.setAttribute('aria-label',ask)
document.body.append(float)
float.onclick=()=>{openTool(0);Q("#body output").textContent=L("Hi! I’m Ihab’s virtual assistant. Ask about his experience, technical skills or sales projects.","مرحباً! أنا مساعد إيهاب الافتراضي. اسألني عن خبراته أو مهاراته التقنية أو مشاريع المبيعات.");Q("#body input").focus()}
nav.id='nav'
Q('header .actions').insertAdjacentHTML('beforeend',`<button id=motion></button><button id=menu aria-controls=nav aria-expanded=false aria-label="${L('Menu','القائمة')}">${icon('M3 5H21M3 12H21M3 19H21')}</button>`)
const menu=Q('#menu')
function setOpen(v){menu.setAttribute('aria-expanded',String(v));nav.classList.toggle('open',v)}
menu.onclick=()=>{const on=!nav.classList.contains('open');setOpen(on);if(on)nav.querySelector('a').focus({preventScroll:true})}
document.addEventListener('click',e=>{if(!menu.contains(e.target))setOpen(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setOpen(false);menu.focus()}})
Q('#theme').innerHTML=icon('M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0')
Q('#theme').onclick=()=>{let day=document.body.classList.toggle('light');Q('#theme').innerHTML=day?icon('M21 14A9 9 0 0 1 10 3 9 9 0 1 0 21 14'):icon('M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0')}
const facts=[[100,L('Customer visits supported per month at LIFCO','زيارة عملاء شهرياً في ليفكو')],[2,L('Digital platforms monitored','منصات رقمية أراقبها')],[6,L('Interactive projects','مشاريع تفاعلية')],[2,L('Languages · Arabic and English','لغتان · العربية والإنجليزية')]]
hero.insertAdjacentHTML('afterend','<div id=facts>'+facts.map(([n,d],i)=>`<div><strong dir=ltr>${i?'':'≈'}<bdi>${n}</bdi></strong><span>${d}</span></div>`).join('')+'</div>')
const skills=[
['Excel','#34c88f','M10 3h11v18H10M12 9h9m-9 6h9M16 3v18M2 6h10v12H2zM5 9l4 6m0-6-4 6'],
['Power BI','#eab52b','M3 21V12h4v9zM10 21V7h4v14zM17 21V3h4v18z'],
['SQL','#5cb3f0','M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 1 0 18 0V6M3 12a9 3 0 1 0 18 0'],
['Git','#ee7356','M2 12 12 2l10 10-10 10zM8 6l8 8M12 10v7M11 17a1 1 0 1 0 2 0 1 1 0 1 0-2 0M15 14a1 1 0 1 0 2 0 1 1 0 1 0-2 0'],
['Jira','#548dff','M3 11h9v9q-4 0-4-5-5 0-5-4M7 7h9v9M11 3h9v9'],
['ServiceNow','#47bea4','M5 19a10 10 0 1 1 14 0l-3-1q-4-2-8 0zM8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0'],
['Wireshark','#6bbefa','M2 20h20M4 17q5-10 16-14-5 8-2 14z']]
const strip=skills.map(([n,c,p])=>'<span>'+icon(p,c)+n+'</span>').join('')
Q('#work').insertAdjacentHTML('afterend',`<aside class=tools aria-label="${L('Tools studied or used','أدوات درستها أو استخدمتها')}"><div dir=ltr class=belt><div class=set>${strip}</div><div class=set aria-hidden=true>${strip}</div></div></aside>`)
Q('#about>div').insertAdjacentHTML('afterbegin','<div dir=ltr aria-hidden=true class=monogram>ID</div>')
const titles=L(['Web Operations & Quality Control Specialist','Website Management & Operations','Customer Accounts & Operations'],['اختصاصي عمليات المواقع ومراقبة الجودة','إدارة المواقع والعمليات','حسابات العملاء والعمليات'])
timeline.className='timeline'
timeline.innerHTML=jobs.map(([d,n,p],i)=>`<details ${i===0?'open':''}><summary><small dir=ltr>${d}</small><strong dir=ltr>${n}</strong><span>${titles[i]}</span></summary><p>${p}</p></details>`).join('')
const motion=Q('#motion')
let paused=pref.matches
function applyMotion(){
 document.documentElement.classList.toggle('still',paused)
 motion.title=paused?L('Play animations','تشغيل الحركة'):L('Pause animations','إيقاف الحركة مؤقتاً')
 motion.setAttribute('aria-label',motion.title)
 motion.innerHTML=icon(paused?'M6 4l13 8L6 20z':'M8 5v14M16 5v14')
 const svg=art.querySelector('svg')
 if(paused)svg?.pauseAnimations?.();else svg?.unpauseAnimations?.()
}
motion.onclick=()=>{paused=!paused;applyMotion()}
pref.addEventListener?.('change',e=>{paused=e.matches;applyMotion()})
applyMotion()
function tilt(node,target,xMax,yMax){
 node.addEventListener('pointermove',e=>{
  if(paused||e.pointerType!=='mouse')return
  const r=node.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
  target.style.setProperty('--px',x*100+'%');target.style.setProperty('--py',y*100+'%')
  target.style.setProperty('--pitch',(0.5-y)*2*xMax+'deg');target.style.setProperty('--yaw',(x-.5)*2*yMax+'deg')
 })
 node.addEventListener('pointerleave',()=>{for(let key of ['--pitch','--yaw','--px','--py'])target.style.removeProperty(key)})
}
tilt(hero,art,6,9)
all('#work article').forEach((card,i)=>{
 tilt(card,card,2.3,2.7)
 const svg=card.querySelector('.pic svg')
 all('path,rect',svg).forEach((el,j)=>{
 el.style.setProperty('--lag',-(j%8)*.12+'s')
 el.style.setProperty('--dy',(j-1)*10+'px')
 })
 if(i===3||i===5)svg.querySelector('path').setAttribute('pathLength','100')
 if(i===3){const runner=svg.querySelector('path').cloneNode();runner.classList.add('runner');svg.append(runner)}
})
const numbers=all('#facts bdi')
function count(start){
 const step=now=>{
  let f=paused?1:Math.min(1,(now-start)/950)
  numbers.forEach((el,i)=>el.textContent=Math.round(facts[i][0]*(1-(1-f)**3)))
  if(f<1)requestAnimationFrame(step)
 }
 requestAnimationFrame(step)
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return
  observer.unobserve(e.target)
  if(!paused){if(e.target.id==='facts')count(performance.now());else e.target.classList.add('play-in')}
 }),{threshold:.05})
 all('#facts, #work h2, #about>div, #about+section, footer').forEach(el=>observer.observe(el))
}
let pending=false
const navLinks=all('nav a')
function sync(){
 pending=false
 let r=timeline.getBoundingClientRect()
 timeline.style.setProperty('--progress',Math.min(1,Math.max(0,(innerHeight*.86-r.top)/Math.max(1,r.height))))
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-8?'#contact':Q('#about').getBoundingClientRect().top<innerHeight*.36?'#about':Q('#work').getBoundingClientRect().top<innerHeight*.5?'#work':''
 navLinks.forEach(a=>{if(a.hash===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(sync)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);timeline.addEventListener('toggle',schedule,true);sync()
})()
