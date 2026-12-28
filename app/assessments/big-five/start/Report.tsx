import { ProfileActions } from "@/lib/components/Profile";
import Link from "next/link";
import { analyse, items } from "../instrument";
import { readings } from "./interpretation";
import styles from "./report.module.css";

type Trait = ReturnType<typeof analyse>["traits"][number];

function interpret(trait: Trait, index: number, uniform: boolean) {
  const { above, below, middle, total } = trait;
  if (middle === 10) return "Every answer was neutral. The midpoint here tells us that none of these descriptions drew a clear response. Try picturing one familiar setting before revisiting them.";
  if (uniform) return "You chose the same rating throughout. Some items are scored in reverse, so the wording alone can produce differences between totals. There is little basis here for a personal interpretation.";
  if (middle >= 6) return "Most of these answers were neutral. A few statements account for the distance from the midpoint. Consider which questions felt hard to answer without knowing the setting.";
  if (above && below && (Math.abs(total - 30) <= 3 || Math.max(above, below) <= 5))
    return "Your answers pull in both directions. The total combines descriptions that fit you in different ways. Look at the individual statements before deciding whether the average captures a typical day.";
  return total > 30 ? readings[index].higher : readings[index].lower;
}

export default function Report({ answers, labels, review, restart }: {
  answers: Record<number, number>;
  labels: string[];
  review: () => void;
  restart: () => void;
}) {
  const { traits, distribution, responses } = analyse(answers);
  const uniform = distribution.includes(items.length);
  const mixed = traits.filter(t => t.above && t.below);
  const extremes = distribution[0] + distribution[4];
  return (
    <main className={`wrap reading ${styles.report}`}>
      <p className="kicker">IPIP · Big Five · 50 statements</p>
      <h1 tabIndex={-1}>Your personality <em>profile</em></h1>
      <p>{uniform ? "You used one response for every statement. Review the wording before drawing conclusions from the scores." :
        mixed.length ? `On ${mixed.length} of the five scales, your answers fell on both sides of the midpoint after scoring. Start with ${mixed[0].name} to see how individual answers combine.` :
        "Within each scale, your answers stayed on one side of the midpoint or at the midpoint. Look at the examples below to see where you chose the middle option."}</p>
      <nav className={styles.overview} aria-label="Jump to a trait">
        {traits.map(({ name, total }, i) => (
          <a href={`#trait-${i}`} key={name}>
            <span>{name}</span><strong>{total} / 50</strong>
            <div className="trait-track" aria-hidden="true"><span style={{ left: (total - 10) * 2.5 + "%" }} /></div>
          </a>
        ))}
      </nav>
      <p className="note">Each line spans 10 to 50. The centre mark is 30. These are raw scores, with no comparison to a population. A difference of a few points may have little practical meaning.</p>
      <ProfileActions showPractice={!uniform} slug="big-five" scores={traits.map(t => t.total)} />
      <section>
        <h2>How you used the scale</h2>
        <p>You chose an endpoint {extremes} times ({extremes * 2}%) and the middle option {distribution[2]} times ({distribution[2] * 2}%). These counts show your original choices before reverse scoring.</p>
        <div className={styles.histogram}>
          {labels.map((label, i) => (
            <div key={label}>
              <span>{label}</span>
              <span aria-hidden="true"><i style={{ width: distribution[i] * 2 + "%" }} /></span>
              <strong>{distribution[i]} · {distribution[i] * 2}%</strong>
            </div>
          ))}
        </div>
      </section>
      {traits.map((trait, i) => {
        const { name, meaning, prompt, rows, total, above, below, middle } = trait;
        const pairs = readings[i].pairs.map(([a, b, text]) => ({
          pair: [responses[a - 1], responses[b - 1]], text,
          gap: Math.abs(responses[a - 1].points - responses[b - 1].points),
        }));
        const example = pairs.sort((a, b) => b.gap - a.gap)[0];
        const contrast = !uniform && example.gap >= 2;
        const examples = contrast ? example.pair :
          [...rows].sort((a, b) => Math.abs(b.points - 3) - Math.abs(a.points - 3)).slice(0, 2);
        return (
          <section key={name} id={`trait-${i}`}>
            <p className="kicker">0{i + 1} · {total}/50 · Mean {(total / rows.length).toFixed(1)}/5</p>
            <h2>{name}</h2>
            <p>{meaning}</p>
            <p>{interpret(trait, i, uniform)}</p>
            <div className={styles.split}>
              <span><b>{below}</b> Below 3</span>
              <span><b>{middle}</b> Neutral</span>
              <span><b>{above}</b> Above 3</span>
            </div>
            <p className="note">Counts across ten statements after scoring. A higher point value indicates more {name.toLowerCase()}.</p>
            <aside className={styles.example}>
              <h3>{contrast ? "A contrast in your answers" : "Two of your answers"}</h3>
              {examples.map(row => (
                <div key={row.number}>
                  <q>{row.question}</q>
                  <span>{labels[row.rating - 1]} · {row.points} {row.points === 1 ? "point" : "points"}{row.reverse && " (reversed)"}</span>
                </div>
              ))}
              <p>{contrast ? example.text : prompt}</p>
            </aside>
            <details>
              <summary>See all ten answers and scoring</summary>
              <p>Reversed statements count as six minus your rating. A rating of 3 always contributes 3 points.</p>
              <table>
                <thead><tr><th>Statement</th><th>Rating</th><th>Points</th></tr></thead>
                <tbody>{rows.map(row => (
                  <tr key={row.number}>
                    <td>{row.number}. {row.question}{row.reverse && <small>Reversed</small>}</td>
                    <td title={labels[row.rating - 1]}>{row.rating}</td><td>{row.points}</td>
                  </tr>
                ))}</tbody>
                <tfoot><tr><th colSpan={2}>Total</th><td>{total}</td></tr></tfoot>
              </table>
            </details>
          </section>
        );
      })}
      <section>
        <h2>Test one observation</h2>
        <p>Pick a statement that surprised you. Over the next week, write down one occasion when it fit and one when it didn’t. Record who was there and what you were trying to do. What changed between the two?</p>
        <p>MindProfile.io wrote these reflections. They are prompts for self-observation, not a diagnosis. <Link href="/science">Read the scoring notes</Link>.</p>
        <p>Reloading clears your answers. You can keep a copy using your browser’s print dialog.</p>
        <div className={styles.actions}>
          <button className="action" onClick={() => window.print()}>Print or save PDF</button>
          <button onClick={review}>Review answers</button>
          <button onClick={restart}>Clear and restart</button>
        </div>
      </section>
    </main>
  );
}
