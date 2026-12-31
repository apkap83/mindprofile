import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { quizzes, topics } from "@/lib/components/catalog";


export const metadata = publicMetadata({
  alternates: alternates("/quiz"),
  title: "9 Free Personality Quizzes on Habits and Relationships | MindProfile.io",
  description: "Compare nine quizzes by topic and length. Explore how you make decisions, respond to stress and spend time with friends.",
});

export default function QuizDirectory() {
  return (
    <main className="wrap library" data-art="relationships-and-social-energy">
      <SearchData page={metadata} />
      <p className="kicker">Exploratory quizzes</p>
      <h1>What are you <em>curious about?</em></h1>
      <p className="intro">Choose a topic or start with a shorter, 20-question quiz. All {quizzes.length} quizzes are free, with results on completion.</p>
      <p className="mt-4 text-slate-300">Looking for a published questionnaire? <Link className="text-purple-200 underline" href="/assessments">Browse the Big Five and three focused scales</Link>.</p>
      <nav className="jump" aria-label="Quiz topics">
        {topics.map(topic => <a key={topic.id} href={`#${topic.id}`}>{topic.name}</a>)}
      </nav>
      {topics.map((topic, i) => (
        <section id={topic.id} key={topic.id} className="group-row">
          <div><p className="kicker">0{i + 1}</p><h2>{topic.name}</h2></div>
          <div>
            {quizzes.filter(q => q.topic === i).map(q => (
              <Link className="entry" key={q.slug} href={q.href}>
                <span>{q.count} questions</span><ArrowUpRight size={22} />
                <h3>{q.title}</h3><p>{q.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
