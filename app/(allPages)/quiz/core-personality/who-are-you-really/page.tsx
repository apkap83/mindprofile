import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import QuizLandingHero from "@/lib/components/QuizLandingHero";
import QuizInfoCards from "@/lib/components/QuizInfoCards";
import ContentCardGrid from "@/lib/components/ContentCardGrid";
import ContentTextSection from "@/lib/components/ContentTextSection";

export const metadata = publicMetadata({
  alternates: alternates("/quiz/core-personality/who-are-you-really"),
  title: "Who Are You Really? A 20-Question Personality Quiz | MindProfile.io",
  description: "Explore how intuition, analysis, emotions and action shape your choices in 20 everyday situations. Read your profile for free.",
});

export default function WhoAreYouReallyLandingPage() {
  return (
    <main className="essay wrap">
      <SearchData page={metadata} />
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
          title="How your result is calculated"
          paragraphs={[
            "Each answer counts once towards one of four profiles. The profile you choose most often becomes your result. If two or three share the lead, you’ll see a blend. Equal scores across all four give a balanced profile.",
            "Answer honestly rather than choosing what you think sounds best. The most useful results come from authentic responses.",
          ]}
        />
      </div>
    </main>
  );
}
