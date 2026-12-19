const pieces=[
`<g transform="rotate(-7 150 116)" fill="#7953df">
<path d="M111 54Q83 25 123 11Q158 -1 183 18Q205 36 186 55" />
<path fill="#412e85" d="M113 29Q142 10 182 33L148 69Z"/>
<path d="M112 40L69 59Q48 73 27 167L59 183L90 121L84 201Q144 213 213 201L207 119L238 182L273 166Q251 76 232 62L184 41L150 60Z"/>
<path fill="#5837b4" d="M86 68L91 125L67 169L49 165Q74 151 86 68M102 140L102 185L203 196L212 201Q144 214 85 201ZM210 90Q226 154 262 169L239 182L207 119" stroke="none"/>
<path d="M28 168l-6 14 28 13 8-13M242 181l7 14 28-13-6-15M86 202v12Q145 225 211 214V202M92 128L88 93M207 127L211 91M108 41Q146 81 187 40"/>
<path fill="none" d="M119 144Q120 161 109 171V186H190V172Q178 161 180 144Z"/>
<path stroke="#fff9de" d="M132 63l-5 21m38-22 4 20M61 91l-15 43M218 66l12 9"/>
<text x="150" y="118" fill="#fff6d4" font-size="25">CAMPUS</text><text x="150" y="134" font-size="11" fill="white">★  404  ★</text></g>`,
`<g transform="rotate(10 148 115)"><path fill="#fff9ea" fill-rule="evenodd" d="M197 67C302 31 288 176 195 168ZM210 90V145C263 135 265 71 210 90Z"/>
<path fill="#fff9ea" d="M61 57Q64 169 80 192Q124 222 195 191Q211 175 213 57Z"/>
<path fill="#e3d3ba" stroke="none" d="M65 78Q81 192 110 194Q163 205 194 185Q191 200 144 202Q90 205 80 187Q72 172 65 78"/>
<ellipse fill="#fff9ea" cx="137" cy="57" rx="76" ry="22"/><ellipse fill="#6f3929" cx="137" cy="60" rx="63" ry="14"/><path stroke="#dfa36a" d="M99 58q8-5 27-5"/>
<g fill="#ed482b" font-size="29"><text x="138" y="118">BUT</text><text x="138" y="146">FIRST,</text><text x="138" y="174">CHAI.</text></g></g>`,
`<g transform="rotate(-12 150 115)"><rect x="83" y="25" width="145" height="191" rx="6" fill="white"/><rect x="77" y="17" width="145" height="191" rx="6" fill="#b7ed59"/>
<path d="M197 18v189" stroke-width="9"/>
${Array.from({length:12},(_,i)=>'<path d="M69 '+(30+i*15)+'h16" stroke-width="6"/>').join('')}
<rect x="98" y="37" width="86" height="54" rx="3" fill="#fffaea"/><text x="141" y="59" font-size="14">PLAN B</text><path d="M109 70h63m-63 9h53" stroke-width="2"/>
<g transform="rotate(22 141 145)"><circle cx="141" cy="145" r="35" fill="#ff97be" stroke="white" stroke-width="9"/><circle cx="141" cy="145" r="34" fill="#ff97be"/><path d="M130 131v10m21-10v10m-27 10q17 23 34 0" fill="none"/></g><path fill="#ffdf34" d="M177 165l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/></g>`,
`<g transform="rotate(8 150 120)"><path d="M110 90Q116 -55 179 66M134 72Q158 -55 194 74" stroke-width="11" fill="none"/><path d="M59 63H234L221 210H76Z" fill="#fff4da"/><path d="M64 80h166M91 92l7 105" opacity=".5"/><text x="151" y="133" font-size="19">EMOTIONAL</text><text x="151" y="157" font-size="23">BAGGAGE</text><text x="151" y="183" font-size="20">★</text></g>`,
`<g fill="#fb5737" transform="rotate(-9 150 110)"><path d="M45 154Q23 46 141 40Q231 41 235 149L154 183Z"/><path d="M49 151Q116 121 189 145Q218 167 271 183Q236 227 121 185Z"/><path d="M141 40Q94 62 96 137M141 40Q201 60 189 145" fill="none"/><ellipse cx="139" cy="40" rx="10" ry="6"/><text x="144" y="115" font-size="41" fill="#fff9e6">404</text></g>`,
`<g transform="rotate(13 150 115)"><path d="M171 32Q237 -1 190 80" stroke-width="10" fill="none"/><rect x="120" y="11" width="60" height="39" rx="6"/><path fill="#69c2ff" d="M121 42H179Q200 57 200 79V201Q200 218 150 218Q100 218 100 201V79Q100 57 121 42Z"/><path d="M112 77V175" stroke="white" stroke-width="7"/><g transform="rotate(-90 155 135)"><text x="155" y="144" font-size="25">TEARS</text></g></g>`
]
const sketches=['M124 55Q97 0 149 19T179 55L226 73 256 157 221 175 198 110 207 202 92 207 93 117 67 177 34 166 75 69Z','M69 65L90 193 196 192 207 63Z M207 83Q277 125 203 150 M132 45q25-22 0-37','M87 32L212 22 216 191 79 206Z M100 29L99 199M124 67L190 61M121 89L171 86','M60 73L233 69 217 200 85 206ZM107 72Q134-44 186 72','M56 146Q77-17 223 111L264 181 126 162Z M56 146L221 111','M128 51V14H170V53L187 72 190 205 110 212 107 69Z']
function art(i){if(!flags[3])return '<img class="product real" alt="'+names[i]+'" src="'+i+'.jpg">';return `<svg viewBox="0 0 300 235" class="product" stroke="#161413" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${flags[3]?'<path fill="none" d="'+sketches[i]+'"/><text x="150" y="133" font-size="21">trust me</text>':pieces[i]}</svg>`}
