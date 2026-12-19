const $=id=>document.getElementById(id),pop=$('pop'),grid=$('grid')
function icon(name,size=20){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name].map(([tag,o])=>'<'+tag+' '+Object.entries(o).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i,el.dataset.i=='ChevronDown'?16:20))
const names=['Attendance Hoodie','Backlog Mug','Plan B Notebook','Emotional Tote','Zero Knowledge Cap','Student Tears Bottle']
const slang=['Rizz Armour','Chai Till I Die','Academic Comeback','Trauma Carrier','Sigma Headgear','Hydration Check']
const reviews=['Hides you from the front bench.','Chai included only in your dreams.','One year later. Still blank.','Carries 12 kg of group project drama.','Looks smart. Results may vary.','Refills automatically during finals.']
const colors=['#ffadc6','#ffdf76','#92d7ff','#b7eba3','#c7afff','#ffb48d'],tags=['BEST SELLER?','HOT MESS','BARELY USED','HEAVY STUFF','NO CAP','LIMITED TEARS']
const modes=['Gen Z','Gravity','Indian Mom','Low Budget','Bargaining'],hints=['Extra slang. Zero chill.','Throw merch into the bag.','Get questioned before every add.','Our artist quit. Enjoy the doodles.','Negotiate an already free deal.']
const sorts=['Least Popular','Most Rizz','Emotional Damage','Name Length','Absolutely Nothing'],filters=['Everything','NPC Starter Pack','Exam Survivors','Sigma Essentials','Under ₹0']
let flags=modes.map(()=>false),cart=names.map(()=>0),likes=new Set(),prices=new Set(),awards=new Set(),favOnly=false,order=0,filter=0,escaped=0,aura=1000,patience=100,wrong=0,kills=0,miss=0,start=Date.now(),sound=false,context,buzz,timer,physics,coupon='',step=0
const title=i=>flags[0]?slang[i]:names[i],sum=()=>cart.reduce((a,b)=>a+b)
const btn=(label,fn,css='')=>`<button class="${css}" onclick="${fn}">${label}</button>`
function stats(){
 $('count').textContent=sum()
 $('aura').textContent='⚡ AURA '+aura
 $('patience').textContent='PATIENCE '+patience+'%'
 $('news').textContent=flags[0]?'FREE MERCH. NO CAP.':'100% OFF EVERYTHING'
 $('modes').classList.toggle('on',flags.some(Boolean))
}
function toast(t){if(!physics){speak(t);return}clearTimeout(timer);$('toast').textContent=t;timer=setTimeout(()=>$('toast').textContent='',2600)}
function fail(){wrong++;aura-=100;patience=Math.max(0,patience-5);if(wrong>=5)awards.add('Five wrong turns');stats()}
function tone(freq=450,duration=.12){
 if(!sound||!context)return
 let osc=context.createOscillator(),vol=context.createGain()
 osc.frequency.value=freq;vol.gain.value=.036;osc.connect(vol);vol.connect(context.destination);osc.start()
 if(duration)osc.stop(context.currentTime+duration)
 return osc
}
function show(name,body,drawer=false,locked=false){
 pop.className=drawer?'drawer':''
 pop.innerHTML=`<div class="row line"><h2 id="dialogTitle">${name}</h2>${locked?'':'<button class="square" aria-label="Close" onclick="closePop()">'+icon('X')+'</button>'}</div>`+body
 pop.setAttribute('aria-labelledby','dialogTitle')
 if(!pop.open)pop.showModal()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){pop.getAnimations().forEach(a=>a.cancel());pop.animate([{opacity:.15,transform:drawer?'translateX(85%)':'translateY(54px) scale(.94)'},{opacity:.85,transform:drawer?'translateX(12%)':'translateY(9px) scale(.99)',offset:.65},{opacity:1,transform:'none'}],{duration:drawer?670:820,easing:'ease-out'})}
 pop.scrollTop=0
}
function closePop(){step=0;audio();pop.close()}
pop.oncancel=e=>{e.preventDefault();if(step!==4)closePop()}
function settings(){
 show('Store modes',modes.map((m,i)=>btn(`<span>${m}<small>${hints[i]}</small></span>${flags[i]?'ON':'OFF'}`,`toggle(${i})`,'wide '+(flags[i]?'on':'' ))).join('')+btn('Done','closePop()','wide primary'))
}
$('modes').onclick=settings
function toggle(i){
 flags[i]=!flags[i]
 if(i===1){closePop();render();gravity();if(flags[i]){aura-=5000;roast('gravity');toast(flags[0]?'Newton cooked fr. −5000 Aura':'Gravity wins. Tap anything to restore.')} stats();return }
 else settings()
 if(physics&&i!==1)gravity()
 render()
}
function choose(kind){
 let sort=kind==='sort'
 show(sort?'Sort by':'Useless filters',(sort?sorts:filters).map((s,i)=>btn(s+(i===(sort?order:filter)?' ✓':''),`${sort?'order':'filter'}=${i};render();closePop()`,'wide')).join('')+(sort?'':'<p>Price range • ₹0 – ₹0</p><input aria-label="Pointless price slider" type="range" oninput="this.nextSibling.textContent=\'Still ₹0. Impressive.\'"><small>Try moving it.</small>'))
}
$('filter').onclick=()=>choose('filter')
$('sort').onclick=()=>choose('sort')
$('liked').onclick=()=>{favOnly=!favOnly;render()}
$('query').oninput=render
function like(i){
 if(likes.has(i)){likes.delete(i);speak('Dil se bura lagta hai.')}
 else{likes.add(i);speak(flags[0]?'Taste detected. +10 imaginary aura.':'Saved for later. As if you’ll be back.')}
 render()
}
function render(){
 stats();document.body.classList.toggle('budget',flags[3])
 $('sort').innerHTML=icon('ArrowUpDown',17)+sorts[order]+icon('ChevronDown',15)
 $('filter').classList.toggle('on',!!filter);$('liked').classList.toggle('on',favOnly)
 $('heading').textContent=favOnly?'Favourites':filter?filters[filter]:flags[0]?'The Drip':'The Merch'
 let q=$('query').value.trim().toLowerCase(),ids=[[0,1,2,3,4,5],[4,0,5,3,1,2],[3,2,1,5,0,4],[4,1,3,2,0,5],[2,5,4,0,3,1]][order]
 if(order===4)ids.sort(()=>Math.random()-.5);if(order===3)ids.sort((a,b)=>title(a).length-title(b).length)
 if(q==='hoodie')ids=[1,0]
 ids=ids.filter(i=>(!favOnly||likes.has(i))&&['012345','013','125','045',''][filter].includes(i)&&(q==='hoodie'||(names[i]+' '+slang[i]+' '+(i===3?'bag':'')).toLowerCase().includes(q)))
 $('total').textContent=ids.length+' items'
 grid.innerHTML=ids.map(i=>`<article style="--bg:${colors[i]};--label:${['#ffdf36','#ff9371','#b8f980','#ffaecf','#fff29f','#b5fc87'][i]}"><div class="photo">${art(i)}<span class="tag">${tags[i]}</span><button aria-label="Favourite ${title(i)}" aria-pressed="${likes.has(i)}" class="fav ${likes.has(i)?'on':''}" onclick="like(${i})">${icon('Heart')}</button></div><div class="info"><h3>${title(i)}</h3><p>${reviews[i]}</p><div class="row line">${btn(prices.has(i)?'<s>₹999</s> ₹0':icon('EyeOff',17)+' ₹???',`prices.add(${i});render();biscuits();toast(flags[0]?'Clock it. ₹0.':'100% off. Forever.')`,'price')}<button class="add primary ${i===2?'flip':''}" onclick="challenge(${i},this)">${flags[0]?'Cop This':'Add to Bag'} ${icon('Plus',18)}</button></div></div></article>`).join('')||'<div><p>Nothing here. Very exclusive.</p>'+btn('Show all merch','clearFilters()')+'</div>'
}
function clearFilters(){filter=0;favOnly=false;$('query').value='';render()}
let hold
function challenge(i,b){
 if(i===2 && !b.dataset.fixed){
  b.dataset.fixed='yes';b.style.transform='rotate(180deg)';b.textContent='Add to Bag ↻';fail();speak(flags[0]?'Bro flipped the script.':'The notebook thinks you’re in Australia. Tap again.');return
 }
 if(i===0&&escaped<2){escaped++;fail();roast('hood');b.style.transform=escaped===1?'translate(-46px,-35px) rotate(7deg)':'translate(5px,-9px) rotate(-6deg)';b.textContent=escaped===1?'Catch me!':'Add to Bag +';toast(escaped===1?'Too slow. Try again!':'Okay, I’ll stay still.');return}
 if(i===1){
 show('Chai takes time','<p>Hold for 3 seconds while it brews.</p><button style="touch-action:none;user-select:none" class="wide primary" id="brew">Hold to brew</button><progress id="bar" value="0" max="3000" style="width:100%"></progress>'+btn('Use instant chai instead','add(1)','wide'))
 let brew=$('brew')
 function stop(){clearInterval(hold);hold=null;if($('bar'))$('bar').value=0}
 function begin(){if(hold)return;let time=Date.now();hold=setInterval(()=>{if(!pop.open||!brew.isConnected)return stop();$('bar').value=Date.now()-time;if(Date.now()-time>=3000){stop();add(1)}},30)}
 brew.onpointerdown=e=>{brew.setPointerCapture(e.pointerId);begin()};brew.onpointerup=brew.onpointercancel=brew.onblur=stop;brew.onkeydown=e=>{if(e.key===' ')begin()};brew.onkeyup=stop;return
 }
 if(i===3||i===4){
 show(i===3?'Spot the real button':'Quick viva',`<p id="hint">${i===3?'Only one says “Add to Bag”.':'How much does this cap cost?'}</p>`+(i===3?['Add to Fog','Add to Bag','Add to Bug']:['My entire GPA','₹0','One kidney']).map((s,j)=>btn(s,j===1?'add('+i+')':"fail();this.disabled=true;$('hint').textContent='Try the middle one.'",'wide')).join(''));return}
 if(i===5){show('Unlock hydration','<p>Slide all the way right.</p><input aria-label="Unlock bottle" type="range" value="0" oninput="if(this.value==100)add(5)">');return}
 add(i)
}
function add(i,stage=0){
 if(flags[2]&&stage===0){show('Mummy calling…','<p>“Ghar pe already 4 pade hain! Ek aur kyun?”</p>'+btn('Free hai, mummy!','add('+i+',1)','primary wide')+btn('Theek hai, rehne do','closePop()','wide'));return}
 if(flags[4]&&stage<2){show('Last price, bhaiya?','<p id="deal">Seller — ₹0. Final offer.</p>'+btn('Thoda kam karo',"$('deal').textContent='₹0 aur meri taraf se dua. +500 Aura';this.disabled=true;this.textContent='Deal negotiated';aura+=500;awards.add('Pro Bargainer');stats()",'wide')+btn('Deal • ₹0','add('+i+',2)','primary wide'));return}
 closePop();cart[i]++;aura+=500;stats();tone();toast(flags[0]?'Fit secured. +500 Aura':title(i)+' added to Bag · +500 Aura')
}
$('bag').onclick=bagPanel
function bagPanel(){
 if(step>0)roast('cancel');else if(!sum())roast('bag')
 step=0;audio()
 let rows=cart.map((n,i)=>n?`<div class="item row" style="--bg:${colors[i]}">${art(i)}<div>${title(i)} • ₹0<div class="row">${btn('−','qty('+i+',1)')} ${n} ${btn('+','qty('+i+',-1)')}${btn('Remove','removeItem('+i+')')}</div></div></div>`:'').join('')
 show('Bag of Regrets',!sum()?'<p>Empty. Your wallet is proud.</p>'+btn('Browse merch','closePop()','primary wide'):rows+`<small>Backwards day! − adds one, + takes one away.</small><div class="row"><input id="coupon" placeholder="Try BROKE" aria-label="Coupon">${btn('Apply','applyCoupon()')}</div><small id="reply">${coupon}</small>
 <div class="bill"><div>Merch × ${sum()}<b>₹0</b></div><div>Inconvenience fee<b>₹299</b></div><div>Emotional damage<b>₹999</b></div><div>Student discount<b>−₹1298</b></div><div>Total<b>₹0</b></div></div>${btn('Checkout '+icon('ArrowRight'),'checkout(1)','wide primary')}<small>Fake order • No payment needed</small>`,true)
}
function qty(i,d){roast('plus');if(cart[i]+d<=0)return removeItem(i);cart[i]+=d;stats();bagPanel()}
function removeItem(i){show('Dil se bura lagta hai','<p>Your '+title(i)+' already told its friends about you.</p>'+btn('Keep it','bagPanel()')+' '+btn('Break its heart','cart['+i+']=0;stats();bagPanel()','primary'))}
function applyCoupon(){roast('free');
 const code=$('coupon').value.toUpperCase().trim()
 if(['BROKE','FREE100','PLEASE','DELULU'].includes(code)){coupon='100% off ₹0. Task failed successfully.';awards.add('Coupon Victim')}
 else{fail();coupon='Invalid. Try BROKE.'}
 $('reply').textContent=coupon
}
function checkout(n){
 step=n;audio()
 let buttons=btn('Cancel','bagPanel()')+btn('Confirm','deliveryCheck()','primary')
 if(n===1){delivery(buttons);return}
 if(n===2){
 show('02 / 03 · Read carefully','<p>Uncheck the box to accept delivery of absolutely nothing.</p><label class="trap"><input type="checkbox" checked id="refuse"> I do not accept the ₹0 total.</label><small id="fineprint">Yes, we wrote that on purpose.</small><div class="row line">'+btn('Confirm','terms()','link')+btn('Cancel','bagPanel()','primary')+'</div>');return
 }
 show('03 / 03 · Final warning','<h3>You’re about to spend ₹0.</h3><p>Slide to your exact order total to confirm.</p><div class="row line"><span>₹0</span><output id="amount">₹99</output><span>₹100</span></div><input aria-label="Order total" type="range" id="cost" value="99" min="0" max="100"><div class="pipline">'+$('imp').innerHTML+'<span id="advice">I put you close to zero. Relatively.</span></div><div class="row line">'+btn('Cancel','bagPanel()')+btn('Confirm order','finishOrder()','primary')+'</div>')
 let trick=true
 $('cost').oninput=e=>{$('amount').textContent='₹'+e.target.value}
 $('cost').onchange=e=>{
  if(e.target.value==='0' && trick){
   trick=false;roast('slider');e.target.value=1;$('amount').textContent='₹1';fail()
   $('advice').textContent='Oops. ₹1 slider tax. Pull left once more.'
  }else if(e.target.value==='0')$('advice').textContent=flags[0]?'Absolute cinema. Lock in.':'Fine. You win. Confirm your order.'
 }
}
function finishOrder(){
 if($('cost').value!=='0'){fail();$('advice').textContent='Free means zero. Slide all the way left.';$('cost').focus();return}
 receipt()
}
function terms(){
 if($('refuse').checked){fail();$('fineprint').textContent='You just refused the free stuff. Untick the box.';return}
 checkout(3)
}
function receipt(){
 roast('win',true)
 step=4;aura+=10000;stats();awards.add('Financial Genius');tone(855)
 let secs=Math.floor((Date.now()-start)/1000)
 show('You survived ScamPlus!',`<p>${flags[0]?'Absolute cinema. ':''}Fake order #SP${Date.now()%100000} • Receipt</p><div class="bill">${cart.map((n,i)=>n?'<div>'+title(i)+' × '+n+'<b>₹0</b></div>':'').join('')}<div>Time wasted<b>${Math.floor(secs/60)}m ${secs%60}s</b></div><div>Wrong clicks<b>${wrong}</b></div><div>Patience left<b>${patience}%</b></div><div>Final aura<b>${aura}</b></div><div>Machhars killed<b>${kills}</b></div><div>Missed hits<b>${miss}</b></div><div>Accuracy<b>${Math.round(300/(3+miss))}%</b></div><div>TOTAL<b>₹0</b></div></div><p>★ ${[...awards].join(' · ')}</p>${btn('Reset Store '+icon('RotateCcw'),'resetStore()','primary wide')}`,false,true)
}
function resetStore(){
 $('pinForm').reset();$('query').value='';scrollTo(0,0);location.reload()
}

