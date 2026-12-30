const fs=require('fs'),T=require('../dist/three.js'),s=fs.readFileSync('dist/index.html','utf8'),scene=new T.Scene(),batches=[],closeUp=false
eval(s.slice(s.indexOf('const regalia='),s.indexOf('function model(id,a,b,z,k)'))+';globalThis.build=carveGuardian')
let file=fs.readFileSync('dist/visibility.bin'),offset=0
for(let id=0;id<15;id++){
 const {g,counts,limits,field,hairParents}=build(id)
 if(field.attributes.position.count!==file.readUInt32LE(offset))throw Error(id+' occlusion mismatch')
 offset+=4+field.attributes.position.count
 for(const shape of [g,field]){
  if(!shape.index.array.every(v=>v<shape.attributes.position.count))throw Error(id+' out of bounds')
  for(const a of Object.values(shape.attributes))if(!a.array.every(Number.isFinite)) throw Error('NaN')
  const type=shape.attributes.finishData.array
  for(let j=0;j<shape.index.count;j+=3){
    const a=shape.index.array[j],b=shape.index.array[j+1],c=shape.index.array[j+2]
    if(type[3*a+2]!==type[3*b+2]||type[3*b+2]!==type[3*c+2])throw Error(id+' torn surface')
  }
 }
 console.log(id,g.index.count/3,field.index.count/3,hairParents.length)
}
