import QuizLandingHero from "@/lib/components/QuizLandingHero";
import QuizInfoCards from "@/lib/components/QuizInfoCards";

export const metadata = {
  title: "Who Are You Really? Personality Test | MindProfile",
  description:
    "Discover the hidden patterns behind your personality. Take our free personality assessment and uncover whether you are a Free Spirit, Emotional Navigator, Deep Thinker, or Builder.",
};

export default function WhoAreYouReallyLandingPage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero
          badge="Personality Assessment"
          title="Who Are You Really?"
          href="/quiz/who-are-you-really/start"
          description="Most people know what they do every day. Few understand the deeper patterns driving their choices, motivations, relationships, and goals. This personality assessment explores how you think, respond to challenges, process emotions, and approach personal growth."
        />

        <QuizInfoCards
          discover={[
            "Your natural decision-making style",
            "What motivates you most deeply",
            "How you handle pressure and uncertainty",
            "Hidden strengths and blind spots",
            "Patterns that shape your behavior",
          ]}
        />

        {/* rest of page */}
      </div>
    </main>
  );
}