// Gravity keeps a snapshot of each storefront control and dispatches taps back to it.
function gravity(){
 physics?.stop()
 physics=null
 if(!flags[1])return
 const {Engine,Body,Bodies,Composite,Sleeping}=Matter
 const engine=Engine.create({enableSleeping:true}),panel=document.createElement('div')
 const w=innerWidth,h=innerHeight,scale=Math.min(1,Math.sqrt(w*h/680000))
 const tile=Math.min(210,w*.22,Math.sqrt(w*h*.034)),mobile=w<720
 panel.id='physics'
 panel.innerHTML='<div class="gravityText">Newton took over.<small>Throw anything. Drag a photo onto the yellow bag.</small></div><button class="restore">↺ Restore store</button>'
 let frame,drag,bagBody,elapsed=0,last=performance.now(),parts=[]
 const restore=()=>{flags[1]=false;gravity();stats()}
 panel.querySelector('.restore').onclick=restore
 const onKey=e=>{if(e.key==='Escape'&&!pop.open)restore()}
 document.addEventListener('keydown',onKey)
 function launch(src,kind='button',i=-1){
  const r=src.getBoundingClientRect()
  if(!r.width||!r.height)return
  const el=src.cloneNode(true)
  el.removeAttribute('onclick');el.removeAttribute('id');el.querySelectorAll('[id]').forEach(a=>a.removeAttribute('id'))
  let width=r.width,height=r.height
  if(kind==='photo'){
   el.querySelectorAll('button,.tag').forEach(child=>child.remove())
   width=tile;height=tile;el.style.setProperty('--bg',colors[i])
   el.setAttribute('aria-label',names[i]);el.role='button';el.tabIndex=0
  }else if(kind==='button'){
   width=Math.min(r.width*(.66+.34*scale),w*.36)
   height=Math.max(27,r.height*(.68+.32*scale))
   let css=getComputedStyle(src)
   Object.assign(el.style,{fontSize:Math.max(10,parseFloat(css.fontSize)*(.65+.35*scale))+'px',background:src.classList.contains('price')?'white':css.backgroundColor,padding:'0 4px',borderRadius:css.borderRadius, gap:'3px',border:'1px solid #27223835'})
   if(src.id==='bag'){el.classList.add('target');width=Math.max(width,79);height=45}
   if(src.id==='imp'){el.style.background='none';el.style.border=0}
   if(src.classList.contains('add')&&mobile)width=92
  }else{
   if(kind==='search'){el.querySelector('input').disabled=true;width=Math.min(w*.46,260)}
   if(kind==='brand'){width=mobile?135:190}
   if(kind==='name'){width=Math.min(155,w*.32);height=29;el.classList.add('nameplate')}
  }
  el.classList.add('fall')
  Object.assign(el.style,{width:width+'px',height:height+'px',minWidth:'0',maxWidth:'none',margin:'0',whiteSpace:'nowrap'})
  let x=Math.min(w-width/2-1,Math.max(width/2+1,r.left+r.width/2)),y=r.top+r.height/2
  // Off-screen rows join in waves from above.
  if(y>h||y<0)y=-50-(parts.length*49)
  const body=Bodies.rectangle(x,y,width,height,{friction:.55,restitution:.48,frictionAir:.009,chamfer:{radius:5}})
  Body.setVelocity(body,{x:(Math.random()-.5)*4,y:Math.random()*1.5})
  Body.setAngularVelocity(body,(Math.random()-.5)*.076)
  if(src.id==='bag')bagBody=body
  parts.push({body,el,width,height})
  panel.append(el)
  const click=()=>{
   restore()
   if(kind==='photo'){add(i);return}
   if(kind==='search')$('query').focus()
   else src.click()
  }
  el.onclick=e=>{if(!e.detail)click()}
  el.onpointerdown=e=>{
   if(drag)return
   e.preventDefault();el.setPointerCapture(e.pointerId)
   drag={body,x:e.clientX,y:e.clientY,v:{x:0,y:0},moved:false,original:{...body.position}}
   Sleeping.set(body,false);Body.setStatic(body,true);el.style.zIndex=20
  }
  el.onpointermove=e=>{
   if(drag?.body!==body)return
   const x=e.clientX,y=e.clientY
   if(!drag.moved&&Math.hypot(x-drag.x,y-drag.y)<5)return
   drag.moved=true
   drag.v={x:Math.max(-16,Math.min(16,x-drag.x)),y:Math.max(-16,Math.min(16,y-drag.y))}
   drag.x=x;drag.y=y
   Body.setPosition(body,{x,y})
   if(kind==='photo')body.isSensor=true
  }
  el.onpointerup=el.onpointercancel=e=>{
   if(drag?.body!==body)return
   let moved=drag.moved,drop=kind==='photo'&&bagBody&&Math.hypot(e.clientX-bagBody.position.x,e.clientY-bagBody.position.y)<82
   Body.setStatic(body,false);body.isSensor=false;el.style.zIndex=''
   Body.setPosition(body,{x:Math.max(width/2,Math.min(w-width/2,body.position.x)),y:Math.max(height/2,Math.min(h-height/2,body.position.y))})
   Body.setVelocity(body,drag.v);drag=null
   if(e.type==='pointerup'&&(!moved||drop))click()
  }
 }
 document.querySelectorAll('#shop button,#imp').forEach(el=>launch(el))
 document.querySelectorAll('article').forEach(a=>{
  launch(a.querySelector('.photo'),'photo',names.indexOf(a.querySelector('h3').textContent)>=0?names.indexOf(a.querySelector('h3').textContent):slang.indexOf(a.querySelector('h3').textContent))
  launch(a.querySelector('h3'),'name')
 })
 launch(document.querySelector('#shop .brand'),'brand')
 launch(document.querySelector('#shop .search'),'search')
 document.body.append(panel);document.body.style.overflow='hidden';$('shop').inert=true;$('buddy').inert=true
 Composite.add(engine.world,[...parts.map(p=>p.body),...[[w/2,h+50,w+200,100],[-50,h/2,100,h+6000],[w+50,h/2,100,h+6000]].map(a=>Bodies.rectangle(...a,{isStatic:true}))])
 function run(now){
  elapsed+=Math.min(48,now-last);last=now
  while(elapsed>=16.66){Engine.update(engine,1000/60);elapsed-=16.66}
  for(let {body:b,el,width,height} of parts){
   if(b.position.y>h+60||b.position.x< -50||b.position.x>w+50){Body.setPosition(b,{x:w*.5,y:0});Body.setVelocity(b,{x:0,y:0})}
   el.style.transform='translate('+(b.position.x-width/2)+'px,'+(b.position.y-height/2)+'px) rotate('+b.angle+'rad)'
  }
  frame=requestAnimationFrame(run)
 }
 run(last)
 physics={stop(){cancelAnimationFrame(frame);panel.remove();Engine.clear(engine);$('shop').inert=false;$('buddy').inert=false;document.body.style.overflow='';document.removeEventListener('keydown',onKey)}}
}
window.onresize=()=>{if(physics)gravity()}
render()
