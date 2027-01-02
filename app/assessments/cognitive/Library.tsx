"use client";

import { ArrowRight, CalendarDays, Check, Flame, Shuffle } from "lucide-react";
import { decks, offset, sizes, total } from "./puzzles";
import { useProgress } from "./useProgress";
import { categories, categoryPath } from "@/app/puzzles/catalog";
import ProgressPanel from "./ProgressPanel";
import styles from "./library.module.css";

const symbols=["?","1  3  6","● + ▲","12∶45","[2│5]","◧ ◨","↗ ↓","□ kg","÷ 7","× ÷","△"];
const play="/assessments/cognitive/start";
export default function Library() {
  const progress=useProgress();
  const {done,last,day,streak,solved,best}=progress;
  const finished=day>=0 && last===day;
  return <section className={styles.library}>
    <div className={styles.banner}>
      <div>
        <p className="kicker"><CalendarDays size={18}/> Daily challenge</p>
        <h2>{finished ? "Today’s puzzle is complete" : "One puzzle a day"}</h2>
        <p>Answer the daily puzzle to keep your streak. A new one arrives at midnight UTC.</p>
        <a className="action" href={categoryPath("daily")}>{finished ? "Play again" : "Play today’s puzzle"} <ArrowRight size={18}/></a>
      </div>
      <div className={styles.streak}><Flame size={30}/><strong>{streak}</strong><span>Day streak</span><small>Best · {best}</small></div>
    </div>
    <ProgressPanel state={progress.snapshot}/>
    <div className={styles.bar}>
      <h2>Puzzle library</h2>
      <a href={play+"?mode=mix"}><Shuffle size={17}/> Surprise me</a>
    </div>
    <p>{done.length} / {total} · Completed in this browser</p>
    <div className={styles.decks}>
      {decks.map((label,i)=>{
        const base=offset(i);
        const count=done.filter(id=>id>=base && id<base+sizes[i]).length;
        const correct=solved.filter(id=>id>=base && id<base+sizes[i]).length;
        return <a key={i} href={categoryPath(categories[i].slug)}>
          <span aria-hidden="true">{symbols[i]}</span>
          <strong>{label}</strong>
          <small>{count} / {sizes[i]} {count===sizes[i]?<Check size={16}/>:<ArrowRight size={16}/>}</small>
          <small>Solved {correct} / {sizes[i]} {correct===sizes[i] && <Check size={16}/>}</small>
          <progress aria-label={label} value={count} max={sizes[i]}/>
        </a>;
      })}
    </div>
    <p>Progress stays in this browser unless you sync it in the puzzle library.</p>
  </section>;
}
