import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
globalThis.HTMLElement=class {};
const tags=new Map();
globalThis.customElements={get:n=>tags.get(n),define:(n,c)=>tags.set(n,c)};
const {orientations,paddingPlan,compareWeight}=await import('../porcelain-parcel-ui.js');
const slugs=['carton-fit','padding-plan','dimensional-weight'];
test('isolated routes, manifests and umbrella match',async()=>{
 assert.deepEqual([...tags.keys()],slugs.map(x=>'parcel-'+x));
 for(const s of slugs){
  const load=n=>readFile(s+'/'+n,'utf8');
  assert.match(await load('index.html'),new RegExp('<parcel-'+s+'>'));
  assert.match(await load('index.html'),new RegExp('src="./'+s+'.js"'));
  const p=JSON.parse(await load('package.json'));
  assert.equal(p.exports,'./'+s+'.js');assert.equal(p.dependencies,undefined);
 }
});
test('only one permutation fits the example; every permutation preserves item dimensions',()=>{
 const set=orientations([180,100,150],[160,195,125]);
 assert.equal(set.length,6);assert.equal(new Set(set.map(o=>o.dimensions.join(','))).size,6);
 assert.deepEqual(set.filter(o=>o.fits),[{index:4,dimensions:[150,180,100],clearance:[10,15,25],fits:true}]);
 assert.equal(orientations([7,9,8],[7,9,8])[0].fits,true);
 assert.throws(()=>orientations([0,10,9],[9,10,10]),RangeError);
});
test('padding handles centered odd spans, exact fits and already oversized items',()=>{
 assert.deepEqual(paddingPlan({length:100,width:88,cartonLength:121,cartonWidth:100,padX:10,padY:6}),{footprint:[120,100],remaining:[1,0],fits:true,maxPerSide:[10,6]});
 assert.deepEqual(paddingPlan({length:100,width:88,cartonLength:99,cartonWidth:90,padX:0,padY:2}).remaining,[-1,-2]);
 assert.throws(()=>paddingPlan({length:100,width:88,cartonLength:100,cartonWidth:100,padX:-1,padY:0}),RangeError);
});
test('divisor comparison converts mm³ to cm³, retains precision and identifies equal basis',()=>{
 const r=compareWeight({length:400,width:250,height:200,mass:4,divisorA:5000,divisorB:3333});
 assert.equal(r.volume,20000);assert.equal(r.options[0].limitedBy,'equal');assert.equal(r.options[1].basis,20000/3333);assert.equal(r.options[1].limitedBy,'size');
 assert.equal(compareWeight({length:400,width:250,height:200,mass:9,divisorA:5000,divisorB:3333}).options[1].limitedBy,'mass');
 assert.throws(()=>compareWeight({length:400,width:250,height:200,mass:4,divisorA:0,divisorB:5000}),RangeError);
});
