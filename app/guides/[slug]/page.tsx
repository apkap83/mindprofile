import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuiz } from "@/lib/components/catalog";
import { guides } from "../data";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function findGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find(g => g.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const guide = await findGuide(props);
  return {
    title: guide.title + " | MindProfile.io",
    description: guide.intro,
    alternates: { canonical: "/guides/" + guide.slug },
  };
}

export default async function Guide(props: Props) {
  const guide = await findGuide(props);
  const quiz = getQuiz(guide.quiz);
  const related = guides.filter(g => g !== guide && getQuiz(g.quiz).topic === quiz.topic);
  return (
    <main className="wrap reading guide">
      <Link href="/guides" className="kicker">All guides</Link>
      <h1>{guide.title}</h1>
      <p className="intro">{guide.intro}</p>
      <p className="byline">By <Link href="/about">MindProfile.io</Link> · AI-assisted writing</p>
      {guide.sections.map(([heading, ...paragraphs]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map(text => <p key={text}>{text}</p>)}
        </section>
      ))}
      <aside className="reflect">
        <p className="kicker">Research behind this guide</p>
        <a className="block my-4 underline underline-offset-4" href={guide.url}>{guide.source}</a>
        <small>The scenarios and exercises are illustrative. The study did not evaluate our quiz.</small>
      </aside>
      <Link className="action" href={quiz.href}>Related quiz · {quiz.title}</Link>
      <nav className="mt-12" aria-label="Related guides">
        <h2>More on this topic</h2>
        {related.map(g => <Link className="entry" key={g.slug} href={"/guides/" + g.slug}>{g.title} →</Link>)}
      </nav>
    </main>
  );
}
