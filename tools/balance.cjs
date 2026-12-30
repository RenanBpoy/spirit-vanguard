// node tools/balance.cjs [seed] [reaction in ms] [mode letters] [html file]
// PLAIN=1 isolates rifle damage. DISTRACTED=1 increases aim errors and misses objectives.
// Use the shipped update loop at 120 Hz. Disable visual effects, not combat.
const fs=require('fs')
global.document={querySelector:()=>({getContext:()=>({scale(){}})})};global.Image=class{}
const [run='1',delay='370',modes='',file='dist/index.html']=process.argv.slice(2)
let src=fs.readFileSync(file,'utf8').split('<script>')[1].split('const T=THREE')[0]
 .replace('flash=1.15;until','stats.hits++;flash=1.15;until')
 .replace('team.push(fallen);n--','stats.lost++;team.push(fallen);n--')
 .replace('f.from=f.u','stats.close++;f.from=f.u')
 .replace('if(b.beams.length<20)','stats.rays++;if(b.beams.length<20)')
 .replace('f.life-=power;', 'stats.damage+=Math.min(power,f.life);if(beaming)stats.beamDamage+=Math.min(power,f.life);f.life-=power;')
 .replace('if(machineShot(p))','beaming=layout==="Q";const used=process.env.PLAIN&&specialist()?false:machineShot(p);beaming=false;if(used)')
new Function('run','delay','modes',src+`
function screen(){return [0,0]}
let stats,beaming=false
for(let id=0;id<120;id++){
 if(modes&&!modes.includes(scripts87[id][0]))continue
 let seed=9173*(id+1)+run*617
 Math.random=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 stats={id,mode:scripts87[id][0],hits:0,lost:0,close:0,rays:0,beamDamage:0,damage:0}
 bag=[];previousPet=-1;launch(id)
 let tick=0
 for(let q=0;q<120*160&&state==='run';q++){
  if(q>=tick){
   tick=q+Math.round(delay*.12*(.8+.4*Math.random()))
   let f=foes.find(e=>e.life>0&&!e.impact)
   let b=field,u=f?.u??0
   if(t<opening)u=!walls[0].used?walls[0].u:!walls[1].used?walls[1].u:0
   else{
    if(layout==='V'&&b.ore>=14)forge(b.ore>=18||shield>=2?-1:1)
    if(t<bossTime&&bond<0){
     if(opening)u=beltX/3.65
     if(layout==='D'&&n>=3&&b.boost<=t&&cacheIndex<2)u=bonusX/3.65
     if(layout==='N'&&(!f||f.z>.45))u=b.shore*.4
     if(layout==='W'&&b.chests[0]?.z<.4){
      const prize=b.chests.find(q=>q.kind===(shield<2?'guard':'bolt'))
      u=(prize??b.chests[0]).u
     }
     if(layout==='K')u=posts[b.crown>=0?b.crown:b.doors.findIndex(k=>k>0)]
     if(layout==='H')u=posts[b.lit.findIndex(k=>k<1)]
     if(layout==='M')u=b.lever!==b.checkpoint?sideSwitch(b):b.engine>t?u:b.cartU
     if(layout==='O')u=orbit(b.stars%4)[0]
     if(f&&f.z<.29&&(!process.env.DISTRACTED||Math.random()>.22))u=f.u
    }
    if(b.key&&b.key.z<.32)u=b.key.u
    if(b.spirit&&b.spirit.z<.29)u=b.spirit.u
    if(boss&&(!f||f.z>.29))u=boss.u
    if(layout==='O'&&boss&&boss.life>0&&(!f||f.z>.4)&&b.stars%4===3)u=orbit(3)[0]
    if(!process.env.PLAIN&&(!specialist()||!process.env.DISTRACTED||Math.random()>.16)){
     if(layout==='T')u=t-b.blast[0]>=cannonCooldown?-.8:t-b.blast[1]>=cannonCooldown?.8:u
     if(layout==='Q'){
       const i=prisms.findIndex((p,i)=>!b.lit[i])
       u=prisms[i>=0?i:prisms.findIndex((p,i)=>b.heat[i]<prismFull)]?.[0]??u
     }
    }
   }
   target=clamp(u+(Math.random()-.5)*(process.env.DISTRACTED?.28:.14))
  }
  update(1/120)
  if(n>teamLimit())throw Error('limit '+id)
  if(state==='supply')supply(n<6||route===4?2:1)
 }
 console.log(JSON.stringify({...stats,objectives:layout==="T"?field.rounds:field.lit,state,n,t:Math.round(t),pet:slot,rescue:Math.round(awakened),shield,hunts}))
}
`)(+run,+delay,modes)
