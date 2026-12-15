const order=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const axis=['length','width','height'];
const label=['L × W × H','L × H × W','W × L × H','W × H × L','H × L × W','H × W × L'];
const mm=n=>Number.isInteger(n)&&n>0&&n<=2500;
export function orientations(item,carton){
 if(![item,carton].every(x=>Array.isArray(x)&&x.length===3&&x.every(mm)))throw new RangeError('Use three whole millimetre measurements from 1 to 2500.');
 return order.map((mapping,index)=>{
  const dimensions=mapping.map(i=>item[i]),clearance=dimensions.map((v,i)=>carton[i]-v);
  return {index,dimensions,clearance,fits:clearance.every(v=>v>=0)};
 });
}
const art=`<svg viewBox="0 0 720 390" aria-hidden="true" class="scene">
<defs><linearGradient id="porcelain" x2="0.18" y2="1"><stop stop-color="#fffdf3"/><stop offset=".54" stop-color="#e4e9ec"/><stop offset="1" stop-color="#7d98a8"/></linearGradient>
<linearGradient id="blue" x2=".7" y2="1"><stop stop-color="#709eb7"/><stop offset=".32" stop-color="#2e6d8b"/><stop offset=".7" stop-color="#284c70"/><stop offset="1" stop-color="#182b47"/></linearGradient>
<linearGradient id="glaze" x2="0" y2="1"><stop stop-color="#b2cad7"/><stop offset=".2" stop-color="#5c8099"/><stop offset=".58" stop-color="#304e75"/><stop offset="1" stop-color="#183452"/></linearGradient>
<pattern id="desk" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 0h20v20" fill="none" stroke="#abc2d1" stroke-width=".7"/></pattern>
<pattern id="clay" width="14" height="9" patternUnits="userSpaceOnUse"><path d="M2 2h5M8 7h4" stroke="#184368" opacity=".2"/></pattern>
<filter id="shadow" x="-30%" width="160%" y="-45%" height="190%"><feGaussianBlur stdDeviation="14"/></filter></defs>
<path d="M36 20H684Q700 20 700 39V355Q700 372 683 372H37Q20 372 20 355V38Q20 20 36 20Z" fill="#e0ebee"/>
<path d="M36 27h648v337H36Z" fill="url(#desk)" stroke="#9db4bd"/>
<g fill="none" stroke="#668aa2" opacity=".7"><path d="M57 73V49h25M638 49h25v24M57 316v27h25M639 343h24v-27"/><path d="M61 99h14m-14 10h8m-8 10h14m-14 10h8m-8 10h14m-14 10h8M644 155h15m-9 10h9m-15 10h15m-9 10h9"/></g>
<path d="M177 278 379 184 587 276 388 370Z" fill="#3d526c" opacity=".22" filter="url(#shadow)"/>
<path d="M128 182 350 98 597 190 378 291Z" fill="#203954" stroke="#22476a" stroke-width="2"/>
<path d="M149 180 350 110 569 193 375 278Z" fill="url(#glaze)" stroke="#adc5d4" stroke-width="2"/>
<path d="M161 182 350 119 553 192 375 266Z" fill="url(#clay)" stroke="#8ab1c7"/>
<g class="lid"><path d="M128 182 350 98 350 26 130 94Z" fill="url(#porcelain)" stroke="#254e6d" stroke-width="2"/>
<path d="M142 103 334 43v46l-192 71Z" fill="url(#clay)" stroke="#6f95aa"/><path d="M151 114l176-58m-176 91 176-63" stroke="#22476a" fill="none" opacity=".6"/>
<path d="M210 111q26-28 51-21t43-19m-92 45q21-23 44-17t39-16" stroke="#306687" fill="none"/><circle cx="263" cy="81" r="6" fill="#c1825b"/>
</g>
<g class="cargo"><path class="cargo-front" fill="url(#blue)" stroke="#203c5a" stroke-width="2"/><path class="cargo-side" fill="url(#glaze)" stroke="#203c5a" stroke-width="2"/><path class="cargo-top" fill="url(#porcelain)" stroke="#285477" stroke-width="2"/><path class="cargo-mark" fill="none" stroke="#2c6284" stroke-width="2" stroke-dasharray="5 3"/></g>
<path d="M128 182 378 283v52L128 231Z" fill="url(#porcelain)" stroke="#315575" stroke-width="2"/>
<path d="M378 283 597 190v51l-219 94Z" fill="url(#blue)" stroke="#23415d" stroke-width="2"/>
<path d="M142 196l221 89v31l-221-92ZM390 286l193-82v29l-193 84Z" fill="url(#clay)" stroke="#9ab8c2"/>
<path d="M238 245l56 23v16l-56-23Z" fill="#214765" stroke="#9db9c4"/><path d="M247 256l38 15" stroke="#f4eee0" stroke-width="2"/>
<g class="glint" opacity=".25"><path d="M130 185l248 100 217-92" fill="none" stroke="#fff9d6" stroke-width="3"/><path d="M637 281v22m-11-11h22m-12-8-6 16m-2-14 15 9" fill="none" stroke="#567b9d"/></g>
<text x="71" y="323" fill="#305979" font-size="11" font-family="monospace">TRAY · ISOMETRIC PROOF</text></svg>`;
const template=`<style>
:host{display:block;color:#1a3c5b}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}
.lid{transform-box:view-box;transform-origin:240px 140px;transition:transform .36s cubic-bezier(.22,.65,.25,1.22)}.cargo{transform-box:view-box;transform-origin:366px 209px;transition:transform .34s .07s cubic-bezier(.18,.6,.27,1.13)}.glint{transition:opacity .23s .19s}.draft .lid{transform:translateY(-7px) rotate(-4deg)}.draft .cargo{transform:translateY(-16px) rotate(2deg)}.locked .glint{opacity:.95}.blocked .cargo{opacity:.64}.blocked .cargo-top{stroke:#a3422c;stroke-dasharray:7 4}
fieldset{border:1px solid #adbfca;border-radius:.6rem;padding:.6rem;display:flex;flex-wrap:wrap;gap:.55rem;margin:.45rem 0}legend{padding:0 .35rem;font-weight:650}label{display:grid;gap:.15rem;flex:1 1 5rem;max-width:100%}input,select,button{font:inherit;color:#193e62;border:1px solid #7599af;background:#fcfaf4;border-radius:.35rem;padding:.5rem;min-height:44px;max-width:100%}button{cursor:pointer}button:disabled{opacity:.55;cursor:default}.controls{display:flex;flex-wrap:wrap;align-items:end;gap:.6rem;margin-top:.7rem}.status{min-height:2.4em;font-weight:600}.error{color:#8a3026}:focus-visible{outline:3px solid #016697;outline-offset:3px}@media(prefers-reduced-motion:reduce){.lid,.cargo,.glint{transition:none}}
</style>${art}${['Item','Carton interior'].map((title,i)=>`<fieldset><legend>${title} (mm)</legend>${axis.map((a,j)=>`<label>${a[0].toUpperCase()+a.slice(1)}<input data-set="${i}" data-axis="${j}" aria-label="${title} ${a}" type="number" min="1" max="2500" step="1" required></label>`).join('')}</fieldset>`).join('')}
<div class="controls"><label>Preview orientation<select>${label.map((name,i)=>`<option value="${i}">${name}</option>`).join('')}</select></label><button type="button" class="commit">Use orientation</button><button type="button" class="cancel">Cancel preview</button></div><p class="status" aria-live="polite"></p><p class="error" role="status"></p>`;
export class CartonFit extends HTMLElement{
 #item=[180,100,150];#carton=[160,195,125];#committed=0;#draft=0;#root;#timer;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=template;
  const q=s=>this.#root.querySelector(s);
  q('select').addEventListener('change',()=>{this.#draft=Number(q('select').value);this.#render();this.#emit('parcel-fit-preview',this.#draft);});
  q('.commit').addEventListener('click',()=>this.#commit());q('.cancel').addEventListener('click',()=>{this.#cancel();q('select').focus();});
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#draft!==this.#committed){e.preventDefault();this.#cancel();}});
  this.#root.addEventListener('input',e=>{
   if(!e.target.matches('input'))return;
   const values=[0,1].map(i=>Array.from(this.#root.querySelectorAll('[data-set="'+i+'"]'),el=>el.valueAsNumber));
   try{orientations(...values);[this.#item,this.#carton]=values;this.#draft=this.#committed;q('.error').textContent='';this.#render();this.#emit('parcel-fit-measurements',this.#committed);}
   catch(error){q('.error').textContent=error.message;q('.commit').disabled=true;}
  });
 }
 connectedCallback(){this.#fields();this.#render();}
 disconnectedCallback(){clearTimeout(this.#timer);this.#root.querySelector('svg').classList.remove('locked');}
 get measurements(){return {item:this.#item.slice(),carton:this.#carton.slice()};}
 set measurements({item,carton}){orientations(item,carton);this.#item=item.slice();this.#carton=carton.slice();this.#draft=this.#committed;this.#fields();this.#render();}
 get selected(){return orientations(this.#item,this.#carton)[this.#committed];}
 get preview(){return orientations(this.#item,this.#carton)[this.#draft];}
 #fields(){this.#root.querySelectorAll('input').forEach(el=>{el.value=[this.#item,this.#carton][el.dataset.set][el.dataset.axis];});this.#root.querySelector('.error').textContent='';}
 #emit(type,index){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:orientations(this.#item,this.#carton)[index]}));}
 #cancel(){if(this.#committed===this.#draft)return;this.#draft=this.#committed;this.#render();this.#emit('parcel-fit-cancel',this.#committed);}
 #commit(){
  const q=s=>this.#root.querySelector(s);
  if(!this.preview.fits||this.#draft===this.#committed||q('.error').textContent)return;
  this.#committed=this.#draft;this.#render();q('svg').classList.add('locked');clearTimeout(this.#timer);this.#timer=setTimeout(()=>q('svg').classList.remove('locked'),520);q('select').focus();this.#emit('parcel-fit-commit',this.#committed);
 }
 #render(){
  const q=s=>this.#root.querySelector(s),v=this.preview,dirty=this.#draft!==this.#committed;
  q('select').value=this.#draft;q('.cancel').disabled=!dirty;q('.commit').disabled=!dirty||!v.fits||!!q('.error').textContent;
  q('svg').classList.toggle('draft',dirty);q('svg').classList.toggle('blocked',!v.fits);
  const [x,y,z]=v.dimensions.map((n,i)=>Math.min(1.18,n/this.#carton[i])),r=[60*x,58*y,81*z],cx=363,cy=211;
  const points=[[cx-r[0]-r[1],cy+r[0]*.3-r[1]*.28-r[2]],[cx+r[0]-r[1],cy-r[0]*.3-r[1]*.28-r[2]],[cx+r[0]+r[1],cy-r[0]*.3+r[1]*.28-r[2]],[cx-r[0]+r[1],cy+r[0]*.3+r[1]*.28-r[2]]];
  const bottom=points.map(([a,b])=>[a,b+r[2]]),p=pts=>'M'+pts.map(pair=>pair.join(' ')).join('L')+'Z';
  q('.cargo-top').setAttribute('d',p(points));q('.cargo-front').setAttribute('d',p([points[0],points[3],bottom[3],bottom[0]]));q('.cargo-side').setAttribute('d',p([points[3],points[2],bottom[2],bottom[3]]));
  q('.cargo-mark').setAttribute('d','M'+points[0].map((v,i)=>.72*v+.28*points[1][i]).join(' ')+'L'+points[3].map((v,i)=>.72*v+.28*points[2][i]).join(' '));
  q('.status').textContent=(dirty?'Preview':'Selected')+': '+label[this.#draft]+' · '+(v.fits?'Fits · clearance ':'Does not fit · signed clearance ')+v.clearance.join(' / ')+' mm (carton L / W / H).';
 }
}
if(!customElements.get('parcel-carton-fit'))customElements.define('parcel-carton-fit',CartonFit);
