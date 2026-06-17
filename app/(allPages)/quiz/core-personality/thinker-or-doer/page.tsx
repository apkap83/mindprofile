import QuizLandingHero from "@/lib/components/QuizLandingHero";
import ContentTextSection from "@/lib/components/ContentTextSection";
import ContentCardGrid from "@/lib/components/ContentCardGrid";
import ContentListSection from "@/lib/components/ContentListSection";

export const metadata = {
  title: "Thinker or Doer: Which Personality Style Are You? | MindProfile",
  description:
    "Explore the difference between thinkers and doers. Learn how reflection, action, planning, decision-making, and personal growth shape your personality style.",
};

export default function ThinkerOrDoerPage() {
  return (
    <main className="relative min-h-screen px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero
          badge="Core Personality"
          title="Thinker or Doer?"
          href="/quiz/core-personality/thinker-or-doer/start"
          description="Some people naturally pause, reflect, analyze, and search for meaning before making a move. Others learn by acting, experimenting, building, and adjusting along the way. These two patterns are often described as the thinker and the doer."
        />

        <ContentTextSection
          title="What Does It Mean To Be A Thinker Or A Doer?"
          paragraphs={[
            "A thinker tends to process life through reflection. They want to understand the reason behind choices, people, problems, and future possibilities before they act.",
            "A doer tends to process life through action. They often prefer movement, experimentation, and direct experience over long periods of analysis.",
          ]}
        />

        <ContentCardGrid
          title="Signs You May Be A Thinker"
          items={[
            { text: "You analyze situations before responding." },
            {
              text: "You enjoy understanding why people behave the way they do.",
            },
            {
              text: "You often think through multiple possible outcomes.",
            },
            {
              text: "You prefer clarity before committing to a decision.",
            },
            {
              text: "You may need quiet time to process your thoughts.",
            },
            {
              text: "You are drawn to meaning, patterns, and deeper explanations.",
            },
          ]}
        />

        <ContentCardGrid
          title="Signs You May Be A Doer"
          items={[
            { text: "You learn best by trying things directly." },
            {
              text: "You dislike being stuck in endless planning.",
            },
            {
              text: "You often prefer progress over perfect preparation.",
            },
            {
              text: "You feel energized by movement, challenges, and visible results.",
            },
            {
              text: "You adjust quickly when something does not work.",
            },
            {
              text: "You would rather test an idea than only think about it.",
            },
          ]}
        />

        <div className="mb-20 grid gap-8 md:grid-cols-2">
          <ContentListSection
            title="Strengths Of Thinkers"
            items={[
              "Strong reflection and self-awareness",
              "Careful decision-making",
              "Ability to see hidden patterns",
              "Strategic thinking",
              "Emotional and intellectual depth",
            ]}
          />

          <ContentListSection
            title="Strengths Of Doers"
            items={[
              "High initiative and momentum",
              "Practical problem-solving",
              "Resilience through experience",
              "Faster experimentation",
              "Ability to turn ideas into reality",
            ]}
          />
        </div>

        <ContentTextSection
          title="The Hidden Challenge"
          variant="warning"
          paragraphs={[
            "Thinkers can sometimes become trapped in analysis. They may wait for certainty, clarity, or the perfect plan before moving forward.",
            "Doers can sometimes move too quickly. They may act before fully understanding the consequences, emotional context, or long-term direction.",
            "The healthiest personality style is not pure thinking or pure action. It is the ability to reflect enough to act wisely, and act enough to avoid getting stuck in thought.",
          ]}
        />

        <ContentTextSection
          title="Which Style Is Better?"
          paragraphs={[
            "Neither style is better. Thinkers and doers simply approach growth differently. Thinkers often create depth, strategy, and insight. Doers often create momentum, results, and real-world progress.",
            "Most people are not completely one or the other. You may be a thinker in relationships, a doer at work, or a mix of both depending on the situation.",
          ]}
        />

        <ContentCardGrid
          title="How To Balance Thinking And Doing"
          items={[
            {
              text: "Set a deadline for decisions so reflection does not become avoidance.",
            },
            {
              text: "Take small actions before you feel completely ready.",
            },
            {
              text: "Use reflection after action to learn faster.",
            },
            {
              text: "Ask whether you need more information or more courage.",
            },
            {
              text: "Turn vague ideas into simple next steps.",
            },
            {
              text: "Measure progress by learning, not only by perfect outcomes.",
            },
          ]}
        />
      </div>
    </main>
  );
}
