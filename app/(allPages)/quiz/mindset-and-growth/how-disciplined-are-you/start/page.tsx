"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";

type Dimension = "CONSISTENCY" | "SELF_CONTROL" | "FOCUS" | "ACCOUNTABILITY";

type Question = {
  question: string;
  dimension: Dimension;
  reverse: boolean;
};

type Scores = Record<Dimension, number>;

const QUESTIONS_PER_STEP = 5;

const questions: Question[] = [
  // CONSISTENCY
  {
    question: "I complete tasks even when I lose motivation.",
    dimension: "CONSISTENCY",
    reverse: false,
  },
  {
    question: "I follow routines longer than most people.",
    dimension: "CONSISTENCY",
    reverse: false,
  },
  {
    question: "I finish what I start.",
    dimension: "CONSISTENCY",
    reverse: false,
  },
  {
    question: "I can stay committed to long-term goals.",
    dimension: "CONSISTENCY",
    reverse: false,
  },
  {
    question: "I continue working even when progress is slow.",
    dimension: "CONSISTENCY",
    reverse: false,
  },
  {
    question: "I often abandon goals after the initial excitement fades.",
    dimension: "CONSISTENCY",
    reverse: true,
  },
  {
    question: "I struggle to repeat productive habits every day.",
    dimension: "CONSISTENCY",
    reverse: true,
  },
  {
    question: "I lose interest when results take too long.",
    dimension: "CONSISTENCY",
    reverse: true,
  },
  {
    question: "I usually need a burst of motivation to keep going.",
    dimension: "CONSISTENCY",
    reverse: true,
  },
  {
    question:
      "I find it difficult to stay consistent without external pressure.",
    dimension: "CONSISTENCY",
    reverse: true,
  },

  // SELF_CONTROL
  {
    question: "I resist short-term temptations easily.",
    dimension: "SELF_CONTROL",
    reverse: false,
  },
  {
    question: "I avoid distractions when something is important.",
    dimension: "SELF_CONTROL",
    reverse: false,
  },
  {
    question: "I can delay rewards for larger future benefits.",
    dimension: "SELF_CONTROL",
    reverse: false,
  },
  {
    question: "I rarely make impulsive decisions.",
    dimension: "SELF_CONTROL",
    reverse: false,
  },
  {
    question: "I stick to commitments even when nobody is watching.",
    dimension: "SELF_CONTROL",
    reverse: false,
  },
  {
    question: "I often give in to distractions even when I know I should not.",
    dimension: "SELF_CONTROL",
    reverse: true,
  },
  {
    question: "I choose comfort over discipline more often than I would like.",
    dimension: "SELF_CONTROL",
    reverse: true,
  },
  {
    question: "I find it hard to say no to things that interrupt my goals.",
    dimension: "SELF_CONTROL",
    reverse: true,
  },
  {
    question: "I act on impulse when I feel tired or stressed.",
    dimension: "SELF_CONTROL",
    reverse: true,
  },
  {
    question: "I often regret wasting time on things that do not matter.",
    dimension: "SELF_CONTROL",
    reverse: true,
  },

  // FOCUS
  {
    question: "I can work for long periods without losing concentration.",
    dimension: "FOCUS",
    reverse: false,
  },
  {
    question: "I usually prioritize important tasks first.",
    dimension: "FOCUS",
    reverse: false,
  },
  {
    question: "I protect my time from unnecessary interruptions.",
    dimension: "FOCUS",
    reverse: false,
  },
  {
    question: "I can ignore distractions when pursuing a goal.",
    dimension: "FOCUS",
    reverse: false,
  },
  {
    question: "I prefer finishing one thing before starting another.",
    dimension: "FOCUS",
    reverse: false,
  },
  {
    question: "I jump between tasks too often.",
    dimension: "FOCUS",
    reverse: true,
  },
  {
    question: "I lose focus quickly when work becomes boring.",
    dimension: "FOCUS",
    reverse: true,
  },
  {
    question: "I often confuse being busy with being productive.",
    dimension: "FOCUS",
    reverse: true,
  },
  {
    question: "I check my phone or other distractions while trying to focus.",
    dimension: "FOCUS",
    reverse: true,
  },
  {
    question: "I find it hard to choose what deserves my attention.",
    dimension: "FOCUS",
    reverse: true,
  },

  // ACCOUNTABILITY
  {
    question: "I take responsibility when I make mistakes.",
    dimension: "ACCOUNTABILITY",
    reverse: false,
  },
  {
    question: "I keep promises I make to myself.",
    dimension: "ACCOUNTABILITY",
    reverse: false,
  },
  {
    question: "I follow through on commitments to others.",
    dimension: "ACCOUNTABILITY",
    reverse: false,
  },
  {
    question: "I rarely need external pressure to get things done.",
    dimension: "ACCOUNTABILITY",
    reverse: false,
  },
  {
    question: "I hold myself to high standards.",
    dimension: "ACCOUNTABILITY",
    reverse: false,
  },
  {
    question: "I sometimes make excuses when I do not follow through.",
    dimension: "ACCOUNTABILITY",
    reverse: true,
  },
  {
    question: "I avoid looking at my progress when I know I am behind.",
    dimension: "ACCOUNTABILITY",
    reverse: true,
  },
  {
    question: "I blame circumstances before looking at my own choices.",
    dimension: "ACCOUNTABILITY",
    reverse: true,
  },
  {
    question: "I need someone else to remind me to stay on track.",
    dimension: "ACCOUNTABILITY",
    reverse: true,
  },
  {
    question: "I often lower my standards when things become difficult.",
    dimension: "ACCOUNTABILITY",
    reverse: true,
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
  CONSISTENCY: "Consistency",
  SELF_CONTROL: "Self-Control",
  FOCUS: "Focus",
  ACCOUNTABILITY: "Accountability",
};

function calculateScores(answers: number[]): Scores {
  const scores: Scores = {
    CONSISTENCY: 0,
    SELF_CONTROL: 0,
    FOCUS: 0,
    ACCOUNTABILITY: 0,
  };

  answers.forEach((value, index) => {
    const question = questions[index];
    const finalValue = question.reverse ? 6 - value : value;
    scores[question.dimension] += finalValue;
  });

  return scores;
}

function getDisciplineLevel(totalScore: number) {
  if (totalScore >= 170) {
    return {
      title: "The Natural Achiever",
      description:
        "You show strong discipline across consistency, focus, self-control, and accountability. You are likely able to keep moving even when motivation is low, and you understand that progress comes from repeated effort.",
    };
  }

  if (totalScore >= 135) {
    return {
      title: "The Strategic Performer",
      description:
        "You are disciplined when the goal matters. You can focus, follow through, and push yourself when you see a clear purpose. Your next growth point is building consistency even when motivation drops.",
    };
  }

  if (totalScore >= 100) {
    return {
      title: "The Motivated Sprinter",
      description:
        "You can be highly productive in bursts, especially when energy and motivation are high. Your challenge is turning short periods of intensity into reliable habits and long-term consistency.",
    };
  }

  return {
    title: "The Free Spirit",
    description:
      "You value flexibility and freedom more than rigid structure. Discipline may feel restrictive to you, but with the right systems, you can build progress without losing your natural independence.",
  };
}

export default function HowDisciplinedAreYouQuizPage() {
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

  const totalScore = Object.values(scores).reduce((sum, item) => sum + item, 0);
  const result = useMemo(() => getDisciplineLevel(totalScore), [totalScore]);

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
    const finalTotalScore = Object.values(finalScores).reduce(
      (sum, item) => sum + item,
      0,
    );
    const finalResult = getDisciplineLevel(finalTotalScore);

    setIsFinished(true);

    await fetch("/api/quiz-result", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quizSlug: "how-disciplined-are-you",
        score: finalTotalScore,
        result: finalResult.title,
        answers: {
          rawAnswers: finalAnswers,
          scores: finalScores,
          result: finalResult,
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
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
            Your discipline pattern
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-6xl">
            {result.title}
          </h1>

          <p className="mb-8 text-lg leading-8 text-slate-200">
            {result.description}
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
                      className="h-full rounded-full bg-cyan-300"
                      style={{ width: `${(score / 50) * 100}%` }}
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
              className="h-full rounded-full bg-cyan-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl">
          <h1 className="text-2xl font-bold md:text-3xl">
            How disciplined are you?
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/70 md:text-base">
            Choose how accurately each statement reflects your consistency,
            self-control, focus, and accountability.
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
          className="mt-5 w-full rounded-xl bg-white px-6 py-4 text-xl font-bold text-black shadow-lg transition hover:scale-[1.01] hover:bg-cyan-100 disabled:cursor-not-allowed disabled:bg-white/30 disabled:text-white/50"
        >
          {currentStep === totalSteps - 1 ? "See My Result" : "Next"}
        </button>
      </section>
    </main>
  );
}
