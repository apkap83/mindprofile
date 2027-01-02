"use client";

import { measurePuzzle } from "@/lib/measurement";
import { useRef, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { createSession, directions, results, rounds, type Trial } from "@/lib/cognitive";
import { tasks, title, limits } from "../tasks";
import styles from "../lab.module.css";

function display(value: string, group: number) {
  if (group === 0) return <span className={styles.arrows} role="img" aria-label={value}>
    {value.split(/ +/).map((symbol,i) => symbol === "?" ? <b key={i}>?</b> :
      <ArrowRight key={i} style={{transform: `rotate(${directions.indexOf(symbol)*45 - 90}deg)`}}/>)}
  </span>;
  if (group === 4 && value === "same") return "Identical";
  if (group === 4 && value === "different") return "Different";
  if (group === 4) return value.split(" / ").map((code,i) => <span className="block" key={i}>{code}</span>);
  if (group !== 3) return value;
  return <span className={styles.grid} role="img" aria-label={value.match(/.../g)?.join(", ")}>
    {[...value].map((cell,i) => <i key={i} data-filled={cell === "1"}/>)}
  </span>;
}

export default function Session() {
  const [session,setSession] = useState<Trial[][]>([]);
  const [answers,setAnswers] = useState<string[]>([]);
  const [times,setTimes] = useState<number[]>([]);
  const [picked,setPicked] = useState("");
  const [revealed,setRevealed] = useState(false);
  const started = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const index = answers.length;
  const group = Math.floor(index / rounds);
  const total = tasks.length * rounds;
  const trial = session[group]?.[index % rounds];

  function focusTitle() {
    requestAnimationFrame(() => {
      heading.current?.focus({preventScroll:true});
      heading.current?.scrollIntoView({block:"start"});
    });
  }

  function begin() {
    measurePuzzle("start");
    setSession(createSession());
    setAnswers([]);
    setTimes([]);
    focusTitle();
  }

  function next() {
    if (!picked) return;
    if (index + 1 === total) measurePuzzle("finish");
    setAnswers([...answers,picked]);
    setPicked("");
    setRevealed(false);
    focusTitle();
  }

  if (!session.length) return <main className={styles.lab}>
    <p className="kicker">{title}</p>
    <h1>{tasks[0][0]}</h1>
    <div className={styles.panel}>
      <div className={styles.stimulus}>{display("↑ → ↓ ?", 0)}</div>
      <p>{tasks[0][2]}</p>
      <p>In this example, the next arrow points left.</p>
      <button className="action" onClick={begin}>Begin round one <ArrowRight size={18}/></button>
    </div>
  </main>;

  if (!trial) {
    const scores = results(session,answers);
    const correct = scores.reduce((sum,n) => sum+n,0);
    return <main className={styles.lab}>
      <p className="kicker">{title}</p>
      <h1 ref={heading} tabIndex={-1}>Your session</h1>
      <div className={styles.summary}>
        <div className={styles.ring} style={{backgroundImage:`conic-gradient(var(--accent) ${correct/total*100}%, #343546 0)`}}>
          <div><strong>{correct} / {total}</strong>Correct answers</div>
        </div>
        <div>
          {tasks.map(([name],i) => <div className={styles.stat} key={name}>
            <span>{name}</span><b>{scores[i]} / {rounds}</b>
            <meter min={0} max={rounds} value={scores[i]} aria-label={name}/>
          </div>)}
        </div>
      </div>
      <p>{limits}</p>
      <h2>Review your answers</h2>
      {session.map((groupTasks,i) => <details className={styles.review} key={i}>
        <summary>{tasks[i][0]} · {scores[i]} / {rounds}</summary>
        <p>{tasks[i][2]}</p>
        {groupTasks.map((t,j) => {
          const answer = answers[i*rounds+j];
          return <div key={j} className={styles.row}>
            <strong>{answer === t.answer ? "✓ " : "✗ "}{display(t.prompt,i)}
              {t.rule && <small className="block mt-2">{t.rule}</small>}
            </strong>
            <span>Your answer <b>{display(answer,i)}</b></span>
            <span>Correct answer <b>{display(t.answer,i)}</b></span>
            {i === 4 && <small>{(times[j]/1000).toFixed(2)} s</small>}
          </div>;
        })}
      </details>)}
      <button className="action" onClick={begin}>New session <RotateCcw size={18}/></button>
    </main>;
  }

  const memory = group === 1;
  const timed = group === 4;
  const waiting = (memory || timed) && !revealed;
  return <main className={styles.lab}>
    <p className={styles.status}><span>{title}</span><b>{index+1} / {total}</b></p>
    <progress value={index} max={total} aria-label={title}/>
    <h1 ref={heading} tabIndex={-1}>{tasks[group][0]} · {index%rounds+1}/{rounds}</h1>
    <div className={styles.panel}>
      <p>{tasks[group][1]}</p>
      <div className={styles.stimulus} aria-live="polite">
        {memory && revealed ? "•".repeat(trial.prompt.length) : timed && waiting ? "••• / •••" : display(trial.prompt,group)}
      </div>
      {waiting ? <button className="action" onClick={()=>{
        started.current = performance.now();
        setRevealed(true);
      }}>{memory ? "Hide digits" : "Reveal codes"}</button> :
      <div className={styles.options}>
        {trial.choices.map(value => <button key={value} aria-pressed={picked === value} onClick={()=>{
          if (timed) setTimes([...times.slice(0,index%rounds),performance.now()-started.current]);
          setPicked(value);
        }}>{display(value,group)}</button>)}
      </div>}
    </div>
    {!waiting && <div className={styles.forward}>
      <button disabled={!picked} className="action" onClick={next}>
        {index+1 === total ? "See my results" : "Next"} <ArrowRight size={18}/>
      </button>
    </div>}
  </main>;
}
