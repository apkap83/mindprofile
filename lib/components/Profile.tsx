"use client";
import ResultHistory from "./ResultHistory";
import { readEntry, nextEntry, type Entry } from "@/lib/resultHistory";
import { measurement } from "@/lib/measurement";
import { navigateToProfile, privateNavigation } from "@/lib/components/AdSense";

import { client } from "./auth-client";
import PracticeReport from "@/lib/components/PracticeReport";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { displayLabel } from "./resultLabels";
import { quizzes } from "./catalog";
import { factors } from "@/app/assessments/big-five/instrument";
import { facets } from "@/app/assessments/facets";

const activities = [
  { slug: "big-five", title: "Big Five", href: "/assessments/big-five" },
  ...facets.map(f => ({ slug: f.slug, title: f.name, href: "/assessments/" + f.slug })),
  ...quizzes,
];
type Summary = { slug: string; label?: string; scores?: number[] };

const key = (slug: string) => "mindprofile:summary:v1:" + slug;

function LoginLink({ register, hasResults, className, children }: {
  register?: boolean; hasResults: boolean; className: string; children: string;
}) {
  const href = register
    ? hasResults ? "/login?mode=register&intent=import" : "/login?mode=register"
    : hasResults ? "/login?intent=import" : "/login";
  return <Link className={className} href={href} onNavigate={privateNavigation(href)}>{children}</Link>;
}

