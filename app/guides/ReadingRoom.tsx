"use client";

import { useState } from "react";

const scenes = [
  ["The organiser", "I seated Jo next to the window because she loves the view. She hardly said a word. I wondered if she was bored."],
  ["Jo", "Every time I leaned in, the waiter needed to get past my chair. I heard half a story about a boat. I wanted to know how it ended."],
  ["The storyteller", "Jo was the only one who laughed when I mentioned the anchor. I thought I was telling the story to her."],
];

export function Dinner() {
  const [seat, choose] = useState(0);
  return (
    <figure className="experiment">
      <figcaption className="kicker">One dinner · Three accounts</figcaption>
      <p>At the end of the evening, three guests describe the same ten minutes. Pick a seat to hear their version.</p>
      <div className="choices">
        {scenes.map(([name], i) => <button key={name} aria-pressed={i === seat} onClick={() => choose(i)}>{name}</button>)}
      </div>
      <blockquote aria-live="polite">“{scenes[seat][1]}”</blockquote>
      <small>Fictional scene. Which detail changed your reading of Jo’s silence?</small>
    </figure>
  );
}

export function PracticeWeek() {
  const [days, change] = useState([true, true, false, true, false, false, true]);
  let run = 0, longest = 0;
  for (const day of days) {
    run = day ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return (
    <figure className="experiment">
      <figcaption className="kicker">A week at the guitar</figcaption>
      <p>Move Thursday’s session to Wednesday. Did you practise more?</p>
      <div className="choices week">
        {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((name, i) => (
          <button key={name} aria-pressed={days[i]} onClick={() => change(days.map((day,j) => i === j ? !day : day))}>
            {name}<br />{days[i] ? "✓" : "–"}
          </button>
        ))}
      </div>
      <output>{days.filter(Boolean).length} days played · Longest run of {longest}</output>
      <small>Tap any day to change the pattern. Refresh to start again.</small>
    </figure>
  );
}

export function ProjectClock() {
  const [delay, setDelay] = useState(165);
  const duration = (mins: number) => [Math.floor(mins / 60) + "h", mins % 60 + "m"].join(" ");
  return (
    <figure className="experiment">
      <figcaption className="kicker">The slide deck · Two clocks</figcaption>
      <p>Move the slider to change how long the figures take to arrive. The work on either side stays the same.</p>
      <div className="timeline" aria-hidden="true">
        <span style={{flex:15}} /><span style={{flex:delay}} /><span style={{flex:60}} />
      </div>
      <label>Waiting for figures · {duration(delay)}
        <input type="range" min="0" max="240" step="15" value={delay} aria-valuetext={duration(delay)} onChange={event => setDelay(event.target.valueAsNumber)} />
      </label>
      <output>Hands-on time 1h 15m · Elapsed {duration(75 + delay)}</output>
    </figure>
  );
}

export function Percentile() {
  const [value, choose] = useState(32);
  const sample = [18, 22, 24, 26, 28, 30, 32, 32, 38, 41];
  const below = sample.filter(n => n < value).length;
  const tied = sample.filter(n => n === value).length;
  return (
    <figure className="experiment">
      <label className="kicker" htmlFor="example-score">Example score</label>
      <input id="example-score" className="w-full h-11" type="range" min="10" max="50"
        value={value} onChange={event => choose(event.target.valueAsNumber)} />
      <output htmlFor="example-score">
        {value} / 50 · {below} <span>below</span> · {tied} <span>equal</span>
        <br/><span>Midpoint rank</span> = ({below} + {tied} / 2) × 10 = {(below + tied / 2) * 10}
      </output>
    </figure>
  );
}
