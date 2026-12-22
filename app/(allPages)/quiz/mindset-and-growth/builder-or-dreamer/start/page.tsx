"use client";

import ResultPrompt from "@/lib/components/ResultPrompt";
import { useMemo, useState } from "react";

type Dimension = "DREAMER" | "BUILDER" | "EXPLORER" | "MASTER";

type Answer = {
  text: string;
  dimension: Dimension;
};

type Question = {
  question: string;
  answers: Answer[];
};

type Scores = Record<Dimension, number>;

const questions: Question[] = [
  {
    question: "You get a new exciting idea. What do you usually do first?",
    answers: [
      {
        text: "Imagine all the possibilities it could become.",
        dimension: "DREAMER",
      },
      { text: "Break it into steps and start building.", dimension: "BUILDER" },
      {
        text: "Try it immediately and see where it goes.",
        dimension: "EXPLORER",
      },
      { text: "Ask how I can become excellent at it.", dimension: "MASTER" },
    ],
  },
  {
    question: "What motivates you most when starting something new?",
    answers: [
      { text: "The vision of what could exist.", dimension: "DREAMER" },
      { text: "Creating something real and useful.", dimension: "BUILDER" },
      { text: "The freedom to experiment.", dimension: "EXPLORER" },
      { text: "The chance to improve myself.", dimension: "MASTER" },
    ],
  },
  {
    question: "When a project becomes difficult, what is your instinct?",
    answers: [
      { text: "Reconnect with the original vision.", dimension: "DREAMER" },
      { text: "Adjust the plan and keep moving.", dimension: "BUILDER" },
      { text: "Try a different approach.", dimension: "EXPLORER" },
      {
        text: "Push through and strengthen my discipline.",
        dimension: "MASTER",
      },
    ],
  },
  {
    question: "Which sentence sounds most like you?",
    answers: [
      { text: "I see possibilities before others do.", dimension: "DREAMER" },
      { text: "I turn ideas into reality.", dimension: "BUILDER" },
      {
        text: "I need movement, change, and discovery.",
        dimension: "EXPLORER",
      },
      { text: "I want to become highly capable.", dimension: "MASTER" },
    ],
  },
  {
    question: "What usually stops you from progressing?",
    answers: [
      { text: "Too many ideas at once.", dimension: "DREAMER" },
      { text: "Lack of time or resources.", dimension: "BUILDER" },
      { text: "Getting bored with routine.", dimension: "EXPLORER" },
      { text: "Being too hard on myself.", dimension: "MASTER" },
    ],
  },
  {
    question: "How do you prefer to work?",
    answers: [
      { text: "Freely, with space to imagine.", dimension: "DREAMER" },
      {
        text: "With structure, milestones, and progress.",
        dimension: "BUILDER",
      },
      { text: "With flexibility and variety.", dimension: "EXPLORER" },
      { text: "With focus, repetition, and refinement.", dimension: "MASTER" },
    ],
  },
  {
    question: "What feels most satisfying?",
    answers: [
      { text: "Having a powerful vision.", dimension: "DREAMER" },
      { text: "Seeing something finished.", dimension: "BUILDER" },
      { text: "Discovering something unexpected.", dimension: "EXPLORER" },
      { text: "Becoming better than I was before.", dimension: "MASTER" },
    ],
  },
  {
    question: "When you think about your future, you mostly focus on:",
    answers: [
      { text: "What I could become.", dimension: "DREAMER" },
      { text: "What I can create.", dimension: "BUILDER" },
      { text: "What I can experience.", dimension: "EXPLORER" },
      { text: "What I can master.", dimension: "MASTER" },
    ],
  },
  {
    question: "How do you handle big goals?",
    answers: [
      { text: "I imagine the ideal outcome first.", dimension: "DREAMER" },
      { text: "I divide them into clear steps.", dimension: "BUILDER" },
      {
        text: "I start somewhere and adapt along the way.",
        dimension: "EXPLORER",
      },
      {
        text: "I build habits that make success inevitable.",
        dimension: "MASTER",
      },
    ],
  },
  {
    question: "What kind of person inspires you most?",
    answers: [
      {
        text: "A visionary who sees what others cannot.",
        dimension: "DREAMER",
      },
      {
        text: "A creator who builds something meaningful.",
        dimension: "BUILDER",
      },
      { text: "An adventurer who lives freely.", dimension: "EXPLORER" },
      { text: "An expert who has mastered their craft.", dimension: "MASTER" },
    ],
  },
  {
    question: "What is your relationship with routine?",
    answers: [
      {
        text: "I struggle with routine because my mind wants possibility.",
        dimension: "DREAMER",
      },
      { text: "I use routine to make progress.", dimension: "BUILDER" },
      { text: "I prefer changing things often.", dimension: "EXPLORER" },
      {
        text: "I respect routine because it creates mastery.",
        dimension: "MASTER",
      },
    ],
  },
  {
    question: "When you fail, what do you usually think?",
    answers: [
      { text: "Maybe the idea needs a new direction.", dimension: "DREAMER" },
      { text: "What can I fix in the system?", dimension: "BUILDER" },
      { text: "What can I try differently next time?", dimension: "EXPLORER" },
      { text: "What skill do I need to improve?", dimension: "MASTER" },
    ],
  },
  {
    question: "Which weakness feels most familiar?",
    answers: [
      { text: "I imagine more than I execute.", dimension: "DREAMER" },
      {
        text: "I can become too focused on productivity.",
        dimension: "BUILDER",
      },
      {
        text: "I lose interest when things become repetitive.",
        dimension: "EXPLORER",
      },
      { text: "I can become obsessed with improvement.", dimension: "MASTER" },
    ],
  },
  {
    question: "What do you naturally notice first?",
    answers: [
      { text: "Possibility.", dimension: "DREAMER" },
      { text: "Structure.", dimension: "BUILDER" },
      { text: "Opportunity.", dimension: "EXPLORER" },
      { text: "Skill level.", dimension: "MASTER" },
    ],
  },
  {
    question: "If you had one free month, you would most likely:",
    answers: [
      {
        text: "Dream, plan, write, imagine, or design ideas.",
        dimension: "DREAMER",
      },
      {
        text: "Build a project or launch something useful.",
        dimension: "BUILDER",
      },
      {
        text: "Travel, explore, or try new experiences.",
        dimension: "EXPLORER",
      },
      {
        text: "Train, study, practice, or improve deeply.",
        dimension: "MASTER",
      },
    ],
  },
  {
    question: "What kind of progress feels best to you?",
    answers: [
      { text: "A clearer vision.", dimension: "DREAMER" },
      { text: "A completed result.", dimension: "BUILDER" },
      { text: "A new discovery.", dimension: "EXPLORER" },
      { text: "A measurable improvement.", dimension: "MASTER" },
    ],
  },
  {
    question: "What do you want people to recognize in you?",
    answers: [
      { text: "My imagination.", dimension: "DREAMER" },
      { text: "My ability to create.", dimension: "BUILDER" },
      { text: "My independence.", dimension: "EXPLORER" },
      { text: "My discipline.", dimension: "MASTER" },
    ],
  },
  {
    question: "When you feel stuck, what helps most?",
    answers: [
      { text: "Reimagining the bigger picture.", dimension: "DREAMER" },
      { text: "Creating a practical next step.", dimension: "BUILDER" },
      { text: "Changing my environment or approach.", dimension: "EXPLORER" },
      { text: "Returning to discipline and practice.", dimension: "MASTER" },
    ],
  },
  {
    question: "Which kind of success matters most to you?",
    answers: [
      { text: "Living a meaningful vision.", dimension: "DREAMER" },
      { text: "Building something real.", dimension: "BUILDER" },
      { text: "Feeling free and alive.", dimension: "EXPLORER" },
      { text: "Becoming excellent.", dimension: "MASTER" },
    ],
  },
  {
    question: "At your best, you are:",
    answers: [
      { text: "Inspired and imaginative.", dimension: "DREAMER" },
      { text: "Focused and productive.", dimension: "BUILDER" },
      { text: "Curious and adventurous.", dimension: "EXPLORER" },
      { text: "Disciplined and powerful.", dimension: "MASTER" },
    ],
  },
];

