"use client";

import { measurePuzzle } from "@/lib/measurement";
import { useState } from "react";
import { ArrowUp, Check, X } from "lucide-react";
import Link from "next/link";
import { title, description, tasks } from "./tasks";
import styles from "./preview.module.css";

const choices = ["Arrow · Up", "Arrow · Right", "Arrow · Down", "Arrow · Left"];
const angles = [0, 45, 90, 135];
const answer = 2;

export default function CognitivePreview() {
  const [picked, setPicked] = useState<number>();
  const solved = picked === answer;
  return (
    <section className={styles.card} aria-labelledby="cognitive-title">
      <div>
        <p className="kicker">{tasks[0][0]}</p>
        <h2 id="cognitive-title">{title}</h2>
        <p className="intro">{description}</p>
        <Link className="action" href="/assessments/cognitive">Explore the puzzles →</Link>
      </div>
      <div className={styles.puzzle}>
        <p className={styles.label}>Try a puzzle</p>
        <p id="arrow-question">{tasks[0][1]}</p>
        <div className={styles.sequence} role="img" aria-label={solved ? "↑ ↗ → ↘ ↓" : "↑ ↗ → ↘ ?"}>
          {angles.map(angle => <ArrowUp key={angle} style={{transform: `rotate(${angle}deg)`}}/>)}
          <span data-solved={solved}>{solved ? <ArrowUp style={{transform:"rotate(180deg)"}}/> : "?"}</span>
        </div>
        <div className={styles.options} role="group" aria-labelledby="arrow-question">
          {choices.map((label,i) => (
            <button type="button" key={label} aria-label={label} aria-pressed={i === picked}
              aria-disabled={solved} onClick={() => { if (picked === undefined) measurePuzzle("preview"); if (!solved) setPicked(i); }}>
              <ArrowUp style={{transform: `rotate(${90*i}deg)`}}/>
              {picked === i && (solved ? <Check size={15}/> : <X size={15}/>)}
            </button>
          ))}
        </div>
        <p className={styles.feedback} role="status">{picked !== undefined &&
          (solved ? "Correct! Each arrow turns 45° clockwise." : "Try again. Follow the turn clockwise.")}</p>
      </div>
    </section>
  );
}
