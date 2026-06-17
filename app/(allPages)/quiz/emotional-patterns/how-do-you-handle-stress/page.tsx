import Link from "next/link";

export const metadata = {
  title: "How Do You Handle Stress? Emotional Patterns Explained | MindProfile",
  description:
    "Explore how different people handle stress, pressure, conflict, uncertainty, and emotional overload. Learn your stress response style and how to manage it better.",
};

export default function HowDoYouHandleStressPage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <span className="rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-300">
            Emotional Patterns
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-bold md:text-7xl">
          How Do You Handle Stress?
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Link
            href="/quiz/emotional-patterns/how-do-you-handle-stress/start"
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
          Stress reveals patterns that are often hidden during calm moments. The
          way you respond to pressure can show how you process emotions, solve
          problems, protect yourself, and regain control when life feels
          overwhelming.
        </p>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            Why Stress Patterns Matter
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            Everyone experiences stress, but not everyone responds to it in the
            same way. Some people become highly focused and practical. Others
            withdraw, overthink, seek reassurance, avoid the situation, or try
            to regain emotional balance before acting.
          </p>

          <p className="leading-8 text-slate-100">
            Understanding your stress pattern can help you recognize what you
            need during difficult moments instead of judging yourself for how
            you react.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            Common Stress Response Styles
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "The Problem Solver",
                text: "You respond to stress by looking for practical steps, solutions, and ways to regain control.",
              },
              {
                title: "The Overthinker",
                text: "You replay situations, imagine possible outcomes, and try to mentally prepare for every scenario.",
              },
              {
                title: "The Emotional Processor",
                text: "You need time to feel, talk, reflect, or emotionally understand what is happening.",
              },
              {
                title: "The Avoider",
                text: "You may distract yourself, delay decisions, or step away from stress until you feel ready to face it.",
              },
            ].map((style) => (
              <div
                key={style.title}
                className="rounded-2xl border border-white/15 bg-black/50 p-6 backdrop-blur-md"
              >
                <h3 className="mb-3 text-2xl font-semibold">{style.title}</h3>
                <p className="leading-7 text-slate-100">{style.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20 rounded-3xl border border-amber-400/20 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            Stress Is Not Just Weakness
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            Stress is often a signal that something feels important, uncertain,
            unsafe, demanding, or emotionally overloaded. It does not mean you
            are weak. It means your mind and body are responding to pressure.
          </p>

          <p className="leading-8 text-slate-100">
            The goal is not to eliminate stress completely. The goal is to
            understand your response, reduce unnecessary pressure, and choose
            healthier ways to recover.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            Signs Your Stress Pattern Needs Attention
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You keep replaying the same situation in your mind.",
              "You avoid tasks until the pressure becomes intense.",
              "You feel emotionally exhausted after small conflicts.",
              "You become irritable, numb, or disconnected.",
              "You need constant reassurance before making decisions.",
              "You struggle to rest even when nothing urgent is happening.",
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
          <h2 className="mb-8 text-4xl font-bold">
            Healthier Ways To Handle Stress
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "Name what you are feeling before trying to fix it.",
              "Break the problem into one small next step.",
              "Take a short pause before reacting emotionally.",
              "Write your thoughts down to reduce mental noise.",
              "Ask whether the situation needs action, acceptance, or support.",
              "Give yourself recovery time after intense emotional moments.",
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

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">Stress And Personality</h2>

          <p className="mb-5 leading-8 text-slate-100">
            Your stress response is often connected to your deeper personality
            pattern. A highly disciplined person may try to control the
            situation. A sensitive person may focus on emotional impact. A deep
            thinker may search for meaning. A free-spirited person may feel
            trapped by pressure and look for escape.
          </p>

          <p className="leading-8 text-slate-100">
            These patterns are not fixed labels. They are clues that can help
            you understand what you need in difficult moments.
          </p>
        </section>
      </div>
    </main>
  );
}
