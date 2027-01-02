"use client";

import { useState } from "react";
import { Award, Check, Flame, Layers, Sparkles } from "lucide-react";
import { client } from "@/lib/components/auth-client";
import { points, type Progress } from "./progress";
import { mergeSaved } from "./useProgress";
import { offset, sizes } from "./puzzles";
import styles from "./library.module.css";

export default function ProgressPanel({state}:{state:Progress}) {
  const {data}=client.useSession();
  const user=data?.user;
  const [status,setStatus]=useState("");
  const xp=points(state);
  const mastery=sizes.filter((size,i)=>state.solved.filter(id=>id>=offset(i) && id<offset(i)+size).length===size).length;
  const badges=[
    [Sparkles,"First solve",state.solved.length,1],
    [Flame,"Day streak",state.best,7],
    [Award,"Solved",state.solved.length,100],
    [Layers,"Deck mastery",mastery,1],
  ] as const;

  async function sync() {
    if (!user?.emailVerified) return;
    setStatus("…");
    try {
      const response=await fetch("/api/puzzle-progress",{
        method:"POST",headers:{"Content-Type":"application/json","X-Profile-Owner":user.id},
        body:JSON.stringify(state),redirect:"error",
      });
      if (!response.ok) throw new Error();
      const saved=await response.json();
      if (!Array.isArray(saved.done) || !mergeSaved(JSON.stringify(saved))) throw new Error();
      setStatus("Progress synced");
    } catch { setStatus("Sync failed. Try again."); }
  }

  return <section className={styles.journey}>
    <div className={styles.track}>
      <div>
        <strong>Level {1+Math.floor(xp/150)}</strong><span>{xp} / {xp-xp%150+150} XP</span>
        <progress aria-label="Level" value={xp%150} max={150}/>
        <small>10 XP per new puzzle · 5 XP for the first correct answer</small>
      </div>
      <div>
        <strong>Weekly challenge</strong><span>{Math.min(7,state.weekly.length)} / 7 {state.weekly.length>=7 && <Check size={16}/>}</span>
        <progress aria-label="Weekly challenge" value={Math.min(7,state.weekly.length)} max={7}/>
        <small>Answer seven different puzzles by Monday at 00:00 UTC.</small>
      </div>
    </div>
    <div className={styles.badges}>
      {badges.map(([Icon,name,n,target])=><div key={name} data-earned={n>=target}>
        <Icon size={20}/>{name} {n>=target ? <Check size={17}/> : <small>{n} / {target}</small>}
      </div>)}
    </div>
    <details>
      <summary>Sync progress</summary>
      <p>Sync on each device to merge this browser’s progress with your account. Progress stays visible here after sign-out.</p>
      {user?.emailVerified ? <>
        <button className="action" disabled={status==="…"} onClick={sync}>Sync progress · {user.email}</button>
        <p role="status">{status}</p>
      </> : <a className="action" href="/login">Sign in</a>}
    </details>
  </section>;
}
