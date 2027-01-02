import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { translations } from "./i18n/languages.mjs";
import { require as load } from "tsx/cjs/api";

const base="../app/assessments/cognitive/";
const {puzzle,deckOf,total,dailyId,sizes,offset}=load(base+"puzzles.ts",import.meta.url);
const {complete,nextPuzzle,parseProgress}=load(base+"progress.ts",import.meta.url);
const require=createRequire(import.meta.url);

test("every puzzle has four distinct choices and the daily cycle covers the library",()=>{
  const unique=new Set();
  const daily=new Set();
  for(let id=0;id<total;id++){
    const p=puzzle(id);
    assert.deepEqual(p,puzzle(id));
    assert.equal(p.choices.length,4);
    assert.equal(new Set(p.choices).size,4);
    assert.ok(p.choices.includes(p.answer));
    assert.ok(p.solution && p.hint);
    unique.add([p.question,p.clue,...p.choices.slice().sort()].join("/"));
    daily.add(dailyId(20000+id));
  }
  assert.equal(total,1040);
  assert.equal(unique.size,total);
  assert.equal(daily.size,total);
});

for (const lang of translations) test(lang+" has the same puzzle keys, rules and choice order",()=>{
  const dict=require("./i18n/"+lang+".json");
  const localized=load("../app/(translations)/"+lang+"/assessments/cognitive/puzzles.ts",import.meta.url);
  for(let id=0;id<total;id++){
    const p=puzzle(id), local=localized.puzzle(id);
    assert.equal(local.question,dict[p.question]);
    assert.equal(local.hint,dict[p.hint]);
    assert.equal(local.clue,deckOf(id)===0?dict[p.clue]:p.clue);
    assert.equal(local.answer,deckOf(id)===0?dict[p.answer]:p.answer);
    assert.equal(local.choices.indexOf(local.answer),p.choices.indexOf(p.answer));
    assert.equal(new Set(local.choices).size,4);
  }
});

test("validate generated answers independently of choice order",()=>{
  for(let id=sizes[0];id<total;id++){
    const {clue,answer,choices}=puzzle(id);
    const n=clue.match(/\d+/g).map(Number);
    const [a,b,c,d,e]=n;
    switch(deckOf(id)){
      case 1: {
        const gaps=[b-a,c-b,d-c,e-d];
        const expected=b===2*a && d===2*c && c-b===e-d ? 2*e :
          gaps[0]===gaps[2]?e+gaps[0]:e+gaps[3]+1;
        assert.equal(+answer,expected);break;
      }
      case 2: {
        const x=a/clue.split("\n")[0].match(/●/g).length;
        const y=b-x;
        assert.equal(+answer,(clue.includes("×")?x*y:x+y)+(c-y));break;
      }
      case 3: {
        const [h,m]=answer.split(":").map(Number);
        assert.equal(h*60+m,(a*60+b+(clue.includes("−")?-c:c)+1440)%1440);break;
      }
      case 4: assert.deepEqual(answer.match(/\d/g).map(Number),[0,1].map(j=>(2*n[6+j]-n[4+j]+7)%7));break;
      case 5: {
        const level=Math.floor((id-offset(5))/25);
        [...clue].forEach((value,k)=>{
          const x=k%3,y=Math.floor(k/3);
          assert.equal(answer[[y*3+2-x,(2-y)*3+x,x*3+y,(2-x)*3+2-y][level]],value);
        });break;
      }
      case 6: {
        const sum=dir=>[...clue.matchAll(/([↑←↓→]) (\d+)/g)].reduce((s,[,symbol,v])=>s+(dir===symbol?+v:0),0);
        assert.equal(+answer,Math.abs(sum("↑")-sum("↓"))+Math.abs(sum("←")-sum("→")));break;
      }
      case 7: assert.equal(+answer*a+b,c);break;
      case 8: assert.deepEqual(choices.filter(x=>+x%a),[answer]);break;
      case 9: assert.deepEqual(["+","−","×","÷"].filter((_,j)=>[a+b,a-b,a*b,a/b][j]+(d?c:0)===(d??c)),[answer]);break;
      case 10: {
        const [top,l,r,x,y,z]=clue.replace("?",answer).match(/\d+/g).map(Number);
        assert.deepEqual([top,l,r],[l+r,x+y,y+z]);break;
      }
    }
  }
});

test("progress skips completed items and streaks require consecutive daily plays",()=>{
  const first=complete(parseProgress("{"),0,100);
  assert.deepEqual(complete(first,0,100),first);
  assert.equal(nextPuzzle(0,first.done),1);
  assert.equal(nextPuzzle(0,first.done,39),1);
  assert.equal(complete(first,2).streak,1);
  assert.equal(complete(first,5,101).streak,2);
  assert.equal(complete(first,6,102).streak,1);
  assert.deepEqual(parseProgress(JSON.stringify(first)),first);
});

test("consecutive written riddles use different answer pools",()=>{
  for(let i=1;i<sizes[0];i++){
    const previous=puzzle(i-1).choices;
    assert.ok(puzzle(i).choices.every(choice=>!previous.includes(choice)));
  }
});

