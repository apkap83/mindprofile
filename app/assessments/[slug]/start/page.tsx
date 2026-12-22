import { notFound } from "next/navigation";
import { facets } from "../../facets";
import Session from "./Session";

export const metadata = { title: "IPIP assessment | MindProfile.io", robots: { index: false, follow: true } };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const facet = facets.find(f => f.slug === slug) ?? notFound();
  return <Session key={slug} facet={facet} />;
}
