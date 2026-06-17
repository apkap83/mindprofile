import Link from "next/link";

export const metadata = {
  title:
    "What Kind of Friend Are You? Friendship Style Explained | MindProfile",
  description:
    "Discover your friendship style. Learn how loyalty, emotional support, honesty, social energy, and communication shape the kind of friend you naturally are.",
};

export default function WhatKindOfFriendAreYouPage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            Relationships & Social Energy
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-bold md:text-7xl">
          What Kind of Friend Are You?
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <Link
            href="/quiz/relationships-and-social-energy/what-kind-of-friend-are-you/start"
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
          Friendship is not only about how much you care. It is also about how
          you show support, communicate, handle conflict, protect trust, and
          make the people around you feel seen. Your friendship style reveals a
          lot about your emotional patterns and social energy.
        </p>

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            Why Friendship Style Matters
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            People express friendship in different ways. Some offer practical
            help. Some provide emotional comfort. Some bring honesty and
            perspective. Others create fun, movement, and shared memories.
          </p>

          <p className="leading-8 text-slate-100">
            Understanding your natural friendship style can help you appreciate
            your strengths and notice where your relationships may need more
            balance.
          </p>
        </section>

        <section className="mb-20 grid gap-8 md:grid-cols-2">
          {[
            {
              title: "The Loyal Anchor",
              text: "You are dependable, steady, and protective. People trust you because you show up when it matters and take friendship seriously.",
            },
            {
              title: "The Emotional Supporter",
              text: "You are caring, attentive, and emotionally present. You help others feel understood, accepted, and less alone.",
            },
            {
              title: "The Honest Guide",
              text: "You offer truth, clarity, and perspective. You care enough to say what needs to be said, even when it is not easy.",
            },
            {
              title: "The Fun Energizer",
              text: "You bring lightness, humor, adventure, and momentum. You help friendships feel alive, spontaneous, and memorable.",
            },
          ].map((style) => (
            <div
              key={style.title}
              className="rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md"
            >
              <h2 className="mb-5 text-3xl font-bold">{style.title}</h2>
              <p className="leading-8 text-slate-100">{style.text}</p>
            </div>
          ))}
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            Signs You Are A Loyal Friend
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You remember what matters to people close to you.",
              "You are protective of the people you love.",
              "You value trust and consistency deeply.",
              "You prefer a few strong friendships over many shallow ones.",
              "You show support through actions, not only words.",
              "You take betrayal or broken trust seriously.",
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
            How Friends Usually Give Support
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "Practical help: solving problems, organizing, or taking action.",
              "Emotional comfort: listening, validating, and being present.",
              "Honest feedback: offering truth and perspective.",
              "Positive energy: bringing humor, fun, and motivation.",
              "Quiet loyalty: staying consistent even during difficult seasons.",
              "Deep understanding: noticing what others do not say out loud.",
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
            The Challenge Of Being A Good Friend
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            A strong friendship style can also become unbalanced. Loyal friends
            may give too much. Emotional supporters may absorb other people's
            feelings. Honest guides may sound too direct. Fun energizers may
            avoid deeper conversations.
          </p>

          <p className="leading-8 text-slate-100">
            The healthiest friendships grow when care, honesty, boundaries, and
            emotional presence work together.
          </p>
        </section>
      </div>
    </main>
  );
}
