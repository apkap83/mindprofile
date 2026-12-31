import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import QuizLandingHero from "@/lib/components/QuizLandingHero";
import ContentTextSection from "@/lib/components/ContentTextSection";
import ContentCardGrid from "@/lib/components/ContentCardGrid";

export const metadata = publicMetadata({
  alternates: alternates("/quiz/emotional-patterns/are-you-emotionally-reactive"),
  title: "Emotional Reactivity Quiz: How Do You Respond? | MindProfile.io",
  description: "Explore what happens between an unexpected comment and your reply. Reflect on the intensity and timing of your emotional reactions.",
});

export default function AreYouEmotionallyReactivePage() {
  return (
    <main className="essay wrap">
      <SearchData page={metadata} />
      <div className="mx-auto max-w-5xl">
        <QuizLandingHero slug="are-you-emotionally-reactive" />

        <ContentTextSection
          title="What Does Emotional Reactivity Mean?"
          paragraphs={[
            "Being emotionally reactive does not mean you are weak or irrational. It often means your emotional system is sensitive to changes in tone, conflict, rejection, pressure, or uncertainty.",
            "The challenge is learning how to create a pause between what you feel and how you respond.",
          ]}
        />

        <ContentCardGrid
          title="Common Signs Of Emotional Reactivity"
          items={[
            {
              text: "You feel emotions strongly before you fully understand them.",
            },
            {
              text: "Small comments can stay in your mind for hours.",
            },
            {
              text: "You sometimes respond quickly and regret the tone later.",
            },
            {
              text: "Conflict can feel physically exhausting.",
            },
            {
              text: "You notice changes in people's mood very quickly.",
            },
            {
              text: "You may need time alone to recover after emotional tension.",
            },
          ]}
        />

        <ContentCardGrid
          title="Strengths And Challenges"
          items={[
            {
              title: "The Strength",
              text: "Emotionally reactive people are often highly perceptive. They can sense tension, emotional shifts, unfairness, and hidden discomfort before others notice anything is wrong.",
            },
            {
              title: "The Challenge",
              text: "The same sensitivity can make situations feel more intense than they need to be. Without a pause, emotions can take control of words, decisions, and reactions.",
            },
          ]}
        />

        <ContentTextSection
          title="Why Some People React More Strongly"
          paragraphs={[
            "Emotional reactivity can be connected to temperament, stress, tiredness, past experiences, perfectionism, fear of rejection, or a strong need for emotional safety.",
            "Sometimes the reaction is not only about the present moment. It may be connected to older patterns, expectations, or unresolved emotional pressure.",
          ]}
        />

        <ContentCardGrid
          title="Healthier Ways To Respond"
          items={[
            {
              text: "Pause before answering when emotions rise quickly.",
            },
            {
              text: "Name the feeling instead of immediately acting on it.",
            },
            {
              text: "Ask whether the situation is urgent or simply uncomfortable.",
            },
            {
              text: "Lower your physical intensity with breathing, movement, or space.",
            },
            {
              text: "Separate the facts from the story your mind is creating.",
            },
            {
              text: "Return to the conversation when your body feels calmer.",
            },
          ]}
        />

        <ContentTextSection
          title="Emotional Reactivity Is Not Your Identity"
          variant="warning"
          paragraphs={[
            "Reacting strongly is a pattern, not a fixed identity. With awareness and practice, emotional intensity can become emotional intelligence.",
            "The goal is not to stop feeling deeply. The goal is to respond in a way that protects both your peace and your relationships.",
          ]}
        />
      </div>
    </main>
  );
}
