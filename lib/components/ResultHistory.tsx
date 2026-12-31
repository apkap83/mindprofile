"use client";

import { useState } from "react";
import type { Entry } from "@/lib/resultHistory";
import { factors } from "@/app/assessments/big-five/instrument";
import { displayLabel } from "./resultLabels";

type Props = {
  entry: Entry;
  busy: boolean;
  setHistory: (entry: Entry, enabled: boolean) => void;
};

export default function ResultHistory({ entry, busy, setHistory }: Props) {
  const [index, select] = useState(0);
  const [trait, chooseTrait] = useState(0);
  const { history, scores } = entry;
  const timeline = scores && history && history.length >= 2
    ? [...history].reverse().concat(entry) : undefined;
  const previous = history?.[index] ?? history?.[0];
  return <section id={"history-" + entry.slug} className="retakes">
    {!history ? <details>
      <summary>Result history · Off</summary>
      <p>Keep up to five earlier summaries for this test alongside your latest result. History is off by default.</p>
      <button type="button" className="profile-btn" disabled={busy} onClick={() => setHistory(entry, true)}>Enable history</button>
    </details> : <>
      <h3>Result history</h3>
      {previous ? <>
        {timeline ? <div className="score-history">
          {scores?.length === 5 && <label>Trait to explore
            <select value={trait} onChange={event => chooseTrait(Number(event.target.value))}>
              {factors.map(([name], i) => <option key={i} value={i}>{name}</option>)}
            </select>
          </label>}
          <p>Choose an earlier result to compare with your latest. Bars show scores from 10 to 50.</p>
          <ol>
            {timeline.map((item, i) => {
              const earlier = timeline.length - 2 - i;
              const value = item.scores?.[trait];
              if (value === undefined) return null;
              const date = new Date(item.date);
              const row = <>
                <time dateTime={date.toISOString()}>
                  {date.toLocaleDateString()}
                  <small>{earlier < 0 ? "Latest" : date.toLocaleTimeString()}</small>
                </time>
                <span className="history-track" aria-hidden="true">
                  <span style={{ width: (value - 10) / 40 * 100 + "%" }}/>
                </span>
                <strong>{value}</strong>
              </>;
              return <li key={earlier}>{earlier < 0 ? <div>{row}</div> :
                <button type="button" aria-pressed={earlier === index} onClick={() => select(earlier)}>{row}</button>}
              </li>;
            })}
          </ol>
        </div> :
        <label>Compare latest with
          <select value={index} onChange={event => select(Number(event.target.value))}>
            {history.map((item, i) => <option key={i} value={i}>
              {new Date(item.date).toLocaleString()}
            </option>)}
          </select>
        </label>}
        <div aria-live="polite">
          {scores && previous.scores ? <>
            <table>
              <thead><tr><th scope="col">Score</th><th scope="col">Earlier</th><th scope="col">Latest</th><th scope="col">Change</th></tr></thead>
              <tbody>{scores.map((score, i) => {
                const before = previous.scores![i];
                const difference = score - before;
                return <tr key={i}>
                  <th scope="row">{scores.length === 5 ? factors[i][0] : "My score"}</th>
                  <td>{before}</td><td>{score}</td><td>{difference > 0 ? "+" : ""}{difference}</td>
                </tr>;
              })}</tbody>
            </table>
            <p>Scores range from 10 to 50. A difference can reflect the day or the examples you had in mind. What felt different this time?</p>
          </> : <dl>
            <dt>Earlier</dt><dd>{displayLabel(previous.label)}</dd>
            <dt>Latest</dt><dd>{displayLabel(entry.label)}</dd>
          </dl>}
        </div>
      </> : <p>History is on. Your next save will let you compare results here.</p>}
      <button className="underline" type="button" disabled={busy} onClick={() => {
        if (!history.length || window.confirm("Delete earlier summaries for this test and turn off history? Your latest result will stay.")) setHistory(entry, false);
      }}>{history.length ? "Clear history and turn off" : "Turn off history"}</button>
    </>}
  </section>;
}
