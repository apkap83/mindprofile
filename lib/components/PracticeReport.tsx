"use client";

import { useEffect, useId, useRef, useState } from "react";
import { measureOffer, measurePremium } from "@/lib/measurement";
import { createPortal, flushSync } from "react-dom";
import { factors } from "@/app/assessments/big-five/instrument";

import styles from "./practice.module.css";

import type { premiumReport as makeReport } from "./practice";
import { Comparison } from "./ReportSample";
import { reportPreviews } from "./preview";

type Report = NonNullable<ReturnType<typeof makeReport>>;
type Props = { scores: number[]; owner?: string };
type Access = { state: string; live?: boolean; rows?: Report["rows"]; chapters?: Report["chapters"]; url?: string };

export default function PracticeReport({ scores, owner }: Props) {
  return <AccessPanel key={JSON.stringify([owner, scores])} scores={scores} owner={owner} />;
}

function PersonalPreview({ scores }: { scores: number[] }) {
  const topics = reportPreviews(scores);
  const [index, select] = useState(0);
  const current = topics[index];
  return <>
    <p>Explore a free preview based on two of your scores.</p>
    <div className={styles.topics} role="group" aria-label="Preview topic">
      {topics.map(({ label }, i) => <button type="button" key={label} aria-pressed={i === index}
        onClick={() => select(i)}>{label}</button>)}
    </div>
    <div className={styles.snapshot} aria-live="polite" aria-atomic="true">
      <div className={styles.overview}>{current.traits.map(i =>
        <div key={i}>
          <span>{factors[i][0]}</span>
          <span className={styles.bar} aria-hidden="true"><i style={{width:(scores[i]-10)*2.5+"%"}}/></span>
          <b>{scores[i]}/50</b>
        </div>)}</div>
      <p>{current.reading}</p>
      <p className={styles.prompt}>{current.prompt}</p>
    </div>
    <Comparison/>
  </>;
}

function OfferAction({ buy }: { buy?: () => void }) {
  const guest = !buy;
  const container = useRef<HTMLDivElement>(null);
  const seen = useRef(false);
  function recordClick() {
    if (!seen.current) seen.current = measureOffer(guest ? "guest-view" : "offer-view");
    measureOffer(guest ? "guest-click" : "offer-click");
  }
  useEffect(() => {
    const target = container.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    let visible = false;
    function recordView() {
      if (visible && !seen.current && document.visibilityState === "visible") {
        seen.current = measureOffer(guest ? "guest-view" : "offer-view");
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      recordView();
    }, { threshold: 0.5 });
    observer.observe(target);
    document.addEventListener("visibilitychange", recordView);
    window.addEventListener("mp-consent", recordView);
    return () => {
      visible = false;
      observer.disconnect();
      document.removeEventListener("visibilitychange", recordView);
      window.removeEventListener("mp-consent", recordView);
    };
  }, [guest]);
  return <div ref={container}>
    {guest ? <a className={styles.primary + " text-center"} href="/login?intent=report" onClick={recordClick}>Sign in to unlock Premium · €9.99 →</a> :
      <button type="button" className={styles.primary} onClick={() => { recordClick(); buy(); }}>Continue to Stripe · €9.99</button>}
  </div>;
}

