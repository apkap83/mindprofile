"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { quizzes } from "./catalog";
import { factors } from "@/app/assessments/big-five/instrument";
import { facets } from "@/app/assessments/facets";

const activities = [
  { slug: "big-five", title: "Big Five", href: "/assessments/big-five" },
  ...facets.map(f => ({ slug: f.slug, title: f.name, href: "/assessments/" + f.slug })),
  ...quizzes,
];
type Summary = { slug: string; label?: string; scores?: number[] };
type Entry = Summary & { date: number };
const key = (slug: string) => "mindprofile:summary:v1:" + slug;

function read() {
  const list: Entry[] = [];
  for (const { slug } of activities) {
    const raw = localStorage.getItem(key(slug));
    if (!raw) continue;
    try {
      const row = JSON.parse(raw);
      if (row.slug !== slug || !Number.isFinite(row.date)) continue;
      if (quizzes.some(q => q.slug === slug)) {
        if (typeof row.label !== "string") continue;
        list.push({ slug, label: row.label, date: row.date });
      } else if (Array.isArray(row.scores) && row.scores.length === (slug === "big-five" ? 5 : 1)
        && row.scores.every((n: number) => Number.isInteger(n) && n >= 10 && n <= 50)) {
        list.push({ slug, scores: row.scores, date: row.date });
      }
    } catch { /* Leave unreadable entries out of the profile. */ }
  }
  return list.sort((a,b) => b.date - a.date);
}

const related: Record<string, string[]> = {
  "thinker-or-doer": ["self-efficacy", "builder-or-dreamer"],
  "who-are-you-really": ["assertiveness", "thinker-or-doer"],
  "deep-personality": ["big-five", "adventurousness"],
  "how-do-you-handle-stress": ["are-you-emotionally-reactive", "big-five"],
  "are-you-emotionally-reactive": ["how-do-you-handle-stress", "assertiveness"],
  "how-disciplined-are-you": ["self-efficacy", "builder-or-dreamer"],
  "builder-or-dreamer": ["adventurousness", "self-efficacy"],
  "introvert-extrovert-or-ambivert": ["assertiveness", "what-kind-of-friend-are-you"],
  "what-kind-of-friend-are-you": ["assertiveness", "introvert-extrovert-or-ambivert"],
  "assertiveness": ["introvert-extrovert-or-ambivert", "big-five"],
  "self-efficacy": ["how-disciplined-are-you", "big-five"],
  "adventurousness": ["builder-or-dreamer", "big-five"],
};

function NextActivity({ current, saved }: { current?: Summary; saved: Entry[] }) {
  const seen = new Set([...saved.map(r => r.slug), current?.slug]);
  const order = current?.slug === "big-five" && current.scores
    ? ["assertiveness","what-kind-of-friend-are-you","self-efficacy","how-do-you-handle-stress","adventurousness"]
      .map((slug,i) => ({ slug, distance: Math.abs(current.scores![i]-30) }))
      .sort((a,b) => b.distance-a.distance).map(x => x.slug)
    : related[current?.slug ?? ""] ?? [];
  const next = [...order, ...activities.map(a => a.slug)].filter(slug => !seen.has(slug))
    .map(slug => activities.find(a => a.slug === slug))[0];
  return next ? <div className="mt-5 text-sm">
    {order.includes(next.slug) ? "Related to this result" : "Explore next"} · <a className="text-purple-200 underline" href={next.href}>{next.title} →</a>
  </div> : <Link className="text-purple-200 underline" href="/guides">Explore the reading room →</Link>;
}

function Radar({ scores }: { scores: number[] }) {
  const [selected, select] = useState(0);
  function point(i: number, score: number) {
    const angle = 2 * Math.PI * i / 5;
    const r = (score - 10) * 2.5;
    return [125 + r * Math.sin(angle), 125 - r * Math.cos(angle)];
  }
  const polygon = (values: number[]) => values.map((n,i) => point(i,n).join(",")).join(" ");
  return <div className="my-5 grid items-center gap-4 sm:grid-cols-2">
    <svg viewBox="0 0 250 250" className="mx-auto w-full max-w-64" aria-hidden="true">
      {[20,30,40,50].map(n => <polygon key={n} points={polygon(Array(5).fill(n))} fill="none" stroke={n===30 ? "#9183a8" : "#ffffff35"}/>)}
      <polygon points={polygon(scores)} fill="#d8b4fe33" stroke="#d8b4fe" strokeWidth="2"/>
      {scores.map((n,i) => {
        const [x,y] = point(i,n);
        const [a,b] = point(i,56);
        return <g key={i}>
          <line x1="125" y1="125" x2={a} y2={b} stroke={i===selected ? "#ffd992" : "#ffffff30"}/>
          <circle cx={x} cy={y} r={i===selected ? 6 : 3} fill={i===selected ? "#ffd992" : "#e4d7ff"}/>
          <text x={a} y={b+4} textAnchor="middle" fill="#fff" fontSize="12">{i+1}</text>
        </g>;
      })}
    </svg>
    <div className="grid gap-1">
      {factors.map(([name],i) => <button type="button" className="profile-btn" aria-pressed={i===selected} key={name} onClick={() => select(i)}>{i+1}. {name} · {scores[i]}</button>)}
    </div>
    <div className="sm:col-span-2" aria-live="polite">
      <strong>{factors[selected][0]} · {scores[selected]}/50</strong>
      <p>{factors[selected][1]} {factors[selected][2]}</p>
      <small>Centre 10 · middle ring 30 · outer edge 50. Raw scores, not percentiles.</small>
    </div>
  </div>;
}

