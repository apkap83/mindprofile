import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import QuizLandingHero from "@/lib/components/QuizLandingHero";

export const metadata = publicMetadata({
  alternates: alternates("/quiz/mindset-and-growth/how-disciplined-are-you"),
  title: "Self-Discipline Quiz on Habits and Consistency | MindProfile.io",
  description: "How do you keep a habit going after a missed day? Explore your routines, follow-through and approach to distractions.",
});

export default function HowDisciplinedAreYouPage() {
  return (
    <main className="essay wrap">
      <SearchData page={metadata} />
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero slug="how-disciplined-are-you" />

        <section className="mb-20 rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">What Is Discipline?</h2>

          <p className="mb-5 leading-8 text-slate-100">
            Discipline is the ability to consistently act in alignment with your
            goals, values, and responsibilities. It allows you to continue
            moving forward even when you feel tired, distracted, uncertain, or
            unmotivated.
          </p>

          <p className="leading-8 text-slate-100">
            Motivation comes and goes. Discipline is what remains when
            motivation is no longer enough.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            Signs Of A Disciplined Person
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "You keep promises you make to yourself.",
              "You can work toward long-term goals.",
              "You finish tasks even when they become difficult.",
              "You manage distractions effectively.",
              "You create routines that support progress.",
              "You prioritize important tasks over immediate comfort.",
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
          <div className="rounded-3xl border border-emerald-400/20 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold">Benefits Of Discipline</h2>

            <ul className="space-y-4 text-slate-100">
              <li>✓ More consistent progress</li>
              <li>✓ Better time management</li>
              <li>✓ Increased confidence</li>
              <li>✓ Stronger self-control</li>
              <li>✓ Greater resilience under pressure</li>
              <li>✓ Higher likelihood of achieving goals</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-sky-400/20 bg-black/50 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-3xl font-bold">What Discipline Is Not</h2>

            <ul className="space-y-4 text-slate-100">
              <li>✗ Being perfect every day</li>
              <li>✗ Never feeling lazy</li>
              <li>✗ Working constantly without rest</li>
              <li>✗ Ignoring emotions completely</li>
              <li>✗ Punishing yourself for mistakes</li>
              <li>✗ Becoming obsessed with productivity</li>
            </ul>
          </div>
        </section>

        <section className="mb-20 rounded-3xl border border-amber-400/20 bg-black/50 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-3xl font-bold">
            The Biggest Obstacles To Discipline
          </h2>

          <p className="mb-6 leading-8 text-slate-100">
            Most people do not struggle because they lack discipline. They
            struggle because they face predictable obstacles that slowly drain
            consistency.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              "Procrastination",
              "Perfectionism",
              "Lack of clear goals",
              "Constant distractions",
              "Fear of failure",
              "Inconsistent routines",
              "Emotional exhaustion",
              "Trying to change too much at once",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-white/10 bg-black/30 p-4 text-slate-100"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="mb-8 text-4xl font-bold">
            How To Build More Discipline
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "Start with small habits you can repeat daily.",
              "Focus on consistency rather than intensity.",
              "Create systems instead of relying on motivation.",
              "Reduce distractions before they become temptations.",
              "Track progress visibly.",
              "Reward consistency rather than perfection.",
              "Prepare for difficult days in advance.",
              "Remember why the goal matters to you.",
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
          <h2 className="mb-6 text-3xl font-bold">
            Discipline And Personal Growth
          </h2>

          <p className="mb-5 leading-8 text-slate-100">
            Personal growth rarely comes from a single burst of effort. Most
            meaningful improvements happen through small actions repeated over
            time.
          </p>

          <p className="leading-8 text-slate-100">
            Discipline is the bridge between who you are today and who you want
            to become tomorrow. It transforms goals from wishes into reality.
          </p>
        </section>
      </div>
    </main>
  );
}
