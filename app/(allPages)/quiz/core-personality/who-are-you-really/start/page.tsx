"use client";

import { measurement } from "@/lib/measurement";
import SaveNotice from "@/lib/components/SaveNotice";
import ResultPrompt from "@/lib/components/ResultPrompt";
import { useState } from "react";

// Keep the original numeric score for historical reporting only.
const questions = [
  {
    question: "When you face a difficult decision, what do you usually do?",
    answers: [
      { text: "I trust my gut immediately", profile: "spirit", score: 2 },
      { text: "I analyze every possible outcome", profile: "thinker", score: 4 },
      { text: "I ask someone I trust", profile: "navigator", score: 3 },
      { text: "I make a plan and commit to the next step", profile: "builder", score: 1 },
    ],
  },
  {
    question: "What drains your energy the most?",
    answers: [
      { text: "Too much social interaction", profile: "thinker", score: 4 },
      { text: "Lack of progress", profile: "builder", score: 3 },
      { text: "Conflict with others", profile: "navigator", score: 2 },
      { text: "Routine and boredom", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "How do you usually handle stress?",
    answers: [
      { text: "I stay calm and solve the problem", profile: "builder", score: 4 },
      { text: "I overthink everything", profile: "thinker", score: 2 },
      { text: "I distract myself", profile: "spirit", score: 1 },
      { text: "I talk it out with someone", profile: "navigator", score: 3 },
    ],
  },
  {
    question: "What motivates you the most?",
    answers: [
      { text: "Freedom", profile: "spirit", score: 1 },
      { text: "Achievement", profile: "builder", score: 4 },
      { text: "Connection", profile: "navigator", score: 2 },
      { text: "Understanding myself", profile: "thinker", score: 3 },
    ],
  },
  {
    question: "Which sentence sounds most like you?",
    answers: [
      { text: "I want to understand why I am the way I am.", profile: "thinker", score: 3 },
      { text: "I want to become stronger and more disciplined.", profile: "builder", score: 4 },
      { text: "I want peace and emotional balance.", profile: "navigator", score: 2 },
      { text: "I want more excitement and freedom.", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "When starting something new, what is your natural approach?",
    answers: [
      { text: "I jump in and figure it out as I go.", profile: "spirit", score: 1 },
      { text: "I create a plan before I begin.", profile: "builder", score: 4 },
      { text: "I research deeply first.", profile: "thinker", score: 3 },
      { text: "I wait until I feel emotionally ready.", profile: "navigator", score: 2 },
    ],
  },
  {
    question: "What kind of compliment means the most to you?",
    answers: [
      { text: "You are disciplined and reliable.", profile: "builder", score: 4 },
      { text: "You understand people deeply.", profile: "navigator", score: 2 },
      { text: "You think in a very unique way.", profile: "thinker", score: 3 },
      { text: "You make life feel exciting.", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "How do you react when plans suddenly change?",
    answers: [
      { text: "I adapt quickly and enjoy the surprise.", profile: "spirit", score: 1 },
      { text: "I feel unsettled but try to stay calm.", profile: "navigator", score: 2 },
      { text: "I immediately create a new plan.", profile: "builder", score: 4 },
      { text: "I think about what the change means.", profile: "thinker", score: 3 },
    ],
  },
  {
    question: "What do you usually do when you are alone?",
    answers: [
      { text: "Think about life, meaning, and patterns.", profile: "thinker", score: 3 },
      { text: "Work on goals or self-improvement.", profile: "builder", score: 4 },
      { text: "Rest, feel, and process emotions.", profile: "navigator", score: 2 },
      { text: "Look for something fun or spontaneous.", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "Which fear feels most familiar?",
    answers: [
      { text: "Being trapped in a boring life.", profile: "spirit", score: 1 },
      { text: "Not becoming who I could become.", profile: "builder", score: 4 },
      { text: "Being misunderstood emotionally.", profile: "navigator", score: 2 },
      { text: "Living without deeper meaning.", profile: "thinker", score: 3 },
    ],
  },
  {
    question: "How do you handle personal goals?",
    answers: [
      { text: "I set clear goals and track progress.", profile: "builder", score: 4 },
      { text: "I follow inspiration when it appears.", profile: "spirit", score: 1 },
      { text: "I think deeply before committing.", profile: "thinker", score: 3 },
      { text: "I need emotional motivation to continue.", profile: "navigator", score: 2 },
    ],
  },
  {
    question: "In a group, what role do you naturally take?",
    answers: [
      { text: "The planner who organizes things.", profile: "builder", score: 4 },
      { text: "The listener who understands everyone.", profile: "navigator", score: 2 },
      { text: "The observer who notices hidden patterns.", profile: "thinker", score: 3 },
      { text: "The spontaneous one who brings energy.", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "What kind of life feels most attractive to you?",
    answers: [
      { text: "A free life full of variety and movement.", profile: "spirit", score: 1 },
      { text: "A meaningful life full of reflection.", profile: "thinker", score: 3 },
      { text: "A peaceful life with emotional balance.", profile: "navigator", score: 2 },
      { text: "A successful life built through discipline.", profile: "builder", score: 4 },
    ],
  },
  {
    question: "When something goes wrong, what do you focus on first?",
    answers: [
      { text: "How to fix it practically.", profile: "builder", score: 4 },
      { text: "How it made me or others feel.", profile: "navigator", score: 2 },
      { text: "Why it happened.", profile: "thinker", score: 3 },
      { text: "How to move on quickly.", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "What do people often misunderstand about you?",
    answers: [
      {
        text: "They think I am too serious, but I just care about progress.",
        profile: "builder", score: 4,
      },
      {
        text: "They think I am distant, but I am just thinking deeply.",
        profile: "thinker", score: 3,
      },
      {
        text: "They think I am too sensitive, but I notice things deeply.",
        profile: "navigator", score: 2,
      },
      { text: "They think I am careless, but I just need freedom.", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "What gives you the strongest sense of satisfaction?",
    answers: [
      { text: "Completing something difficult.", profile: "builder", score: 4 },
      { text: "Understanding something about myself.", profile: "thinker", score: 3 },
      { text: "Feeling emotionally connected.", profile: "navigator", score: 2 },
      { text: "Experiencing something new.", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "How do you usually make sense of your past?",
    answers: [
      { text: "I look for lessons and patterns.", profile: "thinker", score: 3 },
      { text: "I focus on how it shaped my emotions.", profile: "navigator", score: 2 },
      { text: "I use it as motivation to grow.", profile: "builder", score: 4 },
      { text: "I prefer not to overthink it.", profile: "spirit", score: 1 },
    ],
  },
  {
    question: "Which environment helps you thrive?",
    answers: [
      { text: "A flexible environment with freedom.", profile: "spirit", score: 1 },
      { text: "A calm and emotionally safe environment.", profile: "navigator", score: 2 },
      { text: "A focused environment with clear goals.", profile: "builder", score: 4 },
      { text: "A thoughtful environment with deep conversations.", profile: "thinker", score: 3 },
    ],
  },
  {
    question: "What is your biggest inner strength?",
    answers: [
      { text: "My independence.", profile: "spirit", score: 1 },
      { text: "My emotional awareness.", profile: "navigator", score: 2 },
      { text: "My depth of thought.", profile: "thinker", score: 3 },
      { text: "My determination.", profile: "builder", score: 4 },
    ],
  },
  {
    question: "Which statement feels closest to your mindset?",
    answers: [
      { text: "Life should be experienced, not controlled.", profile: "spirit", score: 1 },
      { text: "Understanding myself helps me understand life.", profile: "thinker", score: 3 },
      { text: "Emotional balance matters more than winning.", profile: "navigator", score: 2 },
      { text: "Growth requires effort and discipline.", profile: "builder", score: 4 },
    ],
  },
] as const;

const profiles = {
  spirit: {
    title: "The Free Spirit",
    description: "You value variety and independence. You may find it easier to get started when you can choose your own approach.",
  },
  navigator: {
    title: "The Emotional Navigator",
    description: "You pay close attention to feelings and relationships. When a decision affects others, you tend to consider how it will land with them.",
  },
  thinker: {
    title: "The Deep Thinker",
    description: "You look for patterns and explanations. Taking time to understand a problem helps you decide what to do next.",
  },
  builder: {
    title: "The Builder",
    description: "You gravitate towards clear goals and practical steps. Seeing progress can help you stay committed when a task gets difficult.",
  },
};

type Answer = (typeof questions)[number]["answers"][number];

function getResult(answers: Answer[]) {
  const counts = { spirit: 0, navigator: 0, thinker: 0, builder: 0 };
  for (const answer of answers) counts[answer.profile]++;
  const highest = Math.max(...Object.values(counts));
  const leaders = (Object.keys(counts) as Array<keyof typeof profiles>)
    .filter(key => counts[key] === highest)
    .map(key => profiles[key]);

  if (leaders.length === 1) return leaders[0];
  if (leaders.length === 4) {
    return {
      title: "A balanced profile",
      description: "You chose five answers for each of the four profiles. Think about when you prefer freedom, connection, reflection or a clear plan.",
    };
  }
  return {
    title: "A blended profile",
    description: leaders.map(({ title }) => title).join(" · ") +
      `. Each appeared in ${highest} of your answers. Which side comes through most clearly at work, and which with friends?`,
  };
}

export default function QuizPage() {
  const [submission, setSubmission] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const currentQuestionIndex = answers.length;
  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswer = (answer: Answer) => {
    if (currentQuestionIndex === 0) measurement.start("quiz");
    const next = [...answers, answer];
    setAnswers(next);
    if (next.length !== questions.length) return;

    setSubmission(JSON.stringify({
        score: next.reduce((sum, item) => sum + item.score, 0),
        result: getResult(next).title,
        quizSlug: "test1",
        answers: {},
      }));
  };

  if (answers.length === questions.length) {
    const result = getResult(answers);
    return (
      <main className="assessment relative min-h-screen overflow-hidden px-4 py-10 text-white">
        <section className="relative z-10 mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center text-center backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-300">
            Your MindProfile result
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-6xl">
            {result.title}
          </h1>

          <p className="mb-8 text-lg leading-8 text-slate-200">
            {result.description}
          </p>
          <ResultPrompt submission={submission} slug="who-are-you-really" />

          <button
            onClick={() => (window.location.href = "/quiz")}
            className="rounded-full bg-white px-7 py-3 font-semibold text-black transition hover:scale-105"
          >
            Explore more quizzes
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="assessment relative min-h-screen overflow-hidden px-4 py-10 text-white">
      <section className="relative z-10 mx-auto flex min-h-[80vh] max-w-2xl flex-col justify-center backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-3 flex justify-between text-sm text-slate-300">
            <span>
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-purple-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        {currentQuestionIndex === 0 && <SaveNotice/>}
        <h1 className="mb-8 text-3xl font-bold leading-tight md:text-5xl">
          {currentQuestion.question}
        </h1>

        {/* Answers */}
        <div className="grid gap-4">
          {currentQuestion.answers.map((answer) => (
            <button
              key={answer.text}
              onClick={() => handleAnswer(answer)}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left text-lg transition hover:scale-[1.02] hover:bg-white/10"
            >
              {answer.text}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
