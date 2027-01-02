import { offset, sizes, total } from "./puzzles";

export const today = () => Math.floor(Date.now()/86400000);
export type Progress = { done:number[]; last:number; streak:number };

export function parseProgress(raw:string|null): Progress {
  const empty = {done:[], last:-1, streak:0};
  try {
    const data = JSON.parse(raw ?? "null");
    if (!Array.isArray(data?.done) || !Number.isSafeInteger(data.last) ||
      !Number.isSafeInteger(data.streak) || data.streak<0) return empty;
    return {
      done:[...new Set<number>(data.done.filter((id:number)=>Number.isInteger(id) && id>=0 && id<total))],
      last:data.last, streak:data.streak,
    };
  } catch { return empty; }
}

export function complete(state:Progress,id:number,day?:number): Progress {
  const done=state.done.includes(id) ? state.done : [...state.done,id];
  if (day===undefined || day<=state.last) return {...state,done};
  return { done, last:day, streak:state.last===day-1 ? state.streak+1 : 1 };
}

export function nextPuzzle(deck:number,done:number[],after?:number) {
  const base=offset(deck);
  const size=sizes[deck];
  const start=after===undefined ? 0 : (after-base+1)%size;
  const seen=new Set(done);
  for(let n=0;n<size;n++) {
    const id=base+(start+n)%size;
    if (id!==after && !seen.has(id)) return id;
  }
  return base+start;
}
