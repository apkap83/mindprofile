import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { factors } from "./instrument";

export const metadata = {
  title: "Free Big Five personality assessment | MindProfile.io",
  description: "Complete the 50-item IPIP questionnaire and explore five personality tendencies. No account required. Scores calculated in your browser.",
  alternates: alternates("/assessments/big-five"),
};

export default function BigFive() {
  return (
    <main className="wrap reading guide" data-art="core-personality">
      <p className="kicker">Published questionnaire · IPIP · v1.0</p>
      <h1>The Big Five <em>personality assessment</em></h1>
      <p className="intro">You might enjoy meeting strangers and still prefer to listen at dinner. Fifty short statements let you describe those differences across five separate scales.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Start a fresh document without Auto ads. */}
      <a className="action" href="/assessments/big-five/start">Start the assessment →</a>
      <p className="note mt-4">Free · Ten steps · No sign-up. Your answers stay in this page’s memory. Reloading clears them.</p>
      <section>
        <h2>Five ways to read your answers</h2>
        <dl>{factors.map(([name, text]) => (
          <div className="border-b border-white/15 py-4 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6" key={name}>
            <dt className="text-purple-200">{name}</dt>
            <dd className="text-slate-300">{text}</dd>
          </div>
        ))}</dl>
      </section>
      <section>
        <h2>Before you begin</h2>
        <p>Think of a few ordinary days. If you speak up every morning at work but rarely in a group of new people, give both settings a place in your answer. You can go back and change a rating before finishing.</p>
        <p>The International Personality Item Pool supplies the statements and scoring key. MindProfile.io supplies a reflection question for each result. This is a self-report exercise with no diagnostic interpretation or independent review of our implementation.</p>
        <p><Link href="/science">Read the evidence, scoring rules and limitations →</Link></p>
      </section>
    </main>
  );
}
