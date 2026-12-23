import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getQuiz, topics } from "@/lib/components/catalog";
import { guides } from "./data";

export const metadata = {
  title: "Guides to everyday behaviour | MindProfile.io",
  description: "Explore personality, emotions, habits and friendship with practical exercises and links to original research.",
  alternates: alternates("/guides"),
};

export default function Guides() {
  return (
    <main className="wrap library" data-art="core-personality">
      <p className="kicker">MindProfile.io guides</p>
      <h1>Everyday life, <em>observed.</em></h1>
      <p className="intro">Start with a familiar situation. Try a short exercise, then follow the research behind the idea. No quiz required.</p>
      <nav className="jump" aria-label="Guide topics">
        {topics.map(topic => <a key={topic.id} href={`#${topic.id}`}>{topic.name}</a>)}
      </nav>
      {topics.map((topic, index) => (
        <section className="group-row" id={topic.id} key={topic.id}>
          <div><p className="kicker">0{index + 1}</p><h2>{topic.name}</h2></div>
          <div>
            {guides.filter(g => getQuiz(g.quiz).topic === index).map(guide => (
              <Link className="entry" href={"/guides/" + guide.slug} key={guide.slug}>
                <ArrowUpRight size={20} />
                <h3>{guide.title}</h3>
                <p>{guide.intro}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
