"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";

type Dimension = "THINKER" | "DOER" | "BUILDER" | "BALANCED";

type Question = {
  question: string;
  dimension: Dimension;
  reverse: boolean;
};

type Scores = Record<Dimension, number>;

const QUESTIONS_PER_STEP = 5;

const questions: Question[] = [
  // THINKER
  {
    question: "I prefer to understand a problem deeply before taking action.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question: "I often spend a lot of time thinking before I begin.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question: "I like analyzing different possibilities before choosing one.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question: "I enjoy finding the hidden reasons behind a situation.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question: "I sometimes delay action because I want the perfect plan.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question: "I trust careful thinking more than quick action.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question: "I often notice details that other people miss.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question: "I feel uncomfortable starting without enough information.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question: "I usually think about long-term consequences before acting.",
    dimension: "THINKER",
    reverse: false,
  },
  {
    question:
      "I prefer solving problems in my mind before testing them in reality.",
    dimension: "THINKER",
    reverse: false,
  },

  // DOER
  {
    question: "I learn faster by doing than by studying.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question: "I prefer taking action quickly instead of waiting too long.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question: "I feel energized when I turn ideas into real results.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question: "I would rather try something and adjust than plan forever.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question:
      "I often understand things better after I experience them directly.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question: "I dislike spending too much time discussing without acting.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question: "I am comfortable making decisions with incomplete information.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question: "I prefer momentum over perfection.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question: "I usually find clarity after I start moving.",
    dimension: "DOER",
    reverse: false,
  },
  {
    question: "I feel frustrated when things stay only at the idea stage.",
    dimension: "DOER",
    reverse: false,
  },

  // BUILDER
  {
    question: "I like turning ideas into structured plans.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I enjoy improving systems, routines, or processes.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I like to plan, act, measure, and improve.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I feel satisfied when I create something useful and lasting.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I naturally break big goals into smaller steps.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I prefer practical progress over abstract discussion.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I like having a clear direction before working hard.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I am motivated by seeing visible improvement over time.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I enjoy building habits that help me become better.",
    dimension: "BUILDER",
    reverse: false,
  },
  {
    question: "I like combining strategy with execution.",
    dimension: "BUILDER",
    reverse: false,
  },

  // BALANCED
  {
    question:
      "I can switch between planning and action depending on the situation.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question: "I know when to think more and when to start acting.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question: "I usually avoid both overthinking and rushing.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question: "I can be reflective without getting stuck.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question: "I can take action without being careless.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question:
      "I balance logic, instinct, and experience when making decisions.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question: "I adapt my approach depending on what the problem needs.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question: "I am comfortable both observing and participating.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question: "I can learn from thinking, doing, and feedback equally.",
    dimension: "BALANCED",
    reverse: false,
  },
  {
    question: "I usually find a middle path between analysis and action.",
    dimension: "BALANCED",
    reverse: false,
  },
];

const answerOptions = [
  {
    text: "Strongly Disagree",
    value: 1,
    className: "border-red-400 bg-red-400/10",
    selectedClassName: "bg-red-400/70",
  },
  {
    text: "Disagree",
    value: 2,
    className: "border-orange-400 bg-orange-400/10",
    selectedClassName: "bg-orange-400/70",
  },
  {
    text: "Neutral",
    value: 3,
    className: "border-white/40 bg-white/10",
    selectedClassName: "bg-white/60",
  },
  {
    text: "Agree",
    value: 4,
    className: "border-green-400 bg-green-400/10",
    selectedClassName: "bg-green-400/70",
  },
  {
    text: "Strongly Agree",
    value: 5,
    className: "border-emerald-400 bg-emerald-400/10",
    selectedClassName: "bg-emerald-400/70",
  },
];

const dimensionLabels: Record<Dimension, string> = {
  THINKER: "The Deep Thinker",
  DOER: "The Practical Doer",
  BUILDER: "The Strategic Builder",
  BALANCED: "The Balanced Executor",
};

