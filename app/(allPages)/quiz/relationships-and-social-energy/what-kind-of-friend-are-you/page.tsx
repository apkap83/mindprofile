import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import QuizLandingHero from "@/lib/components/QuizLandingHero";

export const metadata = publicMetadata({
  alternates: alternates("/quiz/relationships-and-social-energy/what-kind-of-friend-are-you"),
  title: "What Kind of Friend Are You? Friendship Quiz | MindProfile.io",
  description: "When a friend needs support, do you listen, offer advice or lighten the mood? Explore your friendship style through everyday choices.",
});

export default function WhatKindOfFriendAreYouPage() {
  return (
    <main className="essay wrap">
      <SearchData page={metadata} />
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero slug="what-kind-of-friend-are-you" />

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
            may give too much. Emotional supporters may absorb other people’s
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
