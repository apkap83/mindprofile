import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { notFound } from "next/navigation";
import { facets, source } from "../facets";

type Props = { params: Promise<{ slug: string }> };
async function findFacet({ params }: Props) {
  const { slug } = await params;
  return facets.find(f => f.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const f = await findFacet(props);
  return publicMetadata(pageInfo(f));
}

function pageInfo(f: Awaited<ReturnType<typeof findFacet>>) {
  return {
    title: f.name + " assessment · IPIP " + f.code + " | MindProfile.io",
    description: f.intro,
    alternates: alternates("/assessments/" + f.slug),
  };
}

export default async function FacetPage(props: Props) {
  const f = await findFacet(props);
  return (
    <main className="wrap reading guide" data-art={f.art}>
      <SearchData page={pageInfo(f)} />
      <Link href="/assessments" className="kicker">Assessments · {f.domain} · IPIP {f.code}</Link>
      <h1>{f.name}</h1>
      <p className="intro">{f.intro}</p>
      {/* A new document prevents existing ad scripts from entering the session. */}
      <a className="action" href={`/assessments/${f.slug}/start`}>Start assessment →</a>
      <p className="note mt-4">10 statements · Two steps · Free. Your ratings stay in page memory and clear on reload.</p>
      <section>
        <h2>{f.lens}</h2>
        <p>{f.scene}</p>
        <p>{f.scope}</p>
        <p><Link href={"/guides/" + f.guide}>Big Five · {f.domain} →</Link></p>
        <h2>Reading your result</h2>
        <p>You’ll see a total from 10 to 50 and a breakdown of all ten answers. Some statements point in the opposite direction and are scored in reverse. Each answer counts equally.</p>
        <p>We use the <a href={source(f.slug)}>published IPIP {f.code} scale</a> on its own. MindProfile.io wrote the examples and reflection prompts. This version has no independent validation or diagnostic use. <Link href="/science#facets">See the method and limitations.</Link></p>
      </section>
    </main>
  );
}
