let dialNumber='',dragDial=null,returning=false
const wheel=$('wheel'),letters=['','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ','OPERATOR']
function mobileMode(enabled){
 $('rotary').hidden=!enabled
 $('pinForm').hidden=enabled
 document.body.classList.toggle('dialing',enabled)
 $('pinMode').setAttribute('aria-pressed',!enabled)
 $('phoneMode').setAttribute('aria-pressed',enabled)
 speak(enabled?'Dus digit. Aur haan, ghumana padega!':'PIN right to left, bidu.')
}
function readNumber(){
 const s=dialNumber.padEnd(10,'_')
 $('digits').textContent='('+s.slice(0,3)+') '+s.slice(3,6)+' '+s.slice(6)
 $('slots').innerHTML=[...s].map(v=>v==='_'?'<i>·</i>':'<i class="filled">'+v+'</i>').join('')
 $('call').disabled=s.includes('_')
 $('call').textContent=$('call').disabled?'Dial '+(10-dialNumber.length)+' more digit'+(dialNumber.length===9?'':'s'):'Continue to verification  →'
}
function tick(pitch){
 if(!context)return
 const osc=context.createOscillator(),gain=context.createGain(),t=context.currentTime
 osc.type='triangle';osc.frequency.setValueAtTime(pitch,t);osc.frequency.exponentialRampToValueAtTime(86,t+.034)
 gain.gain.value=.21;gain.gain.exponentialRampToValueAtTime(.001,t+.04)
 osc.connect(gain).connect(context.destination);osc.start(t);osc.stop(t+.045)
}
function rotateDial(deg){
 wheel.style.transform='rotate('+deg+'deg)'
 $('meter').style.background='conic-gradient(from '+(120-deg)+'deg,#ec383d '+deg+'deg,transparent 0)'
 $('tension').textContent=Math.round(deg/330*100)+'%'
}
function angle(e){
 const r=wheel.parentNode.getBoundingClientRect()
 return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI
}
function wind(e,button,n){
 if(returning||dragDial||dialNumber.length>=10)return
 try{context??=new AudioContext();context.resume()}catch{}
 if(e){button.setPointerCapture(e.pointerId);e.preventDefault()}
 dragDial={button,n,limit:30*n+30,prev:e?angle(e):0,a:0,next:0,pointer:e?.pointerId}
 button.classList.add('picked')
 $('dialText').textContent=n%10;$('action').textContent='DIGIT';$('hintDial').textContent='PULL TO STOP'
}
function pull(e){
 const d=dragDial
 if(!d||d.pointer!==e.pointerId||returning)return
 let now=angle(e),delta=(now-d.prev+540)%360-180
 d.prev=now
 if(!d.ready)d.a=Math.min(d.limit,Math.max(0,d.a+delta))
 if(d.a>=d.limit-8){d.a=d.limit;d.ready=true;$('hintDial').textContent='RELEASE'}
 if(Math.floor(d.a/30)!==d.next){d.next=Math.floor(d.a/30);tick(1300)}
 rotateDial(d.a)
}
function release(e){
 const d=dragDial
 if(!d||returning||d.pointer!==e?.pointerId)return
 returning=true
 const valid=d.ready&&e?.type!=='pointercancel'
 if(!valid){$('hintDial').textContent='TOO SHORT';speak('Clockwise, all the way to STOP.')}
 else{$('hintDial').textContent='RETURNING';$('pulses').textContent='0'}
 const start=performance.now(),ms=valid?d.n*100:260
 let pulses=0
 function rewind(t){
  const fraction=Math.min(1,(t-start)/ms)
  rotateDial(d.a*(1-fraction))
  if(valid&&Math.floor(fraction*d.n)>pulses){pulses=Math.floor(fraction*d.n);tick(880);$('pulses').textContent=pulses}
  if(fraction<1)return requestAnimationFrame(rewind)
  if(valid){dialNumber+=d.n%10;readNumber()}
  d.button.classList.remove('picked');dragDial=null;returning=false
  $('dialText').textContent='DIAL';$('action').textContent='ROTARY';$('hintDial').textContent=dialNumber.length===10?'READY':'DRAG TO STOP'
 }
 requestAnimationFrame(rewind)
}
letters.forEach((label,i)=>{
 const button=document.createElement('button'),n=i+1,a=(-30*n)*Math.PI/180
 button.className='hole';button.setAttribute('aria-label','Dial '+n%10)
 button.innerHTML=(n%10)+'<span>'+label+'</span>'
 button.style.left=50+35*Math.cos(a)+'%';button.style.top=50+35*Math.sin(a)+'%'
 button.onpointerdown=e=>wind(e,button,n)
 button.onpointermove=pull;button.onpointerup=button.onpointercancel=release
 button.onclick=e=>{
  if(e.detail||returning||dragDial||dialNumber.length===10)return
  wind(null,button,n);dragDial.a=dragDial.limit;dragDial.ready=true;rotateDial(dragDial.a);release()
 }
 wheel.append(button)
})
$('undo').onclick=()=>{if(!dragDial){dialNumber=dialNumber.slice(0,-1);readNumber()}}
$('erase').onclick=()=>{if(!dragDial){dialNumber='';readNumber()}}
$('call').onclick=()=>{if(dialNumber.length===10){dialNumber='';readNumber();verify('Mobile guest')}}
readNumber()
