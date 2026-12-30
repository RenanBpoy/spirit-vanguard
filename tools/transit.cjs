let src=require('fs').readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0]
global.document={querySelector:()=>({getContext:()=>({scale(){}})})};global.Image=class{}
eval(src.split('const T=THREE')[0]+`
function screen(){return [0,0]}
let swaps=0
for(let id=0;id<15;id++){
 launch(1);slot=id;t=44;awaken();t+=2

 for(let f=0;f<6000;f++){
  const dt=1/120
  if(f%60===0)target=f<1200?(.015*Math.sin(f)+.01):f<3600?.88*(f%120===0?1:-1):Math.sin(f*5.37)*.88
  if(f===4800)bossTime=t+1.5
  t+=dt;moveFormation(dt)
  let old=petX,side=flank
  escort(dt)
  if(f<1200&&passageLight)throw Error('jitter '+id)
  if(flank!==side){swaps++;if(transitAmount()<1)throw Error('visible blink')}
  if(![stationZ(id),petX,glide,flankLift(id),transitAmount()].every(Number.isFinite))throw Error('NaN')
  if(Math.abs(petX-old)>.08&&transitAmount()<1)throw Error('pop '+id)
  if(groundGuard(id)&&railUp()&&Math.abs(petX)<1.15)throw Error('rail '+id+' '+x+' '+petX)
 }
}
console.log('All 15 passed, swaps: '+swaps)
`)
