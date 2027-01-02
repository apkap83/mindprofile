"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Lightbulb, X } from "lucide-react";
import { measurePuzzle } from "@/lib/measurement";
import { dailyId, deckOf, decks, offset, puzzle, sizes, total } from "../puzzles";
import { nextPuzzle, today } from "../progress";
import { record, useProgress } from "../useProgress";
import styles from "../library.module.css";
import lab from "../lab.module.css";

const home="/assessments/cognitive";
type Props = {mode:"daily"|"mix"|"deck";deck:number};

function mix(done:number[],current?:number) {
  const seen=new Set(done);
  const all=Array.from({length:total},(_,i)=>i).filter(i=>i!==current);
  const fresh=all.filter(i=>!seen.has(i));
  const pool=fresh.length?fresh:all;
  return pool[Math.floor(Math.random()*pool.length)];
}

function tile(value:string) {
  return <span className={lab.grid} role="img" aria-label={value.match(/.../g)?.join(", ")}>
    {[...value].map((cell,i)=><i key={i} data-filled={cell==="1"}/>)}
  </span>;
}

export default function Practice(props:Props) {
  const {day,done}=useProgress();
  if (day<0) return <main className={lab.lab}><p>Puzzle library</p></main>;
  return <Round key={props.mode==="daily"?day:props.mode+props.deck} {...props} initialDay={day} initialDone={done}/>;
}

function Round({mode,deck,initialDay,initialDone}: Props & {initialDay:number;initialDone:number[]}) {
  const daily=mode==="daily";
  const day=initialDay;
  const [id,setId]=useState(()=>daily?dailyId(day):mode==="mix"?mix(initialDone):nextPuzzle(deck,initialDone));
  const [answer,setAnswer]=useState("");
  const [hint,setHint]=useState(false);
  const [saved,setSaved]=useState(true);
  const {done,streak,day:currentDay}=useProgress();
  const heading=useRef<HTMLHeadingElement>(null);
  const started=useRef<number>(-1);
  const group=deckOf(id);
  const item=puzzle(id);
  const correct=answer===item.answer;
  const render=(text:string)=>item.tiles?tile(text):text;
  useEffect(()=>{
    function start() {
      if (started.current!==id && document.visibilityState==="visible") {
        if (measurePuzzle(daily?"daily-start":"practice-start")) started.current=id;
      }
    }
    start();
    document.addEventListener("visibilitychange",start);
    window.addEventListener("mp-consent",start);
    return ()=>{
      document.removeEventListener("visibilitychange",start);
      window.removeEventListener("mp-consent",start);
    };
  },[daily,id]);

  function submit(value:string) {
    if (answer) return;
    const counted=started.current===id;
    started.current=id;
    setAnswer(value);
    setSaved(record(id,daily && day===today()?day:undefined));
    if (counted) measurePuzzle(daily?"daily-finish":"practice-finish");
  }
  function advance(next:number) {
    setHint(false);
    setAnswer("");
    setId(next);
    requestAnimationFrame(()=>heading.current?.focus());
  }
  return <main className={lab.lab+" "+styles.play}>
    <div className={styles.bar}>
      <a href={home}><ArrowLeft size={17}/> Puzzle library</a>
      {daily ? <span>Daily challenge</span> : <select aria-label="Puzzle number" value={id} onChange={e=>advance(+e.target.value)}>
        {Array.from({length:sizes[group]},(_,i)=>{
          const n=offset(group)+i;
          return <option key={n} value={n}>{i+1} / {sizes[group]} {done.includes(n)?"✓":""}</option>;
        })}
      </select>}
    </div>
    <h1 ref={heading} tabIndex={-1}>{decks[group]}</h1>
    <div className={lab.panel}>
      {group!==0 && <p>{item.question}</p>}
      <div className={group===0?styles.words:styles.clue}>{render(item.clue)}</div>
      <div className={styles.answers}>
        {item.choices.map(value=><button key={value} aria-disabled={!!answer} onClick={()=>submit(value)}
          data-result={answer && (value===item.answer?"right":value===answer?"wrong":"")}>
          {render(value)}
          {answer && (value===item.answer?<Check size={18}/>:value===answer?<X size={18}/>:null)}
        </button>)}
      </div>
      <div role="status" className={styles.feedback}>
        {!answer && !hint && <button onClick={()=>setHint(true)}><Lightbulb size={17}/> Show hint</button>}
        {!answer && hint && <p>{item.hint}</p>}
        {answer && <>
          <strong>{correct?"Correct!":"Correct answer"} {render(item.answer)}</strong>
          {group!==0 && <p>{item.hint}</p>}
          <div className={group===0?styles.wordsSolution:styles.math}>{item.solution}</div>
          {daily && day===currentDay && <p>{"Day streak"} · {streak}</p>}
          {!saved && <p>Progress is temporary because browser storage is unavailable.</p>}
        </>}
      </div>
    </div>
    <div className={styles.forward}>
      {daily ? answer && <Link className="action" href="/assessments/cognitive/start?mode=mix">Surprise me <ArrowRight size={18}/></Link> :
        <button className={answer?"action":styles.skip} onClick={()=>advance(mode==="mix"?mix(done,id):nextPuzzle(group,done,id))}>
          {answer?"Next puzzle":"Skip puzzle"} <ArrowRight size={18}/>
        </button>}
    </div>
  </main>;
}
