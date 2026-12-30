import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FacetCards from "./FacetCards";

export const metadata = {
  title: "IPIP Personality Tests and Short Scales | MindProfile.io",
  description: "Choose the 50-item Big Five questionnaire or try a 10-item test of assertiveness, self-efficacy or adventurousness.",
  alternates: alternates("/assessments"),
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
      <p className="note mt-8">These self-reports are for reflection. The short scales use their own statements and cannot be calculated from your Big Five report. <Link className="underline" href="/science#facets">Read about the evidence and limits.</Link></p>
    </main>
  );
}
