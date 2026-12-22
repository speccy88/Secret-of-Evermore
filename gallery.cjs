// Generate documentation from Studio's actual canvas drawing routines.
// Usage: npm install --no-save @napi-rs/canvas && node gallery.cjs path/to/US.sfc
const fs=require('fs'),assert=require('node:assert/strict')
const {createCanvas}=require('@napi-rs/canvas')
const nodes={},document={getElementById:id=>nodes[id]??={style:{},value:'',add(o){if(!this.value)this.value=o.value},replaceChildren(){},append(){}},createElement:()=>({style:{}})}
class Option{constructor(v){this.value=v}}
for(let [key,w,h] of [['board',320,320],['atlas',432,360],['sign',32,16]])nodes[key]=createCanvas(w,h)
document.getElementById('grid').checked=true
const code=fs.readFileSync('Studio.html','utf8').split('<script>')[1].split('</script>')[0]
const app=new Function('document','Option',code+';return {draw,get,stamp,preset,choose,has:i=>edits.has(i),colors:()=>colors}')(document,Option)
const out=(name,c)=>fs.writeFileSync('gallery/'+name+'.png',c.toBuffer('image/png'))
function surface(w,h){let c=createCanvas(w,h),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#10171d';g.fillRect(0,0,w,h);return g}
function label(g,x,y,s,size=20,col='#f0f7f7'){g.fillStyle=col;g.font='bold '+size+'px Helvetica';g.fillText(s,x,y)}
function set(v){nodes.pal.value=v;nodes.pal.onchange()}
function panel(file){
 let g=surface(1120,620)
 label(g,24,44,'Map tile editor',30);label(g,610,44,nodes.name.textContent,24,'#98e5c9')
 label(g,24,88,'Graphics library     /     '+nodes.page.textContent,18)
 label(g,610,88,'Pixel editor     /     '+nodes.pal.value,18)
 g.drawImage(nodes.atlas,24,110,540,450);g.drawImage(nodes.board,610,110,400,400)
 for(let [i,v] of app.colors().entries()){g.fillStyle='rgb('+v+')';g.fillRect(610+i*25,526,24,34)}
 label(g,24,596,nodes.count.textContent,17);label(g,610,596,'16 × 16     /     4 bits per pixel',17)
 out(file,g.canvas)
}
async function gallery(){
 fs.mkdirSync('gallery',{recursive:true})
 await nodes.file.onchange({target:{files:[await fs.openAsBlob(process.argv[2])]}})
 assert.match(nodes.msg.textContent,/verified/)
 let before=app.preset().map((_,i)=>app.get(i+4144))
 panel('browser')
 nodes.demo.onclick();assert(app.has(4147));nodes.undo.onclick();assert(!app.has(4144));nodes.redo.onclick();assert(app.has(4147))
 nodes.changed.checked=false;app.choose(4145);panel('proton-editor')
 set('Podunk');app.choose(4144);panel('slice-editor')
 set('Index grayscale')
 for(let j of [0,2]){
 let g=surface(864,272)
 for(let i=0;i<2;i++){
 label(g,24+420*i,43,i?'Replacement':'Original',22,'#98e5c9')
 for(let k=0;k<2;k++)app.draw(g,i?app.get(4144+j+k):before[j+k],24+420*i+192*k,62,12)}
 out(j?'shop':'warning',g.canvas)}
 for(let [name,p] of [['neon','Neon concept'],['podunk','Podunk'],['jungle','Jungle'],['sky','Sky']]){
 set(p);let g=surface(1024,254)
 for(let [j,t] of [...app.preset(),app.stamp('Whole pizza'),app.stamp('Energy cell')].entries())app.draw(g,t,24+160*j+16*Math.floor(j/2),65,10)
 label(g,24,40,p+' preview',22,'#98e5c9');out(name,g.canvas)}
 nodes.stamp.value='Whole pizza';nodes.place.onclick();assert.deepEqual(app.get(4144),app.stamp('Whole pizza'));nodes.restore.onclick();assert(!app.has(4144))
 nodes.undo.onclick();assert(app.has(4144))
 console.log('Gallery and UI handler tests passed.')
}
gallery().catch(e=>{console.error(e);process.exitCode=1})
