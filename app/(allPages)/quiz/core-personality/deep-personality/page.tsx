import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import QuizLandingHero from "@/lib/components/QuizLandingHero";
import ContentTextSection from "@/lib/components/ContentTextSection";
import ContentCardGrid from "@/lib/components/ContentCardGrid";

export const metadata = publicMetadata({
  alternates: alternates("/quiz/core-personality/deep-personality"),
  title: "Personality Quiz on Five Everyday Traits | MindProfile.io",
  description: "Explore social energy, discipline, openness, empathy and emotional sensitivity in 50 statements. Compare this exploratory quiz with the IPIP Big Five.",
});

export default function DeepPersonalityPage() {
  return (
    <main className="essay wrap">
      <SearchData page={metadata} />
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero slug="deep-personality" />
        <ContentTextSection
          title="How to answer"
          paragraphs={[
            "You’ll see five statements at a time. For each one, choose the response closest to your experience over the past few weeks. If your answer depends on the setting, think about the one you encounter most often.",
          ]}
        />
        <ContentCardGrid
          title="Five traits to consider"
          items={[
            { title: "Openness", text: "When a familiar approach works, how often do you still want to try something new?" },
            { title: "Conscientiousness", text: "How do you organise your time and follow through when several things need your attention?" },
            { title: "Extraversion", text: "How do you feel after an afternoon in a lively group?" },
            { title: "Agreeableness", text: "How do you balance a wish to cooperate with the need to voice a disagreement?" },
            { title: "Emotional sensitivity", text: "How strongly do you react to a setback, and how long does the feeling stay with you?" },
          ]}
        />
        <ContentTextSection
          title="Reading your result"
          paragraphs={[
            "The quiz highlights the trait with the highest score in your responses. A small difference between two scores may change the headline. Give both traits some thought, especially if they feel equally familiar.",
            "For example, you might enjoy unfamiliar places and still plan every detail of a trip. Curiosity and a preference for structure can work together.",
          ]}
        />
      </div>
    </main>
  );
}
