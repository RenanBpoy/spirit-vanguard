const src=require('fs').readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0]
global.document={querySelector:()=>({getContext:()=>({scale(){}})})};global.Image=class{}
const old=JSON.stringify({records:{3:{score:123,stars:2,progress:100}},selected:3})
let written
global.localStorage={getItem:k=>k.endsWith('v1')?old:null,setItem:(key,s)=>{written=JSON.parse(s)}}
eval(src.split('const T=THREE')[0]+`
function screen(){return [0,0]}
const assert=require('node:assert/strict')
assert.equal(new Set(itinerary).size,24)
assert.equal(selected,itinerary.indexOf(3)*5+4)
assert.equal(records[selected].score,123)
for(let i=0;i<120;i++){
 launch(i)
 assert.equal(state,'run')
 assert.equal(n,1)
 assert.equal(origin,itinerary[Math.floor(i/5)])
 assert.equal(route,i%5)
 assert.equal(written.selected,i)
 assert.equal(numberOf(i),(1+Math.floor(i/5))+'-'+(1+i%5))
 for(let at of [captainsAt[0],dropsAt[0],captainsAt[1],dropsAt[1]]){
  t=at-.005;update(.008)
  if(captainsAt.includes(at))damage(foes.find(f=>f.captain&&f.life>0),999)
  else{
   assert.equal(state,'supply')
   supply(2)
  }
 }
 assert.equal(hunts,2)
 assert.equal(pierce,route===4)
 foes=[];let lastFoe=spawn(.5,.84,1)
 t=bossTime-.004;update(.008)
 assert.equal(!!boss,route===4)
 assert.equal(state,'run')
 if(boss){assert.equal(boss.region,origin);damage(boss,9999)}
 else damage(lastFoe,100)
 if(specialist()){
  update(.008)
  assert.equal(state,'run')
  assert(field.pending)
  if(layout==='Q'){
   for(const [u,z] of prisms){
    assert(!readyToFinish())
    for(let j=0;j<prismFull;j++)machineShot({u,z})
   }
  }else{
   for(let k=0;k<3;k++){
    t+=cannonCooldown+.1
    assert(!readyToFinish())
    for(const u of [-.8,.8])for(let j=0;j<cannonFull;j++)machineShot({u,z:.14})
   }
  }
  assert(readyToFinish())
 }
 bond=slot;update(.008)
 assert.equal(state,'won')
 assert.equal(records[i].stars,3)
 launch(i);loseTroop(0)
 assert.equal(state,'lost')
 assert.equal(written.records[i].stars,3)
}
assert.equal(Object.keys(written.records).length,120)
console.log('120 stages, 24 bosses, records, v1 migration and replay OK')
`)
