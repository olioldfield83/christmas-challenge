const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const source=['questions','engine','game'].map(s=>fs.readFileSync('public/'+s+'.js','utf8')).join('\n');
let saved,handler;
const element={style:{},append(){},animate(){}};
const env=vm.createContext({
 document:{querySelector:()=>element,createElement:()=>({style:{}}),addEventListener:(event,fn)=>handler=fn},
 localStorage:{getItem:()=>saved,setItem:(_,v)=>saved=v}
});
const run=code=>vm.runInContext(code,env);
const click=act=>handler({target:{closest:()=>({dataset:{act}})}});
run(source);
assert.equal(run('questions.flat().length'),900);
assert(run('questions.length===10 && [cats,icons,colours].every(a=>a.length===questions.length)'));
assert(run('new Set(questions.flat().map(q=>q.id)).size===900'));
assert(run('questions.every((pack,c)=>pack.every(q=>Boolean(q.picture)===(c===3)))'));
assert(run('questions.flat().every(q=>q.answers.length===(q.age===0?3:4) && q.answers.every(a=>a.trim()===a && a.length))'));
run('setup();start();g.roll=1');
for(let i=0;i<10;i++){
 run('team().pos='+i);
 assert.deepEqual(Array.from(run('destinations()')),[(i+1)%10,(i+9)%10]);
}
run('g.roll=6');
assert.equal(run('destinations().length'),10);
assert(run('questions.flat().every(q=>q.title && new Set(q.answers).size===(q.age===0?3:4))'));
assert(run('questions.every(pack=>[25,25,40].every((count,age)=>pack.filter(q=>q.age===age).length===count))'));
assert(run('new Set(questions.flat().map(q=>q.picture+q.title)).size===900'));
for(const mode of [2,3,6]) for(const target of [3,4,6]){
 run('setup();draft.mode='+mode+';draft.target='+target+';start()');
 let failed=false;
 for(let n=0;n<100 && run('g.phase')!=='win';n++){
  if(run("g.phase==='board'")){
   if(run('team().won.length===g.target'))click('final');
   else{
    click('roll');
    assert(run('destinations().length>0 && destinations().every(c=>!team().won.includes(c))'));
    click('go:'+run('destinations()[0]'));
   }
  }
  if(!n){
   const original=run('g.q.id');click('swap');assert.notEqual(run('g.q.id'),original);
   const before=saved;click('home');run('g=JSON.parse(localStorage.getItem(key))');click('resume');assert.equal(saved,before);
  }
  assert(run('g.q.age===player().age'));
  const miss=run('!!g.final')&&!failed;
  if(miss&&run('g.final.count')===2)failed=true;
  click('answer:'+run('g.q.options.indexOf(g.q.answers['+(miss?1:0)+'])'));
  click('next');
 }
 assert(failed);assert.equal(run('g.phase'),'win');assert.equal(run('g.final.hits'),3);
 assert.equal(run('new Set(team().won).size'),target);
}
console.log('900 question records and all 9 game combinations passed');
