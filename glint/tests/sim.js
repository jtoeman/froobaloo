// Plays whole games with no browser, a different day's board each run.
//   node glint/tests/sim.js [mode] [runs]     e.g. node glint/tests/sim.js pro 40
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const root=path.join(__dirname,'..'),tmp=path.join(os.tmpdir(),'glint-sim.html');
execFileSync('python3',['-c',`import sys;sys.path.insert(0,${JSON.stringify(root)});import build;open(${JSON.stringify(tmp)},'w').write(build.build('artifact'))`]);
const [,,MODE='daily',RUNS='20']=process.argv;
const src=fs.readFileSync(tmp,'utf8').split('<script>')[1].split('</script>')[0]
  .replace(/const dayKey=.*$/m,"const dayKey=()=>'2027-'+String(1+(dayN/28|0)).padStart(2,'0')+'-'+String(1+dayN%28).padStart(2,'0');");
const el=()=>({setAttribute(){},style:{},dataset:{},classList:{add(){},remove(){},toggle(){},replace(){},contains(){return false}},appendChild(){},querySelector(){return null},querySelectorAll(){return []},remove(){},addEventListener(){},setPointerCapture(){},insertRow(){}});
const els={};global.document={getElementById:i=>els[i]||(els[i]=el()),createElement:el,body:{insertAdjacentHTML(){},appendChild(){}}};
global.window={};global.localStorage={};global.setTimeout=f=>Promise.resolve().then(f);global.setInterval=()=>0;global.addEventListener=()=>{};global.requestAnimationFrame=()=>0;global.dayN=0;
eval(src+`;(async()=>{const len=[],pts=[];for(let run=0;run<+RUNS;run++){dayN=run;taught=true;start(MODE);let i=0;while(!over&&i<400){const mv=findMove();if(!mv)break;await move(...mv);i++;if(busy||G.flat().some(x=>!x))throw 'bad board'}len.push(i);pts.push(score)}
const mid=a=>a.sort((x,y)=>x-y)[a.length>>1];console.log(MODE,RUNS,'games: median moves',mid(len),'median score',mid(pts),'top',Math.max(...pts))})().catch(e=>{console.error(e);process.exit(1)})`);