function calculateScores(answers: number[]): Scores {
  const scores: Scores = {
    THINKER: 0,
    DOER: 0,
    BUILDER: 0,
    BALANCED: 0,
  };

  answers.forEach((value, index) => {
    const question = questions[index];
    const finalValue = question.reverse ? 6 - value : value;
    scores[question.dimension] += finalValue;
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
    THINKER:
      "You naturally pause, observe, and analyze before moving. You are strong at seeing patterns, understanding causes, and thinking through consequences before committing to action.",
    DOER: "You learn through movement, action, and direct experience. You prefer momentum over perfection and often discover the answer by trying, testing, and adjusting.",
    BUILDER:
      "You combine thought with execution. You like creating structure, improving systems, and turning ideas into something practical, useful, and lasting.",
    BALANCED:
      "You move between reflection and action with flexibility. You usually know when to think carefully, when to move forward, and when to adjust based on feedback.",
  };

  return descriptions[dimension];
}

export default function ThinkerOrDoerQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const totalSteps = Math.ceil(questions.length / QUESTIONS_PER_STEP);
  const startIndex = currentStep * QUESTIONS_PER_STEP;
  const currentQuestions = questions.slice(
    startIndex,
    startIndex + QUESTIONS_PER_STEP,
  );

  const progress = (currentStep / totalSteps) * 100;

  const answersArray = questions.map((_, index) => answers[index] ?? 0);
  const scores = useMemo(() => calculateScores(answersArray), [answersArray]);
  const dominantTrait = useMemo(() => getDominantTrait(scores), [scores]);

  const allCurrentAnswered = currentQuestions.every(
    (_, index) => answers[startIndex + index] !== undefined,
  );

  const handleSelect = (questionIndex: number, value: number) => {
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: value,
    }));
  };

  const handleNext = async () => {
    if (!allCurrentAnswered) return;

    if (currentStep < totalSteps - 1) {
      setCurrentStep((previous) => previous + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const finalAnswers = questions.map((_, index) => answers[index]);
    const finalScores = calculateScores(finalAnswers);
    const finalTrait = getDominantTrait(finalScores);

    setIsFinished(true);

    await fetch("/api/quiz-result", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quizSlug: "thinker-or-doer",
        score: Object.values(finalScores).reduce((sum, item) => sum + item, 0),
        result: finalTrait.label,
        answers: {
          rawAnswers: finalAnswers,
          scores: finalScores,
          dominantTrait: finalTrait,
        },
      }),
    });
  };

  const restartQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <main className="assessment relative min-h-screen overflow-hidden px-4 py-10 text-white">
        <section className="relative z-10 mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-300">
            Your thinking-action pattern
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-6xl">
            {dominantTrait.label}
          </h1>

          <p className="mb-8 text-lg leading-8 text-slate-200">
            {getResultDescription(dominantTrait.dimension)}
          </p>

          <div className="mb-8 grid w-full gap-4 text-left">
            {(Object.entries(scores) as [Dimension, number][]).map(
              ([dimension, score]) => (
                <div key={dimension}>
                  <div className="mb-1 flex justify-between text-sm text-slate-300">
                    <span>{dimensionLabels[dimension]}</span>
                    <span>{score}/50</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-purple-300"
                      style={{ width: `${(score / 50) * 100}%` }}
                    />
                  </div>
                </div>
              ),
            )}
          </div>

          <button
            onClick={restartQuiz}
            className="rounded-xl bg-white px-7 py-3 font-semibold text-black shadow-lg transition hover:scale-105 hover:bg-purple-100"
          >
            Take the quiz again
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="assessment relative min-h-screen overflow-hidden px-4 pt-20 pb-20 text-white">
      <section className="relative z-10 mx-auto mt-10 max-w-3xl lg:mt-0">
        <div className="mb-8">
          <div className="mb-2 flex justify-between text-sm font-semibold text-white/80">
            <span>{Math.round(progress)}%</span>
            <span>
              Step {currentStep + 1} of {totalSteps}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-purple-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl">
          <h1 className="text-2xl font-bold md:text-3xl">
            Are you more of a thinker, a doer, or a builder?
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/70 md:text-base">
            Choose how accurately each statement reflects the way you naturally
            approach decisions, problems, and action.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-5 gap-2 rounded-2xl border border-white/20 bg-white/10 p-4 text-center text-xs font-semibold text-white/80 shadow-xl backdrop-blur-xl md:text-sm">
          {answerOptions.map((option) => (
            <div
              key={option.value}
              className="flex flex-col items-center gap-2"
            >
              <div
                className={`h-5 w-5 rounded-full border-2 ${option.className}`}
              />
              <span>{option.text}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-5">
          {currentQuestions.map((question, localIndex) => {
            const questionIndex = startIndex + localIndex;
            const selectedValue = answers[questionIndex];

            return (
              <article
                key={question.question}
                className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-xl backdrop-blur-xl"
              >
                <p className="mb-6 text-lg font-medium text-white md:text-xl">
                  {question.question}
                </p>

                <div className="grid grid-cols-5 gap-2">
                  {answerOptions.map((option) => {
                    const isSelected = selectedValue === option.value;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-label={question.question + " — " + option.text}
                        aria-pressed={isSelected}
                        onClick={() =>
                          handleSelect(questionIndex, option.value)
                        }
                        className="flex justify-center"
                      >
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition hover:scale-110 ${
                            option.className
                          } ${
                            isSelected
                              ? `scale-110 ring-4 ring-white/30 ${option.selectedClassName}`
                              : ""
                          }`}
                        >
                          {isSelected && (
                            <Check className="h-7 w-7 stroke-4 text-black" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-white/70">
          {allCurrentAnswered
            ? "You can continue."
            : "All questions must be answered before you continue."}
        </p>

        <button
          type="button"
          onClick={handleNext}
          disabled={!allCurrentAnswered}
          className="mt-5 w-full rounded-xl bg-white px-6 py-4 text-xl font-bold text-black shadow-lg transition hover:scale-[1.01] hover:bg-purple-100 disabled:cursor-not-allowed disabled:bg-white/30 disabled:text-white/50"
        >
          {currentStep === totalSteps - 1 ? "See My Result" : "Next"}
        </button>
      </section>
    </main>
  );
}
