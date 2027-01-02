import { offset, sizes, total } from "./puzzles";

export const today = () => Math.floor(Date.now()/86400000);
export const monday = (day:number) => day - (day+3)%7;
export type Progress = {
  done:number[]; solved:number[]; last:number; streak:number; best:number;
  week:number; weekly:number[];
};
const unique = (values:number[]) => [...new Set(values)];
const ids = (values:unknown) => Array.isArray(values)
  ? unique(values.filter(id=>Number.isInteger(id) && id>=0 && id<total)) : [];
export const points = (state:Progress) => state.done.length*10 + state.solved.length*5;

export function parseProgress(raw:string|null, now=today()): Progress {
  const week=monday(now);
  const empty={done:[],solved:[],last:-1,streak:0,best:0,week,weekly:[]};
  try {
    const data=JSON.parse(raw ?? "null");
    if (!Array.isArray(data?.done) || !Number.isSafeInteger(data.last) ||
      !Number.isSafeInteger(data.streak) || data.streak<0) return empty;
    const done=new Set(ids(data.done));
    const last=data.last>=0 && data.last<=now ? data.last : -1;
    const streak=Math.min(data.streak,last+1);
    const best=Number.isSafeInteger(data.best) && data.best<=now+1 ? Math.max(streak,data.best) : streak;
    return {
      done:[...done], solved:ids(data.solved).filter(id=>done.has(id)),last,streak,best,week,
      weekly:data.week===week ? ids(data.weekly).filter(id=>done.has(id)) : [],
    };
  } catch { return empty; }
}

export function complete(state:Progress,id:number,day?:number,correct=false,now=today()): Progress {
  const week=monday(now);
  const weekly=unique([...(week===state.week ? state.weekly : []),id]);
  const done=unique([...state.done,id]);
  const solved=correct ? unique([...(state.solved ?? []),id]) : state.solved ?? [];
  const updated={...state,done,solved,week,weekly};
  if (day===undefined || day<=state.last) return updated;
  const streak=state.last===day-1 ? state.streak+1 : 1;
  return {...updated,last:day,streak,best:Math.max(state.best ?? state.streak,streak)};
}

// Merge overlapping or consecutive daily runs without counting the same day twice.
export function mergeProgress(a:Progress,b:Progress):Progress {
  const [early,late]=a.last<=b.last ? [a,b] : [b,a];
  const streak=early.last>=late.last-late.streak
    ? Math.max(late.streak,late.last-early.last+early.streak) : late.streak;
  const week=Math.max(a.week,b.week);
  return {
    done:unique([...a.done,...b.done]), solved:unique([...a.solved,...b.solved]),
    last:late.last,streak,best:Math.max(a.best,b.best,streak),week,
    weekly:unique([...(a.week===week?a.weekly:[]),...(b.week===week?b.weekly:[])]),
  };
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
