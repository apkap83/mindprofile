import QuizLandingHero from "@/lib/components/QuizLandingHero";
import ContentTextSection from "@/lib/components/ContentTextSection";
import ContentCardGrid from "@/lib/components/ContentCardGrid";
import ContentListSection from "@/lib/components/ContentListSection";

export const metadata = {
  title:
    "Deep Personality: Traits, Strengths & Hidden Challenges | MindProfile",
  description:
    "Discover what defines a deep personality. Learn about introspection, self-awareness, strengths, challenges, relationships, and personal growth.",
};

export default function DeepPersonalityPage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero
          badge="Core Personality"
          title="Deep Personality"
          href="/quiz/core-personality/deep-personality/start"
          description="Some people naturally move through life focused on action, achievement, and external experiences. Others are drawn inward. They reflect deeply, search for meaning, question assumptions, and spend significant time understanding themselves and the world around them. This tendency is often described as having a deep personality."
        />

        <ContentTextSection
          title="What Is A Deep Personality?"
          paragraphs={[
            "A deep personality is characterized by introspection, curiosity, emotional awareness, and a desire to understand life beneath the surface level.",
            "People with deep personalities often seek meaning rather than distraction. They are interested in ideas, psychology, personal growth, philosophy, creativity, and understanding human behavior.",
          ]}
        />

        <ContentCardGrid
          title="Common Traits"
          items={[
            {
              title: "Strong Self-Reflection",
              text: "They regularly analyze their experiences, emotions, and decisions to understand themselves better.",
            },
            {
              title: "Curiosity About Meaning",
              text: "They often ask why things happen and seek deeper explanations behind events and behavior.",
            },
            {
              title: "Emotional Awareness",
              text: "They tend to notice emotional nuances in themselves and others.",
            },
            {
              title: "Independent Thinking",
              text: "They often challenge assumptions and prefer forming their own conclusions.",
            },
          ]}
        />

        <ContentListSection
          title="Strengths Of Deep Thinkers"
          items={[
            "High self-awareness",
            "Strong analytical thinking",
            "Creativity and imagination",
            "Empathy and understanding",
            "Ability to learn from experience",
            "Meaningful decision-making",
            "Long-term perspective",
          ]}
        />

        <ContentTextSection
          title="Potential Challenges"
          variant="warning"
          paragraphs={[
            "Every strength has a shadow side.",
            "Deep personalities can sometimes become trapped in excessive analysis, overthinking, perfectionism, or emotional rumination.",
            "The goal is not simply thinking deeply. The goal is balancing reflection with action.",
          ]}
        />

        <ContentTextSection
          title="Relationships & Connection"
          paragraphs={[
            "People with deep personalities often value quality over quantity when it comes to relationships.",
            "They usually prefer meaningful conversations, authenticity, emotional honesty, and genuine understanding rather than superficial social interaction.",
          ]}
        />

        <ContentCardGrid
          title="Personal Growth Recommendations"
          items={[
            {
              text: "Act before you feel completely ready.",
            },
            {
              text: "Replace endless analysis with experimentation.",
            },
            {
              text: "Journal regularly to organize thoughts.",
            },
            {
              text: "Balance introspection with real-world experiences.",
            },
          ]}
        />
      </div>
    </main>
  );
}
