import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import { facets, source } from "../assessments/facets";
import Link from "next/link";
import { factors, items } from "../assessments/big-five/instrument";
import { guides } from "../guides/data";
import { getQuiz } from "@/lib/components/catalog";

export const metadata = publicMetadata({
  title: "Big Five Scoring and Research Methods | MindProfile.io",
  description: "Check the IPIP scoring key, see how reverse scoring works and explore the evidence and limits of our personality tests.",
  alternates: alternates("/science"),
});

export default function Science() {
  return (
    <main className="wrap reading guide" data-art="core-personality">
      <SearchData page={metadata} />
      <p className="kicker">Science &amp; methodology</p>
      <h1>What goes into <em>a score?</em></h1>
      <p className="intro">A questionnaire, its scoring rules and the story you read afterwards can have three different authors. Here is how to trace each part on MindProfile.io.</p>
      <section>
        <h2>The Big Five questionnaire</h2>
        <p>The Big Five uses the IPIP translations provided by <a href="https://www.ipip.ori.org/Greek50-itemBigFiveFactorMarkers.htm">Maria Vakola (Greek)</a> and <a href="https://www.ipip.ori.org/SpanishBig-FiveFactorMarkers.htm">Rodrigo de Oliveira (Spanish)</a>. MindProfile.io translated the shorter scales and the German, Brazilian Portuguese and French Big Five items. We used machine assistance for parts of the site. The translated assessments have not been independently validated on this site.</p>
        <p>Our <Link href="/assessments/big-five">Big Five assessment</Link> uses the 50 statements in the <a href="https://ipip.ori.org/new_ipip-50-item-scale.htm">International Personality Item Pool sample</a>. The IPIP scales were designed to measure the five broad factors described in <a href="https://doi.org/10.1037/1040-3590.4.1.26">Goldberg’s 1992 paper on personality markers</a>. The IPIP provides the public-domain items and scoring key.</p>
        <p>MindProfile.io wrote the explanations and reflection questions. We have no independent scientific review of this implementation or validation study with our visitors. We offer these scores for personal reflection. Do not use them to diagnose a condition, screen job candidates or make treatment decisions.</p>
      </section>
      <section>
        <h2>Why a four can count as two</h2>
        <p>Suppose you rate both “Am always prepared” and “Leave my belongings around” as moderately accurate. Preparation points towards conscientiousness, so the first four stays four. The second runs the other way. Subtracting four from six gives two. Together the answers contribute six points.</p>
        <p>Two neutral answers also give six. The person who packs a suitcase days in advance and leaves clothes on the floor can end up with the same total as someone who does neither very often. Look for those contrasts before drawing conclusions.</p>
        <p>Each scale adds ten responses, with a possible sum of 10 to 50. We require every item and calculate no overall personality score. A 40 means an average of four after scoring. It gives no ranking against other people.</p>
        <p><Link href="/guides/reverse-scoring#calculator">Try the scoring calculator →</Link></p>
        <details className="my-8 border-y border-white/20 py-5">
          <summary className="cursor-pointer text-purple-200">Inspect the scoring key by statement number</summary>
          {factors.map(([name], factor) => (
            <div key={name} className="mt-5">
              <h3 className="font-semibold">{name}</h3>
              {[false, true].map(reverse => (
                <div key={String(reverse)} className="text-slate-300">
                  {reverse ? "Reverse (6 − rating)" : "Keep rating"} · {items.flatMap((item, i) =>
                    item.factor === factor && item.reverse === reverse ? [i + 1] : []
                  ).join(", ")}
                </div>
              ))}
            </div>
          ))}
        </details>
        <p><Link href="/guides/big-five-scores">How to read your Big Five scores →</Link></p>
        <p>Compare the <a href="https://ipip.ori.org/newBigFive5broadKey.htm">five 10-item keys</a> and <a href="https://ipip.ori.org/newScoringInstructions.htm">IPIP scoring instructions</a>. Reliability estimates reported there describe responses in the source samples. We have no corresponding estimate for MindProfile.io users.</p>
      </section>
      <section id="facets">
        <h2>Five short IPIP scales</h2>
        <p>A facet describes a narrower tendency within a broad trait. Someone can enjoy talking with strangers and still be reluctant to take charge. The <Link href="/assessments">short assessments</Link> let you look at one tendency without completing a whole inventory.</p>
        {facets.map(f => (
          <p key={f.slug}><Link href={"/assessments/" + f.slug}>{f.name}</Link> · {f.domain} · <a href={source(f.slug)}>IPIP {f.code} scoring key</a><br/>{f.scope}</p>
        ))}
        <p>These are public-domain IPIP scales corresponding to facets of the NEO model. We present each separately, alternating positive and reverse items where possible. The ten ratings follow the same 1–5 scoring rule explained above. Each total stands alone. You cannot infer a full domain score from one facet.</p>
        <p>The source’s reliability figures describe its samples. They do not establish reliability for our two-screen format. We have no local norms or independent validation of these standalone reports. MindProfile.io wrote the scenarios and examples, and selected two published statements for discussion in each report. These pairs do not form additional scales.</p>
      </section>
      <section>
        <h2>Nine exploratory quizzes</h2>
        <p>Our <Link href="/quiz">original quizzes</Link> use our own items and <Link href="/about#scoring">scoring rules</Link>. Even the 50-question Deep Personality Scan differs from the IPIP assessment. It asks about agreement and reports emotional sensitivity. The IPIP asks about accuracy and reports emotional stability. You cannot convert one score into the other.</p>
        <p>These papers inform the companion guides. They do not establish that our quiz categories predict behaviour. Open a topic to see what the research actually covered.</p>
        {guides.map(guide => (
          <details className="border-b border-white/15 py-4" key={guide.slug}>
            <summary className="cursor-pointer">{getQuiz(guide.quiz).title} · {guide.title}</summary>
            <p><a href={guide.url}>{guide.source}</a></p>
            <p><Link href={"/guides/" + guide.slug}>Read our interpretation →</Link></p>
          </details>
        ))}
      </section>
      <section>
        <h2>Version history</h2>
        <p>Altruism and orderliness · IPIP A3 and C2</p>
        <p>Short scales v1.0 · First English release of E3, C1 and O4. Original IPIP wording and scoring directions, with five statements per screen. Results stay in page memory.</p>
        <p>Big Five v1.0 · First English release. We kept the IPIP sample’s wording, order, five response options and scoring directions. We shortened the instructions and split the form into ten screens of five statements. Answers stay in page memory.</p>
        <p>Found a discrepancy? <Link href="/contact">Send the statement number and version</Link> without your responses. Our <Link href="/editorial-policy">editorial policy</Link> explains how we handle corrections.</p>
      </section>
    </main>
  );
}
