import Link from "next/link";

export const metadata = {
  title: "Builder or Dreamer? Understanding Your Growth Mindset | MindProfile",
  description:
    "Are you a builder who turns ideas into action or a dreamer who imagines possibilities? Discover the strengths, challenges, and growth patterns behind both personality styles.",
};

export default function BuilderOrDreamerPage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            Mindset & Growth
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-bold md:text-7xl">
          Builder or Dreamer?
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Link
            href="/quiz/mindset-and-growth/builder-or-dreamer/start"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-lg font-semibold text-black shadow-xl transition-all hover:scale-105"
          >
            Start The Quiz
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
            <span>⏱ 3–5 min</span>
            <span>•</span>
            <span>20 questions</span>
            <span>•</span>
            <span>Free</span>
          </div>
        </div>

        <p className="mb-10 max-w-4xl text-xl leading-9 text-slate-200">
          Some people naturally focus on turning ideas into reality. Others are
          energized by possibilities, imagination, and future visions. Neither
          approach is better. Both represent valuable ways of thinking, growing,
          and creating a meaningful life.
        </p>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            What Does It Mean To Be A Builder Or A Dreamer?
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            Builders are action-oriented. They enjoy making progress, solving
            problems, organizing plans, and seeing tangible results. Their focus
            is often on execution.
          </p>

          <p className="leading-8 text-slate-100">
            Dreamers are possibility-oriented. They enjoy imagining what could
            be, exploring ideas, questioning limits, and creating new visions.
            Their focus is often on inspiration and potential.
          </p>
        </section>

        <section className="mb-20 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-emerald-400/20 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold">Traits Of A Builder</h2>

            <ul className="space-y-4 text-slate-100">
              <li>✓ Focuses on goals and results</li>
              <li>✓ Enjoys structure and planning</li>
              <li>✓ Values discipline and consistency</li>
              <li>✓ Learns through action</li>
              <li>✓ Takes satisfaction from progress</li>
              <li>✓ Prefers execution over endless discussion</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-sky-400/20 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold">Traits Of A Dreamer</h2>

            <ul className="space-y-4 text-slate-100">
              <li>✓ Sees possibilities others miss</li>
              <li>✓ Highly imaginative and creative</li>
              <li>✓ Enjoys exploring ideas and concepts</li>
              <li>✓ Challenges conventional thinking</li>
              <li>✓ Motivated by inspiration and vision</li>
              <li>✓ Naturally future-oriented</li>
            </ul>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">The Strength Of Builders</h2>

          <p className="mb-5 leading-8 text-slate-100">
            Builders make things happen. While others are still discussing
            possibilities, builders are taking action, solving problems, and
            moving projects forward.
          </p>

          <p className="leading-8 text-slate-100">
            Their ability to remain focused and committed often allows them to
            achieve goals that others abandon halfway through.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">The Strength Of Dreamers</h2>

          <p className="mb-5 leading-8 text-slate-100">
            Dreamers expand what seems possible. They often generate innovative
            ideas, imagine alternative futures, and inspire others to think
            beyond current limitations.
          </p>

          <p className="leading-8 text-slate-100">
            Many breakthroughs begin as ideas that initially seemed unrealistic.
            Dreamers provide the vision that builders later bring to life.
          </p>
        </section>

        <section className="mb-20 rounded-3xl border border-amber-400/20 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">Common Challenges</h2>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-2xl font-semibold">
                Builder Challenges
              </h3>

              <ul className="space-y-3 text-slate-100">
                <li>• Becoming overly focused on productivity</li>
                <li>• Ignoring creative possibilities</li>
                <li>• Difficulty slowing down and reflecting</li>
                <li>• Becoming impatient with uncertainty</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-2xl font-semibold">
                Dreamer Challenges
              </h3>

              <ul className="space-y-3 text-slate-100">
                <li>• Struggling to turn ideas into action</li>
                <li>• Losing motivation after initial excitement</li>
                <li>• Becoming trapped in possibilities</li>
                <li>• Difficulty maintaining consistency</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            The Most Successful People Combine Both
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            The most effective growth mindset often combines the strengths of
            both styles. Vision without action remains a dream. Action without
            vision can become routine and uninspired.
          </p>

          <p className="leading-8 text-slate-100">
            Builders benefit from thinking bigger. Dreamers benefit from acting
            sooner. Personal growth happens when imagination and execution work
            together.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            Which Style Sounds More Like You?
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "I enjoy setting goals and tracking progress.",
              "I often imagine exciting possibilities for the future.",
              "I prefer action over endless planning.",
              "I frequently think about what could be improved.",
              "I gain satisfaction from completing difficult tasks.",
              "I become energized by new ideas and inspiration.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/15 bg-black/50 p-6 text-slate-100 backdrop-blur-md"
              >
                {item}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
