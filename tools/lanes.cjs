let src=require('fs').readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0]
global.document={querySelector:()=>({getContext:()=>({scale(){}})})};global.Image=class{}
eval(src.split('const T=THREE')[0]+`
function screen(){return [0,0]}
const assert=require('node:assert')
assert.equal(new Set(scripts87.map(code=>code.slice(1))).size,120)
const layouts=scripts87.map(code=>code[0])
assert.equal(Object.keys(roads).length,11)
for(let key in roads)assert([10,11].includes(layouts.filter(l=>l===key).length))
for(let w=0;w<24;w++)assert.equal(new Set(layouts.slice(w*5,w*5+5)).size,5)
for(let id=0;id<120;id++){
 launch(id)
 t=opening+1
 assert.equal(n,1)
 const b=field
 assert.equal(opening,layout==="L"?12:layout==='D'?10:0)
 const shot=(u,z)=>machineShot({u,z})
 if(layout==="L"){
   assert.equal(slotAt(-.6),1);assert.equal(slotAt(.6),0);assert.deepEqual(edges,[-1,0,1])
   x=target=-.6;formation(0,true);next=relief=100;foes=[];const old=seal
   for(let j=0;j<160;j++)update(.008)
   assert(seal<old);wave(.9);assert(foes.every(e=>e.u>0))
 }else if(layout==="D"){
   t=opening+1
   assert.equal(slotAt(beltX/3.65),1)
   assert.equal(slotAt(bonusX/3.65),2)
   for(let u=.02;u<=1;u+=.04)assert.equal(slotAt(roadU(u)),0)
   while(cacheIndex===0)hitCache(bonusX/3.65)
   assert.equal(n,2);assert(field.boost>t)
   foes=[];const defender=spawn(.5,.55,2)
   for(let j=0;j<80&&destroyed<3;j++)strike(beltX/3.65)
   assert.equal(destroyed,3)
   assert.equal(b.chain,0);assert.equal(defender.life,defender.max-3)
 }else{
   switch(layout){
    case 'W':
     x=b.chests[0].u;b.chests[0].z=.05;objectiveTick(.01)
     assert.equal(b.chests.length,0);assert.equal(b.chain,1)
     t=b.dropAt;objectiveTick(.01)
     x=b.chests[0].u;b.chests[0].z=.05;objectiveTick(.01)
     t=b.dropAt;objectiveTick(.01)
     assert.equal(b.chests.length,2)
     const prevAmmo=ammo
     x=b.chests.find(q=>q.kind==='guard').u
     shield=3
     for(const q of b.chests)q.z=.05
     objectiveTick(.01);expireBoosts()
     assert.equal(shield,4);assert.equal(b.chests.length,0)
     assert.equal(b.chain,0);assert.equal(ammo,prevAmmo)
     t+=12.1;expireBoosts();assert.equal(shield,3)
     break
    case 'K':
     for(let j=0;j<36;j++)shot(0,.9)
     assert.equal(b.doors[1],0)
     foes=[]
     const protectedLane=spawn(.5,.49,1),otherLane=spawn(.1,.49,1)
     t+=.3;objectiveTick(.01)
     assert(protectedLane.life<=0&&otherLane.life>0)
     for(const lane of [-.7,.7])for(let j=0;j<36;j++)shot(lane,.9)
     assert.equal(b.wave,1)
     if(route===4){
      t=bossTime;boss=spawn(0,.55,2)
      objectiveTick(.01)
      assert.equal(boss.life,boss.max-9)
      boss=null;t=3
     }
     break
    case 'H':
     for(const [j,u] of posts.entries()){
      x=u
      for(let i=0;i<(j===0?266:200);i++){t+=.01;objectiveTick(.01)}
      if(j<2)assert.equal(b.lit[j],1)
     }
     assert(b.lit.every(k=>k<.1));assert.equal(b.chainEnd,0);break
    case 'M':
     for(let i=0;i<620;i++){x=railU(b.cart);objectiveTick(.01)}
     assert.equal(b.travel,1)
     for(let j=0;j<260&&!b.checkpoint;j++){x=railU(b.cart);objectiveTick(.01)}
     x=-sideSwitch(b)
     for(let i=0;i<100;i++)objectiveTick(.01)
     assert.equal(b.cart,1/3);break
    case 'N':{
     foes=[]
     const side=b.shore
     damage(spawn(.5-.3*side,.4,1),1)
     assert.equal(b.bank,0)
     const survivor=spawn(.5+.3*side,.6,2)
     for(let i=0;i<24;i++)damage(spawn(.5+.3*side,.5,1),1)
     assert.equal(b.shore,-side);assert.equal(b.bank,0);assert.equal(survivor.life,survivor.max-3)
     assert.equal(b.ghostEnd,t+6)
     const count=n
     t+=1;objectiveTick(.01)
     assert.equal(survivor.life,survivor.max-9)
     t+=5.1;objectiveTick(.01)
     assert.equal(survivor.life,survivor.max-9)
     assert.equal(n,count)
     break
    }
    case 'T':
     for(let j=0;j<cannonFull;j++)shot(-.8,.13)
     assert.equal(b.charge[0],0);assert.equal(shot(-.8,.13),false)
     const targetDummy=spawn(.5,.59,2)
     t+=2
     for(let j=0;j<cannonFull;j++)shot(.8,.13)
     assert.equal(targetDummy.life,targetDummy.max-32);break
    case 'Q':
     foes=[]
     for(let j=0;j<8;j++)spawn(.25,.58+j*.03,1)
     shot(...prisms[0])
     assert.equal(b.beams.length,0)
     shot(...prisms[0]);assert.equal(b.beams.length,1)
     for(let i=2;i<prismFull-1;i++)shot(...prisms[0])
     foes=[]
     for(let j=0;j<6;j++)spawn(.25,.58+j*.03,1)
     shot(...prisms[0]);assert.equal(foes.filter(f=>f.life<=0).length,4)
     assert.equal(b.heat[0],prismFull)
     for(let j=0;j<prismFull;j++)shot(...prisms[1])
     assert.equal(b.relay,2)
     t+=7.49;objectiveTick(.01)
     const before=soulCharge;shot(...prisms[0]);assert.equal(soulCharge,before)
     t+=.02;objectiveTick(.01);assert.equal(b.heat[0],0);break
    case 'V':
     foes.length=1;damage(foes[0],999);x=-.8;objectiveTick(.01);assert.equal(b.ore,1);forge(1);assert.equal(b.ore,1);forge(-1);assert.equal(b.ore,0)
     b.ore=oreLimit;t+=3;const startAmmo=ammo
     forge(-1);assert.equal(ammo-startAmmo,16);assert.equal(b.ore,0);break
    case 'O':
     for(let j=0;j<22;j++)shot(...orbit(0))
     assert.equal(b.stars,1)
     for(let k=1;k<4;k++)for(let j=0;j<22;j++)shot(...orbit(k))
     assert.equal(b.meteorAt,t)
     for(let j=0;j<4;j++){objectiveTick(.01);t+=.27}
     assert.equal(b.meteorAt,undefined);break
   }
   assert(soulCharge>0)
   while(soulCharge)feedAltar()
   assert(field.energy>0)
   collect(550,0,.5)
   while(soulCharge)feedAltar()
   assert.equal(bond,slot)
 }
 launch(id)
 for(let i=0;i<3;i++){
  t=missionsAt[i];encounters(t-.001)
  assert.equal(eventId,+scripts87[id][i+1])
  assert.equal(state,'run')
 }
}
// Optional plays, including misses and timeouts, on the real combat loop.
function arena(mode){
 launch(layouts.indexOf(mode))
 t=opening+2
 foes=[]
 return field
}
{
 const b=arena('W')
 b.drop=2;b.chests=[];b.dropAt=t
 objectiveTick(.01)
 assert(b.key)
 x=b.key.u;t+=1.4;objectiveTick(.01)
 assert(b.unlocked)
 x=b.chests[0].u
 for(const item of b.chests)item.z=.06
 const ammoBefore=ammo,shieldBefore=shield
 objectiveTick(.01)
 assert(!b.unlocked);assert.equal(ammo,ammoBefore+14);assert.equal(shield,shieldBefore+1)
}
{
 const b=arena('K'),i=b.crown
 for(let j=0;j<36;j++)machineShot({u:posts[i],z:.9})
 assert.equal(b.doors[(i+1)%3],27)
 assert.equal(b.doors[(i+2)%3],27)
}
{
 const b=arena('H')
 shield=1
 for(const u of posts){
  x=u
  for(let j=0;j<300;j++){
   t+=.01;objectiveTick(.01)
   if(b.gusts[posts.indexOf(u)]>t)break
  }
 }
 assert.equal(shield,2)
}
{
 const b=arena('M')
 b.checkpoint=1;b.cart=1/3
 x=sideSwitch(b);objectiveTick(.01)
 assert.equal(b.engine,t+2)
 x=0.83
 for(let i=0;i<100;i++){t+=.01;objectiveTick(.01)}
 assert(b.cart>.47)
}
{
 const b=arena('N')
 b.bank=23;damage(spawn(.5+b.shore*.32,.4,1),1)
 const end=b.ghostEnd
 x=b.spirit.u;t+=2;objectiveTick(.01)
 assert.equal(b.ghostEnd,end+2)
 objectiveTick(.01);assert.equal(b.ghostEnd,end+2)
}
{
 const b=arena('D')
 while(!cacheIndex)hitCache(bonusX/3.65)
 for(let j=0;j<80&&destroyed<3;j++)strike(beltX/3.65)
 const foe=spawn(.5,.55,2)
 assert.equal(b.turret,t+4)
 objectiveTick(.01)
 assert.equal(foe.life,foe.max-2)
 t+=4.2;objectiveTick(.01)
 assert.equal(foe.life,foe.max-2)
}
{
 const b=arena('T')
 for(const sign of [1,-1]){
  t+=2
  if(sign===-1)spawn(.5,.59,2)
  for(let j=0;j<cannonFull;j++)machineShot({u:.8*sign,z:.14})
 }
 assert(foes[0].stone>t+2)
}
{
 const b=arena('Q')
 const inside=spawn(.5,.36,2),outside=spawn(.95,.85,2)
 for(let i=0;i<3;i++)prismCircuit(b,i,i>0)
 assert.equal(inside.life,inside.max-7);assert.equal(outside.life,outside.max)
 assert.equal(b.path.length,1)
}
{
 const b=arena('V')
 t=4*Math.PI/2.65;b.ore=10;forge(-1)
 assert.equal(soulCharge,25)
}
{
 const b=arena('O')
 for(let j=0;j<22;j++){const [u,z]=orbit(0);machineShot({u,z})}
 const [u,z]=orbit(1)
 t+=1;machineShot({u,z})
 assert.equal(b.orbitHits,6)
}

// A melee attacker must survive a hit, reacquire a target and remain killable during recovery.
launch(8)
foes=[];shield=3;t=10
const meleeUnit=spawn(.5,.14,1)
for(let i=0;i<320;i++){
 t+=.01;flash-=.01;melee(meleeUnit,.01)
 assert(meleeUnit.life>0&&meleeUnit.z>0)
}
assert.equal(shield,1)
assert(meleeUnit.recovery>0)
damage(meleeUnit,1)
assert.equal(meleeUnit.life,0)
const beforeCharge=soulCharge
field.ore=10;forge(-1)
assert.equal(soulCharge-beforeCharge,20)
console.log('11 battlegrounds, 120 objectives and event sequences OK')
`)
