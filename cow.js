const crossing=document.createElement('dialog')
crossing.id='crossing'
crossing.setAttribute('aria-labelledby','cowWarning')
crossing.setAttribute('aria-describedby','cowNote')
document.body.append(crossing)
const moo=new Audio('voice/moo.mp3')
moo.preload='auto'
crossing.oncancel=e=>e.preventDefault()
document.addEventListener('keydown',e=>{
 if(!crossing.open)return
 e.stopImmediatePropagation()
 if(!e.ctrlKey&&!e.metaKey&&!e.altKey)e.preventDefault()
},true)
const cowScene=`
<div class="cowNotice"><div class="hazard"></div><h2 id="cowWarning">Cow incoming!</h2><div id="cowNote" aria-live="polite">Please stop shopping.</div></div>
<div class="pasture">
<svg class="dung" viewBox="0 0 160 95" aria-hidden="true">
<defs><radialGradient id="mud" cx=".42" cy=".18" r=".85"><stop stop-color="#a26a36"/><stop offset=".56" stop-color="#714125"/><stop offset="1" stop-color="#381b11"/></radialGradient></defs>
<ellipse cx="79" cy="81" rx="73" ry="10" fill="#170f0a" opacity=".26"/>
<g fill="url(#mud)" stroke="#4b2b18" stroke-width="2">
<path d="M13 74Q1 64 23 59Q26 47 51 48Q117 33 130 53Q155 55 142 67Q166 78 133 82Q105 93 53 85Q14 88 13 74Z"/>
<path d="M30 56Q22 43 50 40C57 20 87 24 106 31Q128 33 120 46Q145 59 110 66Q68 76 30 56Z"/>
<path d="M51 39C48 25 82 28 75 6Q105 13 102 29C129 51 67 55 51 39Z"/>
<ellipse cx="6" cy="81" rx="5" ry="3"/><ellipse cx="153" cy="65" rx="6" ry="4"/></g>
<path d="M45 51l11 3m4-19 12-4M31 68l10 4m45-48 4 4m-8 30 15-2" stroke="#dfa65e" stroke-linecap="round" stroke-width="3" opacity=".58"/>
</svg>
<svg class="bessie" viewBox="0 0 460 290" aria-label="A black and white cow with a gold bell">
<defs>
<linearGradient id="fur" x2=".15" y2="1"><stop stop-color="#fffff4"/><stop offset=".5" stop-color="#f4f1e9"/><stop offset="1" stop-color="#aba399"/></linearGradient>
<linearGradient id="patch" x2=".4" y2="1"><stop stop-color="#454244"/><stop offset=".7" stop-color="#19171b"/><stop offset="1" stop-color="#090810"/></linearGradient>
<radialGradient id="nose" cx=".43" cy=".28" r=".79"><stop stop-color="#ffcab8"/><stop offset="1" stop-color="#c56d62"/></radialGradient>
<g id="limb" stroke="#423736" stroke-width="2" stroke-linejoin="round">
<path fill="url(#fur)" d="M0 0Q-2 30 12 53L9 78 16 117H34L29 77 38 46Q57 18 48 0Z"/>
<path fill="url(#patch)" d="M0 0Q-1 26 12 53L10 67Q18 76 33 61L38 46Q57 18 48 0Z"/>
<path fill="#332d2d" d="M15 113L12 128Q18 133 44 130L35 113Z"/><path d="M29 118l4 12"/></g></defs>
<ellipse cx="216" cy="271" rx="158" ry="10" fill="#100914" opacity=".25"/>
<g stroke="#372e2c" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">
<g opacity=".97" filter="brightness(.72)"><use href="#limb" class="hoof b" x="117" y="131"/><use href="#limb" class="hoof a" x="275" y="133"/></g>
<g class="sway"><path d="M96 80C42 66 72 152 34 186" fill="none" stroke-width="9"/><path fill="#29252b" d="M36 176Q6 184 16 222Q24 203 40 200Q50 183 36 176Z"/></g>
<g fill="url(#nose)"><path d="M101 168Q103 199 124 200L127 214Q136 223 139 199L154 194Q160 216 166 211L167 188Q189 173 173 161Z"/></g>
<use href="#limb" class="hoof a" x="78" y="139"/>
<use href="#limb" class="hoof b" x="241" y="140"/>
<g class="rib">
<path fill="url(#fur)" d="M76 155C66 114 58 51 128 53C181 63 238 48 278 57L326 46L354 121Q320 148 295 174Q277 201 233 187C195 179 170 171 138 184Q86 189 76 155Z"/>
<path fill="url(#patch)" stroke="none" d="M71 108Q67 48 132 54Q144 71 130 93C125 121 158 100 146 133Q127 162 88 171Q69 165 71 108ZM166 57Q205 58 248 55C263 76 215 66 234 107C241 139 204 145 193 121Q171 116 179 89Q158 75 166 57ZM236 187Q254 181 245 163C234 134 267 148 265 122C257 81 298 97 311 71L326 56L353 120Q320 148 296 174Q277 200 236 187Z"/>
<path d="M112 73Q88 78 87 101M176 67Q203 65 218 65" stroke="white" opacity=".23" stroke-width="7" fill="none"/>
<path fill="#bd3434" d="M291 54L306 47Q300 115 341 137L326 148Q285 127 291 54Z"/>
<path fill="#ffcb41" d="M306 141L320 146Q338 154 330 177L299 173Q309 162 306 141Z"/><circle fill="#a96f18" cx="314" cy="177" r="4"/>
<g class="cowHead">
<path fill="#efd192" d="M322 51Q289 52 299 11Q306 35 337 31M382 37Q407 37 411 10Q422 49 391 56"/>
<path fill="#28242a" d="M325 55Q269 19 258 48Q267 83 324 70M387 50Q442 19 452 42Q450 71 390 66"/>
<path fill="#d28b82" d="M305 61Q282 42 267 50Q288 72 305 61ZM407 58Q423 40 442 44Q426 60 407 58Z"/>
<path fill="url(#fur)" d="M308 75Q304 25 355 29Q410 22 403 77Q395 107 391 135Q359 163 328 136Z"/>
<path fill="url(#patch)" stroke="none" d="M309 74Q308 39 332 36Q359 47 347 83L334 108Q311 102 309 74M377 33Q411 39 401 81Q389 107 375 84Q358 57 377 33"/>
${[330,387].map(x=>`<g transform="translate(${x} 76)"><ellipse fill="#fff9ef" rx="13" ry="15"/><ellipse cx="-4" rx="8" ry="11" fill="#32201b"/><circle cx="-6" cy="-2" r="5"/><circle cx="-8" cy="-5" r="3" fill="white" stroke="none"/></g>`).join('')}
<path d="M313 57q10-10 23-8m42-2 19 8" stroke-width="5" fill="none"/>
<path fill="#702c31" class="jaw" d="M333 137Q361 179 389 135Z"/>
<path fill="url(#nose)" d="M317 120Q323 100 358 104Q395 99 401 122Q411 150 365 150Q315 153 317 120Z"/>
<g fill="#753f3a"><ellipse cx="337" cy="124" rx="7" ry="5"/><ellipse cx="382" cy="123" rx="7" ry="5"/></g>
<path stroke="#fff" d="M345 112l21-1" opacity=".65"/>
</g></g></g></svg></div>
<div class="crossTime"></div>`
function cowCrossing(){
 if(crossing.open||step===4||document.hidden)return
 crossing.innerHTML=cowScene
 crossing.showModal()
 laterHooves()
 function laterHooves(){const feet=crossing.querySelectorAll(".hoof");setTimeout(()=>feet.forEach(el=>el.style.animationPlayState="paused"),2000);setTimeout(()=>feet.forEach(el=>el.style.animationPlayState="running"),3540)}
 const later=(ms,fn)=>setTimeout(()=>{if(crossing.open)fn()},ms)
 later(1550,()=>{moo.currentTime=0;moo.play().catch(()=>{});$('cowNote').textContent='Moooooove aside.'})
 later(3100,()=>{$('cowNote').textContent='Special delivery. Right in the middle.';tone(88,.17)})
 later(5050,()=>{$('cowNote').textContent='Cleaning aisle 404…'})
 setTimeout(()=>{crossing.close();crossing.replaceChildren()},5900)
}
