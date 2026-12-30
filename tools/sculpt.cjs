// Run from project root after compiling bake.cpp with a C++17 compiler.
// Recreate the packed visibility buffer whenever topology changes.
const fs=require('fs'),dir=fs.existsSync('dist/index.html')?'dist':'game'
const T=require('../'+dir+'/three.js'),s=fs.readFileSync(dir+'/index.html','utf8'),scene=new T.Scene(),batches=[],closeUp=false
eval(s.slice(s.indexOf('const regalia='),s.indexOf('function model(id,a,b,z,k)'))+';globalThis.build=carveGuardian')
for(let id=0;id<15;id++){
 const {g,counts,field,hairParents}=build(id),p=g.attributes.position,ix=new Uint32Array(g.index.array.slice(hairParents.length*3,counts[0]))
 for(const a of Object.values(g.attributes))if(!a.array.every(Number.isFinite))throw Error(id)
 console.error(id,p.count,g.index.count/3)
 for(const a of [new Uint32Array([field.attributes.position.count,ix.length]),field.attributes.position.array,field.attributes.normal.array,ix])process.stdout.write(Buffer.from(a.buffer))
}
