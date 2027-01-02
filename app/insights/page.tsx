import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { auth } from "@/app/api/auth/service";
import { prisma } from "@/lib/db";
import { comparisons, filters, iso, isOwner, languages, nextCheck, periods, puzzleActivity, puzzleModes, ratio, totals } from "./summary";
import { price } from "@/app/api/report/payment";
import Audience from "./Audience";
import styles from "./page.module.css";

export const metadata = { title: "Private insights", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const fmt = (n: number) => n.toLocaleString("en-US");

export default async function Insights({ searchParams }: Props) {
  const owner = process.env.INSIGHTS_OWNER_EMAIL;
  if (!owner?.trim()) notFound();
  const session = await auth()?.api.getSession({ headers: await headers() });
  if (!isOwner(owner, session?.user)) notFound();

  const { days, locale, start, end, previous, dates } = filters(await searchParams);
  const compare = days > 1;
  const [rows, orders] = await Promise.all([
    prisma.conversionCount.findMany({
      where: { locale, day: { gte: compare ? previous : start, lt: end } },
      select: { day: true, locale:true, stage: true, category: true, total: true },
    }),
    prisma.reportPurchase.groupBy({
      by:["state"], _count:{_all:true,refundedCents:true}, _sum:{refundedCents:true},
      where: { live: true, state: {in:["paid","revoked"]}, locale, createdAt: { gte: start, lt: end } },
    }),
  ]);
  const paid=orders.find(o=>o.state==="paid")?._count._all ?? 0;
  const revoked=orders.find(o=>o.state==="revoked")?._count._all ?? 0;
  const refunds=orders.reduce((sum,o)=>sum+(o._sum.refundedCents ?? 0),0);
  const known=orders.reduce((sum,o)=>sum+o._count.refundedCents,0);
  const money=(cents:number)=>"€"+(cents/100).toFixed(2);
  const current = rows.filter(r => r.day >= start);
  const count = totals(current);
  const before = totals(rows.filter(r => r.day < start));
  const daily = dates.map(date => ({ date, get: totals(current.filter(row => iso(row.day) === date)) }));
  const puzzles = puzzleActivity(current);
  const prior = puzzleActivity(rows.filter(r => r.day < start));
  const peak = Math.max(1, ...daily.map(d => d.get("start")));
  const metrics = [
    ["First answers", count("start"), "Big Five starts"],
    ["Results shown", count("finish"), ratio(count("finish"), count("start")) + " completion"],
    ["Stripe redirects", count("checkout"), "Live checkout only"],
    ["Paid accounts", paid, "By checkout start date"],
  ] as const;
  return <main className={`wrap ${styles.dashboard}`}>
    <header>
      <div>
        <p className="kicker">Private · MindProfile</p>
        <h1>Traffic & conversion insights</h1>
        <p>{dates[0]}{compare && " – " + dates.at(-1)} UTC · {compare ? "Complete days" : "Today so far"}</p>
      </div>
      <form method="get">
        <label>Period<select name="days" defaultValue={days}>
          {periods.map(n => <option key={n} value={n}>{n === 1 ? "Today" : n + " days"}</option>)}
        </select></label>
        <label>Language<select name="lang" defaultValue={locale ?? ""}>
          <option value="">All languages</option>
          {Object.entries(languages).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select></label>
        <button type="submit">Apply</button>
      </form>
    </header>
    <div className={styles.metrics}>
      {metrics.map(([label, value, note]) => <div key={label}>
        {label}<strong>{fmt(value)}</strong><small>{note}</small>
      </div>)}
    </div>
    <p className={styles.note}>Live orders by checkout start date, across all consent choices. Gross order value at {money(price)} each <b>{money((paid+revoked)*price)}</b> · Revoked after refund or dispute <b>{revoked}</b> · Recorded refunds <b>{known ? money(refunds) : "—"}</b> ({known} of {paid+revoked} orders covered). Account deletion removes orders. Use Stripe for cash flow, disputes and fees.</p>
    <Audience rows={current} previous={compare?rows.filter(r=>r.day<start):undefined}/>
    <aside><b>What to check</b><p>{nextCheck(count)}</p></aside>
    <h2>From first answer to checkout</h2>
    <p>These are opt-in events. Retakes and repeat visits count again. Each row compares two totals independently. Visitors can skip steps or return later, so ratios can exceed 100%.</p>
    <div className={styles.flow}>
      {comparisons.map(([title, from, to, a, b]) => <section key={title}>
        <h3>{title}</h3>
        <div>{from}<b>{fmt(count(a))}</b></div>
        <div>{to}<b>{fmt(count(b))}</b></div>
        <div className={styles.rate}>{ratio(count(b), count(a))}
          {compare && <small>Previous {days} days · {ratio(before(b), before(a))}</small>}
          <span aria-hidden="true"><i style={{width: (count(a) ? Math.min(100, 100*count(b)/count(a)) : 0) + "%"}}/></span>
        </div>
      </section>)}
    </div>
    <p className={styles.note}>A dash means there was no denominator. Button views require the latest consent. A paid return counts a confirmed buyer who came back from Stripe. Guest clicks alone cannot establish successful sign-ins.</p>
    <h2>Cognitive challenges</h2>
    <p>Opt-in events only. Visits count visible page openings, including repeat visits. A completion means submitting an answer or finishing all 15 classic puzzles, regardless of score.</p>
    <div className={styles.metrics}>
      {([["Library visits","visits"],["Play page views","screens"],["Starts","starts"],["Completions","finishes"]] as const).map(([label,key]) =>
        <div key={key}>{label}<strong>{fmt(puzzles[key])}</strong>
          {compare && <small>Previous {days} days · {fmt(prior[key])}</small>}</div>)}
    </div>
    <p className={styles.note}>Homepage puzzle attempts · {fmt(puzzles.previews)}. Each new practice puzzle counts as a start. Direct links can bypass the library. Only consent saved since puzzle tracking was introduced covers these events.</p>
    <div className={styles.scroll} tabIndex={0} role="region" aria-label="Puzzle modes">
      <table><thead><tr><th>Mode</th><th>Starts</th><th>Completions</th><th>Completion</th></tr></thead>
        <tbody>{puzzleModes.map(([label,a,b]) => <tr key={a}><th>{label}</th>
          <td>{fmt(puzzles.get(a))}</td><td>{fmt(puzzles.get(b))}</td><td>{ratio(puzzles.get(b),puzzles.get(a))}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <details>
      <summary>Daily puzzle activity · UTC</summary>
      <div className={styles.scroll} tabIndex={0} role="region" aria-label="Daily puzzle events">
        <table><thead><tr><th>Date</th><th>Preview attempts</th><th>Library visits</th><th>Play views</th><th>Starts</th><th>Completions</th></tr></thead>
          <tbody>{[...dates].reverse().map(date => {
            const day = puzzleActivity(current.filter(row => iso(row.day) === date));
            return <tr key={date}><th>{date}</th>{[day.previews, day.visits, day.screens, day.starts, day.finishes].map((n,i) => <td key={i}>{fmt(n)}</td>)}</tr>;
          })}</tbody>
        </table>
      </div>
    </details>
    <h2>Test activity</h2>
    <div className={styles.scroll} tabIndex={0} role="region" aria-label="Activity by test type">
      <table><thead><tr><th>Test</th><th>Starts</th><th>Results</th><th>Completion</th><th>Saves</th></tr></thead>
        <tbody>{(["big-five","short","quiz"] as const).map((category,i) => {
          const n = totals(current, category);
          return <tr key={category}><th>{["Big Five","Short assessments","Quizzes"][i]}</th>
            <td>{fmt(n("start"))}</td><td>{fmt(n("finish"))}</td><td>{ratio(n("finish"),n("start"))}</td><td>{fmt(n("save"))}</td></tr>;
        })}</tbody>
      </table>
    </div>
    <details>
      <summary>Daily Big Five activity · UTC</summary>
      <div className={styles.scroll} tabIndex={0} role="region" aria-label="Daily Big Five events">
        <table><thead><tr><th>Date</th><th>Starts</th><th>Results</th><th>Buy clicks</th><th>Redirects</th><th>Paid returns</th></tr></thead>
          <tbody>{daily.reverse().map(({date,get}) => <tr key={date}>
            <th>{date}</th><td style={{background: `linear-gradient(to left,#d8c1f726 ${100*get("start")/peak}%,transparent 0)`}}>{fmt(get("start"))}</td>
            <td>{fmt(get("finish"))}</td><td>{fmt(get("offer-click"))}</td>
            <td>{fmt(get("checkout"))}</td><td>{fmt(get("paid-return"))}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </details>
    <p className={styles.note}>Anonymous counts can be missing or duplicated and cannot be matched to accounts.</p>
  </main>;
}
