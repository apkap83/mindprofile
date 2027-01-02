import { decks } from "@/app/assessments/cognitive/puzzles";
import { languages } from "./summary";
import styles from "./page.module.css";

type Row={category:string;stage:string;locale:string;total:number};
const fmt=(n:number)=>n.toLocaleString("en-US");
function audience(rows:Row[]) {
  const events=rows.filter(row=>row.category==="traffic");
  const sum=(prefix:string)=>events.reduce((n,r)=>n+(r.stage.startsWith(prefix)?r.total:0),0);
  function rank(prefix:string) {
    const groups=new Map<string,number>();
    for (const row of events) {
      if (!row.stage.startsWith(prefix)) continue;
      const key=row.stage.slice(prefix.length);
      const label=prefix==="deck-" ? decks[Number(key)] :
        prefix==="page-" ? languages[row.locale as keyof typeof languages] : key;
      groups.set(label,(groups.get(label) ?? 0)+row.total);
    }
    return [...groups].sort((a,b)=>b[1]-a[1]);
  }
  return {sum,rank};
}

export default function Audience({rows,previous}:{rows:Row[];previous?:Row[]}) {
  const {sum,rank}=audience(rows);
  const prior=previous && audience(previous);
  const groups=[
    ["Entry sources","source-"],["Landing sections","entry-"],["Language","page-"],
    ["Viewport","screen-"],["Countries · top 10","country-"],["Puzzle starts by deck","deck-"],
  ];
  return <>
    <h2>Audience & discovery</h2>
    <p>Opt-in views of the homepage, tests, quizzes, guides, science and puzzles. Browser-days count each browser once per UTC day. Returning means it visited on an earlier day. Clearing storage resets that history.</p>
    <div className={styles.metrics}>
      {[[ "Page views","page-" ],["Browser-days","browser-"],["Returning days","browser-return"],["Home views","page-home"]].map(([label,key])=>
        <div key={key}>{label}<strong>{fmt(sum(key))}</strong>{prior && <small>Previous period · {fmt(prior.sum(key))}</small>}</div>)}
    </div>
    <div className={styles.breakdown}>
      {groups.map(([label,prefix])=>{
        const entries=rank(prefix);
        return <section key={label}>
          <h3>{label}</h3>
          {!entries.length && <small>No events yet</small>}
          {entries.slice(0,prefix==="country-"?10:entries.length).map(([name,value])=>
            <div key={name} style={{background:'linear-gradient(90deg,#9ce9d41c '+100*value/entries[0][1]+'%,transparent 0)'}}>
              {name}<b>{fmt(value)}</b>
            </div>)}
        </section>;
      })}
    </div>
    <p className={styles.note}>Entries exclude internal navigation. Direct includes missing referrers. Small screens are under 700px, medium 700–1099px. Country is approximate. Language, screen and country count views. These breakdowns require the latest consent.</p>
    <aside><b>Challenge a friend</b><p>Share panel opens · {fmt(sum("invite-open"))} &nbsp; Shared puzzle views · {fmt(sum("invite-view"))}</p>
      <small>Opening the panel does not confirm that an invitation was sent. Shared links can be reopened.</small></aside>
  </>;
}
