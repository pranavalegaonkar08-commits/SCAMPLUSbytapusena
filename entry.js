let activeUser='',pin='',slideIndex=0,stationary=false,hintTimer,commentTimer,quip=0
const slides=['The Campus<br>Edit','After<br>Hours','Carry<br>Culture']
document.querySelector('.mark').innerHTML=document.querySelector('.brand').outerHTML
function slide(d){
 slideIndex=(slideIndex+d+3)%3
 $('cover').src=(6+slideIndex)+'.jpg'
 $('headline').innerHTML=slides[slideIndex]+'<span>.</span>'
 $('slides').innerHTML=slides.map((_,i)=>'<i class="'+(i===slideIndex?'current':'')+'"></i>').join('')
}
slide(0)
function newPin(){
 do{pin=String(Math.floor(1000+Math.random()*9000))}while(pin===reversePin())
 $('code').textContent=pin;$('passcode').value='';$('error').textContent=''
}
function reversePin(){return [...pin].reverse().join('')}
newPin()
function speak(message,delay=3800){
 clearTimeout(commentTimer);$('comment').textContent=message
 if(delay)commentTimer=setTimeout(()=>$('comment').textContent='',delay)
}
$('imp').onclick=()=>{
 const lines=activeUser?['The + button subtracts. You’re welcome.','Try BROKE at checkout.','I hid the prices. Tap ₹???','I’m Pip. I get paid in bad decisions.','The hoodie gives up after two dodges.']:!$('captcha').hidden?['Aim just ahead of the wings.','First one down? Two more coming.']:['I’m Pip. The PIN is '+reversePin()+'.','Guest login works too.','Why are you trusting me?']
 speak(lines[quip++%lines.length])
}
$('pinForm').onsubmit=ev=>{
 ev.preventDefault()
 if(!$('alias').value.trim()){ $('error').textContent='Pick a nickname first.';return}
 if($('passcode').value!==reversePin()){
  fail();roast('pin');$('error').textContent='Wrong direction. Reverse the four digits.'
  speak('Try '+reversePin()+'. You owe me one.');$('passcode').select();return
 }
 verify($('alias').value.trim())
}
let pendingUser
const mosquito=`<svg viewBox="0 0 54 52" stroke="#251c19" fill="none" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
<path d="M17 26L1 38M19 24l-8-6m8 7-11-1M23 25L13 11 6 15 2 12M23 26L17 38 5 44 4 50M25 26L34 36 27 47 19 49M25 24L41 30 45 44 52 47M25 23L40 10 46 19 52 15M24 25L29 8 38 5 39 1"/>
<path d="M25 22Q46 14 50 15Q50 19 27 26Z" fill="#47362a"/>
<path d="M34 20l1 2m5-4 1 2m4-4 1 2" stroke="#ecdec5"/>
<ellipse cx="24" cy="24" rx="5" ry="4" fill="#302620"/><circle cx="18" cy="26" r="2.8" fill="#111"/>
<g class="wing" stroke="#4f4a44" stroke-width=".7" fill="#d6e1e999"><path d="M24 22Q19 1 27 2Q34 3 24 22L27 4M26 24Q52 22 51 28Q50 35 26 24L48 28"/></g></svg>`
function audio(){
 if(buzz){buzz.forEach(o=>o.stop());buzz=null}
 if(!context||step!==-1||document.hidden)return
 const osc=context.createOscillator(),waver=context.createOscillator(),volume=context.createGain(),depth=context.createGain(),pan=context.createStereoPanner()
 osc.type='sawtooth';osc.frequency.value=488;waver.frequency.value=4.8;depth.gain.value=16
 waver.connect(depth).connect(osc.frequency);osc.connect(volume).connect(pan).connect(context.destination)
 volume.gain.value=.022
 for(let i=1;i<=80;i++){
  let t=context.currentTime+i*.32
  pan.pan.linearRampToValueAtTime(Math.sin(i*.65)*.8,t)
  volume.gain.linearRampToValueAtTime(.012+.022*Math.random(),t)
  osc.frequency.linearRampToValueAtTime(420+Math.random()*125,t)
 }
 volume.gain.linearRampToValueAtTime(0,context.currentTime+26)
 osc.start();waver.start();buzz=[osc,waver]
}
document.addEventListener('visibilitychange',audio)
function verifyBugs(name){
 document.body.classList.remove('dialing');pendingUser=name;step=-1;kills=miss=0
 stationary=matchMedia('(prefers-reduced-motion:reduce)').matches
 $('login').hidden=true;$('captcha').hidden=false;document.body.classList.add('checking')
 $('arena').replaceChildren();scrollTo(0,0)
 try{context??=new AudioContext();context.resume();sound=true;audio()}catch{}
 speak('One little mosquito. How hard can it be?')
 spawnFly(0);bugCount()
}
function backToLogin(){
 mobileMode(false);step=0;audio();$('arena').replaceChildren();$('login').hidden=false;$('captcha').hidden=true
 document.body.classList.remove('checking');speak('The mosquitoes win this round.')
}
function bugCount(){
 $('bugs').textContent=kills+' / 3 swatted'
 $('missed').textContent='Misses · '+miss+(kills===1?'  —  Iske do bhai aur aa gaye!':kills===2?'  —  One more.':'')

}
function spawnFly(side){
 let f=document.createElement('button');f.className='fly';f.setAttribute('aria-label','Swat mosquito');f.innerHTML=mosquito;$('arena').append(f)
 let anchors=[[7,12],[29,51],[18,70],[30,22],[12,38],[26,68],[5,49],[7,12]]
 f.style.left=(side?65:20)+'%';f.style.top='37%'
 let flight=f.animate(anchors.map(([x,y])=>({left:(side?83-x:x)+'%',top:(side?77-y:y)+'%',easing:'ease-in-out'})),{duration:side?4950:4200,iterations:Infinity})
 flight.playbackRate=stationary?.16:miss>=4?.55:1
 f.onclick=ev=>{
  ev.stopPropagation();f.remove();kills++;tone(145)
  if(kills===1){spawnFly(0);spawnFly(1)}
  bugCount()
  if(kills===3){
   step=0;audio();activeUser=pendingUser;startSale();awards.add('Machhar Slayer');aura+=1000
   $('entry').hidden=true;$('shop').hidden=false;document.body.classList.remove('locked','checking')
   $('account').innerHTML=icon('UserRound',18);$('account').append(activeUser.slice(0,9));$('account').title=activeUser
   render();scrollTo(0,0);speak('Machhar Slayer! +1000 Aura. I’m Pip, your unhelpful guide.',5200)
  }
 }
}
$('arena').onclick=()=>{miss++;fail();roast('miss');if(miss==2)speak('Machhar has more rizz than you.');if(miss===4&&!stationary)for(const a of $('arena').getAnimations({subtree:true}))if(a.effect.target.classList.contains('fly'))a.playbackRate=.55;bugCount()}
$('account').onclick=()=>{show('Demo profile','<p id="who"></p>'+btn('Log out & reset','resetStore()','wide'));$('who').textContent=activeUser+' · '+aura+' Aura'}
