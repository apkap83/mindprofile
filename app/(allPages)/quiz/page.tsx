import Link from "next/link";
import { Brain, HeartPulse, Sparkles, Users, ArrowRight } from "lucide-react";

const quizCategories = [
  {
    title: "Core Personality",
    description:
      "Understand your natural thinking style, emotional patterns, and inner motivations.",
    icon: Brain,
    accent: "from-purple-400/25 to-purple-900/10",
    badge: "text-purple-200 bg-purple-400/10",
    quizzes: [
      {
        title: "Who Are You Really?",
        description:
          "A quick psychological profile based on how you think, react, and make decisions.",
        href: "/quiz/core-personality/who-are-you-really",
        label: "20 questions",
      },
      {
        title: "Deep Personality Scan",
        description:
          "A deeper assessment based on five major personality dimensions: openness, discipline, social energy, empathy, and emotional sensitivity.",
        href: "/quiz/core-personality/deep-personality",
        label: "50 questions",
      },
      {
        title: "Thinker or Doer?",
        description:
          "Find out whether you naturally analyze, act, observe, or build.",
        label: "40 questions",
        href: "/quiz/core-personality/thinker-or-doer",
        disabled: false,
      },
    ],
  },
  {
    title: "Emotional Patterns",
    description:
      "Explore how you respond to pressure, conflict, stress, and emotional uncertainty.",
    icon: HeartPulse,
    accent: "from-orange-400/20 to-red-900/10",
    badge: "text-orange-200 bg-orange-400/10",
    quizzes: [
      {
        title: "How Do You Handle Stress?",
        description:
          "Discover your hidden stress response and what it says about your personality.",
        href: "/quiz/emotional-patterns/how-do-you-handle-stress",
        label: "40 questions",
        disabled: false,
      },
      {
        title: "Are You Emotionally Reactive?",
        description:
          "Measure how quickly emotions influence your decisions and relationships.",
        href: "/quiz/emotional-patterns/are-you-emotionally-reactive",
        label: "40 questions",
        disabled: false,
      },
    ],
  },
  {
    title: "Mindset & Growth",
    description:
      "Reveal your discipline, ambition, resilience, and relationship with personal progress.",
    icon: Sparkles,
    accent: "from-sky-400/20 to-blue-900/10",
    badge: "text-sky-200 bg-sky-400/10",
    quizzes: [
      {
        title: "Builder or Dreamer?",
        description:
          "Find out whether your mindset is driven more by vision, action, freedom, or mastery.",
        href: "/quiz/mindset-and-growth/builder-or-dreamer",
        label: "40 questions",
        disabled: false,
      },
      {
        title: "How Disciplined Are You?",
        description:
          "A short test about consistency, self-control, and long-term focus.",
        href: "/quiz/mindset-and-growth/how-disciplined-are-you",
        label: "40 questions",
        disabled: false,
      },
    ],
  },
  {
    title: "Relationships & Social Energy",
    description:
      "Understand how you connect with people, protect your energy, and build trust.",
    icon: Users,
    accent: "from-emerald-400/20 to-green-900/10",
    badge: "text-emerald-200 bg-emerald-400/10",
    quizzes: [
      {
        title: "Introvert, Extrovert, or Ambivert?",
        description:
          "Discover how your social energy really works beneath the surface.",
        href: "/quiz/relationships-and-social-energy/introvert-extrovert-or-ambivert",
        label: "40 questions",
        disabled: false,
      },
      {
        title: "What Kind of Friend Are You?",
        description:
          "Explore your loyalty, emotional availability, and communication style.",
        href: "/quiz/relationships-and-social-energy/what-kind-of-friend-are-you",
        label: "20 questions",
        disabled: false,
      },
    ],
  },
];

export default function QuizHubPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-20 text-white">
      <section className="relative z-10 mx-auto max-w-6xl pt-28">
        <div className="mb-14 text-center">
          <h1 className="mb-5 text-4xl font-bold leading-tight md:text-6xl">
            Choose What You Want to Discover
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-200">
            Explore structured, psychology-inspired quizzes designed to reveal
            patterns in your personality, emotions, mindset, and relationships.
          </p>
        </div>

        <div className="grid gap-8">
          {quizCategories.map((category) => {
            const Icon = category.icon;

            return (
              <section
                key={category.title}
                className={`rounded-3xl border border-white/15 bg-gradient-to-br ${category.accent} p-6 shadow-2xl backdrop-blur-xl md:p-8`}
              >
                <div className="mb-7 flex items-start gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3 shadow-lg">
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <div>
                    <h2 className="mb-2 text-2xl font-bold md:text-3xl">
                      {category.title}
                    </h2>

                    <p className="max-w-3xl text-gray-300">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {category.quizzes.map((quiz) => {
                    const isAvailable = quiz.href !== "#";

                    const cardContent = (
                      <div
                        className={`group h-full rounded-2xl border border-white/10 bg-black/30 p-5 transition duration-300 ${
                          isAvailable
                            ? "hover:-translate-y-1 hover:border-white/25 hover:bg-white/15 hover:shadow-2xl"
                            : "opacity-55 grayscale-[0.15]"
                        }`}
                      >
                        <div className="mb-4 flex items-center justify-between gap-4">
                          <h3 className="text-xl font-bold">{quiz.title}</h3>

                          <span
                            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${category.badge}`}
                          >
                            {quiz.label}
                          </span>
                        </div>

                        <p className="mb-5 leading-7 text-gray-300">
                          {quiz.description}
                        </p>

                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-white">
                          {isAvailable ? (
                            <>
                              Start quiz
                              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                            </>
                          ) : (
                            "Coming soon"
                          )}
                        </span>
                      </div>
                    );

                    return isAvailable ? (
                      <Link key={quiz.title} href={quiz.href}>
                        {cardContent}
                      </Link>
                    ) : (
                      <div key={quiz.title}>{cardContent}</div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
