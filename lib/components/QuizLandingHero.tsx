import { allGuides } from "@/app/guides/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getQuiz, topics } from "./catalog";

export default function QuizLandingHero({ slug }: { slug: string }) {
  const quiz = getQuiz(slug);
  const topic = topics[quiz.topic];
  const reading = allGuides.filter(g => g.quiz === slug);
  return (
    <header className="quiz-lead" data-art={topic.id}>
      <Link href={`/quiz#${topic.id}`} className="kicker">{topic.name}</Link>
      <h1>{quiz.title}</h1>
      <p className="intro">{quiz.description}</p>
      {slug === "deep-personality" && (
        <p className="mt-4 max-w-prose">This is our own exploratory quiz. For the published IPIP questionnaire, <Link className="text-purple-200 underline" href="/assessments/big-five">choose Big Five</Link>.</p>
      )}
      <div className="begin">
        <a className="action" href={quiz.href + "/start"}>Start quiz <ArrowRight size={18} /></a>
        <span>{quiz.count} questions · Free · No sign-up</span>
      </div>
      <p className="note">Sharing your result is optional. Your answers stay on this page unless you choose to share. Your result is a starting point for reflection, not a clinical assessment.</p>
      <aside className="reflect">
        <p className="kicker">{quiz.sceneTitle}</p>
        <p className="mt-4 max-w-prose leading-7 text-slate-300">{quiz.scene}</p>
        <p>{quiz.reflection}</p>
      </aside>
      {reading.map(guide => <Link key={guide.slug} className="block my-5 text-purple-200 underline underline-offset-4" href={"/guides/" + guide.slug}>Related reading · {guide.title}</Link>)}
    </header>
  );
}
