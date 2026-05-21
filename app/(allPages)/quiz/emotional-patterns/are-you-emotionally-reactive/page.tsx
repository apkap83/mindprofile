import Link from "next/link";

export const metadata = {
  title: "Are You Emotionally Reactive? Signs, Patterns & Growth | MindProfile",
  description:
    "Learn what emotional reactivity means, why some people react strongly, common signs, hidden strengths, challenges, and healthier ways to respond.",
};

export default function AreYouEmotionallyReactivePage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            Emotional Patterns
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-bold md:text-7xl">
          Are You Emotionally Reactive?
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Link
            href="/quiz/emotional-patterns/are-you-emotionally-reactive/start"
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
          Emotional reactivity describes how quickly and strongly you respond
          when something feels stressful, disappointing, unfair, threatening, or
          deeply personal. For some people, emotions rise slowly. For others,
          they arrive fast and intensely.
        </p>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            What Does Emotional Reactivity Mean?
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            Being emotionally reactive does not mean you are weak or irrational.
            It often means your emotional system is sensitive to changes in
            tone, conflict, rejection, pressure, or uncertainty.
          </p>

          <p className="leading-8 text-slate-100">
            The challenge is learning how to create a pause between what you
            feel and how you respond.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            Common Signs Of Emotional Reactivity
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You feel emotions strongly before you fully understand them.",
              "Small comments can stay in your mind for hours.",
              "You sometimes respond quickly and regret the tone later.",
              "Conflict can feel physically exhausting.",
              "You notice changes in people's mood very quickly.",
              "You may need time alone to recover after emotional tension.",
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
          <div className="rounded-3xl border border-rose-400/20 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold">The Strength</h2>

            <p className="leading-8 text-slate-100">
              Emotionally reactive people are often highly perceptive. They can
              sense tension, emotional shifts, unfairness, and hidden discomfort
              before others notice anything is wrong.
            </p>
          </div>

          <div className="rounded-3xl border border-amber-400/20 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold">The Challenge</h2>

            <p className="leading-8 text-slate-100">
              The same sensitivity can make situations feel more intense than
              they need to be. Without a pause, emotions can take control of
              words, decisions, and reactions.
            </p>
          </div>
        </section>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            Why Some People React More Strongly
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            Emotional reactivity can be connected to temperament, stress,
            tiredness, past experiences, perfectionism, fear of rejection, or a
            strong need for emotional safety.
          </p>

          <p className="leading-8 text-slate-100">
            Sometimes the reaction is not only about the present moment. It may
            be connected to older patterns, expectations, or unresolved
            emotional pressure.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">Healthier Ways To Respond</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "Pause before answering when emotions rise quickly.",
              "Name the feeling instead of immediately acting on it.",
              "Ask whether the situation is urgent or simply uncomfortable.",
              "Lower your physical intensity with breathing, movement, or space.",
              "Separate the facts from the story your mind is creating.",
              "Return to the conversation when your body feels calmer.",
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

        <section className="mb-20 rounded-3xl border border-amber-400/20 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            Emotional Reactivity Is Not Your Identity
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            Reacting strongly is a pattern, not a fixed identity. With awareness
            and practice, emotional intensity can become emotional intelligence.
          </p>

          <p className="leading-8 text-slate-100">
            The goal is not to stop feeling deeply. The goal is to respond in a
            way that protects both your peace and your relationships.
          </p>
        </section>
      </div>
    </main>
  );
}
