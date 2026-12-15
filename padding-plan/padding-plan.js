export function paddingPlan({length,width,cartonLength,cartonWidth,padX,padY}){
 const all=[length,width,cartonLength,cartonWidth,padX,padY];
 if(!all.every((v,i)=>Number.isInteger(v)&&v>=(i>3?0:1)&&v<=(i>3?500:2500)))throw new RangeError('Use whole millimetres: 1–2500 for spans and 0–500 for padding.');
 const footprint=[length+padX*2,width+padY*2],remaining=[cartonLength-footprint[0],cartonWidth-footprint[1]];
 return {footprint,remaining,fits:remaining.every(v=>v>=0),maxPerSide:[Math.max(0,Math.floor((cartonLength-length)/2)),Math.max(0,Math.floor((cartonWidth-width)/2))]};
}
const controls=[['length','Item length',180],['width','Item width',108],['cartonLength','Interior length',230],['cartonWidth','Interior width',160],['padX','Pad per length end',15],['padY','Pad per width end',18]];
const initial=Object.fromEntries(controls.map(([key,,value])=>[key,value]));
const blueprint=`<svg viewBox="0 0 690 339" aria-hidden="true"><defs>
<pattern id="blueprint" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h16v16" fill="none" stroke="#5a83ab" stroke-width=".65"/><circle cx="3" cy="4" r=".65" fill="#7595aa"/></pattern>
<pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0l10 10M-5 5l10 10M5 -5l10 10" stroke="#418bad" stroke-width="1.6"/></pattern>
<linearGradient id="sleeve" x2=".3" y2="1"><stop stop-color="#f6eddb"/><stop offset=".47" stop-color="#ecf0e6"/><stop offset=".86" stop-color="#9aabb0"/><stop offset="1" stop-color="#c2c9c5"/></linearGradient></defs>
<path d="M29 14h632l17 17v278l-17 17H29L12 309V31Z" fill="#203f61" stroke="#6086a4"/>
<path d="M40 26h611l16 15v257l-18 17H40l-17-17V43Z" fill="url(#blueprint)" stroke="#9eb2bf"/>
<path d="M65 63h78m-66-9h50m-61 214h62m436-205h67m-44 205h45m-18 8h18" fill="none" stroke="#83a7ba"/>
<g stroke="#a8c3d9" fill="none" opacity=".72"><path d="M345 41v253m-270-126h541" stroke-dasharray="5 8"/><circle cx="345" cy="168" r="126"/><path d="M345 41l-4 9h8zm0 253l4-9h-8z"/></g>
<rect class="box" rx="8" fill="#c0d6dc22" stroke="#d6e1df" stroke-width="2"/><rect class="padding" rx="4" fill="url(#hatch)" stroke="#91cbda" stroke-width="2"/>
<rect class="item" rx="3" fill="url(#sleeve)" stroke="#fff4d5" stroke-width="2"/><path class="folds" fill="none" stroke="#617e8d" stroke-width="1.3" stroke-dasharray="3 2"/>
<path class="witness" fill="none" stroke="#ffcf8b" stroke-width="1.2"/><text x="39" y="294" fill="#d1e8ed" font-size="11" font-family="monospace">SECTION P · PLAN</text></svg>`;
export class PaddingPlanner extends HTMLElement{
 #root;#values={...initial};
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;color:#173b59}*{box-sizing:border-box}svg{width:100%;height:auto;display:block}rect{transition:x .28s,y .28s,width .28s,height .28s}.padding{transition-delay:.06s}.witness{opacity:.65;transition:opacity .27s .12s}.too-wide .padding{stroke:#ffc992;stroke-dasharray:4 3}.too-wide .witness{opacity:1}fieldset{border:1px solid #a6bbc7;display:flex;flex-wrap:wrap;gap:.55rem;border-radius:.5rem;margin:.6rem 0;padding:.6rem}legend{padding:0 .4rem;font-weight:650}label{display:grid;gap:.2rem;flex:1 1 8rem;max-width:100%}input{font:inherit;min-height:44px;padding:.5rem;border:1px solid #779cb1;color:#1e4464;background:#fffdf6;border-radius:.35rem;max-width:100%}:focus-visible{outline:3px solid #096d9b;outline-offset:2px}.message{font-weight:600}@media(prefers-reduced-motion:reduce){rect,.witness{transition:none}}</style>
  ${blueprint}${[controls.slice(0,4),controls.slice(4)].map((group,i)=>`<fieldset><legend>${i?'Symmetric padding (mm)':'Footprint and interior (mm)'}</legend>${group.map(([key,name])=>`<label>${name}<input class="${key}" type="number" min="${i?0:1}" max="${i?500:2500}" step="1" required></label>`).join('')}</fieldset>`).join('')}<p class="message" aria-live="polite"></p>`;
  this.#root.addEventListener('input',e=>{
   if(!e.target.matches('input'))return;
   const next=Object.fromEntries(controls.map(([key])=>[key,this.#root.querySelector('.'+key).valueAsNumber]));
   try{paddingPlan(next);this.#values=next;this.#render();this.dispatchEvent(new CustomEvent('parcel-padding',{bubbles:true,composed:true,detail:this.result}));}
   catch(error){this.#root.querySelector('.message').textContent=error.message;}
  });
 }
 connectedCallback(){this.#fields();this.#render();}
 get measurements(){return {...this.#values};}
 set measurements(value){const next={...this.#values,...value};paddingPlan(next);this.#values=next;this.#fields();this.#render();}
 get result(){return paddingPlan(this.#values);}
 #fields(){for(const [key] of controls)this.#root.querySelector('.'+key).value=this.#values[key];}
 #render(){
  const v=this.#values,r=this.result,sv=(s)=>this.#root.querySelector(s),maxX=Math.max(v.cartonLength,r.footprint[0]),maxY=Math.max(v.cartonWidth,r.footprint[1]),scale=Math.min(448/maxX,201/maxY);
  for(const [sel,w,h] of [['.box',v.cartonLength,v.cartonWidth],['.padding',...r.footprint],['.item',v.length,v.width]]){
   const shape=sv(sel),width=scale*w,height=scale*h;for(const [k,x] of Object.entries({x:345-width/2,y:168-height/2,width,height}))shape.setAttribute(k,x);
  }
  const w=v.length*scale/2,h=v.width*scale/2;
  sv('.folds').setAttribute('d',`M${345-w/1.3} ${168-h}v${2*h}M${345+w/1.3} ${168-h}v${2*h}M${345-w} ${168-h/1.3}h${2*w}M${345-w} ${168+h/1.3}h${2*w}`);
  const px=r.footprint[0]*scale/2,py=r.footprint[1]*scale/2;
  sv('.witness').setAttribute('d',`M${345-px} ${181+py}v8h${2*px}v-8M${358+px} ${168-py}h8v${2*py}h-8`);
  sv('svg').classList.toggle('too-wide',!r.fits);
  sv('.message').textContent=`${r.footprint.join(' × ')} mm padded footprint · ${r.fits?'Fits':'Does not fit'} · remaining ${r.remaining.join(' / ')} mm. Max. per-side pad if centered: ${r.maxPerSide.join(' / ')} mm.`;
 }
}
if(!customElements.get('parcel-padding-plan'))customElements.define('parcel-padding-plan',PaddingPlanner);