function AccessPanel({ scores, owner }: Props) {
  const [access, setAccess] = useState<Access>({state: owner ? "checking" : "guest"});
  const [request, setRequest] = useState({ action: "check" });
  const [returned, setReturned] = useState("");
  const expected = JSON.stringify(scores);
  useEffect(() => {
    if (!owner) return;
    const controller = new AbortController();
    const result = new URLSearchParams(location.search).get("checkout");
    let timer: number | undefined;
    async function run(retries: number) {
      try {
        const response = await fetch("/api/report", {
          method: "POST", cache: "no-store", signal: controller.signal,
          headers: { "Content-Type": "application/json", "X-Profile-Owner": owner! },
          body: JSON.stringify({ action: request.action, locale: document.documentElement.lang }),
        });
        if (!response.ok) throw new Error();
        const data: Access = await response.json();
        if (controller.signal.aborted) return;
        if (data.state === "redirect" && data.url && new URL(data.url).origin === "https://checkout.stripe.com") {
          if (data.live) measurePremium("checkout");
          location.assign(data.url);
          return;
        }
        if (data.state === "paid" && (!data.rows || data.rows.length !== 5 ||
            JSON.stringify(data.rows.map(row => row.total)) !== expected)) {
          setAccess({state:"missing"});
          return;
        }
        if (data.live && data.state === "paid" && result === "success") measurePremium("paid-return");
        setReturned(result ?? "");
        setAccess(data);
        if (data.state === "processing" && retries > 0) timer = window.setTimeout(() => run(retries-1), 2000);
        if (result && (data.state === "paid" || result === "cancel")) {
          const url = new URL(location.href);
          url.searchParams.delete("checkout");
          history.replaceState(history.state, "", url);
          document.getElementById("practice")?.scrollIntoView();
        }
      } catch {
        if (!controller.signal.aborted) setAccess({state:"unavailable"});
      }
    }
    void run(request.action === "check" ? 3 : 0);
    return () => { controller.abort(); clearTimeout(timer); };
  }, [owner, request, expected]);

  function submit(action: string) {
    setAccess({state:"checking"});
    setRequest({action});
  }
  if (access.state === "paid" && access.rows) {
    return <FullReport chapters={access.chapters ?? []} rows={access.rows} show={returned === "success"} />;
  }
  const offer = access.state === "offer";
  return (
    <div id="practice" className={styles.box}>
      <p className="kicker">Big Five · Premium</p>
      <h3 className={styles.title}>Your Big Five in practice</h3>
      {(offer || access.state === "guest") && <PersonalPreview scores={scores}/>}
      <div role="status">
        {access.state === "checking" && <p className={styles.checking}>Checking access…</p>}
        {access.state === "guest" && <p>Sign in for free to save your scores. Review them before paying. One payment covers future retakes on this account. No subscription.</p>}
        {access.state === "disabled" && <p>Checkout is currently unavailable. Your standard results are free.</p>}
        {access.state === "processing" && <p>Waiting for payment confirmation. Check again before paying.</p>}
        {access.state === "missing" && <p>Open your latest saved Big Five result in your profile.</p>}
        {access.state === "revoked" && <p>Access is paused after a refund or dispute. Please contact support.</p>}
        {access.state === "unavailable" && <p>We could not verify access. Please try again.</p>}
        {offer && returned === "cancel" && <p>Checkout cancelled. Your saved results are still available.</p>}
      </div>
      {access.state === "guest" && <OfferAction/>}
      {access.state === "revoked" && <a className="profile-btn" href="/contact">Contact</a>}
      {["processing","unavailable"].includes(access.state) &&
        <button type="button" className="profile-btn" onClick={() => submit("check")}>Check again</button>}
      {offer && <>
        <p>One payment unlocks this report and future Big Five retakes on this account. No subscription.</p>
        <p><a className="underline" href="/terms-of-service" target="_blank" rel="noreferrer">Terms</a> · <a className="underline" href="/privacy-policy" target="_blank" rel="noreferrer">Privacy</a></p>
        {access.live ? <OfferAction buy={() => submit("buy")}/> :
          <button type="button" className={styles.primary} onClick={() => submit("buy")}>Test checkout · €9.99 · No real payment</button>}
      </>}
    </div>
  );
}

