import { facets } from "./facets";
import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FacetCards from "./FacetCards";

export const metadata = publicMetadata({
  title: "IPIP Personality Tests and Short Scales | MindProfile.io",
  description: "Compare the Big Five with short tests of assertiveness, self-efficacy, adventurousness, altruism and orderliness.",
  alternates: alternates("/assessments"),
});

const questions = {
  altruism: "When do I offer help without being asked?",
  orderliness: "How much structure do I like in daily tasks?",
  assertiveness: "How readily do I speak up when a group needs direction?",
  "self-efficacy": "How confident do I feel about handling difficult tasks?",
  adventurousness: "How often do I choose unfamiliar experiences?",
};

export default function Assessments() {
  return (
    <main className="wrap library" data-art="core-personality">
      <SearchData page={metadata} />
      <p className="kicker">International Personality Item Pool</p>
      <h1>Personality <em>assessments</em></h1>
      <p className="intro">Start with a broad profile or look closely at one tendency. Each assessment is free and scored in your browser.</p>
      <aside className="feature assessment-feature">
        <div><p className="kicker">Five traits · 50 statements <span>· ~10 min</span></p>
          <h2>Big Five</h2><p>Explore how five broad tendencies show up across your everyday choices.</p></div>
        <Link className="action" href="/assessments/big-five">Explore the Big Five <ArrowUpRight size={18}/></Link>
      </aside>
      <h2 className="pt-12">One trait at a time</h2>
      <FacetCards showDomain/>
      <aside className="feature my-12">
        <div>
          <h2>Cognitive challenges</h2>
          <p>Explore 1,040 free puzzles, from riddles to mirror grids. Try the daily challenge or practise at your own pace.</p>
        </div>
        <Link className="action" href="/assessments/cognitive">Explore the puzzles →</Link>
      </aside>
      <section className="test-choice">
        <h2>Which personality test should I take?</h2>
        <p>Choose the <Link href="/assessments/big-five">Big Five</Link> if you want to compare five traits in one chart. For a specific question, start with a short assessment.</p>
        <dl>
          {facets.map(facet => (
            <div key={facet.slug}>
              <dt>{questions[facet.slug]}</dt>
              <dd><Link href={"/assessments/" + facet.slug}>{facet.name} →</Link></dd>
            </div>
          ))}
        </dl>
        <p><Link href="/guides/big-five-scores">How to read your Big Five scores →</Link></p>
      </section>
      <p className="note mt-8">These self-reports are for reflection. The short scales use their own statements and cannot be calculated from your Big Five report. <Link className="underline" href="/science#facets">Read about the evidence and limits.</Link></p>
    </main>
  );
}
