import QuizLandingHero from "@/lib/components/QuizLandingHero";
import QuizInfoCards from "@/lib/components/QuizInfoCards";
import ContentCardGrid from "@/lib/components/ContentCardGrid";
import ContentTextSection from "@/lib/components/ContentTextSection";

export const metadata = {
  title: "Who Are You Really? Personality Test | MindProfile.io",
  description:
    "Discover the hidden patterns behind your personality. Take our free personality assessment and uncover whether you are a Free Spirit, Emotional Navigator, Deep Thinker, or Builder.",
};

export default function WhoAreYouReallyLandingPage() {
  return (
    <main className="essay wrap">
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero slug="who-are-you-really" />

        <QuizInfoCards
          discover={[
            "Your natural decision-making style",
            "What motivates you most deeply",
            "How you handle pressure and uncertainty",
            "Hidden strengths and blind spots",
            "Patterns that shape your behavior",
          ]}
        />

        <ContentCardGrid
          title="Possible Results"
          items={[
            {
              title: "The Free Spirit",
              text: "Independent, adventurous, adaptable, and energized by freedom.",
            },
            {
              title: "The Emotional Navigator",
              text: "Empathetic, emotionally aware, and deeply connected to people.",
            },
            {
              title: "The Deep Thinker",
              text: "Reflective, analytical, and constantly searching for meaning.",
            },
            {
              title: "The Builder",
              text: "Disciplined, ambitious, and focused on growth and achievement.",
            },
          ]}
        />

        <ContentTextSection
          title="How Accurate Is This Quiz?"
          paragraphs={[
            "This assessment is designed to identify recurring behavioral patterns, motivations, and preferences. While it is not a clinical psychological evaluation, it can provide meaningful insights into how you approach life and relationships.",
            "Answer honestly rather than choosing what you think sounds best. The most useful results come from authentic responses.",
          ]}
        />
      </div>
    </main>
  );
}
