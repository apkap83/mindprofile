"use client";

import { useState } from "react";
import type { Facet } from "./facets";
import { keys, profile } from "./keys";

const examples = {
  assertiveness: [
    "Sam organises the bus ride even though he would rather wait for the next train. He takes charge while keeping his preference to himself.",
    "Sam says he wants to wait for the train. He leaves the tickets and directions to someone else. Speaking up and leading the group have traded places."
  ],
  "self-efficacy": [
    "Jo finishes the repair and asks a colleague to check every step. The work is complete even though Jo still has doubts.",
    "Jo feels certain about the fix but leaves before testing it. Ask what evidence would count as finishing the job."
  ],
  adventurousness: [
    "Alex explores a new town and orders a familiar breakfast. A predictable meal leaves the rest of the morning open.",
    "Alex visits the same café every Saturday and orders the dish with the most unfamiliar ingredients. Novelty is on the plate this time."
  ],
  altruism: [
    "Rae introduces a new colleague to everyone at lunch. Later, when the team discusses the newcomer’s first week, Rae says little.",
    "Rae finds introductions awkward. Later, Rae makes sure the team hears how the new colleague solved a difficult problem."
  ],
  orderliness: [
    "Ari clears the desk every evening and decides what to work on in the morning. The space has a system, but the day is open.",
    "Ari keeps a precise schedule beside a pile of loose papers. A colleague can predict when the draft will arrive but might struggle to find it."
  ]
} as const;

export default function ScoreLab({ slug, pair }: Pick<Facet, "slug" | "pair">) {
  const [first, setFirst] = useState(5);
  const ratings = Array(10).fill(3);
  pair.forEach((position, i) => {
    const points = i === 0 ? first : 6 - first;
    ratings[position - 1] = keys[slug][position - 1].reverse ? 6 - points : points;
  });
  const { rows, total } = profile(slug, ratings);
  return <figure id="compare" className="experiment score-lab">
    <figcaption className="kicker">Same total, different answers</figcaption>
    <p>These are fictional answers. Eight ratings stay at 3. Move the slider to shift points between the other two statements.</p>
    {pair.map(position => {
      const row = rows[position - 1];
      return <div key={position} className="lab-item">
        <q>{row.question}</q>
        <span>{row.reverse ? "Reverse (6 − rating)" : "Rating"} · {row.reverse && "6 − "}{row.rating} = <b>{row.points}</b></span>
        <div className="score-track" aria-hidden="true"><span style={{width: row.points * 20 + "%"}}/></div>
      </div>;
    })}
    <label>Points for the first statement
      <input type="range" min="1" max="5" value={first} onChange={event => setFirst(Number(event.target.value))}/>
    </label>
    <output>24 + {first} + {6-first} = {total} / 50</output>
    <p aria-live="polite">{first === 3 ? "All ten answers are now in the middle. Which details disappeared when you looked only at the total?" : examples[slug][first > 3 ? 0 : 1]}</p>
    <button className="profile-btn" type="button" onClick={() => setFirst(first === 3 ? 5 : 6-first)}>
      {first === 3 ? "Show a contrast" : "Swap the points"}
    </button>
  </figure>;
}
