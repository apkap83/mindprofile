"use client";

import ResultPrompt from "@/lib/components/ResultPrompt";
import { useMemo, useState } from "react";
import ScaleForm from "@/lib/components/ScaleForm";

type Dimension =
  | "FAST_REACTOR"
  | "EMOTIONAL_ABSORBER"
  | "CALM_REGULATOR"
  | "REFLECTIVE_RESPONDER";

type Question = {
  question: string;
  dimension: Dimension;
  reverse: boolean;
};

type Scores = Record<Dimension, number>;

const QUESTIONS_PER_STEP = 5;

const questions: Question[] = [
  // FAST_REACTOR
  {
    question: "My emotions can rise very quickly when something upsets me.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "I often react before I have fully processed what happened.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "A small comment can affect my mood strongly.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "I sometimes say things emotionally and regret them later.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "When I feel hurt, it is difficult for me to hide it.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "I can become defensive quickly when I feel criticized.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "My first emotional reaction is often intense.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "I feel emotions in my body almost immediately.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "I sometimes respond too quickly during conflict.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },
  {
    question: "When something feels unfair, I react strongly.",
    dimension: "FAST_REACTOR",
    reverse: false,
  },

  // EMOTIONAL_ABSORBER
  {
    question: "I easily absorb the mood of people around me.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "Other people's emotions can affect my own emotional state.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "I notice emotional tension even when nobody says anything.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "I often carry emotional weight from conversations.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "I feel drained after being around intense emotions.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "I can sense when someone is disappointed or upset with me.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "I replay emotional interactions in my mind.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "I am strongly affected by conflict between other people.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "I often try to fix the emotional atmosphere around me.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },
  {
    question: "I feel responsible for keeping emotional peace.",
    dimension: "EMOTIONAL_ABSORBER",
    reverse: false,
  },

  // CALM_REGULATOR
  {
    question: "I can usually stay calm even when emotions are high.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question: "I pause before responding when I feel triggered.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question: "I can separate my feelings from my actions.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question: "I usually think before expressing strong emotions.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question: "I recover emotionally without needing much time.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question: "I can calm myself down when I notice I am becoming upset.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question: "I avoid escalating arguments even when I feel hurt.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question: "I usually choose my words carefully during emotional moments.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question:
      "I can listen during conflict without immediately defending myself.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },
  {
    question: "I handle emotional pressure with self-control.",
    dimension: "CALM_REGULATOR",
    reverse: false,
  },

  // REFLECTIVE_RESPONDER
  {
    question: "I need time to understand what I really feel.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question: "I process emotions better after thinking about them privately.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question: "I prefer to reflect before discussing emotional issues.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question:
      "I often understand my emotional reaction later, not immediately.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question: "I like to understand the deeper reason behind my feelings.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question: "I usually respond better after I have had time to think.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question: "I try to learn from emotional situations.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question: "I often analyze why something affected me emotionally.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question:
      "I prefer meaningful emotional conversations over impulsive reactions.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
  {
    question: "I can turn emotional discomfort into self-understanding.",
    dimension: "REFLECTIVE_RESPONDER",
    reverse: false,
  },
];

const dimensionLabels: Record<Dimension, string> = {
  FAST_REACTOR: "The Fast Reactor",
  EMOTIONAL_ABSORBER: "The Emotional Absorber",
  CALM_REGULATOR: "The Calm Regulator",
  REFLECTIVE_RESPONDER: "The Reflective Responder",
};

function calculateScores(answers: number[]): Scores {
  const scores: Scores = {
    FAST_REACTOR: 0,
    EMOTIONAL_ABSORBER: 0,
    CALM_REGULATOR: 0,
    REFLECTIVE_RESPONDER: 0,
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
    FAST_REACTOR:
      "Your emotions rise quickly and strongly. You are highly responsive to emotional triggers, especially criticism, unfairness, tension, or conflict.",
    EMOTIONAL_ABSORBER:
      "You easily pick up emotional signals from others. You notice tension, mood shifts, and unspoken feelings, but you may also absorb more than you realize.",
    CALM_REGULATOR:
      "You have strong emotional self-control. Even when something affects you, you can pause, regulate, and respond with intention instead of reacting immediately.",
    REFLECTIVE_RESPONDER:
      "You process emotions through reflection. You may not always understand your feelings immediately, but you often turn emotional moments into deeper self-awareness.",
  };

  return descriptions[dimension];
}

export default function EmotionallyReactiveQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const totalSteps = Math.ceil(questions.length / QUESTIONS_PER_STEP);
  const startIndex = currentStep * QUESTIONS_PER_STEP;
  const currentQuestions = questions.slice(
    startIndex,
    startIndex + QUESTIONS_PER_STEP,
  );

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
        quizSlug: "are-you-emotionally-reactive",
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
            Your emotional reaction pattern
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-6xl">
            {dominantTrait.label}
          </h1>

          <p className="mb-8 text-lg leading-8 text-slate-200">
            {getResultDescription(dominantTrait.dimension)}
          </p>
          <ResultPrompt slug="are-you-emotionally-reactive" />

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
    <ScaleForm
      slug="are-you-emotionally-reactive"
      currentStep={currentStep}
      totalSteps={totalSteps}
      startIndex={startIndex}
      currentQuestions={currentQuestions}
      answers={answers}
      allCurrentAnswered={allCurrentAnswered}
      handleSelect={handleSelect}
      handleNext={handleNext}
    />
  );
}