function read() {
  const list: Entry[] = [];
  for (const { slug } of activities) {
    const entry = readEntry(localStorage.getItem(key(slug)), slug,
      slug === "big-five" ? 5 : quizzes.some(q => q.slug === slug) ? 0 : 1);
    if (entry) list.push(entry);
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
  "orderliness": ["self-efficacy", "how-disciplined-are-you"],
  "altruism": ["what-kind-of-friend-are-you", "big-five"],
  "assertiveness": ["introvert-extrovert-or-ambivert", "big-five"],
  "self-efficacy": ["how-disciplined-are-you", "big-five"],
  "adventurousness": ["builder-or-dreamer", "big-five"],
};

function NextActivity({ current, saved }: { current?: Summary; saved: Entry[] }) {
  const seen = new Set([...saved.map(r => r.slug), current?.slug]);
  const order = current?.slug === "big-five" && current.scores
    ? ["assertiveness","altruism","orderliness","how-do-you-handle-stress","adventurousness"]
      .map((slug,i) => ({ slug, distance: Math.abs(current.scores![i]-30) }))
      .sort((a,b) => b.distance-a.distance).map(x => x.slug)
    : related[current?.slug ?? ""] ?? [];
  const next = [...order, ...activities.map(a => a.slug)].filter(slug => !seen.has(slug))
    .map(slug => activities.find(a => a.slug === slug))[0];
  return next ? <div className="mt-5 text-sm">
    {order.includes(next.slug) ? "Related to this result" : "Explore next"} · <a className="text-purple-200 underline" href={next.href}>{next.title} →</a>
  </div> : <Link className="text-purple-200 underline" href="/guides">Explore the reading room →</Link>;
}

const traitColors = ["#ffda96", "#88e0cf", "#a6caff", "#d4b0ff", "#ffb5cc"];

function TraitPlot({ scores, selected, preview = false }: { scores: number[]; selected: number; preview?: boolean }) {
  function point(i: number, score: number) {
    const angle = 2 * Math.PI * i / 5;
    const r = (score - 10) * 2.5;
    return [125 + r * Math.sin(angle), 125 - r * Math.cos(angle)];
  }
  const polygon = (values: number[]) => values.map((n,i) => point(i,n).join(",")).join(" ");
  return (
    <svg viewBox={preview ? "20 15 210 202" : "-32 -4 314 252"} className="trait-radar mx-auto w-full max-w-96" aria-hidden="true">
      {[20,30,40,50].map(n => <polygon key={n} points={polygon(Array(5).fill(n))} fill="none" stroke={n===30 ? "#9183a8" : "#ffffff35"}/>)}
      <polygon points={polygon(scores)} fill="#d8b4fe33" stroke="#d8b4fe" strokeWidth="2"/>
      {scores.map((n,i) => {
        const [x,y] = point(i,n);
        const [a,b] = point(i,50);
        const color = traitColors[i];
        return <g key={i}>
          <line x1="125" y1="125" x2={a} y2={b} stroke={i===selected ? color : "#ffffff30"}/>
          <circle cx={x} cy={y} r={i===selected ? 6 : 3} fill={color}/>
          {!preview && <text x={i === 0 ? 125 : i < 3 ? 277 : -27} y={b + (i < 2 || i === 4 ? -12 : 21)}
            textAnchor={i === 0 ? "middle" : i < 3 ? "end" : "start"}
            fill={i === selected ? color : "#e4d7ff"} fontSize="12">{factors[i][0]}</text>}
        </g>;
      })}
    </svg>
  );
}

function Radar({ scores }: { scores: number[] }) {
  // Start with the score furthest from the scale midpoint, without ranking people.
  const [selected, select] = useState(() => scores.reduce((best, score, i) =>
    Math.abs(score - 30) > Math.abs(scores[best] - 30) ? i : best, 0));
  return <div className="my-5 grid items-center gap-4 sm:grid-cols-2">
    <TraitPlot scores={scores} selected={selected}/>
    <div className="score-list" role="group" aria-label="Select a trait to explore">
      {factors.map(([name], i) => (
        <button type="button" aria-pressed={i === selected} key={name} onClick={() => select(i)}>
          <span>{name}</span>
          <b>{scores[i]}<small>/50</small></b>
          <span className="score-track" aria-hidden="true">
            <span style={{ width: ((scores[i] - 10) / 40 * 100) + "%", background: traitColors[i] }}/>
          </span>
        </button>
      ))}
    </div>
    <div className="trait-reflection sm:col-span-2" aria-live="polite">
      <strong>{factors[selected][0]} · {scores[selected]}/50</strong>
      <p>{factors[selected][1]}</p>
      <blockquote>{factors[selected][2]}</blockquote>
      <small>Centre 10 · middle ring 30 · outer edge 50. Raw scores, not percentiles.</small>
    </div>
  </div>;
}

function Card({ result }: { result: Summary }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState(false);
  const [file, setFile] = useState<File>();
  const [copy, setCopy] = useState<"ready" | "copied" | "manual">("ready");
  const activity = activities.find(a => a.slug === result.slug)!;
  // Only public catalogue paths are eligible. Never copy a profile or checkout URL.
  const testLink = new URL(activity.href, "https://mindprofile.io").href;
  async function copyTest() {
    try {
      await navigator.clipboard.writeText(testLink);
      setCopy("copied");
    } catch { setCopy("manual"); }
  }
  async function shareImage() {
    if (!file) return;
    try {
      await navigator.share({ files: [file] });
    } catch (reason) {
      if (!(reason instanceof DOMException && reason.name === "AbortError")) setFile(undefined);
    }
  }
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
    line(activity.title,490,"68px Georgia");
    if (result.label) line(displayLabel(result.label)!,720,"84px Georgia","#dabdf7");
    result.scores?.forEach((n,i,arr) => {
      line((arr.length===5 ? factors[i][0] : "My score") + "   " + n + " / 50",610+i*110,"40px Arial");
      ctx.fillStyle = "#41485b";
      ctx.fillRect(80,640+i*110,920,8);
      ctx.fillStyle = "#dabdf7";
      ctx.fillRect(80,640+i*110,920*(n-10)/40,8);
    });
    line(result.label ? "Exploratory quiz · For reflection" : "IPIP · Raw scores from 10 to 50",1240,"32px Arial","#c3cbd9");
    line(testLink.replace("https://", ""),1300,"27px Arial","#dabdf7");
    setUrl(canvas.toDataURL("image/png"));
    if (typeof navigator.canShare === "function" && typeof navigator.share === "function") canvas.toBlob(blob => {
      if (!blob) return;
      const image = new File([blob], result.slug + ".png", { type:"image/png" });
      if (navigator.canShare({ files:[image] })) setFile(image);
    });
  }
  return url ? <div className="my-4 w-full">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="Preview of the result card" src={url} width="270" height="338" className="mb-3 rounded-xl"/>
    <div className="share-actions">
      {file && <button className="profile-btn" type="button" onClick={shareImage}>Share result image</button>}
      <a href={url} download={result.slug+".png"}>Download PNG</a>
      <button type="button" onClick={copyTest}>Copy test link without scores</button>
      <button type="button" onClick={() => { setUrl(""); setCopy("ready"); setFile(undefined); }}>Close preview</button>
    </div>
    <div role="status">{copy === "copied" && "Link copied"}</div>
    {copy === "manual" && <label>Copy the link below.
      <input className="block w-full" readOnly value={testLink} onFocus={event => event.target.select()}/>
    </label>}
  </div> : <button className="profile-btn" type="button" onClick={preview}>{error ? "Preview unavailable" : "Preview share card"}</button>;
}

