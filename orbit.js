// Each ring encodes a calendar value. Only a throwaway demo date is needed.
const orbit=document.createElement('section')
orbit.id='orbit';orbit.hidden=true
$('login').after(orbit)
orbit.innerHTML=`<h2>When were you born<span>?</span></h2>
<p>Pick a made-up DOB. Drag each planet around the sun or tap it to lock its current value.</p>
<div class="calendar"></div>
<div id="universe">
<div class="sun"></div>
<div class="axis"></div>
<small>00°</small><output id="lockedCount"></output></div>
<p id="coordinates" role="status"></p>
<button id="launch" class="enter">Confirm date →</button>
<button id="orbitBack" class="link">Back to login</button>`
const space=$('universe'),months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let birthdayPerson='',anim,lastTime,holding
const rings=['Day','Month','Year'].map((name,i)=>{
 const track=document.createElement('div'),planet=document.createElement('button'),chip=document.createElement('button')
 track.className='trail';track.style.width=(36+i*23)+'%'
 planet.className='planet p'+i;planet.setAttribute('role','slider');planet.setAttribute('aria-label','Birth '+name)
 chip.className='dateChip p'+i;chip.innerHTML='<small>'+name+'</small><strong></strong>'
 space.append(track,planet);orbit.querySelector('.calendar').append(chip)
 const r={name,planet,chip,track,i,radius:18+i*11.5}
 planet.onpointerdown=e=>{
  if(holding)return
  e.preventDefault();planet.setPointerCapture(e.pointerId);planet.focus({preventScroll:true})
  holding={r,id:e.pointerId,startX:e.clientX,startY:e.clientY}
  r.fixed=true;paint()
 }
 planet.onpointermove=e=>{
  if(holding?.id!==e.pointerId)return
  if(Math.hypot(e.clientX-holding.startX,e.clientY-holding.startY)<4)return
  const box=space.getBoundingClientRect(),dx=e.clientX-box.left-box.width/2,dy=e.clientY-box.top-box.height/2
  if(Math.hypot(dx,dy)<15)return
  r.a=(Math.atan2(dx,-dy)/(2*Math.PI)+1)%1
  paint()
 }
 planet.onpointerup=planet.onpointercancel=planet.onlostpointercapture=e=>{
  if(holding?.id===e.pointerId){holding=null;lock(r)}
 }
 planet.onkeydown=e=>{
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault()
   const delta=['ArrowRight','ArrowUp'].includes(e.key)?1:-1
   r.a=((r.index+delta+r.count)%r.count+.5)/r.count
   lock(r)
  }
 }
 planet.onclick=e=>{if(!e.detail)lock(r)}
 chip.onclick=()=>{if(!r.fixed)lock(r);else{r.fixed=false;paint()}}
 return r
})
function lock(r){
 r.fixed=true;paint();r.a=(r.index+.5)/r.count;paint();tone(430+r.i*125)
}
function paint(){
 const [day,month,year]=rings
 for(const r of [year,month,day]){
  const n=r===year?new Date().getFullYear()-1900:r===month?12:new Date(1900+year.index,month.index+1,0).getDate()
  if(r===day&&r.fixed&&r.count&&r.count!==n)r.a=(Math.min(r.index,n-1)+.5)/n
  r.count=n;r.index=Math.min(n-1,Math.floor(n*r.a))
  const value=r===year?1900+r.index:r===month?months[r.index]:String(r.index+1).padStart(2,'0')
  const angle=r.a*2*Math.PI
  r.planet.style.left=50+r.radius*Math.sin(angle)+'%'
  r.planet.style.top=50-r.radius*Math.cos(angle)+'%'
  r.chip.classList.toggle('set',r.fixed);r.track.classList.toggle('set',r.fixed)
  r.chip.querySelector('strong').textContent=value
  r.chip.setAttribute('aria-label',(r.fixed?'Release ':'Lock ')+r.name+' '+value)
  r.planet.setAttribute('aria-valuemin',r===year?1900:1)
  r.planet.setAttribute('aria-valuemax',r===year?1899+n:n)
  r.planet.setAttribute('aria-valuenow',r===year?1900+r.index:r.index+1)
  r.planet.setAttribute('aria-valuetext',value)
 }
 const fixed=rings.filter(r=>r.fixed).length
 $('lockedCount').textContent=fixed+'/3 LOCKED'
 const message=fixed===3?'Aligned! '+day.chip.lastChild.textContent+' '+months[month.index]+' '+(year.index+1900):'Tap a date box to lock or release that planet.'
 if($('coordinates').textContent!==message)$('coordinates').textContent=message
}
function revolve(t){
 if(orbit.hidden)return
 const dt=Math.min(60,t-lastTime);lastTime=t
 if(!reduced&&rings.some(r=>!r.fixed)){
  for(const r of rings)if(!r.fixed)r.a=(r.a+dt/[20000,32000,78000][r.i])%1
  paint()
 }
 anim=requestAnimationFrame(revolve)
}
function verify(name){
 birthdayPerson=name
 document.body.classList.remove('dialing');document.body.classList.add('orbiting')
 $('login').hidden=true;orbit.hidden=false;holding=null
 rings.forEach((r,i)=>{r.fixed=false;r.count=0;r.a=[.13,.59,.82][i]})
 paint();lastTime=performance.now();anim=requestAnimationFrame(revolve);scrollTo(0,0)
 speak('DOB chahiye tha. NASA ka internship mil gaya.')
}
function leaveOrbit(){
 orbit.hidden=true;document.body.classList.remove('orbiting');cancelAnimationFrame(anim);holding=null
}
$('orbitBack').onclick=()=>{leaveOrbit();mobileMode(false);$('login').hidden=false}
$('launch').onclick=()=>{
 const missing=rings.filter(r=>!r.fixed)
 if(missing.length){
  fail();speak('Pehle planets rok, bidu!')
  missing.forEach(r=>r.chip.animate([{background:'#ffe1e3'},{background:'#fff'}],{duration:850}))
  $('launch').textContent='Lock '+missing.map(r=>r.name).join(' · ')
  setTimeout(()=>$('launch').textContent='Confirm date →',1500)
  return
 }
 leaveOrbit();verifyBugs(birthdayPerson)
}

// A single time-wasting interruption, only while browsing.
let nagged=false
function timeTrap(){
 if(nagged||pop.open||physics||!activeUser||document.hidden)return
 nagged=true
 show('Hurry up, bidu!',`<div class="pipline">${$('imp').innerHTML}<span>You’ve spent 30 seconds shopping. We’ve paused shopping to tell you that.</span></div><div class="row line" id="nagButtons"><button id="dismissNag" class="link">Keep shopping</button><button id="delayNag" class="primary">Waste more time</button></div>`,false,true)
 $('dismissNag').onclick=closePop
 $('delayNag').onclick=()=>{fail();$('delayNag').textContent='Time wasted ✓';$('delayNag').disabled=true;$('nagButtons').style.flexDirection='row-reverse'}
}

// One seat swap per visit. The labels stay with their actions.
let switched=false
for(const id of ['filter','sort']){
 $(id).addEventListener('click',e=>{
  if(switched||e.detail===0)return
  switched=true;e.stopImmediatePropagation()
  $('filter').before($('sort'))
  speak('Seat change! Try '+(id==='filter'?'Filters':'Sort')+' again.')
  fail()
 },true)
}
