import { publicMetadata } from "@/lib/i18n/publicMetadata";
import ReportSample from "@/lib/components/ReportSample";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { methods } from "../../guides/methods";
import { bigFiveGuides } from "../../guides/bigFive";
import { factors } from "./instrument";

export const metadata = publicMetadata({
  title: "Free Big Five Personality Test (50 IPIP Questions) | MindProfile.io",
  description: "Rate 50 statements and see your five trait scores on a chart. Learn how the IPIP scoring key works and what your results mean. No account required.",
  alternates: alternates("/assessments/big-five"),
});

export default function BigFive() {
  return (
    <main className="wrap reading guide" data-art="core-personality">
      <SearchData page={metadata} />
      <p className="kicker">Published questionnaire · IPIP · v1.0</p>
      <h1>Big Five personality test</h1>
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
      <ReportSample />
      <section>
        <h2>Before you begin</h2>
        <p>Think of a few ordinary days. If you speak up every morning at work but rarely in a group of new people, give both settings a place in your answer. You can go back and change a rating before finishing.</p>
        <p>The International Personality Item Pool supplies the statements and scoring key. MindProfile.io supplies a reflection question for each result. This is a self-report exercise with no diagnostic interpretation or independent review of our implementation.</p>
        <p><Link href="/science">Read the evidence, scoring rules and limitations →</Link></p>
      </section>
      <section>
        <h2>Understanding your Big Five results</h2>
        {[...bigFiveGuides, ...methods.filter(g => ["reverse-scoring", "personality-percentiles", "online-test-reliability"].includes(g.slug))].map(guide => (
          <p key={guide.slug}><Link href={"/guides/" + guide.slug}>{guide.title} →</Link></p>
        ))}
      </section>
    </main>
  );
}
