import { riddles } from "./riddles";

export const decks = [
  "What am I?", "Number trails", "Secret symbols", "Clockwork", "Domino chains",
  "Mirror tiles", "Compass walks", "Balance scales", "Odd one out", "Missing signs", "Number pyramids",
];
export const sizes = decks.map((_,i) => i ? 100 : riddles.length);
export const total = sizes.reduce((a,b) => a+b,0);
export const offset = (deck: number) => sizes.slice(0,deck).reduce((a,b) => a+b,0);
export function deckOf(id: number) {
  return sizes.findIndex((size,i) => id < offset(i)+size);
}

export type Puzzle = {
  question: string;
  clue: string;
  hint: string;
  solution: string;
  choices: string[];
  answer: string;
  tiles?: boolean;
};

// A fixed permutation keeps the daily puzzle and answer positions identical across languages.
export const dailyId = (day: number) => (day * 317) % total;
export function puzzle(id: number): Puzzle {
  if (!Number.isInteger(id) || id < 0 || id >= total) throw new RangeError();
  const deck = deckOf(id);
  const i = id - offset(deck);
  const level = Math.floor(i/25);
  const a = i % 10 + 2;
  const b = Math.floor(i/10) + 2;
  let seed = (id+1)*7919;
  function shuffle<T>(list: T[]) {
    for (let k=list.length-1;k>0;k--) {
      seed = seed*16807 % 2147483647;
      const j = seed % (k+1);
      [list[k],list[j]] = [list[j],list[k]];
    }
    return list;
  }
  function make(question:string, clue:string, hint:string, solution:string, value:string|number, alternatives?:string[], tiles=false): Puzzle {
    const answer = String(value);
    const others = alternatives ?? shuffle([-1,1,2,-2,3,-3,5,10].map(n=>Number(value)+n).filter(n=>n>=0).map(String)).slice(0,3);
    return { question, clue, hint, solution, answer, choices:shuffle([answer,...others]), tiles };
  }
  const next = "What comes next?";
  const missing = "Find the missing value.";
  switch (deck) {
    case 0: {
      // Cycle through all answer pools before revisiting one.
      const groups=riddles.length/4;
      const base=(i%groups)*4;
      const [clue,hint,answer] = riddles[base+Math.floor(i/groups)];
      const pool = riddles.slice(base,base+4).map(row=>row[2]);
      return make(decks[0],clue,hint,hint,answer,pool.filter(x=>x!==answer));
    }
    case 1: {
      const terms = [a];
      const rules:string[] = [];
      for(let j=0;j<5;j++) {
        const double = level===2 && j%2===0;
        const change = [b,b+j,b,j%2 ? -b+1 : b+2][level];
        terms.push(double ? terms[j]*2 : terms[j]+change);
        rules.push(double ? "×2" : (change>0?"+":"")+change);
      }
      return make(next,terms.slice(0,5).join(" · ")+" · ?", "Compare consecutive steps.",rules.join(" → "),terms[5]);
    }
    case 2: {
      const x=a+b, y=a, z=b;
      const first = level<2 ? x*2 : x*3;
      const last = level%2 ? "● × ▲ + ■" : "● + ▲ + ■";
      return make(missing,(level<2?"● + ●":"● + ● + ●")+" = "+first+"\n● + ▲ = "+(x+y)+"\n▲ + ■ = "+(y+z)+"\n"+last+" = ?",
        "Find one circle first. Multiply before adding.",
        "● = "+x+"     ▲ = "+y+"     ■ = "+z+"\n"+(level%2 ? x+" × "+y : x+" + "+y)+" + "+z,level%2 ? x*y+z : x+y+z);
    }
    case 3: {
      const time = (m:number) => [Math.floor(m/60),m%60].map(n=>String(n).padStart(2,"0")).join(":");
      const start = (23*60 + i*37)%1440;
      const diff = (level%2 ? -1 : 1)*(a*5+b+(level>=2?120:0));
      const end = (start+diff+1440)%1440;
      const wrap = start+diff<0?" + 1440":start+diff>=1440?" − 1440":"";
      return make(missing,time(start)+(diff<0?" − ":" + ")+Math.abs(diff)+" min = ?",
        "Use a 24-hour clock. An hour has 60 minutes.",
        time(start)+" → "+time(end)+"\n"+start+(diff<0?" − ":" + ")+Math.abs(diff)+wrap+" = "+end+" min",
        time(end),[60,-10,5].map(d=>time((end+d+1440)%1440)));
    }
    case 4: {
      const p=1+Math.floor(i/49), q=level%2 ? -1 : 2;
      const tile=(j:number)=>"["+((i%7+p*j)%7)+"│"+((Math.floor(i/7)+q*j+7)%7)+"]";
      return make(next,[0,1,2,3].map(tile).join(" ")+" ?","Track each half separately. After 6 comes 0.",
        "+"+p+" │ "+(q<0?"−1":"+2")+"\n"+tile(3)+" → "+tile(4),tile(4),[
          tile(4).slice(0,3)+tile(3).slice(3), tile(3).slice(0,3)+tile(4).slice(3),tile(5),
        ]);
    }
    case 5: {
      const cells = (i*149%511+1).toString(2).padStart(9,"0");
      const maps = ["210543876","678345012","036147258","852741630"];
      const labels = ["Swap left and right.", "Swap top and bottom.", "Reflect across the diagonal ↘.", "Reflect across the diagonal ↙."];
      const examples = ["321\n654\n987","789\n456\n123","147\n258\n369","963\n852\n741"];
      const transformed = maps.map(map=>[...map].map(n=>cells[+n]).join(""));
      const answer=transformed[level];
      const others = [...new Set([...transformed,cells,...[0,4,8].map(n=>answer.slice(0,n)+(answer[n]==="1"?"0":"1")+answer.slice(n+1))])].filter(x=>x!==answer);
      return make(labels[level],cells,"Tiles on the mirror line stay in place.","123     "+examples[level].slice(0,3)+"\n456  →  "+examples[level].slice(4,7)+"\n789     "+examples[level].slice(8),answer,others.slice(0,3),true);
    }
    case 6: {
      const dx=a+level, dy=b+level;
      const steps=shuffle(["→ "+dx,"↑ "+dy,"← "+(level+1),"↓ "+(level+1)]);
      if (level>=2) steps.push("← "+b,"↑ "+a);
      const x=a-1-(level>=2?b:0), y=b-1+(level>=2?a:0);
      return make("How many steps back to the start by the shortest route?",steps.join("   ")+"\n↔  ↕",
        "Move only horizontally or vertically. Cancel opposite steps.",
        (x<0?"→ ":"← ")+Math.abs(x)+"   ↓ "+y+"\n"+Math.abs(x)+" + "+y, Math.abs(x)+y);
    }
    case 7: {
      const n=level+2, weight=a+b, extra=b;
      return make("How much does one box weigh?",n+" × □ + "+extra+" kg\n= "+(n*weight+extra)+" kg",
        "Remove the extra weight, then divide equally.","("+(n*weight+extra)+" − "+extra+") ÷ "+n,weight);
    }
    case 8: {
      const factor=b+1;
      const base=a+3*i;
      const values=[base,base+2,base+5].map(k=>String(k*factor));
      const odd=(base+3)*factor+1;
      return make("Which number breaks the rule?", "÷ "+factor, "Three numbers divide evenly.",
        values.join(", ")+"  ÷ "+factor+"  →  "+[base,base+2,base+5].join(", ")+"\n"+odd+" = "+(base+3)+" × "+factor+" + 1",odd,values);
    }
    case 9: {
      const ops=["+","−","×","÷"];
      const op=(i+level)%4;
      const left=(a+2)*b, extra=level*3;
      const target=[left+b,left-b,left*b,left/b][op]+extra;
      const end=(extra?" + "+extra:"")+" = "+target;
      const line="("+left+" ? "+b+")"+end;
      return make("Which sign makes this true?",line,"Work inside the brackets first.",line.replace("?",ops[op]),ops[op],ops.filter((_,k)=>k!==op));
    }
    default: {
      const c=level+3, x=a+b, y=b+c, top=x+y;
      const answer=[top,b,a,c][level];
      const rows=[[top],[x,y],[a,b,c]];
      const target=level===0 ? 0 : [0,1,0,2][level];
      const show=(hide:boolean)=>rows.map((row,j)=>row.map((v,k)=>hide && j===(level?2:0) && k===target ? "?" : v).join("    ")).join("\n");
      return make(missing,show(true),"Each block is the sum of the two below it.",show(false),answer);
    }
  }
}

// Keep shared rounds independent of the clock, saved progress and language.
export function challengeKey(id: number) {
  return "v1-" + (id + 1);
}

export function challengeId(key: unknown) {
  if (typeof key !== "string" || !/^v1-[1-9]\d{0,3}$/.test(key)) return null;
  const id = Number(key.slice(3)) - 1;
  return id < total ? id : null;
}
