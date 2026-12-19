// Recorded locally with a Hindi speech synthesizer. No microphone or network service.
const banter={
 hello:'Kya re bidu! Chal, shopping karte hain!',
 pin:'Ulta daal re! Seedha hota toh main khud nahi daal deta?',
 miss:'Ae bhai! Machhar maar, screen nahi!',
 wait:'O bidu! Dukaan band karun kya? Jaldi kar!',
 hood:'Pakad ke dikha! Bhaag gaya na?',
 free:'Muft mein de raha hoon! Aur kitna discount chahiye re?',
 bag:'Thaili khaali hai boss! Hawa leke jayega kya?',
 gravity:'Arre O! Dukaan gira di re tune!',
 three:'Sirf teen bola tha! Poora mohalla bulaya kya?',
 slider:'Ek rupiya toh chhod de yaar!',
 win:'Le bhai, jeet gaya tu! Ab dukaan band!',
 pip:'Apun Pip hai! Help chahiye? Galat jagah aaya hai!',
 cancel:'Arre phir se? Mera bhi time hai re!',
 plus:'Plus dabayega toh kam hoga! Idhar apna niyam chalta hai!',
 cookie:'Biscuit maanga tha kya? Chal hata isko!'
}
const player=new Audio('voice/hello.mp3'),used=new Set()
let greeted=false,trying=false,playedAt=-Infinity
player.preload='auto'
player.volume=.83
player.onplaying=()=>{document.body.classList.add('talking');playedAt=performance.now()}
player.onended=player.onerror=()=>document.body.classList.remove('talking')
function greet(){
 if(trying||greeted||document.hidden)return
 trying=true
 player.play().then(()=>{
  greeted=true;trying=false
  if(!activeUser&&step===0&&!document.body.classList.contains('dialing'))speak(banter.hello,3200)
  for(let e of gestures)window.removeEventListener(e,greet,true)
 }).catch(()=>trying=false)
}
const gestures=['pointerdown','touchend','keydown','click','visibilitychange']
for(let e of gestures)window.addEventListener(e,greet,true)
greet()
function roast(key,priority=false){
 if(!greeted||document.hidden||used.has(key))return
 if(!priority&&(!player.paused||performance.now()-playedAt<3700))return
 used.add(key)
 player.src='voice/'+key+'.mp3'
 player.play().catch(()=>{used.delete(key);player.onended()})
 if(!pop.open&&!physics)speak(banter[key],3200)
}
$('imp').addEventListener('click',()=>roast('pip'))
const instructions=['Call before arriving','Never call me','Leave at hostel','Hand it to me','Ring twice','Do not ring','Ask the warden','Avoid the warden']
function delivery(buttons){
 show('01 / 03 · Delivery chaos',`<p>Pick <b>exactly three</b> delivery instructions. We selected all eight to save you time.</p>
 <div class="choices">${instructions.map(s=>'<label><input type="checkbox" checked onchange="tally()">'+s+'</label>').join('')}</div>
 <div class="row line"><button class="link" onclick="markAll(true)">Select all</button><button class="link" onclick="markAll(false)">Unselect all</button></div>
 <div class="pipline">${$('imp').innerHTML}<span id="tally" role="status"></span></div>
 <div class="row line">${buttons}</div>`)
 tally()
}
function markAll(value){for(let input of pop.querySelectorAll('.choices input'))input.checked=value;tally()}
function tally(){
 const n=pop.querySelectorAll('.choices input:checked').length
 $('tally').textContent=n+' / 3 selected. '+(n===3?'Perfect. We’ll ignore them all.':n>3?'Remove '+(n-3)+' instructions.':'Pick '+(3-n)+' more.')
 return n
}
function deliveryCheck(){
 if(tally()===3){checkout(2);return}
 fail();roast('three');$('tally').textContent+=' Exactly three, bidu!'
}
let storeClock,elapsedStore=0,cookieTried=false
function startSale(){
 const ticker=document.querySelector('.strip .extra')
 clearInterval(storeClock)
 storeClock=setInterval(()=>{
  if(document.hidden||step===4)return
  elapsedStore++
  if(elapsedStore%30===0)cowCrossing()
  if(crossing.open||pop.open||physics)return
  const remaining=30-elapsedStore%30
  ticker.textContent=remaining===30?'EXTENDED. AGAIN.':'SALE ENDS 00:'+String(remaining).padStart(2,'0')
  if(elapsedStore===19&&!sum())roast('wait')
  if(elapsedStore>=45)timeTrap()
 },1000)
}
function biscuits(){
 if(cookieTried||!activeUser||physics||pop.open)return
 cookieTried=true
 const box=document.createElement('section')
 box.id='biscuits'
 box.innerHTML='<div class="row line"><b>One last cookie?</b><button aria-label="Close cookie request" class="link">✕</button></div><p>We use zero tracking cookies. Pip wants a chai biscuit.</p><div class="row line"><button class="link">Decline</button><button class="primary">Give biscuit</button></div>'
 $('shop').append(box)
 let [x,no,yes]=box.querySelectorAll('button')
 x.onclick=()=>{box.classList.toggle('opposite');x.textContent='Fine, close';x.onclick=()=>box.remove();fail();roast('cookie')}
 no.onclick=()=>{box.remove();speak('Theek hai. Chai bhi rakh le.')}
 yes.onclick=()=>{box.remove();speak('Chai break approved. +50 Aura.');aura+=50;stats()}
 setTimeout(()=>box.remove(),11000)
}
