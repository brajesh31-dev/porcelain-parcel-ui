export function compareWeight({length,width,height,mass,divisorA,divisorB}){
 const dims=[length,width,height];
 if(!dims.every(n=>Number.isInteger(n)&&n>=1&&n<=2500)||!Number.isFinite(mass)||mass<0||mass>1000||![divisorA,divisorB].every(n=>Number.isInteger(n)&&n>=1&&n<=50000))throw new RangeError('Use outer dimensions 1–2500 mm, mass 0–1000 kg, and divisors 1–50000 cm³/kg.');
 const volume=(length*width*height)/1000;
 return {volume,mass,options:[divisorA,divisorB].map(divisor=>{const dimensional=volume/divisor;return {divisor,dimensional,basis:Math.max(dimensional,mass),limitedBy:dimensional===mass?'equal':dimensional>mass?'size':'mass'};})};
}
const fields=[['length','Outer length (mm)',370],['width','Outer width (mm)',280],['height','Outer height (mm)',160],['mass','Actual mass (kg)',2.15],['divisorA','Divisor A (cm³/kg)',5000],['divisorB','Divisor B (cm³/kg)',6000]];
const ledger=`<svg viewBox="0 0 700 290" aria-hidden="true"><defs><linearGradient id="tile" x2=".3" y2="1"><stop stop-color="#fff9e8"/><stop offset=".56" stop-color="#e1dec7"/><stop offset="1" stop-color="#91a8b3"/></linearGradient>
<linearGradient id="roller" x2="0" y2="1"><stop stop-color="#6c90a8"/><stop offset=".28" stop-color="#183c5c"/><stop offset=".67" stop-color="#274b6f"/><stop offset="1" stop-color="#0f233f"/></linearGradient>
<linearGradient id="ink"><stop stop-color="#82abbb"/><stop offset=".8" stop-color="#325d82"/><stop offset="1" stop-color="#132e53"/></linearGradient>
<pattern id="ticks" width="10" height="26" patternUnits="userSpaceOnUse"><path d="M0 5v14M4 17v4" stroke="#9cadb6" stroke-width="1"/></pattern></defs>
<path d="M33 12h634l18 20v226l-17 19H33l-19-17V32Z" fill="#234669" stroke="#64829d"/>
<path d="M47 26h606l17 16v206l-17 15H47l-17-15V43Z" fill="url(#tile)" stroke="#446783"/>
<path d="M53 48h78m-72 13h88m437 174h64m-81-9h75M420 65h220" stroke="#8a9da5" stroke-width="1" fill="none"/>
<text x="55" y="248" fill="#2a4d6e" font-family="monospace" font-size="12">LINE WEIGHT REGISTER</text>
${['A','B'].map((name,i)=>`<g transform="translate(0 ${i*76})"><rect x="95" y="72" width="510" height="57" rx="12" fill="url(#roller)" stroke="#306381"/><rect x="123" y="85" width="451" height="30" rx="4" fill="#fff6df" stroke="#a2afaa"/>
<rect x="128" y="86" width="441" height="26" fill="url(#ticks)"/><rect class="ink ruler${i}" x="129" y="93" width="432" height="13" rx="3" fill="url(#ink)"/>
<path class="mark mark${i}" d="M132 84v31" stroke="#a35537" stroke-width="2"/>
<g class="seal seal${i}"><circle cx="60" cy="101" r="18" fill="#163d65" stroke="#8faeba"/><text x="60" y="106" text-anchor="middle" fill="#fff7de" font-family="monospace" font-size="14">${name}</text></g>
<circle cx="625" cy="101" r="12" fill="url(#roller)" stroke="#3b6176"/><path d="M620 101h10m-5-5v10" stroke="#b4c4c8"/></g>`).join('')}</svg>`;
export class DimensionalWeight extends HTMLElement{
 #root;#values=Object.fromEntries(fields.map(([key,,v])=>[key,v]));
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=`<style>
  :host{display:block;color:#193c5a}*{box-sizing:border-box}svg{display:block;width:100%;height:auto}.ruler0,.ruler1{transform-origin:129px center;transform:scaleX(var(--fill,.5));transition:transform .38s cubic-bezier(.21,.69,.38,1.11)}.ruler1{transition-delay:.09s}.mark{transform:translateX(var(--mass,120px));transition:transform .32s .18s}.seal circle{transition:fill .25s .20s}.size circle{fill:#944c35}fieldset{border:1px solid #a4bcc8;border-radius:.5rem;padding:.6rem;margin:.6rem 0;display:flex;flex-wrap:wrap;gap:.55rem}legend{padding:0 .35rem;font-weight:600}label{display:grid;gap:.2rem;flex:1 1 8rem;max-width:100%}input{font:inherit;border:1px solid #6f95a9;border-radius:.35rem;padding:.55rem;min-height:44px;max-width:100%;background:#fffbf2;color:#183e61}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{text-align:left;padding:.35rem .15rem;border-bottom:1px solid #a7bbc1;overflow-wrap:anywhere}.note{font-size:.9rem}:focus-visible{outline:3px solid #0a6d99;outline-offset:2px}@media(prefers-reduced-motion:reduce){.ruler0,.ruler1,.mark,.seal circle{transition:none}}</style>${ledger}
  <fieldset><legend>Package and comparison divisors</legend>${fields.map(([key,label])=>`<label>${label}<input data-key="${key}" type="number" required step="${key==='mass'?'.01':'1'}" min="${key==='mass'?'0':'1'}" max="${key==='mass'?1000:key.startsWith('divisor')?50000:2500}"></label>`).join('')}</fieldset><p class="status" aria-live="polite"></p><table><thead><tr><th>Option</th><th>Volume weight</th><th>Weight basis</th></tr></thead><tbody></tbody></table><p class="note">Formula comparison only. No shipping rate, rounding rule, surcharge, or carrier eligibility is inferred.</p>`;
  this.#root.addEventListener('input',e=>{
   if(!e.target.matches('input'))return;const next=Object.fromEntries(Array.from(this.#root.querySelectorAll('input'),el=>[el.dataset.key,el.valueAsNumber]));
   try{compareWeight(next);this.#values=next;this.#render();this.dispatchEvent(new CustomEvent('parcel-weight',{bubbles:true,composed:true,detail:this.result}));}
   catch(error){this.#root.querySelector('.status').textContent=error.message;}
  });
 }
 connectedCallback(){this.#fields();this.#render();}
 get inputs(){return {...this.#values};}
 set inputs(value){const next={...this.#values,...value};compareWeight(next);this.#values=next;this.#fields();this.#render();}
 get result(){return compareWeight(this.#values);}
 #fields(){this.#root.querySelectorAll('input').forEach(el=>{el.value=this.#values[el.dataset.key];});}
 #render(){
  const {options,mass,volume}=this.result,s=k=>this.#root.querySelector(k),top=Math.max(1,mass,...options.map(o=>o.dimensional));
  for(const [i,x] of options.entries()){
   s('.ruler'+i).style.setProperty('--fill',String(Math.max(.006,x.dimensional/top)));
   s('.mark'+i).style.setProperty('--mass',(mass/top*430)+'px');
   s('.seal'+i).classList.toggle('size',x.limitedBy==='size');
  }
  s('tbody').innerHTML=options.map((x,i)=>`<tr><th scope="row">${i?'B':'A'}</th><td>${x.dimensional.toFixed(3)} kg</td><td>${x.basis.toFixed(3)} kg · ${x.limitedBy}</td></tr>`).join('');
  const relation=options[0].basis===options[1].basis?'Same weight basis.':`Option ${options[0].basis<options[1].basis?'A':'B'} has the lower weight basis.`;
  s('.status').textContent=`${volume.toLocaleString('en',{maximumFractionDigits:3})} cm³ · ${relation}`;
 }
}
if(!customElements.get('parcel-dimensional-weight'))customElements.define('parcel-dimensional-weight',DimensionalWeight);
