"use client";

import ResultPrompt from "@/lib/components/ResultPrompt";
import { useMemo, useState } from "react";
import ScaleForm from "@/lib/components/ScaleForm";
type Dimension = "O" | "C" | "E" | "A" | "N";

type Question = {
  question: string;
  dimension: Dimension;
  reverse: boolean;
};

type Scores = Record<Dimension, number>;

const QUESTIONS_PER_STEP = 5;

const questions: Question[] = [
  // Extraversion
  {
    question: "I feel energized when I am around other people.",
    dimension: "E",
    reverse: false,
  },
  {
    question: "I prefer quiet environments over social gatherings.",
    dimension: "E",
    reverse: true,
  },
  {
    question: "I find it easy to start conversations with strangers.",
    dimension: "E",
    reverse: false,
  },
  {
    question: "I tend to keep my thoughts to myself.",
    dimension: "E",
    reverse: true,
  },
  {
    question: "I enjoy being the center of attention.",
    dimension: "E",
    reverse: false,
  },
  {
    question: "I usually avoid large groups of people.",
    dimension: "E",
    reverse: true,
  },
  {
    question: "I feel comfortable expressing myself openly.",
    dimension: "E",
    reverse: false,
  },
  {
    question: "Social events often leave me feeling exhausted.",
    dimension: "E",
    reverse: true,
  },
  {
    question: "I like meeting new people whenever I can.",
    dimension: "E",
    reverse: false,
  },
  {
    question:
      "I prefer observing rather than participating in group conversations.",
    dimension: "E",
    reverse: true,
  },

  // Agreeableness
  {
    question: "I try to avoid conflicts whenever possible.",
    dimension: "A",
    reverse: false,
  },
  {
    question: "I am often skeptical of others' intentions.",
    dimension: "A",
    reverse: true,
  },
  {
    question: "I am considerate of other people's feelings.",
    dimension: "A",
    reverse: false,
  },
  {
    question: "I can be blunt, even if it hurts others.",
    dimension: "A",
    reverse: true,
  },
  {
    question: "I naturally try to make people feel included.",
    dimension: "A",
    reverse: false,
  },
  {
    question: "I find it hard to forgive people who disappoint me.",
    dimension: "A",
    reverse: true,
  },
  {
    question: "I usually give people the benefit of the doubt.",
    dimension: "A",
    reverse: false,
  },
  {
    question: "I can become competitive even when cooperation would be better.",
    dimension: "A",
    reverse: true,
  },
  {
    question: "I care deeply about treating others fairly.",
    dimension: "A",
    reverse: false,
  },
  {
    question:
      "I sometimes ignore others' feelings when focused on my own goals.",
    dimension: "A",
    reverse: true,
  },

  // Conscientiousness
  {
    question: "I like to have a clear plan before taking action.",
    dimension: "C",
    reverse: false,
  },
  {
    question: "I often act without thinking things through.",
    dimension: "C",
    reverse: true,
  },
  { question: "I complete tasks efficiently.", dimension: "C", reverse: false },
  { question: "I struggle to stay organized.", dimension: "C", reverse: true },
  {
    question: "I follow through on my commitments.",
    dimension: "C",
    reverse: false,
  },
  {
    question: "I often leave important things until the last minute.",
    dimension: "C",
    reverse: true,
  },
  {
    question: "I feel satisfied when my responsibilities are under control.",
    dimension: "C",
    reverse: false,
  },
  {
    question: "I get distracted easily when working on something important.",
    dimension: "C",
    reverse: true,
  },
  { question: "I pay attention to details.", dimension: "C", reverse: false },
  {
    question: "I often start things but do not finish them.",
    dimension: "C",
    reverse: true,
  },

  // Emotional Sensitivity / Neuroticism
  {
    question: "I frequently feel anxious or worried.",
    dimension: "N",
    reverse: false,
  },
  {
    question: "I remain calm even under pressure.",
    dimension: "N",
    reverse: true,
  },
  { question: "I get stressed easily.", dimension: "N", reverse: false },
  {
    question: "I rarely feel emotionally overwhelmed.",
    dimension: "N",
    reverse: true,
  },
  {
    question: "Small problems can affect my mood strongly.",
    dimension: "N",
    reverse: false,
  },
  {
    question: "I recover quickly after emotional setbacks.",
    dimension: "N",
    reverse: true,
  },
  {
    question: "I often replay uncomfortable moments in my mind.",
    dimension: "N",
    reverse: false,
  },
  {
    question: "I usually stay emotionally steady during uncertainty.",
    dimension: "N",
    reverse: true,
  },
  {
    question: "I am highly sensitive to criticism.",
    dimension: "N",
    reverse: false,
  },
  {
    question: "I can usually separate my emotions from the situation.",
    dimension: "N",
    reverse: true,
  },

  // Openness
  {
    question: "I enjoy exploring new ideas and concepts.",
    dimension: "O",
    reverse: false,
  },
  { question: "I prefer routine over novelty.", dimension: "O", reverse: true },
  {
    question: "I enjoy artistic or creative activities.",
    dimension: "O",
    reverse: false,
  },
  {
    question: "I find abstract ideas confusing.",
    dimension: "O",
    reverse: true,
  },
  {
    question: "I like thinking about deep or philosophical questions.",
    dimension: "O",
    reverse: false,
  },
  {
    question: "I prefer practical facts over imagination and theory.",
    dimension: "O",
    reverse: true,
  },
  {
    question: "I am curious about unfamiliar cultures, ideas, or lifestyles.",
    dimension: "O",
    reverse: false,
  },
  {
    question: "I dislike changing my usual way of doing things.",
    dimension: "O",
    reverse: true,
  },
  {
    question: "I often notice patterns or meanings others miss.",
    dimension: "O",
    reverse: false,
  },
  {
    question: "I rarely seek out new experiences.",
    dimension: "O",
    reverse: true,
  },
];

