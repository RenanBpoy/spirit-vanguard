let src=require('fs').readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0]
global.document={querySelector:()=>({getContext:()=>({scale(){}})})};global.Image=class{}
eval(src.split('const T=THREE')[0]+`
function screen(){return [0,0]}
const assert=require('node:assert')
for(let id=0;id<120;id++){
 if(!"DL".includes(scripts87[id][0])){launch(id);assert.equal(opening,0);assert(foes.length>0);continue}
 launch(id)
 for(let side of [-1,1]){
  target=walls[side<0?0:1].u
  for(let i=0;i<690;i++)update(.008)
  if(side<0)assert.equal(walls[0].used,true,id+" "+state)
 }
 assert(walls[1].used)
 launch(id)
 const w=walls[1]
 assert(!hitWall({u:.39,z:.3})&&!hitWall({u:w.u,z:.5}))
 t=opening-.001
 for(let i=0;i<32;i++)assert(hitWall({u:w.u,z:.305}))
 assert(!hitWall({u:w.u,z:.305}))
 t=opening;pickups();pickups();assert.equal(ammo,65)
}
console.log('120 openings ok')
`)
