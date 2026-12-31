import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getQuiz, topics } from "@/lib/components/catalog";
import { bigFiveGuides } from "./bigFive";
import { methods } from "./methods";
import { guides } from "./data";

export const metadata = publicMetadata({
  title: "Personality and Big Five Guides | MindProfile.io",
  description: "Learn to read a Big Five score, explore everyday behaviour and try practical exercises with links to the original research.",
  alternates: alternates("/guides"),
});

export default function Guides() {
  return (
    <main className="wrap library" data-art="core-personality">
      <SearchData page={metadata} />
      <p className="kicker">MindProfile.io guides</p>
      <h1>Everyday life, <em>observed.</em></h1>
      <p className="intro">Start with a familiar situation. Try a short exercise, then follow the research behind the idea. No quiz required.</p>
      <nav className="jump" aria-label="Guide topics">
        <a href="#methods">Understanding tests</a>
        <a href="#big-five">Big Five</a>
        {topics.map(topic => <a key={topic.id} href={`#${topic.id}`}>{topic.name}</a>)}
      </nav>
      <section className="group-row" id="methods">
        <div><p className="kicker">01</p><h2>Understanding tests</h2></div>
        <div>
          {methods.map(guide => (
            <Link prefetch={false} className="entry" href={"/guides/" + guide.slug} key={guide.slug}>
              <ArrowUpRight aria-hidden="true" size={20} />
              <h3>{guide.title}</h3>
              <p>{guide.intro}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="group-row" id="big-five">
        <div><p className="kicker">02</p><h2>Big Five</h2></div>
        <div>
          {bigFiveGuides.map(guide => (
            <Link className="entry" href={"/guides/" + guide.slug} key={guide.slug}>
              <ArrowUpRight size={20} />
              <h3>{guide.title}</h3>
            </Link>
          ))}
        </div>
      </section>
      {topics.map((topic, index) => (
        <section className="group-row" id={topic.id} key={topic.id}>
          <div><p className="kicker">0{index + 3}</p><h2>{topic.name}</h2></div>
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
