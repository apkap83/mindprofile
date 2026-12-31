import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import QuizLandingHero from "@/lib/components/QuizLandingHero";

export const metadata = publicMetadata({
  alternates: alternates("/quiz/mindset-and-growth/builder-or-dreamer"),
  title: "Builder or Dreamer? A Project Style Quiz | MindProfile.io",
  description: "Follow a neighbourhood recording project through 20 decisions. See whether you tend to imagine possibilities, test ideas or organise the next step.",
});

const approaches = [
  ["Visionary Dreamer", "You picture a map where someone can tap a street corner and hear what stood there fifty years ago. That picture changes your opening question. Instead of asking for a life story, you ask which shop your neighbour still calls by its old name."],
  ["Practical Builder", "You book the quiet room at the library for Saturday and ask one neighbour to bring a photograph. Now you have a date. You also discover a snag while there’s still time to fix it. The library closes at noon."],
  ["Freedom Explorer", "You try the same question twice, once at a kitchen table and once on a walk. Halfway down the street your neighbour stops at a bricked-up doorway and remembers where the delivery boys used to wait. You keep the walk."],
  ["Growth Master", "You listen back to a minute of conversation. Each time the speaker pauses, you hear yourself supply the next word. On the second take you let the silence run. The speaker finishes the sentence quite differently."],
];

export default function BuilderOrDreamerPage() {
  return (
    <main className="essay wrap">
      <SearchData page={metadata} />
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero slug="builder-or-dreamer" />
        <section className="project-study">
          <h2>One street, four ways to start</h2>
          <p>
            Imagine your library has lent you a recorder for a weekend. You want
            to collect memories of the street where you live. A neighbour has
            agreed to a practice interview and you have Friday evening to prepare.
            What gets the first half hour?
          </p>
          <dl>
            {approaches.map(([title, example]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{example}</dd>
              </div>
            ))}
          </dl>
          <h2>What a split score looks like</h2>
          <p>
            Each of your 20 choices adds one point to one pattern. Say you
            picked seven Dreamer answers, seven Builder, four Explorer and
            two Master. The first two share the lead. Switching just one
            Dreamer answer to Builder makes it 6–8. The headline changes,
            even though 19 of your answers stayed the same.
          </p>
          <p>
            Look back at the map and the library booking. Which would you do
            unprompted? Which would you do because you have to return the
            recorder on Monday? A deadline can make the two look remarkably
            similar on a score sheet.
          </p>
          <h2>A fifteen-minute trial</h2>
          <p>
            Take a project from your own notes. Spend five minutes sketching
            what a stranger would see when it’s finished. Use the next ten
            to make one piece they could try today. For the street map, that
            might be a hand-drawn corner with a single sentence in your own voice.
          </p>
          <p>
            Where did you go past the timer? Write down the exact thing you
            wanted another minute for. That detail may be more useful when you
            plan tomorrow’s work than the name at the top of your result.
          </p>
        </section>
      </div>
    </main>
  );
}
