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
    sceneTitle: "The last train home",
    scene: "You have a week to decide whether to take a job across town. You’ve read every timetable. A colleague suggests riding the route home tonight, just as the stadium empties.",
    reflection: "Which uncertainty could you settle on that train, and which would still be waiting for you at home?",
  },
  {
    topic: 0, slug: "deep-personality", title: "Deep Personality Scan", count: 50,
    description: "Explore five aspects of everyday life, from how you respond to unfamiliar ideas to how you recharge after a busy week.",
    sceneTitle: "The spare key",
    scene: "On holiday you leave every afternoon free to wander. You also carry a printed copy of the booking, a spare key and the number of the only taxi driver on the island.",
    reflection: "Does planning get in the way of your curiosity, or buy you the freedom to follow it?",
  },
  {
    topic: 0, slug: "who-are-you-really", title: "Who Are You Really?", count: 20,
    description: "Consider how you weigh instinct, advice and careful planning when the right choice is unclear.",
    sceneTitle: "A second opinion",
    scene: "You send a friend two versions of an application. They prefer the shorter one. Before you finish reading their reasons, you’re already composing a defence of the longer draft.",
    reflection: "When you asked for advice, what did you hope your friend would say?",
  },
  {
    topic: 1, slug: "how-do-you-handle-stress", title: "How Do You Handle Stress?", count: 40,
    description: "Notice your first response to a tight deadline, a disagreement or a plan that suddenly changes.",
    sceneTitle: "The unopened envelope",
    scene: "A letter about a rent increase arrives on Friday evening. The office is closed until Monday. You put the letter in a drawer and go out for dinner.",
    reflection: "What would change your reading of that choice if you knew there was a reminder set for Monday morning?",
  },
  {
    topic: 1, slug: "are-you-emotionally-reactive", title: "Are You Emotionally Reactive?", count: 40,
    description: "Explore how quickly a feeling turns into a response and what happens in the pause between the two.",
    sceneTitle: "Three words in the margin",
    scene: "Your editor writes “Can we talk?” beside the paragraph you spent all morning fixing. You type a long explanation. Before sending it, you learn she wants to quote the passage on the cover.",
    reflection: "How much time passed between reading those words and deciding what they meant?",
  },
  {
    topic: 2, slug: "builder-or-dreamer", title: "Builder or Dreamer?", count: 20,
    description: "Follow an idea from the first spark to the work of finishing it. Which part holds your attention?",
    sceneTitle: "A folder called “Someday”",
    scene: "There are eleven rough sketches in the folder. One has a coffee stain and a phone number on the back. It’s the only one you’ve ever shown anyone.",
    reflection: "Which idea would you give fifteen minutes today, and what could you show someone at the end?",
  },
  {
    topic: 2, slug: "how-disciplined-are-you", title: "How Disciplined Are You?", count: 40,
    description: "Look at the habits that support your commitments when motivation fades or your routine is interrupted.",
    sceneTitle: "The missing bus ride",
    scene: "For months you read twenty pages a day on the bus. Then you move close enough to walk to work. A week goes by and the bookmark hasn’t moved.",
    reflection: "What else disappeared with the commute besides the journey?",
  },
  {
    topic: 3, slug: "introvert-extrovert-or-ambivert", title: "Introvert, Extrovert, or Ambivert?", count: 40,
    description: "Consider how group size, familiarity and time alone shape the way you feel after social plans.",
    sceneTitle: "After the guests leave",
    scene: "By ten you’re checking the clock and hoping the party will end. At midnight you’re still in the kitchen, happily drying glasses with the last guest.",
    reflection: "If the evening had started in the kitchen, when would you have wanted to go home?",
  },
  {
    topic: 3, slug: "what-kind-of-friend-are-you", title: "What Kind of Friend Are You?", count: 20,
    description: "When a friend is struggling, do you listen, offer a plan or show up in practical ways? Explore how you give support.",
    sceneTitle: "Outside the interview",
    scene: "A friend texts “I didn’t get it.” You know of another opening, you’re free for a walk and you have a story about your worst interview. Each could be welcome at a different moment.",
    reflection: "What could you ask before choosing which kind of help to offer?",
  },
].map((quiz) => ({ ...quiz, href: `/quiz/${topics[quiz.topic].id}/${quiz.slug}` }));

export function getQuiz(slug: string) {
  const quiz = quizzes.find((item) => item.slug === slug);
  if (!quiz) throw new Error(`Unknown quiz: ${slug}`);
  return quiz;
}
