"use client";

import { useState } from "react";
import { preview } from "./preview";
import { factors } from "@/app/assessments/big-five/instrument";
import styles from "./practice.module.css";

// Illustrative examples only. The full report variants stay on the server.
const examples = [
  [20, "At the next meeting, ask one question before the group decides."],
  [30, "Compare a conversation with friends and one with strangers. When did you first speak?"],
  [40, "Invite two people to share their ideas before you share yours."],
] as const;

export function SampleReader() {
  const [index, select] = useState(1);
  const [total, exercise] = examples[index];
  return <div className={styles.reader}>
    <p>Pick a sample extraversion score to see how the reflection changes. This example never changes your results.</p>
    <div role="group" aria-label="Sample extraversion score" className="sample-scores">
      {examples.map(([score], i) => (
        <button type="button" key={score} aria-pressed={i === index} onClick={() => select(i)}>
          {score} / 50
        </button>
      ))}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className={styles.track} aria-hidden="true"><i style={{left: (total-10)*2.5+"%"}} /></div>
      <p className="sample-copy">{preview(total)}</p>
      <p><strong>Try this</strong> · {exercise}</p>
    </div>
  </div>;
}

export function Comparison() {
  return <>
    <dl className={styles.compare}>
      <div><dt>Free results</dt><dd>Five scores, a chart and reflection questions.</dd></div>
      <div><dt>Premium · €9.99 once</dt><dd>Five individual readings, three paired examples and a printable 30-day plan.</dd></div>
    </dl>
    <a href="/assessments/big-five/sample" target="_blank" rel="noopener noreferrer" className={styles.example}>
      View a complete sample report ↗
    </a>
  </>;
}

export default function ReportSample() {
  return (
    <section className="report-sample" aria-labelledby="sample-title">
      <p className="kicker">Big Five Premium · €9.99 once</p>
      <h2 id="sample-title">What might your report say?</h2>
      <h3>{factors[0][0]} · <em>Joining a conversation</em></h3>
      <SampleReader/>
      <Comparison/>
      <p className="note">One payment unlocks this report and future Big Five retakes on this account. No subscription.</p>
    </section>
  );
}
