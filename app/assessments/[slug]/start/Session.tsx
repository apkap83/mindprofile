"use client";

import { ProfileActions } from "@/lib/components/Profile";
import Link from "next/link";
import IpipForm, { type ReportProps } from "../../IpipForm";
import { type Facet, source } from "../../facets";
import { keys, profile } from "../../keys";
import styles from "../../big-five/start/report.module.css";

export default function Session({ facet }: { facet: Facet }) {
  return <IpipForm items={keys[facet.slug]} title={facet.name}
    render={props => <Report facet={facet} {...props} />} />;
}

function Report({ facet, answers, labels, review, restart }: ReportProps & { facet: Facet }) {
  const { rows, total, above, below, neutral } = profile(facet.slug, answers);
  const same = rows.every(r => r.rating === rows[0].rating);
  const pair = facet.pair.map(n => rows[n - 1]);
  const mixed = above > 0 && below > 0;
  let reading: string = total > 30 ? facet.higher : facet.lower;
  if (same) {
    reading = "You used one rating throughout. With identical responses, the direction of the wording can determine the total. Review the statements before drawing a conclusion.";
  } else if (neutral >= 6) {
    reading = "Most answers sit at the midpoint. The few remaining statements determine the direction of your score. Consider whether you pictured a specific setting or averaged several different ones.";
  } else if (mixed && (Math.abs(total - 30) <= 3 || Math.max(above, below) <= 5)) {
    reading = "Your responses point both ways. A single total hides that variation. Compare a statement worth four or five points with one worth one or two. What situation came to mind for each?";
  }
  return (
    <main className={`wrap reading ${styles.report}`}>
      <p className="kicker">IPIP {facet.code} · {facet.domain} · v1.0</p>
      <h1 tabIndex={-1}>{facet.name} <em>{total}/50</em></h1>
      <div className="trait-track" aria-hidden="true"><span style={{ left: (total - 10) * 2.5 + "%" }} /></div>
      <p>Mean {(total / 10).toFixed(1)} out of 5 after scoring. The line runs from 10 to 50. Its centre, 30, is the sum of ten neutral responses. It carries no population ranking.</p>
      <div className={styles.split}>
        <span><b>{below}</b> Below 3</span><span><b>{neutral}</b> Neutral</span><span><b>{above}</b> Above 3</span>
      </div>
      <ProfileActions slug={facet.slug} scores={[total]} />
      <section>
        <h2>What stands out</h2>
        <p>{reading}</p>
        <p>{facet.scope}</p>
        <aside className={styles.example}>
          <h3>{facet.lens}</h3>
          {pair.map(r => <div key={r.question}><q>{r.question}</q><span>{labels[r.rating - 1]} · {r.points}/5{r.reverse && " (reversed)"}</span></div>)}
          <p>{facet.contrast}</p>
        </aside>
        <details>
          <summary>Inspect all ten ratings and points</summary>
          <p>Ratings range from 1 (very inaccurate) to 5 (very accurate). For reversed items we subtract the rating from six.</p>
          <table>
            <thead><tr><th>Statement</th><th>Rating</th><th>Points</th></tr></thead>
            <tbody>{rows.map(r => <tr key={r.question}><td>{r.question}{r.reverse && <small>Reversed</small>}</td><td>{r.rating}</td><td>{r.points}</td></tr>)}</tbody>
            <tfoot><tr><th colSpan={2}>Total</th><td>{total}</td></tr></tfoot>
          </table>
        </details>
      </section>
      <section>
        <h2>A small experiment</h2>
        <p>{facet.practice}</p>
        <p>This reflection is written by MindProfile.io. <a href={source(facet.slug)} target="_blank" rel="noreferrer">Check the IPIP key</a>.</p>
        <p>Your profile saves the summary. Print a copy to keep the full report.</p>
        <div className={styles.actions}>
          <button className="action" onClick={() => window.print()}>Print or save PDF</button>
          <button onClick={review}>Review answers</button>
          <button onClick={restart}>Clear and restart</button>
          <Link href={"/guides/" + facet.guide}>Read the guide →</Link>
          <Link href="/assessments">More assessments →</Link>
        </div>
      </section>
    </main>
  );
}
