"use client";

import { useMemo, useState } from "react";

const questions = [
  {
    question: "When you face a difficult decision, what do you usually do?",
    answers: [
      { text: "I trust my gut immediately", score: 2 },
      { text: "I analyze every possible outcome", score: 4 },
      { text: "I ask someone I trust", score: 3 },
      { text: "I delay it until I must decide", score: 1 },
    ],
  },
  {
    question: "What drains your energy the most?",
    answers: [
      { text: "Too much social interaction", score: 4 },
      { text: "Lack of progress", score: 3 },
      { text: "Conflict with others", score: 2 },
      { text: "Routine and boredom", score: 1 },
    ],
  },
  {
    question: "How do you usually handle stress?",
    answers: [
      { text: "I stay calm and solve the problem", score: 4 },
      { text: "I overthink everything", score: 2 },
      { text: "I distract myself", score: 1 },
      { text: "I talk it out with someone", score: 3 },
    ],
  },
  {
    question: "What motivates you the most?",
    answers: [
      { text: "Freedom", score: 1 },
      { text: "Achievement", score: 4 },
      { text: "Connection", score: 2 },
      { text: "Understanding myself", score: 3 },
    ],
  },
  {
    question: "Which sentence sounds most like you?",
    answers: [
      { text: "I want to understand why I am the way I am.", score: 3 },
      { text: "I want to become stronger and more disciplined.", score: 4 },
      { text: "I want peace and emotional balance.", score: 2 },
      { text: "I want more excitement and freedom.", score: 1 },
    ],
  },
  {
    question: "When starting something new, what is your natural approach?",
    answers: [
      { text: "I jump in and figure it out as I go.", score: 1 },
      { text: "I create a plan before I begin.", score: 4 },
      { text: "I research deeply first.", score: 3 },
      { text: "I wait until I feel emotionally ready.", score: 2 },
    ],
  },
  {
    question: "What kind of compliment means the most to you?",
    answers: [
      { text: "You are disciplined and reliable.", score: 4 },
      { text: "You understand people deeply.", score: 2 },
      { text: "You think in a very unique way.", score: 3 },
      { text: "You make life feel exciting.", score: 1 },
    ],
  },
  {
    question: "How do you react when plans suddenly change?",
    answers: [
      { text: "I adapt quickly and enjoy the surprise.", score: 1 },
      { text: "I feel unsettled but try to stay calm.", score: 2 },
      { text: "I immediately create a new plan.", score: 4 },
      { text: "I think about what the change means.", score: 3 },
    ],
  },
  {
    question: "What do you usually do when you are alone?",
    answers: [
      { text: "Think about life, meaning, and patterns.", score: 3 },
      { text: "Work on goals or self-improvement.", score: 4 },
      { text: "Rest, feel, and process emotions.", score: 2 },
      { text: "Look for something fun or spontaneous.", score: 1 },
    ],
  },
  {
    question: "Which fear feels most familiar?",
    answers: [
      { text: "Being trapped in a boring life.", score: 1 },
      { text: "Not becoming who I could become.", score: 4 },
      { text: "Being misunderstood emotionally.", score: 2 },
      { text: "Living without deeper meaning.", score: 3 },
    ],
  },
  {
    question: "How do you handle personal goals?",
    answers: [
      { text: "I set clear goals and track progress.", score: 4 },
      { text: "I follow inspiration when it appears.", score: 1 },
      { text: "I think deeply before committing.", score: 3 },
      { text: "I need emotional motivation to continue.", score: 2 },
    ],
  },
  {
    question: "In a group, what role do you naturally take?",
    answers: [
      { text: "The planner who organizes things.", score: 4 },
      { text: "The listener who understands everyone.", score: 2 },
      { text: "The observer who notices hidden patterns.", score: 3 },
      { text: "The spontaneous one who brings energy.", score: 1 },
    ],
  },
  {
    question: "What kind of life feels most attractive to you?",
    answers: [
      { text: "A free life full of variety and movement.", score: 1 },
      { text: "A meaningful life full of reflection.", score: 3 },
      { text: "A peaceful life with emotional balance.", score: 2 },
      { text: "A successful life built through discipline.", score: 4 },
    ],
  },
  {
    question: "When something goes wrong, what do you focus on first?",
    answers: [
      { text: "How to fix it practically.", score: 4 },
      { text: "How it made me or others feel.", score: 2 },
      { text: "Why it happened.", score: 3 },
      { text: "How to move on quickly.", score: 1 },
    ],
  },
  {
    question: "What do people often misunderstand about you?",
    answers: [
      {
        text: "They think I am too serious, but I just care about progress.",
        score: 4,
      },
      {
        text: "They think I am distant, but I am just thinking deeply.",
        score: 3,
      },
      {
        text: "They think I am too sensitive, but I notice things deeply.",
        score: 2,
      },
      { text: "They think I am careless, but I just need freedom.", score: 1 },
    ],
  },
  {
    question: "What gives you the strongest sense of satisfaction?",
    answers: [
      { text: "Completing something difficult.", score: 4 },
      { text: "Understanding something about myself.", score: 3 },
      { text: "Feeling emotionally connected.", score: 2 },
      { text: "Experiencing something new.", score: 1 },
    ],
  },
  {
    question: "How do you usually make sense of your past?",
    answers: [
      { text: "I look for lessons and patterns.", score: 3 },
      { text: "I focus on how it shaped my emotions.", score: 2 },
      { text: "I use it as motivation to grow.", score: 4 },
      { text: "I prefer not to overthink it.", score: 1 },
    ],
  },
  {
    question: "Which environment helps you thrive?",
    answers: [
      { text: "A flexible environment with freedom.", score: 1 },
      { text: "A calm and emotionally safe environment.", score: 2 },
      { text: "A focused environment with clear goals.", score: 4 },
      { text: "A thoughtful environment with deep conversations.", score: 3 },
    ],
  },
  {
    question: "What is your biggest inner strength?",
    answers: [
      { text: "My independence.", score: 1 },
      { text: "My emotional awareness.", score: 2 },
      { text: "My depth of thought.", score: 3 },
      { text: "My determination.", score: 4 },
    ],
  },
  {
    question: "Which statement feels closest to your mindset?",
    answers: [
      { text: "Life should be experienced, not controlled.", score: 1 },
      { text: "Understanding myself helps me understand life.", score: 3 },
      { text: "Emotional balance matters more than winning.", score: 2 },
      { text: "Growth requires effort and discipline.", score: 4 },
    ],
  },
];