const dimensionLabels: Record<Dimension, string> = {
  O: "Openness",
  C: "Conscientiousness",
  E: "Extraversion",
  A: "Agreeableness",
  N: "Emotional Sensitivity",
};

function calculateScores(answers: number[]): Scores {
  const scores: Scores = { O: 0, C: 0, E: 0, A: 0, N: 0 };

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
    O: "You are naturally drawn to ideas, imagination, creativity, and deeper meaning. You tend to question the obvious and search for hidden patterns.",
    C: "You are driven by structure, responsibility, and self-improvement. You feel best when life has direction, progress, and clear priorities.",
    E: "You gain energy from expression, interaction, and external stimulation. You are likely to process life by engaging with people and the world around you.",
    A: "You are highly tuned to harmony, trust, and other people’s emotions. You naturally consider how your actions affect those around you.",
    N: "You experience emotions deeply and notice internal shifts quickly. This can make you sensitive, reflective, and highly aware of stress or uncertainty.",
  };

  return descriptions[dimension];
}

export default function DeepPersonalityQuizPage() {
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
        quizSlug: "deep-personality",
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
            Your dominant pattern
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-6xl">
            {dominantTrait.label}
          </h1>

          <p className="mb-8 text-lg leading-8 text-slate-200">
            {getResultDescription(dominantTrait.dimension)}
          </p>
          <ResultPrompt slug="deep-personality" />

          <div className="mb-8 grid w-full gap-4 text-left">
            {(Object.entries(scores) as [Dimension, number][]).map(
              ([dimension, score]) => (
                <div key={dimension}>
                  <div className="mb-1 flex justify-between text-sm text-slate-300">
                    <span>{dimensionLabels[dimension]}</span>
                    <span>{score}/20</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-purple-300"
                      style={{ width: `${(score / 20) * 100}%` }}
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
      slug="deep-personality"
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
