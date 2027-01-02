import CognitivePreview from "./assessments/cognitive/Preview";
import { publicMetadata } from "@/lib/i18n/publicMetadata";
import FacetCards from "./assessments/FacetCards";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Daily from "@/lib/components/Daily";
import { guides } from "./guides/data";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { total } from "./assessments/cognitive/puzzles";
import { locales } from "@/lib/i18n/languages.mjs";
import { topics, quizzes, getQuiz } from "@/lib/components/catalog";

export const metadata = publicMetadata({
  title: "Free Personality Tests and Quizzes | MindProfile.io",
  alternates: alternates("/"),
  description: "Take the free Big Five personality test or explore shorter quizzes about habits, emotions and relationships. See your results without signing up.",
});

export default function Home() {
  const story = guides.find(g => g.slug === "personality-and-context")!;
  const first = getQuiz("builder-or-dreamer");
  return (
    <main>
      <SearchData page={metadata} />
      <section className="cover">
        <div className="portrait" aria-hidden="true">
          <Image src="/img/landing-background-image.webp" alt="" fill priority sizes="100vw" />
          <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMin slice" fill="none">
            <g stroke="currentColor" strokeWidth=".38">
              <ellipse cx="214" cy="122" rx="136" ry="55" transform="rotate(-27 214 122)" />
              <ellipse cx="214" cy="122" rx="136" ry="55" transform="rotate(27 214 122)" />
              <circle cx="214" cy="122" r="112" strokeDasharray="1 3" />
            </g>
            <g fill="currentColor">
              <circle cx="335" cy="60" r="1.8" />
              <circle cx="93" cy="184" r="1.8" />
              <circle cx="335" cy="184" r="1.8" />
              <path d="M214 3Q214 10 221 10Q214 10 214 17Q214 10 207 10Q214 10 214 3" />
            </g>
          </svg>
        </div>
        <div className="wrap">
          <p className="kicker">Personality &amp; self-reflection</p>
          <h1>How well do you<br /><em>know yourself?</em></h1>
          <p className="intro">Explore your personality with the Big Five or try a fresh logic puzzle every day.</p>
          <div className="home-actions">
            {/* Start with a fresh document so public tracking scripts stay off the questionnaire. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="action" href="/assessments/big-five/start">Take the Big Five test <ArrowRight size={19} /></a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="action quiz-action" href="/puzzles/daily">Play today’s puzzle <ArrowRight size={19} /></a>
          </div>
          <p className="home-free"><Check size={16}/> Free · Instant results · No sign-up</p>
          <div className="home-stats">
            <Link href="/assessments/cognitive"><b>{total}</b> Puzzles</Link>
            <Link href="/quiz"><b>{quizzes.length}</b> Quizzes</Link>
            <span><b>{locales.length}</b> Languages</span>
          </div>
        </div>
      </section>
      <section className="wrap shelf">
        <CognitivePreview/>
        <section className="short-tests" aria-labelledby="short-title">
          <p className="kicker">Short assessments</p>
          <h2 id="short-title">One trait at a time</h2>
          <FacetCards/>
          <Link className="compare-tests" href="/assessments">Compare all assessments <ArrowRight size={18} /></Link>
        </section>
        <Daily />
        <section className="home-science" aria-labelledby="science-title">
          <div>
            <p className="kicker">The science behind the Big Five</p>
            <h2 id="science-title">How the Big Five <em>works</em></h2>
            <p className="intro">Our Big Five assessment uses 50 statements and the published scoring key from the International Personality Item Pool (IPIP). You get a separate score for each trait, from extraversion to imagination.</p>
            <p className="note">MindProfile.io wrote the reflections that accompany your scores. Our implementation has not been independently validated.</p>
            <Link href="/science">See the research and scoring key <ArrowRight size={17} /></Link>
          </div>
          <aside>
            <p className="kicker">A scoring example</p>
            <h3>One rating, two meanings</h3>
            <p>Suppose both statements feel moderately accurate. The same rating of 4 contributes differently to conscientiousness.</p>
            <dl>
              <div><dt>“Am always prepared.”</dt><dd>4 points</dd></div>
              <div><dt>“Leave my belongings around.”</dt><dd>2 points</dd></div>
            </dl>
            <p>The second statement runs in the opposite direction, so the key reverses the rating (6 − 4 = 2).</p>
          </aside>
        </section>
        <p className="kicker">Exploratory quizzes · Four areas of reflection</p>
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
        <section className="home-science home-premium" aria-labelledby="premium-title">
          <div>
            <p className="kicker">Big Five Premium</p>
            <h2 id="premium-title">Put your results into practice</h2>
            <p className="intro">See how each of your five traits can shape an everyday situation, from joining a conversation to planning a busy week.</p>
            <ul>
              <li><Check aria-hidden="true" size={18} />Get practical suggestions based on your scores.</li>
              <li><Check aria-hidden="true" size={18} />Choose one small change to try for seven days.</li>
              <li><Check aria-hidden="true" size={18} />Print your report or save it as a PDF.</li>
            </ul>
            <p className="font-semibold">€9.99 once · No subscription</p>
            <Link href="/assessments/big-five" className="mt-4">Start with the free Big Five test <ArrowRight size={17} /></Link>
          </div>
          <aside aria-labelledby="payments-title">
            <h3 id="payments-title">Tests and payments</h3>
            <details>
              <summary>Are the tests free?</summary>
              <p>Yes. All tests, quizzes and standard results are free. Only the optional Big Five Premium report costs money.</p>
            </details>
            <details>
              <summary>Do I need a subscription?</summary>
              <p>No. Big Five Premium is an optional report you can buy after saving your results to a verified account.</p>
            </details>
            <details>
              <summary>Will I pay again if I retake the test?</summary>
              <p>No. Your purchase covers updated reports every time you retake the Big Five on the same account. There are no recurring charges.</p>
            </details>
            <details>
              <summary>How do I buy the Big Five Premium report?</summary>
              <p>After the free Big Five test, open the Premium section of your results. Sign in if needed, save your scores to your account and select “Continue to Stripe” to pay €9.99 once. We never send your scores or answers to Stripe.</p>
            </details>
          </aside>
        </section>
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