export function FullReport({ rows, chapters, show, sample = false }: Report & { show: boolean; sample?: boolean }) {

  const id = useId();
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(show);
  useEffect(() => {
    function reveal() {
      if (location.hash === "#practice") {
        setOpen(true);
        document.getElementById("practice")?.scrollIntoView();
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  const [printing, setPrinting] = useState(false);
  const [focus, select] = useState(() => rows.reduce((best, row, i) =>
    Math.abs(row.total - 30) > Math.abs(rows[best].total - 30) ? i : best, 0));
  const chosen = rows[focus];

  function closeReport() {
    setOpen(false);
    if (location.hash === "#practice") {
      history.replaceState(history.state, "", location.pathname + location.search);
    }
    opener.current?.focus();
  }

  function print() {
    // Print only this report. Other results and account information stay off the page.
    flushSync(() => setPrinting(true));
    window.addEventListener("afterprint", () => setPrinting(false), { once: true });
    window.print();
  }

  const title = <h3 className={styles.title}>Your Big Five in practice</h3>;
  const body = (
    <>
      <div className={styles.overview}>
        {rows.map(({ total, heading }, i) => (
          <div key={heading}>
            <span>{factors[i][0]}</span>
            <span className={styles.bar} aria-hidden="true"><i style={{width: (total-10)*2.5+"%"}}/></span>
            <b>{total}/50</b>
          </div>
        ))}
      </div>
      {!!chapters.length && <>
        <h4>How your traits work together</h4>
        <p>Each example pairs two scores. The first suggests a possible strength and a blind spot. The second guides an exercise. Keep what fits your experience.</p>
        <div className={styles.chapters}>
          {chapters.map(({ traits, title, reading, exercise }) => <section key={title}>
            <div className={styles.pair}>{traits.map(i => <span key={i}>{factors[i][0]} · {rows[i].total}/50</span>)}</div>
            <h5>{title}</h5>
            <p>{reading}</p>
            <p className={styles.exercise}><strong>Try this</strong> · {exercise}</p>
          </section>)}
        </div>
      </>}
      <h4>Five situations to explore</h4>
      {rows.map(({ heading, total, reflection, exercise }, i) => (
        <div className={styles.row} key={heading}>
          <div className={styles.scale}><span>{factors[i][0]}</span><b>{total} / 50</b></div>

          <h5 id={printing ? undefined : id+"-situation-"+i}>{heading}</h5>
          <p>{reflection}</p>
          <p className={styles.exercise}><strong>Try this</strong> · {exercise}</p>
          <button type="button" aria-describedby={id+"-situation-"+i} className={styles.choose} onClick={() => {
            select(i);
            document.getElementById(id+"-focus")?.focus();
          }}>Use this for my week ↓</button>
        </div>
      ))}
      <div className={styles.plan}>
        <h4>Your seven-day experiment</h4>
        {!printing && <div className={styles.controls}>
          <label htmlFor={id+"-focus"}>Choose your focus</label>
          <select id={id+"-focus"} value={focus} onChange={event => select(Number(event.target.value))}>
            {rows.map((row,i) => <option key={row.heading} value={i}>{row.heading}</option>)}
          </select>
        </div>}
        <h5 aria-live="polite">{chosen.heading}</h5>
        <strong>Days 1–2 · Observe</strong>
        <p>Pick one real situation. Write down what you usually do, what you expect to happen and one outcome you could actually observe.</p>
        <strong>Days 3–5 · Try one change</strong>
        <p>{chosen.exercise}</p>
        <strong>Days 6–7 · Compare</strong>
        <p>Repeat the exercise in a different setting. What helped both times? What depended on the people involved? Choose one thing to keep and one to drop.</p>
        {!!chapters.length && <>
          <h4>Your next 23 days</h4>
          <p>Start with the situation closest to your chosen focus. Try each exercise twice that week and note one thing that changed.</p>
          {[...chapters].sort((a,b) => Number(b.traits.some(i => i === focus)) - Number(a.traits.some(i => i === focus))).map((chapter, i) =>
            <div className={styles.week} key={chapter.title}>
              <strong>{["Days 8–14", "Days 15–21", "Days 22–28"][i]} · {chapter.title}</strong>
              <p>{chapter.exercise}</p>
            </div>)}
          <strong>Days 29–30 · Decide what to keep</strong>
          <p>Return to your first week. Compare one moment from then with a similar moment now. Which change helped enough to repeat? Write down when you’ll try it again.</p>
        </>}
        <div className={styles.notes}>
          <h5>Your notes</h5>
          <p>What happened? What would you change next time?</p>
          <hr/><hr/><hr/>
        </div>
      </div>
      <div className={styles.limit}>
        <strong>How to read this report</strong>
        <p>Each total runs from 10 to 50. We use 27–33 as a practical middle band to choose examples. These editorial prompts use only five totals. They do not measure ability, diagnose conditions or rank you against other people.</p>
        <p>If you chose the same answer throughout, review the questions before interpreting any pattern.</p>
      </div>
    </>
  );

  return (
    <div id="practice" className={styles.box}>
      {!sample && <p className="kicker">Big Five · Premium</p>}
      {title}
      {sample ? <button className={styles.primary} type="button" onClick={print}>Print report or save PDF</button> :
        <strong className={styles.unlocked}>✓ Report unlocked</strong>}
      <p>Explore how your traits work together and print your personalized 30-day plan.</p>
      {!open && <div className={styles.preview}>
        <strong>Preview</strong> · {chosen.heading}
        <p>{chosen.reflection}</p>
      </div>}
      {!sample && <button ref={opener} type="button" className={open ? "profile-btn" : styles.primary} aria-expanded={open}
        aria-controls={id} onClick={() => open ? closeReport() : setOpen(true)}>
        {open ? "Close report" : "Open full report"}
      </button>}
      <div id={id} hidden={!open}>
        {open && <>
          {body}
          <div className="flex flex-wrap gap-4">
            <button type="button" className="profile-btn" onClick={print}>Print report or save PDF</button>
            {!sample && <button type="button" className="underline" onClick={closeReport}>Close report</button>}
          </div>
        </>}
      </div>
      {printing && createPortal(<div className={styles.paper}>
        <div className={styles.mast}>MindProfile.io · IPIP {sample && <> · {"Sample Big Five report"}</>}</div>{title}{body}
      </div>, document.body)}
    </div>
  );
}