test("opted-in puzzle events send only accepted fields and feed dashboard totals",async t=>{
  const {measurePuzzle}=load("./measurement.ts",import.meta.url);
  const {blocked,writeConsent}=load("./components/consent.ts",import.meta.url);
  const {validCount}=load("./counts.ts",import.meta.url);
  const {puzzleActivity}=load("../app/insights/summary.ts",import.meta.url);
  const values=new Map();
  const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  const requests=[];
  globalThis.window={localStorage:storage};
  globalThis.document={documentElement:{lang:"el"}};
  t.after(()=>{delete globalThis.window;delete globalThis.document;});
  t.mock.method(globalThis,"fetch",async (url,options)=>{requests.push({url,options});});
  assert.equal(measurePuzzle("visit"),false);
  writeConsent(storage,{...blocked,counts:true});
  for(const stage of ["visit","play-view","daily-start","daily-finish"]) assert.equal(measurePuzzle(stage),true);
  writeConsent(storage,blocked);
  assert.equal(measurePuzzle("visit"),false);
  assert.equal(requests.length,4);
  const rows=requests.map(({url,options})=>{
    assert.equal(url,"/api/counts");
    assert.equal(options.credentials,"omit");
    assert.equal(options.referrerPolicy,"no-referrer");
    assert.equal(options.headers["X-MP-Counts"],"opt-in");
    const row=JSON.parse(options.body);
    assert.ok(validCount(row));
    assert.equal(row.locale,"el");
    return {...row,total:1};
  });
  const result=puzzleActivity(rows);
  assert.deepEqual([result.visits,result.screens,result.starts,result.finishes],[1,1,1,1]);
});

test("every friend link replays the same puzzle in every language", () => {
  const {challengeKey, challengeId} = load(base+"puzzles.ts",import.meta.url);
  const versions = translations.map(lang => load("../app/(translations)/"+lang+"/assessments/cognitive/puzzles.ts",import.meta.url));
  for (let id=0;id<total;id++) {
    const key = challengeKey(id);
    assert.equal(challengeId(key), id);
    for (const local of versions) assert.equal(local.challengeId(key),id);
  }
  for (const bad of [null,undefined,["v1-1"],"","v1-0","v1-01","v1-1041","v1-1.2","v2-1","v1-1/extra"]) {
    assert.equal(challengeId(bad),null);
  }
  const state={last:21000,streak:3,done:[]};
  const replay=complete(state,dailyId(21001));
  assert.equal(replay.last,state.last);
  assert.equal(replay.streak,state.streak);
});

test("each puzzle deck and daily challenge has a unique localized landing page", () => {
  const {categories}=load("../app/puzzles/catalog.ts",import.meta.url);
  assert.equal(categories.length,sizes.length+1);
  assert.equal(categories.at(-1).slug,"daily");
  const paths=new Set(), titles=new Set(), descriptions=new Set();
  for (const lang of ["", ...translations]) {
    const dir=lang ? "../app/(translations)/"+lang : "../app";
    const local=load(dir+"/puzzles/catalog.ts",import.meta.url);
    for (const [i,{slug,title,intro}] of local.categories.entries()) {
      assert.equal(slug,categories[i].slug);
      assert.equal(local.categoryPath(slug),(lang?"/"+lang:"")+"/puzzles/"+slug);
      paths.add(local.categoryPath(slug));
      titles.add(title);
      descriptions.add(intro);
    }
  }
  for(const set of [paths,titles,descriptions]) assert.equal(set.size,categories.length*(translations.length+1));
});

test("legacy plays retain XP, retries earn the solution bonus only once and weeks roll over on Monday",()=>{
  const {points,monday}=load(base+"progress.ts",import.meta.url);
  const day=monday(21000)+6;
  const legacy=parseProgress(JSON.stringify({done:[0,0,1],streak:3,last:day-1}),day);
  assert.equal(legacy.best,3);
  assert.equal(points(legacy),20);
  const first=complete(legacy,0,day,true,day);
  assert.equal(points(first),25);
  assert.equal(first.best,4);
  assert.deepEqual(complete(first,0,day,true,day),first);
  assert.deepEqual(parseProgress(JSON.stringify(first),day+1).weekly,[]);
  assert.equal(complete(first,2,day+2,false,day+2).best,4);
});

test("sync deduplicates puzzles and joins adjacent streaks across devices",()=>{
  const {mergeProgress,points}=load(base+"progress.ts",import.meta.url);
  const a=complete(parseProgress(null,101),0,100,true,101);
  const b=complete(complete(parseProgress(null,101),0,101,false,101),1,undefined,true,101);
  const merged=mergeProgress(a,b);
  assert.equal(merged.streak,2);
  assert.equal(points(merged),30);
  assert.deepEqual(mergeProgress(merged,b),merged);
  assert.equal(mergeProgress(a,complete(b,2,104,false,104)).streak,1);
});