const dimensionLabels: Record<Dimension, string> = {
  DREAMER: "The Visionary Dreamer",
  BUILDER: "The Practical Builder",
  EXPLORER: "The Freedom Explorer",
  MASTER: "The Growth Master",
};

function calculateScores(selectedAnswers: Record<number, Dimension>): Scores {
  const scores: Scores = {
    DREAMER: 0,
    BUILDER: 0,
    EXPLORER: 0,
    MASTER: 0,
  };

  Object.values(selectedAnswers).forEach((dimension) => {
    scores[dimension] += 1;
  });

  return scores;
}

function getDominantTrait(scores: Scores) {
  const entries = Object.entries(scores) as [Dimension, number][];
  const [dimension, score] = entries.sort((a, b) => b[1] - a[1])[0];

  return {
    dimension,
    score,
    label: dimensionLabels[dimension],
  };
}

function getResultDescription(dimension: Dimension) {
  const descriptions: Record<Dimension, string> = {
    DREAMER:
      "You are driven by vision, imagination, and possibility. You naturally see what could exist before others do. Your strength is inspiration, but your challenge is turning ideas into consistent action.",
    BUILDER:
      "You are driven by progress, structure, and creation. You feel fulfilled when ideas become real, useful, and complete. Your strength is execution, but your challenge is not becoming trapped in productivity alone.",
    EXPLORER:
      "You are driven by freedom, movement, and discovery. You learn by experiencing life directly and adapting as you go. Your strength is flexibility, but your challenge is staying committed when things become repetitive.",
    MASTER:
      "You are driven by growth, discipline, and self-improvement. You want to become stronger, wiser, and more capable over time. Your strength is dedication, but your challenge is not being too hard on yourself.",
  };

  return descriptions[dimension];
}