function Card({ result }: { result: Summary }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState(false);
  function preview() {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return setError(true);
    ctx.fillStyle = "#101623";
    ctx.fillRect(0,0,1080,1350);
    ctx.strokeStyle = "#c7a6fd55";
    ctx.lineWidth = 2;
    for (let i=0;i<18;i++) {
      ctx.beginPath();
      ctx.ellipse(850,160,320,120,i*Math.PI/18,0,Math.PI*2);
      ctx.stroke();
    }
    function line(text: string, y: number, font: string, color = "#faf7ef") {
      ctx!.fillStyle = color;
      ctx!.font = font;
      ctx!.fillText(text,80,y,920);
    }
    line("MindProfile.io",120,"bold 44px Arial","#dabdf7");
    line(activities.find(a => a.slug === result.slug)!.title,490,"68px Georgia");
    if (result.label) line(result.label,720,"84px Georgia","#dabdf7");
    result.scores?.forEach((n,i,arr) => {
      line((arr.length===5 ? factors[i][0] : "My score") + "   " + n + " / 50",610+i*110,"40px Arial");
      ctx.fillStyle = "#41485b";
      ctx.fillRect(80,640+i*110,920,8);
      ctx.fillStyle = "#dabdf7";
      ctx.fillRect(80,640+i*110,920*(n-10)/40,8);
    });
    line(result.label ? "Exploratory quiz · For reflection" : "IPIP · Raw scores from 10 to 50",1240,"32px Arial","#c3cbd9");
    setUrl(canvas.toDataURL("image/png"));
  }
  return url ? <div className="my-4 w-full">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="Preview of the result card" src={url} width="270" height="338" className="mb-3 rounded-xl"/>
    <a className="underline" href={url} download={result.slug+".png"}>Download PNG</a>
    <button className="ml-5" type="button" onClick={() => setUrl("")}>Close preview</button>
  </div> : <button className="profile-btn" type="button" onClick={preview}>{error ? "Preview unavailable" : "Preview share card"}</button>;
}

export function ProfileActions(result: Summary) {
  const [saved, setSaved] = useState<Entry[]>([]);
  const [message, setMessage] = useState("");
  useEffect(() => {
    function refresh() {
      try { setSaved(read()); } catch { setMessage("Browser storage unavailable."); }
    }
    refresh();
  }, []);
  function save() {
    try {
      localStorage.setItem(key(result.slug), JSON.stringify({ ...result, date: Date.now() }));
      setSaved(read());
      setMessage("Summary saved in this browser.");
    } catch { setMessage("Couldn’t save. Check your browser storage settings."); }
  }
  return <div className="my-6 border-t border-white/15 pt-5 text-left">
    {result.scores?.length === 5 && <Radar scores={result.scores}/>}
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="profile-btn" onClick={save}>{saved.some(r => r.slug === result.slug) ? "Replace saved summary" : "Save in this browser"}</button>
      <Card result={result}/>
      <a href="/profile" className="text-purple-200 underline">My profile →</a>
    </div>
    <small>Only the latest summary is kept. Anyone using this browser profile can see it.</small>
    <div role="status">{message}</div>
    <NextActivity current={result} saved={saved}/>
  </div>;
}

export default function Dashboard() {
  const [saved, setSaved] = useState<Entry[]>();
  const [error, setError] = useState("");
  useEffect(() => {
    function refresh() {
      try { setSaved(read()); } catch { setError("Browser storage is unavailable."); }
    }
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);
  function remove(slug: string) {
    try {
      localStorage.removeItem(key(slug));
      setSaved(read());
    } catch { setError("Couldn’t remove this summary."); }
  }
  return <>
    <div role="alert">{error}</div>
    {saved && <>
      <p className="kicker">{saved.length} of {activities.length} saved</p>
      <h1>My <em>profile</em></h1>
      <p>{saved.length ? "Your latest saved summary for each activity appears here." : "Take a quiz or assessment, then choose “Save in this browser” to keep your result here."} Clearing site data removes these summaries. Anyone using this browser profile can see them.</p>
      <NextActivity current={saved[0]} saved={saved}/>
      {saved.map(entry => {
        const activity = activities.find(a => a.slug === entry.slug)!;
        return <article className="daily-box mt-8" key={entry.slug}>
          <small>{new Date(entry.date).toLocaleDateString()}</small>
          <h2>{activity.title}</h2>
          {entry.scores?.length === 5 ? <Radar scores={entry.scores}/> : <p className="intro">{entry.label ?? entry.scores![0]+" / 50 · IPIP raw score"}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <Card key={entry.date} result={entry}/>
            <a href={activity.href}>Take again →</a>
            <button type="button" className="underline" onClick={() => remove(entry.slug)}>Remove</button>
          </div>
        </article>;
      })}
    </>}
  </>;
}
