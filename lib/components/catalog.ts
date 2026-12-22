export const topics = [
  { id: "core-personality", name: "Core personality", prompt: "How do you make a difficult choice?" },
  { id: "emotional-patterns", name: "Emotional patterns", prompt: "What changes when pressure builds?" },
  { id: "mindset-and-growth", name: "Mindset & growth", prompt: "What keeps you going after the first step?" },
  { id: "relationships-and-social-energy", name: "Relationships", prompt: "What do you need from time with others?" },
];

export const quizzes = [
  {
    topic: 0, slug: "thinker-or-doer", title: "Thinker or Doer?", count: 40,
    description: "When a plan is uncertain, do you gather more information or learn by trying? Look at the balance between reflection and action.",
    reflection: "Think of a decision you postponed. What did waiting teach you, and what could a small experiment have revealed?",
  },
  {
    topic: 0, slug: "deep-personality", title: "Deep Personality Scan", count: 50,
    description: "Explore five aspects of everyday life, from how you respond to unfamiliar ideas to how you recharge after a busy week.",
    reflection: "Choose one tendency you recognise. Where does it help you, and when do you find yourself acting differently?",
  },
  {
    topic: 0, slug: "who-are-you-really", title: "Who Are You Really?", count: 20,
    description: "Consider how you weigh instinct, advice and careful planning when the right choice is unclear.",
    reflection: "Recall a choice you made last week. Whose opinion mattered most to you at the time?",
  },
  {
    topic: 1, slug: "how-do-you-handle-stress", title: "How Do You Handle Stress?", count: 40,
    description: "Notice your first response to a tight deadline, a disagreement or a plan that suddenly changes.",
    reflection: "Think back to a difficult day. Which response helped in the moment? Did it still help the next morning?",
  },
  {
    topic: 1, slug: "are-you-emotionally-reactive", title: "Are You Emotionally Reactive?", count: 40,
    description: "Explore how quickly a feeling turns into a response and what happens in the pause between the two.",
    reflection: "Recall a conversation that caught you off guard. What did you notice first in your body or thoughts?",
  },
  {
    topic: 2, slug: "builder-or-dreamer", title: "Builder or Dreamer?", count: 20,
    description: "Follow an idea from the first spark to the work of finishing it. Which part holds your attention?",
    reflection: "Pick an idea you keep coming back to. What could you do in fifteen minutes to test it?",
  },
  {
    topic: 2, slug: "how-disciplined-are-you", title: "How Disciplined Are You?", count: 40,
    description: "Look at the habits that support your commitments when motivation fades or your routine is interrupted.",
    reflection: "Compare a habit that stuck with one that slipped. What made the first one easier to repeat?",
  },
  {
    topic: 3, slug: "introvert-extrovert-or-ambivert", title: "Introvert, Extrovert, or Ambivert?", count: 40,
    description: "Consider how group size, familiarity and time alone shape the way you feel after social plans.",
    reflection: "Compare two gatherings that left you feeling different. Was it the people, the setting or the length of the visit?",
  },
  {
    topic: 3, slug: "what-kind-of-friend-are-you", title: "What Kind of Friend Are You?", count: 20,
    description: "When a friend is struggling, do you listen, offer a plan or show up in practical ways? Explore how you give support.",
    reflection: "Think of the last time a friend asked for help. How did you know what kind of support they wanted?",
  },
].map((quiz) => ({ ...quiz, href: `/quiz/${topics[quiz.topic].id}/${quiz.slug}` }));

export function getQuiz(slug: string) {
  const quiz = quizzes.find((item) => item.slug === slug);
  if (!quiz) throw new Error(`Unknown quiz: ${slug}`);
  return quiz;
}
