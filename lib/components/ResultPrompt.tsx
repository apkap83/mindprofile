import { storedLabel } from "./resultLabels";
import { ProfileActions } from "./Profile";
import ShareResult from "./ShareResult";
import Link from "next/link";

const prompts = {
  "deep-personality": "Think of a room where your strongest trait almost disappears. Who else is there, and what are you expected to do?",
  "thinker-or-doer": "Take a decision you are still weighing. Name one piece of evidence that would change your mind. How could you get it by tomorrow?",
  "who-are-you-really": "Ask a close friend which part of this description would surprise them. Compare one memory you both share before you decide who is right.",
  "how-do-you-handle-stress": "Recall the first five minutes after a plan fell through. What did you do first? What did you find yourself doing an hour later?",
  "are-you-emotionally-reactive": "Recall a sentence you took personally. Write down the exact words, then the meaning you heard in them. Where did the two diverge?",
  "how-disciplined-are-you": "Look at the last routine you dropped. What was different on the first day you missed it? Try changing just that detail for one week.",
  "builder-or-dreamer": "Pick a project you keep describing to people. What could you show them in place of the description next time, even if it is unfinished?",
  "introvert-extrovert-or-ambivert": "Would you rather repeat your last gathering with fewer people, in a quieter place, or for less time? Change one detail and notice what happens.",
  "what-kind-of-friend-are-you": "Think about the last favour you offered. Had your friend asked for that kind of help? What question might you ask first next time?",
};

export default function ResultPrompt({ slug, submission }: { submission: string; slug: keyof typeof prompts }) {
  const payload = submission ? JSON.parse(submission) : null;
  if (payload) payload.result = storedLabel(payload.result);
  return (
    <aside className="result-prompt">
      <h2>Try this with your result</h2>
      <p>{prompts[slug]}</p>
      <Link href="/about#scoring">How to interpret your score →</Link>
      {payload && <ProfileActions slug={slug} label={payload.result} />}
      <ShareResult submission={payload ? JSON.stringify(payload) : ""} includesAnswers={slug !== "who-are-you-really"} />
    </aside>
  );
}
