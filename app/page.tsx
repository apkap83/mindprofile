import { guides } from "./guides/data";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { topics, getQuiz } from "@/lib/components/catalog";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const story = guides.find(g => g.slug === "personality-and-context")!;
  const first = getQuiz("builder-or-dreamer");
  return (
    <main>
      <section className="cover">
        <Image src="/img/landing-background-image.webp" alt="" fill priority sizes="100vw" />
        <div className="wrap">
          <p className="kicker">Personality &amp; self-reflection</p>
          <h1>How well do you<br /><em>know yourself?</em></h1>
          <p className="intro">Explore the patterns behind the decisions you make, the way you handle pressure and how you connect with others.</p>
          <Link className="action" href="/quiz">Explore quizzes <ArrowRight size={19} /></Link>
          <p className="assurance"><Check size={17} /> Free personality tests. No subscriptions. No recurring charges.</p>
        </div>
      </section>
      <section className="wrap shelf">
        <p className="kicker">Four areas of reflection</p>
        <h2>What would you like to understand?</h2>
        <div className="topics">
          {topics.map((topic, i) => (
            <Link href={`/quiz#${topic.id}`} key={topic.id}>
              <svg width="76" height="76" viewBox="-42 -42 84 84" fill="none" stroke="currentColor" strokeWidth=".8" aria-hidden="true">
                {Array.from({ length: 13 }, (_, j) => (
                  <ellipse key={j} rx={i === 3 ? 22 : 36} ry={i === 1 ? 6 + j * 2.4 : 15}
                    transform={[`rotate(${j * 14})`, `rotate(${j * 5})`, `translate(0 ${j * 3 - 18}) rotate(-22)`, `rotate(${j * 28}) translate(15 0)`][i]} />
                ))}
              </svg>
              <ArrowUpRight size={19} />
              <h3>{topic.name}</h3><p>{topic.prompt}</p>
            </Link>
          ))}
        </div>
        <aside className="feature">
          <div><p className="kicker">A place to start · {first.count} questions</p>
            <h2>{first.title}</h2><p>{first.description}</p></div>
          <Link className="action" href={first.href}>Preview quiz <ArrowRight size={18} /></Link>
        </aside>
        <section className="editor-pick">
          <Image src="/dinner.svg" alt="Six people around a dinner table beside a window" width={640} height={410} />
          <div>
            <p className="kicker">From the guides</p>
            <h2>{story.title}</h2>
            <p>Jo barely spoke at dinner. Three people at the table remember it differently. Take each of their seats.</p>
            <Link className="action" href={"/guides/" + story.slug}>Read the story <ArrowRight size={18} /></Link>
          </div>
        </section>
      </section>
    </main>
  );
}
