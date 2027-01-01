import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import { Marginalia } from "../Marginalia";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuiz, topics } from "@/lib/components/catalog";
import { facets } from "@/app/assessments/facets";
import { methods } from "../methods";
import { bigFiveGuides } from "../bigFive";
import { guides, allGuides } from "../data";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return allGuides.map(({ slug }) => ({ slug }));
}

async function findGuide({ params }: Props) {
  const { slug } = await params;
  return allGuides.find(g => g.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const guide = await findGuide(props);
  return publicMetadata(pageInfo(guide));
}

function pageInfo(guide: Awaited<ReturnType<typeof findGuide>>) {
  return {
    title: guide.title + " | MindProfile.io",
    description: guide.intro,
    alternates: alternates("/guides/" + guide.slug),
  };
}

export default async function Guide(props: Props) {
  const guide = await findGuide(props);
  const words = [guide.intro, ...guide.sections.flat(), "explanation" in guide ? guide.explanation : ""].join(" ").trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 210);
  const quiz = guide.quiz ? getQuiz(guide.quiz) : null;
  const method = methods.find(g => g.slug === guide.slug);
  const linkedFacets = facets.filter(f => f.guide === guide.slug || ("domainGuide" in f && f.domainGuide === guide.slug));
  const related = quiz
    ? [...guides, ...methods].filter(g => g !== guide && getQuiz(g.quiz).topic === quiz.topic)
    : bigFiveGuides.filter(g => g !== guide);
  return (
    <main className="wrap reading guide" data-art={topics[quiz?.topic ?? 0].id}>
      <SearchData page={pageInfo(guide)} citation={guide.url} />
      <Link href="/guides" className="kicker">All guides</Link>
      <h1>{guide.title}</h1>
      <p className="intro">{guide.intro}</p>
      <p className="byline">By <Link href="/about">MindProfile.io</Link> · {minutes} min read · <Link href="/editorial-policy">Editorial policy</Link></p>
      {guide.sections.map(([heading, ...paragraphs], index) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map(text => <p key={text}>{text}</p>)}
          <Marginalia slug={guide.slug} index={index} />
        </section>
      ))}
      {method && (
        <section>
          <h2>Check your understanding</h2>
          <details className="experiment">
            <summary className="cursor-pointer py-3 font-semibold text-purple-200">{method.question}</summary>
            <p>{method.explanation}</p>
          </details>
        </section>
      )}
      <aside className="reflect">
        <p className="kicker">Research behind this guide</p>
        <a className="block my-4 underline underline-offset-4" href={guide.url}>{guide.source}</a>
        {method ? <small>Worked examples are illustrative. These sources do not validate MindProfile quizzes.</small> : quiz ? <small>The scenarios and exercises are illustrative. The study did not evaluate our quiz.</small> : <small>These examples illustrate the scale. Individual scores have no diagnostic use.</small>}
      </aside>
      {quiz ? (
        <Link className="action" href={quiz.href}>Related quiz · {quiz.title}</Link>
      ) : (
        <Link className="action" href="/assessments/big-five">Take the Big Five test →</Link>
      )}
      {method && <p><Link href="/assessments/big-five">Take the Big Five test →</Link></p>}
      {linkedFacets.map(facet => (
        <p key={facet.slug}><Link href={"/assessments/" + facet.slug + "#compare"}>{facet.name} · Compare two fictional answers →</Link></p>
      ))}
      <nav className="mt-12" aria-label="Related guides">
        <h2>More on this topic</h2>
        {related.map(g => <Link className="entry" key={g.slug} href={"/guides/" + g.slug}>{g.title} →</Link>)}
      </nav>
    </main>
  );
}