async function remote(owner: string, method: "PUT" | "DELETE" | "PATCH", body: {slug: string; scores?: number[]; label?: string; enabled?: boolean; date?: number; saveId?: string}) {
  const response = await fetch("/api/results", {
    method, keepalive: true, headers: { "Content-Type": "application/json", "X-Profile-Owner": owner },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw Error();
}

async function saveSummary(owner: string | undefined, result: Summary, saveId: string | undefined = crypto.randomUUID?.()) {
  const { slug, scores, label } = result;
  const summary = { slug, scores, label, saveId };
  if (owner) return remote(owner, "PUT", summary);
  const previous = readEntry(localStorage.getItem(key(slug)), slug, scores?.length ?? 0);
  localStorage.setItem(key(slug), JSON.stringify(nextEntry(previous, { ...summary, date: Date.now() })));
}

function useResults() {
  const {data, isPending, error: sessionError} = client.useSession();
  const owner = data?.user.id;
  const [snapshot, setSnapshot] = useState<{owner?: string; rows: Entry[]; local: Entry[]}>();
  const [message, notify] = useState("");
  const [busy, setBusy] = useState(false);
  const [version, update] = useState(0);
  useEffect(() => {
    if (isPending || sessionError) return;
    let active = true;
    async function refresh() {
      try {
        let local: Entry[] = [];
        try { local = read(); } catch { if (!owner) throw Error(); }
        let rows = local;
        if (owner) {
          const response = await fetch("/api/results", { cache: "no-store", headers: { "X-Profile-Owner": owner } });
          if (!response.ok) throw Error();
          const results: Entry[] = await response.json();
          rows = results.filter(row => activities.some(activity => activity.slug === row.slug));
        }
        if (active) setSnapshot({owner, rows, local});
      } catch {
        if (active) {
          setSnapshot(undefined);
          notify("Couldn’t load your results. Refresh to try again.");
        }
      }
    }
    refresh();
    function reload(event: StorageEvent | PageTransitionEvent) {
      if ("persisted" in event && !event.persisted) return;
      if ("key" in event && event.key !== null && !event.key.startsWith(key(""))) return;
      update(v => v + 1);
    }
    window.addEventListener("storage", reload);
    window.addEventListener("pageshow", reload);
    return () => {
      active = false;
      window.removeEventListener("storage", reload);
      window.removeEventListener("pageshow", reload);
    };
  }, [owner, isPending, sessionError, version]);

  async function setHistory(entry: Entry, enabled: boolean) {
    setBusy(true);
    notify("");
    try {
      const { slug, date } = entry;
      if (owner) await remote(owner, "PATCH", { slug, date, enabled });
      else {
        const current = readEntry(localStorage.getItem(key(slug)), slug, entry.scores?.length ?? 0);
        if (!current || current.date !== date) throw Error();
        current.history = enabled ? current.history ?? [] : undefined;
        localStorage.setItem(key(slug), JSON.stringify(current));
      }
      notify(enabled ? "History enabled." : "Earlier results deleted. History is off.");
    } catch { notify("Couldn’t confirm the change. Refresh and try again."); }
    finally { update(v => v + 1); setBusy(false); }
  }

  async function change(result: Summary, remove = false, localOnly = false) {
    setBusy(true);
    notify("");
    try {
      if (!remove) await saveSummary(owner, result);
      else if (owner && !localOnly) await remote(owner, "DELETE", { slug: result.slug });
      else localStorage.removeItem(key(result.slug));
      update(v => v + 1);
      notify(remove ? "Summary removed." : owner ? "Saved to your account." : "Saved in this browser.");
    } catch { notify("Couldn’t confirm the change. Refresh and try again."); }
    finally { setBusy(false); }
  }
  const visible = !isPending && !sessionError && snapshot?.owner === owner ? snapshot : undefined;
  return { owner, isPending, sessionError, name: data?.user.name, email: data?.user.email, busy, change, setHistory, saved: visible?.rows, local: visible?.local,
    message: sessionError ? "Unable to check your sign-in. Please refresh." : message };
}

export function ProfileActions({showPractice, ...result}: Summary & { showPractice?: boolean }) {
  // A new report starts a new save. Repainting the chart must not repeat it.
  return <CompletedSummary key={JSON.stringify([result.slug, result.label, result.scores])} result={result} showPractice={showPractice}/>;
}

function CompletedSummary({ result, showPractice }: { result: Summary; showPractice?: boolean }) {
  const { owner, isPending, sessionError, saved } = useResults();
  const [status, setStatus] = useState<"saving" | "save-complete" | "failed">("saving");
  const [attempt, retry] = useState(0);
  const saveId = useRef<string | undefined>(undefined);
  const started = useRef<{ owner?: string; attempt: number } | null>(null);
  const [destination, setDestination] = useState<string | null>();

  useEffect(() => {
    const savedCount = measurement.finish(result.slug === "big-five" ? "big-five" : result.scores ? "short" : "quiz");
    if (isPending || sessionError) return;
    // Bind this completion to one identity, including across tab sign-in changes.
    if (started.current && (started.current.owner !== owner || started.current.attempt === attempt)) return;
    started.current = { owner, attempt };
    function finish(state: "save-complete" | "failed") {
      if (state === "save-complete") savedCount?.();
      setDestination(owner ?? null);
      setStatus(state);
    }
    saveId.current ??= crypto.randomUUID?.();
    saveSummary(owner, result, saveId.current).then(() => finish("save-complete"), () => finish("failed"));
  }, [isPending, sessionError, owner, result, attempt]);

  const changed = destination !== undefined && destination !== (owner ?? null);
  return <div className="my-6 border-t border-white/15 pt-5 text-left">
    {result.scores?.length === 5 && <Radar scores={result.scores}/>}
    <div role="status" className="mb-3 text-sm text-slate-300">
      {sessionError ? "Unable to check your sign-in. Please refresh." :
        isPending ? "Saving…" :
        changed ? "Your sign-in changed. Check your profile." :
        status === "failed" ? <>
          Couldn’t save this result.{" "}
          <button className="underline" type="button" onClick={() => {
            setStatus("saving");
            retry(n => n + 1);
          }}>Retry save</button>
        </> : status === "saving" ? "Saving…" :
        owner ? "Saved to your account." : <>
          Saved in this browser. Anyone using this browser profile can see it.{" "}
          <LoginLink className="underline" hasResults>Sign in to copy it to your account</LoginLink>
        </>}
    </div>
    <div className="flex flex-wrap items-center gap-3">
      <Card result={result}/>
      <Link href="/profile" className="text-purple-200 underline" onNavigate={navigateToProfile}>My profile →</Link>
    </div>
    {showPractice && result.scores && !changed && !sessionError && !isPending && status === "save-complete" &&
      <PracticeReport scores={result.scores} owner={owner}/>}
    <NextActivity current={result} saved={saved ?? []}/>
  </div>;
}

const startingPoints = {
  altruism: "When do I offer help without being asked?",
  orderliness: "How much structure do I like in daily tasks?",
  assertiveness: "When do you speak up in a group?",
  "self-efficacy": "How confident are you about finishing a difficult task?",
  adventurousness: "How do you feel about breaking a familiar routine?",
};

function FirstResult() {
  const [trait, setTrait] = useState(0);
  return <>
    <section className="guest-preview grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="kicker">My profile · Big Five</p>
        <h1>Discover your <em>personality</em></h1>
        <p className="max-w-md text-lg leading-relaxed text-slate-300">Rate 50 statements about everyday life to see your five personality traits mapped on a chart.</p>
        <Link className="action" href="/assessments/big-five/start">Take the free assessment →</Link>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-purple-200">
          <LoginLink className="underline underline-offset-4" hasResults={false}>Sign in to view your results</LoginLink>
          <LoginLink className="underline underline-offset-4" hasResults={false} register>Create account</LoginLink>
        </div>
      </div>
      <figure className="w-full max-w-xl justify-self-center rounded-3xl border border-purple-200/20 bg-linear-to-br from-[#252039] to-[#111d2b] p-4 text-center sm:p-6">
        <figcaption className="text-xs uppercase tracking-widest text-purple-200">Example profile</figcaption>
        <div className="trait-picker" role="group" aria-label="Select a trait to explore">
          <TraitPlot scores={[36, 44, 32, 39, 46]} selected={trait} preview/>
          {factors.map(([name], i) => <button key={name} type="button"
            aria-pressed={i === trait} onClick={() => setTrait(i)}
            style={{ color: traitColors[i] }}>
            <span aria-hidden="true">● </span>{name}
          </button>)}
        </div>
        <div aria-live="polite" className="border-t border-white/15 pt-4">
          <strong style={{ color: traitColors[trait] }}>{factors[trait][0]}</strong>
          <p className="mt-1 min-h-16 text-sm leading-5 text-slate-300">{factors[trait][1]}</p>
        </div>
      </figure>
    </section>
    <ShortTests/>
  </>;
}

function ShortTests() {
  return <section className="mt-10 border-t border-white/15 pt-7">
      <p className="kicker">Shorter tests · 10 statements each</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {facets.map(f => <a key={f.slug} href={"/assessments/" + f.slug}
          className="rounded-xl border border-white/15 bg-white/[.025] p-5 hover:border-purple-200/70 hover:bg-purple-200/5">
          <span className="flex justify-between gap-1 font-medium text-purple-200">{f.name}<span aria-hidden="true">↗</span></span>
          <span className="mt-2 block text-sm leading-relaxed text-slate-300">{startingPoints[f.slug]}</span>
        </a>)}
      </div>
    </section>;
}

function Reflection({ entry }: { entry: Entry }) {
  const { scores, slug, history } = entry;
  const facet = facets.find(item => item.slug === slug);
  const quiz = quizzes.find(item => item.slug === slug);
  const previous = history?.[0]?.scores;
  const distance = (score: number, i: number) => Math.abs(score - (previous?.[i] ?? 30));
  const index = scores?.reduce((best, score, i) =>
    distance(score, i) > distance(scores[best], best) ? i : best, 0) ?? 0;
  const title = facet?.name ?? quiz?.title ?? factors[index][0];
  return <details className="personal-reflection">
    <summary>Reflect on your result · {title}</summary>
    {quiz && <p>{quiz.scene}</p>}
    <p>{facet?.practice ?? quiz?.reflection ?? factors[index][2]}</p>
    <a href={"#result-" + slug}>View result ↓</a>
  </details>;
}

function AccountOverview({ name, saved }: { name?: string; saved?: Entry[] }) {
  const displayName = name?.trim();
  const comparisons = saved?.filter(row => row.history?.length) ?? [];
  const assessments = saved?.filter(row => row.scores).length ?? 0;
  return <>
    <p className="kicker">My profile</p>
    <h1 className="wrap-anywhere" style={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
      {displayName && displayName !== "Member" ? <>Welcome, <em>{displayName}</em></> : <>Your <em>results</em></>}
    </h1>
    <section aria-label="Saved results overview" className="rounded-3xl border border-purple-200/20 bg-linear-to-br from-[#252039] to-[#111d2b] p-6 sm:p-9">
      {!saved ? <ProfilePlaceholder/> : saved.length ? <>
        <dl className="saved-totals">
          {([["Assessments", assessments, facets.length + 1], ["Quizzes", saved.length - assessments, quizzes.length]] as const).map(([label, count, total]) =>
            <div key={label}>
              <dt>{label}</dt>
              <dd><b>{count}</b> / {total} saved
                <span className="score-track" aria-hidden="true"><span style={{ width: count / total * 100 + "%" }}/></span>
              </dd>
            </div>)}
        </dl>
        {!!comparisons.length && <div className="history-links">
          <strong>Compare retakes</strong>
          {comparisons.map(row => <a href={"#history-" + row.slug} key={row.slug}>
            {activities.find(activity => activity.slug === row.slug)?.title} ↓
          </a>)}
        </div>}
        {saved.some(entry => entry.slug === "big-five") && (
          <a className="report-link" href="#practice">Big Five · Premium ↓</a>
        )}
        <Reflection entry={saved[0]}/>
        <NextActivity current={saved[0]} saved={saved}/>
      </> : <>
        <h2 style={{ marginTop: 0 }}>No saved results yet</h2>
        <p className="max-w-prose leading-relaxed text-slate-300">Start with the Big Five to see how you score across five personality traits. Your chart will appear here automatically.</p>
        <Link className="action" href="/assessments/big-five/start">Start the Big Five →</Link>
      </>}
    </section>
  </>;
}

function ProfilePlaceholder() {
  return <div role="status" className="min-h-60">
    <span className="sr-only">Loading your profile…</span>
    <div className="h-8 w-1/2 rounded bg-white/10"/>
    <div className="mt-8 h-4 rounded bg-white/5"/>
    <div className="mt-3 h-4 w-3/4 rounded bg-white/5"/>
  </div>;
}

export default function Dashboard() {
  const { owner, name, email, busy, change, setHistory, saved, message, local } = useResults();
  const [error, setError] = useState("");
  const [chosenAccount, chooseAccount] = useState<Entry>();
  if (owner && saved && local && new URLSearchParams(window.location.search).get("intent") === "report") {
    const guest = local.find(row => row.slug === "big-five");
    const account = saved.find(row => row.slug === "big-five");
    const needsCopy = !account || (account !== chosenAccount && guest?.scores?.join() !== account.scores?.join());
    return <>
      <a className="text-purple-200 underline" href="/profile">My profile →</a>
      <h1 className="mt-6">Big Five · Premium</h1>
      <div role="status">{message}</div>
      {guest && needsCopy ? <section className="daily-box mt-6">
        <h2>Review your scores</h2>
        <p>Only copy your own results. The guest copy stays in this browser.</p>
        <table className="my-5 w-full text-sm">
          <thead><tr><th scope="col" className="text-left">Score</th><th scope="col">This browser</th>
            {account && <th scope="col">Your account</th>}</tr></thead>
          <tbody>{factors.map(([name], i) => <tr key={name} className="border-t border-white/15">
            <th scope="row" className="py-3 text-left font-normal wrap-anywhere">{name}</th>
            <td className="text-center">{guest.scores?.[i]}</td>
            {account && <td className="text-center">{account.scores?.[i]}</td>}
          </tr>)}</tbody>
        </table>
        <button className="action" disabled={busy} onClick={() => change(guest)}>
          {account ? "Replace account summary with this copy" : "Copy to my account"}
        </button>
        {account && <button type="button" className="mt-5 block underline" disabled={busy} onClick={() => chooseAccount(account)}>Keep my account scores and continue →</button>}
      </section> : account?.scores ? <PracticeReport owner={owner} scores={account.scores}/> : <>
        <p>No Big Five scores found. Open this page in the browser where you took the test.</p>
        <Link className="action" href="/assessments/big-five/start">Take the free assessment →</Link>
      </>}
    </>;
  }
  async function logout() {
    try {
      const response = await client.signOut();
      if (response.error) throw Error();
      window.location.replace("/login");
    } catch { setError("Sign out failed. Please try again."); }
  }
  return <>
    <div role="status">{message || error}</div>
    {!saved && !message && <div className="min-h-[75svh]">
      {owner ? <AccountOverview name={name}/> : <ProfilePlaceholder/>}
    </div>}
    {saved && <>
      {owner || saved.length ? <AccountOverview name={name} saved={saved}/> : <FirstResult/>}
      {owner && !!local?.length && <details open={new URLSearchParams(window.location.search).get("intent") === "import"} className="my-6 rounded-xl border border-white/20 p-5">
        <summary className="cursor-pointer">Guest summaries on this device ({local.length})</summary>
        <p>Only copy your own results. The guest copy stays in this browser.</p>
        <p>Only the latest summary is copied. Guest history stays in this browser.</p>
        {local.map(entry => <div key={entry.slug} className="my-4 grid gap-2">
          <strong>{activities.find(a => a.slug === entry.slug)?.title} · {new Date(entry.date).toLocaleDateString()}</strong>
          <span>{displayLabel(entry.label) ?? entry.scores?.join(" · ")}</span>
          <button className="profile-btn" disabled={busy} onClick={() => change(entry)}>
            {saved.some(r => r.slug === entry.slug) ? "Replace account summary with this copy" : "Copy to my account"}
          </button>
          <button disabled={busy} onClick={() => {
            if (!entry.history?.length || window.confirm("Remove this result and all earlier summaries for this test?")) change(entry,true,true);
          }}>Remove guest copy</button>
        </div>)}
      </details>}
      {saved.length ? <h2>Saved results</h2> : owner && <ShortTests/>}
      {saved.length > 1 && <nav className="result-index" aria-label="Saved results">
        {saved.map(entry => (
          <a key={entry.slug} href={"#result-" + entry.slug}>
            <span>{activities.find(a => a.slug === entry.slug)?.title}</span>
            <time>{new Date(entry.date).toLocaleDateString()}</time>
            <span aria-hidden="true">↓</span>
          </a>
        ))}
      </nav>}
      {saved.map(entry => {
        const activity = activities.find(a => a.slug === entry.slug)!;
        return <article id={"result-" + entry.slug} className="daily-box mt-8 saved-result" key={entry.slug}>
          <small>{new Date(entry.date).toLocaleDateString()}</small>
          <h2>{activity.title}</h2>
          {entry.scores?.length === 5 ? <Radar scores={entry.scores}/> : <p className="intro">{displayLabel(entry.label) ?? entry.scores![0]+" / 50 · IPIP raw score"}</p>}
          <ResultHistory key={entry.date} entry={entry} busy={busy} setHistory={setHistory}/>
          {entry.slug === "big-five" && entry.scores && <PracticeReport owner={owner} key={"practice-" + entry.date} scores={entry.scores} />}
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <Card key={entry.date} result={entry}/>
            <a href={activity.href}>Take again →</a>
            <button type="button" className="underline" disabled={busy} onClick={() => {
              if (!entry.history?.length || window.confirm("Remove this result and all earlier summaries for this test?")) change(entry,true);
            }}>Remove</button>
          </div>
        </article>;
      })}
      {!owner && <aside className="mt-8 border-t border-white/15 pt-6 text-sm leading-relaxed text-slate-300">
        {!!saved.length && <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <strong className="mr-auto text-base text-white">Keep results across devices</strong>
          <LoginLink className="text-purple-200 underline" hasResults={!!saved.length}>Sign in</LoginLink>
          <LoginLink className="profile-btn" hasResults={!!saved.length} register>Create account</LoginLink>
        </div>}
        <p className="mt-3">Guest saves are visible to anyone using this browser profile. Clearing site data removes them.</p>
      </aside>}
    </>}
    {owner && (saved || message) && <aside aria-label="Account settings" className="mt-8 border-t border-white/15 pt-6 text-sm text-slate-300">
      <p className="kicker mb-4">Account settings</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="break-all">{email}</span>
        <button className="profile-btn" onClick={logout}>Sign out</button>
      </div>
      <p className="mt-3">Each test saves its latest result. You can enable history separately for each test.</p>
    </aside>}
  </>;
}