function getResult(score: number) {
  if (score <= 8) {
    return {
      title: "The Free Spirit",
      description:
        "You value freedom, variety, and independence. You dislike feeling trapped and you are at your best when life feels open and flexible.",
    };
  }

  if (score <= 13) {
    return {
      title: "The Emotional Navigator",
      description:
        "You are sensitive to your environment and deeply aware of emotions. You often understand what others feel before they say it.",
    };
  }

  if (score <= 17) {
    return {
      title: "The Deep Thinker",
      description:
        "You naturally search for meaning. You analyze your behavior, your choices, and the hidden patterns behind your personality.",
    };
  }

  return {
    title: "The Builder",
    description:
      "You are driven by growth, progress, and self-mastery. You want to improve yourself and you are willing to do the work.",
  };
}

export default function QuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const result = useMemo(() => getResult(score), [score]);

  const handleAnswer = (answerScore: number) => {
    const newScore = score + answerScore;

    if (currentQuestionIndex === questions.length - 1) {
      const finalScore = score + answerScore;

      setScore(finalScore);
      setIsFinished(true);

      // 🔥 SAVE TO DB
      fetch("/api/quiz-result", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          score: finalScore,
          result: getResult(finalScore).title,
          quizSlug: "test1",
          answers: {}, // later you can store detailed answers
        }),
      });

      return;
    }

    setScore(newScore);
    setCurrentQuestionIndex((prev) => prev + 1);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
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
        <h1 className="mb-8 text-3xl font-bold leading-tight md:text-5xl">
          {currentQuestion.question}
        </h1>

        {/* Answers */}
        <div className="grid gap-4">
          {currentQuestion.answers.map((answer) => (
            <button
              key={answer.text}
              onClick={() => handleAnswer(answer.score)}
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
