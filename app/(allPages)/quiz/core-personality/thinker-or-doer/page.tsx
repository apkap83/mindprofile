import Link from "next/link";

export const metadata = {
  title: "Thinker or Doer: Which Personality Style Are You? | MindProfile",
  description:
    "Explore the difference between thinkers and doers. Learn how reflection, action, planning, decision-making, and personal growth shape your personality style.",
};

export default function ThinkerOrDoerPage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            Core Personality
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-bold md:text-7xl">
          Thinker or Doer?
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Link
            href="/quiz/core-personality/thinker-or-doer/start"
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
          Some people naturally pause, reflect, analyze, and search for meaning
          before making a move. Others learn by acting, experimenting, building,
          and adjusting along the way. These two patterns are often described as
          the thinker and the doer.
        </p>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            What Does It Mean To Be A Thinker Or A Doer?
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            A thinker tends to process life through reflection. They want to
            understand the reason behind choices, people, problems, and future
            possibilities before they act.
          </p>

          <p className="leading-8 text-slate-100">
            A doer tends to process life through action. They often prefer
            movement, experimentation, and direct experience over long periods
            of analysis.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            Signs You May Be A Thinker
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You analyze situations before responding.",
              "You enjoy understanding why people behave the way they do.",
              "You often think through multiple possible outcomes.",
              "You prefer clarity before committing to a decision.",
              "You may need quiet time to process your thoughts.",
              "You are drawn to meaning, patterns, and deeper explanations.",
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

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">Signs You May Be A Doer</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You learn best by trying things directly.",
              "You dislike being stuck in endless planning.",
              "You often prefer progress over perfect preparation.",
              "You feel energized by movement, challenges, and visible results.",
              "You adjust quickly when something does not work.",
              "You would rather test an idea than only think about it.",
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

        <section className="mb-20 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-blue-400/20 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold">Strengths Of Thinkers</h2>

            <ul className="space-y-4 text-slate-100">
              <li>✓ Strong reflection and self-awareness</li>
              <li>✓ Careful decision-making</li>
              <li>✓ Ability to see hidden patterns</li>
              <li>✓ Strategic thinking</li>
              <li>✓ Emotional and intellectual depth</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-emerald-400/20 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold">Strengths Of Doers</h2>

            <ul className="space-y-4 text-slate-100">
              <li>✓ High initiative and momentum</li>
              <li>✓ Practical problem-solving</li>
              <li>✓ Resilience through experience</li>
              <li>✓ Faster experimentation</li>
              <li>✓ Ability to turn ideas into reality</li>
            </ul>
          </div>
        </section>

        <section className="mb-20 rounded-3xl border border-amber-400/20 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">The Hidden Challenge</h2>

          <p className="mb-5 leading-8 text-slate-100">
            Thinkers can sometimes become trapped in analysis. They may wait for
            certainty, clarity, or the perfect plan before moving forward.
          </p>

          <p className="mb-5 leading-8 text-slate-100">
            Doers can sometimes move too quickly. They may act before fully
            understanding the consequences, emotional context, or long-term
            direction.
          </p>

          <p className="leading-8 text-slate-100">
            The healthiest personality style is not pure thinking or pure
            action. It is the ability to reflect enough to act wisely, and act
            enough to avoid getting stuck in thought.
          </p>
        </section>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-8 text-4xl font-bold">Which Style Is Better?</h2>

          <p className="mb-5 leading-8 text-slate-100">
            Neither style is better. Thinkers and doers simply approach growth
            differently. Thinkers often create depth, strategy, and insight.
            Doers often create momentum, results, and real-world progress.
          </p>

          <p className="leading-8 text-slate-100">
            Most people are not completely one or the other. You may be a
            thinker in relationships, a doer at work, or a mix of both depending
            on the situation.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            How To Balance Thinking And Doing
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "Set a deadline for decisions so reflection does not become avoidance.",
              "Take small actions before you feel completely ready.",
              "Use reflection after action to learn faster.",
              "Ask whether you need more information or more courage.",
              "Turn vague ideas into simple next steps.",
              "Measure progress by learning, not only by perfect outcomes.",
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
