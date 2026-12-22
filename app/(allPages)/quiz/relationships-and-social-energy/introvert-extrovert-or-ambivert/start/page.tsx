"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";

type Dimension =
  | "INTROVERT"
  | "EXTROVERT"
  | "AMBIVERT"
  | "SELECTIVE_SOCIALIZER";

type Question = {
  question: string;
  dimension: Dimension;
  reverse: boolean;
};

type Scores = Record<Dimension, number>;

const QUESTIONS_PER_STEP = 5;

const questions: Question[] = [
  // INTROVERT
  {
    question:
      "I need quiet time after social interaction to feel like myself again.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question:
      "I often prefer deep one-on-one conversations over group settings.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question: "I feel drained when I spend too much time around people.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question: "I enjoy spending time alone without feeling lonely.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question: "I usually think carefully before I speak.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question: "I prefer calm environments over loud or crowded places.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question: "I often observe before joining a conversation.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question: "I protect my personal space and private time strongly.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question:
      "I prefer a small circle of close people over many casual connections.",
    dimension: "INTROVERT",
    reverse: false,
  },
  {
    question:
      "I feel most recharged when I am alone or in a peaceful environment.",
    dimension: "INTROVERT",
    reverse: false,
  },

  // EXTROVERT
  {
    question: "I feel energized when I am around people.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question: "I enjoy meeting new people whenever I can.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question: "I usually feel comfortable starting conversations.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question: "I like being part of active social environments.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question: "I often process my thoughts by talking them out.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question: "I enjoy group activities and shared experiences.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question:
      "I feel more alive when there is movement, conversation, and energy around me.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question: "I usually do not mind being the center of attention.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question: "I find silence in social situations uncomfortable.",
    dimension: "EXTROVERT",
    reverse: false,
  },
  {
    question: "I gain motivation from being surrounded by other people.",
    dimension: "EXTROVERT",
    reverse: false,
  },

  // AMBIVERT
  {
    question:
      "I can enjoy social events, but I also need time alone afterward.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question: "My social energy depends strongly on the situation.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question:
      "Sometimes I want people around me, and sometimes I want silence.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question: "I can be outgoing with the right people and quiet with others.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question: "I adapt my social style depending on the environment.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question: "I can lead a conversation, but I do not always want to.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question: "I enjoy both meaningful solitude and good social connection.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question: "My personality can seem different depending on who I am with.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question: "I need a balance between connection and personal space.",
    dimension: "AMBIVERT",
    reverse: false,
  },
  {
    question: "I can switch between being social and being reserved.",
    dimension: "AMBIVERT",
    reverse: false,
  },

  // SELECTIVE_SOCIALIZER
  {
    question: "I am very social with people I trust, but quiet around others.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question: "I open up only when I feel emotionally safe.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question: "I dislike forced social interaction.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question: "I prefer quality of connection over quantity of connections.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question: "I can seem distant until I feel comfortable.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question: "I avoid social situations that feel fake or shallow.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question: "I am expressive only with people who truly know me.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question: "I choose my social energy carefully.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question:
      "I would rather have one honest conversation than many surface-level ones.",
    dimension: "SELECTIVE_SOCIALIZER",
    reverse: false,
  },
  {
    question: "Trust strongly affects how social I become.",
    dimension: "SELECTIVE_SOCIALIZER",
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
  INTROVERT: "The True Introvert",
  EXTROVERT: "The Natural Extrovert",
  AMBIVERT: "The Balanced Ambivert",
  SELECTIVE_SOCIALIZER: "The Selective Socializer",
};

function calculateScores(answers: number[]): Scores {
  const scores: Scores = {
    INTROVERT: 0,
    EXTROVERT: 0,
    AMBIVERT: 0,
    SELECTIVE_SOCIALIZER: 0,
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
    INTROVERT:
      "You recharge through solitude, calm environments, and meaningful inner reflection. You may enjoy people, but your energy returns when you have space to think and reset.",
    EXTROVERT:
      "You gain energy from people, movement, and shared experiences. Social interaction helps you feel alive, motivated, and connected to the world around you.",
    AMBIVERT:
      "Your social energy is flexible. You can enjoy connection and solitude, leadership and observation, conversation and quiet. Your needs change depending on the situation.",
    SELECTIVE_SOCIALIZER:
      "You are deeply social with the right people, but careful with where your energy goes. Trust, authenticity, and emotional safety strongly shape how open you become.",
  };

  return descriptions[dimension];
}

export default function IntrovertExtrovertAmbivertQuizPage() {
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
        quizSlug: "introvert-extrovert-or-ambivert",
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
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-emerald-300">
            Your social energy pattern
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
                      className="h-full rounded-full bg-emerald-300"
                      style={{ width: `${(score / 50) * 100}%` }}
                    />
                  </div>
                </div>
              ),
            )}
          </div>

          <button
            onClick={restartQuiz}
            className="rounded-xl bg-white px-7 py-3 font-semibold text-black shadow-lg transition hover:scale-105 hover:bg-emerald-100"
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
              className="h-full rounded-full bg-emerald-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl">
          <h1 className="text-2xl font-bold md:text-3xl">
            Introvert, Extrovert, or Ambivert?
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/70 md:text-base">
            Choose how accurately each statement reflects the way your social
            energy works beneath the surface.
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
          className="mt-5 w-full rounded-xl bg-white px-6 py-4 text-xl font-bold text-black shadow-lg transition hover:scale-[1.01] hover:bg-emerald-100 disabled:cursor-not-allowed disabled:bg-white/30 disabled:text-white/50"
        >
          {currentStep === totalSteps - 1 ? "See My Result" : "Next"}
        </button>
      </section>
    </main>
  );
}
