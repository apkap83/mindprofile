import Link from "next/link";

export const metadata = {
  title:
    "Introvert, Extrovert, or Ambivert? Social Energy Explained | MindProfile",
  description:
    "Discover the differences between introverts, extroverts, and ambiverts. Learn how social energy, solitude, communication, and relationships shape your personality.",
};

export default function IntrovertExtrovertAmbivertPage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            Relationships & Social Energy
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-bold md:text-7xl">
          Introvert, Extrovert, or Ambivert?
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Link
            href="/quiz/relationships-and-social-energy/introvert-extrovert-or-ambivert/start"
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
          Social energy is one of the most noticeable parts of personality. Some
          people feel restored by quiet time, others feel energized by
          interaction, and many people live somewhere between the two.
          Understanding your social energy style can help you build better
          relationships, protect your energy, and communicate more naturally.
        </p>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            What Does Introvert, Extrovert, and Ambivert Mean?
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            Introversion and extroversion describe how you tend to gain, spend,
            and recover social energy. They are not about being better or worse
            at socializing. They are about what feels natural, draining,
            energizing, or restorative.
          </p>

          <p className="leading-8 text-slate-100">
            Ambiverts often move between both patterns. They may enjoy social
            connection but also need solitude. They can be outgoing in some
            settings and quiet in others.
          </p>
        </section>

        <section className="mb-20 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Introvert",
              text: "Introverts usually recharge through solitude, reflection, calm environments, and meaningful one-to-one conversations.",
            },
            {
              title: "Extrovert",
              text: "Extroverts usually gain energy from interaction, activity, shared experiences, group settings, and external stimulation.",
            },
            {
              title: "Ambivert",
              text: "Ambiverts often balance both sides, enjoying social energy while still needing quiet recovery time after too much stimulation.",
            },
          ].map((type) => (
            <div
              key={type.title}
              className="rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md"
            >
              <h2 className="mb-5 text-3xl font-bold">{type.title}</h2>
              <p className="leading-8 text-slate-100">{type.text}</p>
            </div>
          ))}
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            Signs You May Be An Introvert
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You enjoy meaningful conversations more than small talk.",
              "You need quiet time after busy social situations.",
              "You think carefully before speaking.",
              "You prefer a few close relationships over many casual ones.",
              "You feel restored by solitude.",
              "You may become drained by constant noise or stimulation.",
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
            Signs You May Be An Extrovert
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You feel energized after spending time with people.",
              "You enjoy group activities and lively environments.",
              "You often think out loud.",
              "You are comfortable starting conversations.",
              "You feel bored or restless after too much isolation.",
              "You gain motivation from shared experiences.",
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
            Signs You May Be An Ambivert
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You enjoy social events but also need recovery time.",
              "You can be outgoing with familiar people and quiet around strangers.",
              "You adapt your energy depending on the environment.",
              "You like both deep conversations and fun social moments.",
              "You sometimes seek people and sometimes seek solitude.",
              "You do not fully identify as only introverted or extroverted.",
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
