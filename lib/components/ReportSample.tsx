"use client";

import { useState } from "react";
import { preview } from "./preview";

export default function ReportSample() {
  const [total, select] = useState(30);
  return (
    <section className="report-sample" aria-labelledby="sample-title">
      <p className="kicker">Big Five Premium · €9.99 once</p>
      <h2 id="sample-title">What might your report say?</h2>
      <p>Pick a sample extraversion score to see how the reflection changes. This example never changes your results.</p>
      <div role="group" aria-label="Sample extraversion score" className="sample-scores">
        {[20, 30, 40].map(score => (
          <button type="button" key={score} aria-pressed={score === total} onClick={() => select(score)}>
            {score} / 50
          </button>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true" className="sample-copy">{preview(total)}</p>
      <p className="note">Your five scores are free. The optional report includes everyday examples and seven-day exercises for all five traits. Pay once for this account, including future retakes.</p>
    </section>
  );
}
