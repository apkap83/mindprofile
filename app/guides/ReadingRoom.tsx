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

const sampleRatings = [5, 1, 3, 2];

export function ReverseLab() {
  const [ratings, setRatings] = useState(sampleRatings);
  const raw = ratings.reduce((sum, n) => sum + n, 0);
  const corrected = ratings.reduce((sum, n, i) => sum + (i % 2 ? 6 - n : n), 0);
  return <figure id="calculator" className="experiment score-lab">
    <figcaption className="kicker">Check the four ratings</figcaption>
    <p>Change any rating from 1 to 5. Only the second and fourth statements run in the opposite direction.</p>
    {ratings.map((n, i) => <label key={i} className="lab-item">
      <span>Statement {i+1}</span>
      <span>{i % 2 ? "6 − " : ""}{n} = <b>{i % 2 ? 6-n : n}</b></span>
      <input type="range" min="1" max="5" value={n} onChange={event => {
        const value = Number(event.target.value);
        setRatings(previous => previous.map((v, j) => i === j ? value : v));
      }}/>
    </label>)}
    <output><span>Raw sum · {raw}</span><span>Scored sum · {corrected}</span></output>
    <p aria-live="polite">{raw !== corrected
      ? "Try setting the second rating to 1 and the fourth to 5. Predict the two totals before you move the sliders."
      : ratings[1] === 3
        ? "Both reversed ratings are 3. Now try 1 and 5. Will the totals still match?"
        : "One correction adds exactly what the other removes. A spreadsheet can give the right total with two wrong entries. Check the individual points."}</p>
    <div className="choices">
      <button type="button" onClick={() => setRatings([ratings[0],1,ratings[2],5])}>Show cancelling errors</button>
      <button type="button" onClick={() => setRatings(sampleRatings)}>Reset example</button>
    </div>
  </figure>;
}