export default function BuilderOrDreamerQuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, Dimension>
  >({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const scores = useMemo(
    () => calculateScores(selectedAnswers),
    [selectedAnswers],
  );
  const dominantTrait = useMemo(() => getDominantTrait(scores), [scores]);

  const handleAnswer = async (dimension: Dimension) => {
    const newSelectedAnswers = {
      ...selectedAnswers,
      [currentQuestionIndex]: dimension,
    };

    setSelectedAnswers(newSelectedAnswers);

    if (currentQuestionIndex === questions.length - 1) {
      const finalScores = calculateScores(newSelectedAnswers);
      const finalTrait = getDominantTrait(finalScores);

      setIsFinished(true);

      await fetch("/api/quiz-result", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quizSlug: "builder-or-dreamer",
          score: finalTrait.score,
          result: finalTrait.label,
          answers: {
            rawAnswers: newSelectedAnswers,
            scores: finalScores,
            dominantTrait: finalTrait,
          },
        }),
      });

      return;
    }

    setCurrentQuestionIndex((previous) => previous + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <main className="assessment relative min-h-screen overflow-hidden px-4 py-10 text-white">
        <section className="relative z-10 mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
            Your growth pattern
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-6xl">
            {dominantTrait.label}
          </h1>

          <p className="mb-8 text-lg leading-8 text-slate-200">
            {getResultDescription(dominantTrait.dimension)}
          </p>
          <ResultPrompt slug="builder-or-dreamer" />

          <div className="mb-8 grid w-full gap-4 text-left">
            {(Object.entries(scores) as [Dimension, number][]).map(
              ([dimension, score]) => (
                <div key={dimension}>
                  <div className="mb-1 flex justify-between text-sm text-slate-300">
                    <span>{dimensionLabels[dimension]}</span>
                    <span>
                      {score}/{questions.length}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-cyan-300"
                      style={{ width: `${(score / questions.length) * 100}%` }}
                    />
                  </div>
                </div>
              ),
            )}
          </div>

          <button
            onClick={restartQuiz}
            className="rounded-xl bg-white px-7 py-3 font-semibold text-black shadow-lg transition hover:scale-105 hover:bg-cyan-100"
          >
            Take the quiz again
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="assessment relative min-h-screen overflow-hidden px-4 py-10 text-white">
      <section className="relative z-10 mx-auto flex min-h-[80vh] max-w-3xl flex-col justify-center rounded-2xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-8">
          <div className="mb-3 flex justify-between text-sm text-slate-300">
            <span>
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-cyan-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
          Builder or Dreamer?
        </p>

        <h1 className="mb-8 text-3xl font-bold leading-tight md:text-5xl">
          {currentQuestion.question}
        </h1>

        <div className="grid gap-4">
          {currentQuestion.answers.map((answer) => (
            <button
              key={answer.text}
              onClick={() => handleAnswer(answer.dimension)}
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
