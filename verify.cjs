// Node 22+. Only the explicit --write option creates files.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const core=fs.readFileSync(path.join(__dirname,'Studio.html'),'utf8').split('<script>')[1].split('/* interface */')[0]
const api=new Function(core+';return {applyPizzaPatch,unpack,readROM,verify,ips,preset,crc,icons,pack,decode,build}')()
function apply(base,p){
 const out=new Uint8Array(0x400000);out.set(base)
 assert.equal(p.subarray(0,5).toString(),'PATCH')
 let i=5
 while(i<p.length-3){
 const addr=p.readUIntBE(i,3),len=p.readUInt16BE(i+3);i+=5
 if(len){out.set(p.subarray(i,i+len),addr);i+=len}
 else{out.fill(p[i+2],addr,addr+p.readUInt16BE(i));i+=3}
 }
 assert.equal(p.subarray(i).toString(),'EOF');return out
}
async function run(){
 const buf=await (await fs.openAsBlob(process.argv[2])).arrayBuffer()
 const r=await api.unpack(buf),{base,orig}=api.readROM(r)
 assert.equal(r.length,3145728)
 for(const [key,rows] of Object.entries(api.icons)){assert.equal(rows.length,16);rows.forEach(row=>assert.equal(row.length,16,key+' '+row))}
 let edits=new Map(api.preset().map((t,j)=>[4144+j,t]))
 const out=api.verify(base,orig,edits),patch=Buffer.from(api.ips(base,out))
 assert.deepEqual(apply(base,patch),out)
 assert.equal(api.applyPizzaPatch(base,patch).edits.size,4);assert.throws(()=>api.applyPizzaPatch(base,patch.slice(1)));let re=api.readROM(out);assert.equal(re.edits.size,4)
 assert.deepEqual(api.build(re.base,new Map()),base)
 let corrupt=out.slice();corrupt[0x300007]^=1;assert.throws(()=>api.readROM(corrupt))
 let all=new Map(orig.map((t,i)=>[i,t.map(c=>15-c)]))
 api.verify(base,orig,all)
 const sum=out.reduce((a,x)=>a+x,0)&65535
 assert.equal(sum,out[0xffde]+256*out[0xffdf]);assert.equal(sum^65535,out[0xffdc]+256*out[0xffdd])
 if(process.argv.includes('--write')){
 fs.writeFileSync('ProtonPizza.ips',patch,{flag:'wx'})
 fs.writeFileSync('ProtonPizza.sfc',out,{flag:'wx'})
 }else assert.deepEqual(fs.readFileSync(path.join(__dirname,'ProtonPizza.ips')),patch)
 console.log('Verified patch, restore, corruption rejection and 6687-block stress test.',{bytes:patch.length,crc:api.crc(out).toString(16),checksum:sum.toString(16)})
}
run().catch(e=>{console.error(e);process.exitCode=1})
