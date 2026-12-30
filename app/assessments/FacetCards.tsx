import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { facets } from "./facets";

function TraitArt({ slug }: { slug: typeof facets[number]["slug"] }) {
  return (
    <svg className="trait-art" aria-hidden="true" viewBox="0 0 140 86" fill="none" stroke="currentColor">
      {slug === "assertiveness" ? <>
        {[0, 1, 2, 3, 4].map(i =>
          <path key={i} opacity={1 - i * .15} d={`M${8+i*12} 12 q${30+i*3} 31 0 62`} />)}
        <path d="M6 43H118m-9-9 9 9-9 9"/>
        <circle cx="23" cy="43" r="4" fill="currentColor"/>
      </> : slug === "self-efficacy" ? <>
        {[9, 18, 27, 36].map(r =>
          <circle key={r} cx="51" cy="43" r={r} opacity={1 - r / 52}/>)}
        <path d="M51 43 112 9m-19 10 5-11 13-6-4 9 10 2-13 7Z"/>
        <circle cx="51" cy="43" r="4" fill="currentColor"/>
      </> : <>
        <circle cx="80" cy="32" r="24" opacity=".45"/>
        <circle cx="80" cy="32" r="5" fill="currentColor"/>
        {[0, 1, 2, 3, 4].map(i =>
          <path key={i} opacity={1 - i * .16} transform={`translate(0 ${i*5})`} d="M2 57 42 21 81 57M65 42 96 24 133 57"/>)}
      </>}
    </svg>
  );
}

export default function FacetCards({ showDomain = false }: { showDomain?: boolean }) {
  return (
    <div className="short-grid">
      {facets.map(facet => (
        <Link key={facet.slug} href={"/assessments/" + facet.slug}>
          <TraitArt slug={facet.slug}/>
          <ArrowUpRight aria-hidden="true" size={20}/>
          <h3>{facet.name}</h3>
          <p>{facet.intro}</p>
          <div className="test-meta">
            <span>10 statements</span>
            <span>~2 min</span>
          </div>
          {showDomain && <small>{facet.domain} · IPIP {facet.code}</small>}
        </Link>
      ))}
    </div>
  );
}
