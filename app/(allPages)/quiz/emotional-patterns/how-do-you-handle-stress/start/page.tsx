"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";

type Dimension =
  | "CALM_SOLVER"
  | "OVERTHINKER"
  | "AVOIDER"
  | "EMOTIONAL_PROCESSOR";

type Question = {
  question: string;
  dimension: Dimension;
  reverse: boolean;
};

type Scores = Record<Dimension, number>;

const QUESTIONS_PER_STEP = 5;

const questions: Question[] = [
  // CALM_SOLVER
  {
    question: "When I feel stressed, I try to identify the real problem first.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question: "I can stay practical even when things feel difficult.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question: "I usually focus on what I can control.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question: "I make a plan when pressure increases.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question: "I recover faster when I take action on the problem.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question: "I can separate emotions from decisions when needed.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question:
      "I prefer solving the cause of stress instead of only calming myself.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question: "I become more focused when the situation is urgent.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question: "I try to break stressful situations into smaller steps.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },
  {
    question: "I usually look for realistic solutions under pressure.",
    dimension: "CALM_SOLVER",
    reverse: false,
  },

  // OVERTHINKER
  {
    question: "When I am stressed, my mind keeps replaying the situation.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "I often imagine many possible negative outcomes.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "I find it hard to stop thinking about what could go wrong.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "I analyze stressful situations more than I act on them.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "I often search for hidden meanings behind stressful events.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "I can become mentally stuck when I feel uncertain.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "I need a lot of reassurance when something worries me.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "I sometimes create stress by thinking too far ahead.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "I struggle to relax until I fully understand the situation.",
    dimension: "OVERTHINKER",
    reverse: false,
  },
  {
    question: "My thoughts can feel louder than the actual problem.",
    dimension: "OVERTHINKER",
    reverse: false,
  },

  // AVOIDER
  {
    question: "When stress becomes too much, I distract myself.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I sometimes ignore problems until they become urgent.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I prefer escaping stress instead of facing it immediately.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I delay difficult conversations when I feel pressured.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I often wait until I feel ready before dealing with stress.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I avoid thinking about problems that feel overwhelming.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I use entertainment, scrolling, or sleep to avoid stress.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I sometimes hope stressful situations will solve themselves.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I feel frozen when there are too many things to handle.",
    dimension: "AVOIDER",
    reverse: false,
  },
  {
    question: "I tend to withdraw when life feels too demanding.",
    dimension: "AVOIDER",
    reverse: false,
  },

  // EMOTIONAL_PROCESSOR
  {
    question: "I need to talk about my stress to understand it.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "My emotions strongly influence how I handle pressure.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "I feel better when someone listens to what I am going through.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "I process stress by expressing how I feel.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "I often need emotional clarity before I can act.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "I am sensitive to the emotional atmosphere around me.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "Conflict affects me emotionally for a long time.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "I often understand my stress through my feelings first.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "I feel relief when I name exactly what I am feeling.",
    dimension: "EMOTIONAL_PROCESSOR",
    reverse: false,
  },
  {
    question: "Support from others helps me regain balance.",
    dimension: "EMOTIONAL_PROCESSOR",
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
  CALM_SOLVER: "The Calm Solver",
  OVERTHINKER: "The Mental Overloader",
  AVOIDER: "The Stress Avoider",
  EMOTIONAL_PROCESSOR: "The Emotional Processor",
};

function calculateScores(answers: number[]): Scores {
  const scores: Scores = {
    CALM_SOLVER: 0,
    OVERTHINKER: 0,
    AVOIDER: 0,
    EMOTIONAL_PROCESSOR: 0,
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
    CALM_SOLVER:
      "You handle stress by becoming practical, focused, and solution-oriented. You feel better when you can understand the problem, create a plan, and take useful action.",
    OVERTHINKER:
      "Your stress often moves into your thoughts. You analyze, predict, replay, and search for meaning. Your strength is insight, but your challenge is not getting trapped in mental loops.",
    AVOIDER:
      "When stress feels intense, your instinct is to step away, delay, distract, or withdraw. This helps you protect your energy, but problems may grow if avoided for too long.",
    EMOTIONAL_PROCESSOR:
      "You process stress through emotion, expression, and connection. You often need to understand how you feel before you can decide what to do next.",
  };

  return descriptions[dimension];
}

export default function StressHandlingQuizPage() {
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
        quizSlug: "how-do-you-handle-stress",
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
            Your stress response pattern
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
            How do you handle stress?
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/70 md:text-base">
            Choose how accurately each statement reflects the way you respond to
            pressure, conflict, uncertainty, and emotional overload.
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
