"use client";
import Link from "next/link";
import { navigateToProfile } from "@/lib/components/AdSense";

import { useEffect, useState } from "react";
import { days } from "./questionsOfDay";
import { getQuiz } from "./catalog";

function today() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) % days.length;
}

export default function Daily() {
  const [day, setDay] = useState<number>();
  useEffect(() => {
    const refresh = () => setDay(today());
    refresh();
    const timer = setInterval(refresh, 30000);
    return () => clearInterval(timer);
  }, []);
  return <section className="daily-box">
    <div className="flex flex-wrap justify-between gap-3">
      <p className="kicker">Question of the day</p>
      <Link href="/profile" className="text-purple-200" onNavigate={navigateToProfile}>My profile →</Link>
    </div>
    {day !== undefined ? <Choice key={day} day={day}/> : <p>Loading today’s question…</p>}
  </section>;
}

function Choice({ day }: { day: number }) {
  const [choice, choose] = useState<number>();
  const item = days[day];
  const quiz = getQuiz(item.slug);
  return <>
    <h2>{item.question}</h2>
    <div className="grid gap-3 sm:grid-cols-2">
      {item.choices.map((text, i) => <button key={text} className="profile-btn" aria-pressed={choice === i} onClick={() => choose(i)}>{text}</button>)}
    </div>
    <div aria-live="polite" className="mt-5">
      {choice === undefined ? <small>One quick reflection. Your choice stays on this page.</small> :
        <><p>{item.reflections[choice]}</p><a className="mt-3 inline-block text-purple-200 underline" href={quiz.href}>Explore further · {quiz.title} →</a></>}
    </div>
  </>;
}
