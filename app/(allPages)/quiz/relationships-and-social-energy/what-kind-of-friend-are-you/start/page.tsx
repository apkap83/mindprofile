"use client";

import ResultPrompt from "@/lib/components/ResultPrompt";
import { useMemo, useState } from "react";

type Dimension = "LOYAL" | "SUPPORTIVE" | "HONEST" | "FUN";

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
    question:
      "Your friend is having a difficult day. What do you naturally do?",
    answers: [
      {
        text: "Stay close and make sure they know I am not going anywhere.",
        dimension: "LOYAL",
      },
      {
        text: "Listen carefully and help them feel emotionally understood.",
        dimension: "SUPPORTIVE",
      },
      {
        text: "Tell them the truth they may need to hear.",
        dimension: "HONEST",
      },
      {
        text: "Try to lift their mood and distract them from the heaviness.",
        dimension: "FUN",
      },
    ],
  },
  {
    question: "A friend asks for advice about a bad decision. You usually:",
    answers: [
      { text: "Stand by them, even if I disagree.", dimension: "LOYAL" },
      {
        text: "Ask how they feel and what they need.",
        dimension: "SUPPORTIVE",
      },
      {
        text: "Give a direct answer, even if it is uncomfortable.",
        dimension: "HONEST",
      },
      {
        text: "Help them see it is not the end of the world.",
        dimension: "FUN",
      },
    ],
  },
  {
    question: "What do your friends probably value most about you?",
    answers: [
      { text: "I am dependable.", dimension: "LOYAL" },
      { text: "I make them feel safe.", dimension: "SUPPORTIVE" },
      { text: "I keep things real.", dimension: "HONEST" },
      { text: "I bring energy and laughter.", dimension: "FUN" },
    ],
  },
  {
    question: "When conflict happens in a friendship, you tend to:",
    answers: [
      {
        text: "Protect the relationship and try not to give up easily.",
        dimension: "LOYAL",
      },
      {
        text: "Focus on understanding both sides emotionally.",
        dimension: "SUPPORTIVE",
      },
      { text: "Say exactly what needs to be addressed.", dimension: "HONEST" },
      { text: "Try to reduce the tension and move forward.", dimension: "FUN" },
    ],
  },
  {
    question: "Your friend disappears for a while and then comes back. You:",
    answers: [
      {
        text: "Welcome them back because real friendship survives distance.",
        dimension: "LOYAL",
      },
      {
        text: "Check gently if they were going through something.",
        dimension: "SUPPORTIVE",
      },
      {
        text: "Tell them honestly that their absence affected you.",
        dimension: "HONEST",
      },
      {
        text: "Act normal and suggest doing something fun together.",
        dimension: "FUN",
      },
    ],
  },
  {
    question: "What kind of friendship moment feels most meaningful to you?",
    answers: [
      { text: "Being there through difficult times.", dimension: "LOYAL" },
      {
        text: "Having a deep emotional conversation.",
        dimension: "SUPPORTIVE",
      },
      { text: "Being trusted enough to speak honestly.", dimension: "HONEST" },
      { text: "Sharing unforgettable memories.", dimension: "FUN" },
    ],
  },
  {
    question: "A friend is about to make a mistake. What is your instinct?",
    answers: [
      { text: "Stay beside them no matter what happens.", dimension: "LOYAL" },
      {
        text: "Help them understand their feelings first.",
        dimension: "SUPPORTIVE",
      },
      { text: "Warn them clearly before it is too late.", dimension: "HONEST" },
      {
        text: "Encourage them to not take everything too seriously.",
        dimension: "FUN",
      },
    ],
  },
  {
    question: "How do you usually show care?",
    answers: [
      { text: "By showing up consistently.", dimension: "LOYAL" },
      { text: "By listening and comforting.", dimension: "SUPPORTIVE" },
      { text: "By being truthful and protective.", dimension: "HONEST" },
      { text: "By bringing joy and lightness.", dimension: "FUN" },
    ],
  },
  {
    question: "What frustrates you most in friendships?",
    answers: [
      { text: "Disloyalty.", dimension: "LOYAL" },
      { text: "Emotional distance.", dimension: "SUPPORTIVE" },
      { text: "Fake behavior.", dimension: "HONEST" },
      { text: "Too much drama or heaviness.", dimension: "FUN" },
    ],
  },
  {
    question: "At a group gathering, you are usually the one who:",
    answers: [
      { text: "Keeps the group connected.", dimension: "LOYAL" },
      { text: "Notices who feels left out.", dimension: "SUPPORTIVE" },
      { text: "Says what everyone is thinking.", dimension: "HONEST" },
      { text: "Makes people laugh or relax.", dimension: "FUN" },
    ],
  },
  {
    question: "When a friend succeeds, you:",
    answers: [
      {
        text: "Feel proud and celebrate them like family.",
        dimension: "LOYAL",
      },
      {
        text: "Make sure they feel seen and appreciated.",
        dimension: "SUPPORTIVE",
      },
      { text: "Remind them how far they have come.", dimension: "HONEST" },
      { text: "Celebrate loudly and make it memorable.", dimension: "FUN" },
    ],
  },
  {
    question: "What is your friendship weakness?",
    answers: [
      { text: "I may stay loyal longer than I should.", dimension: "LOYAL" },
      {
        text: "I may absorb other people's emotions too much.",
        dimension: "SUPPORTIVE",
      },
      { text: "I may be too direct sometimes.", dimension: "HONEST" },
      {
        text: "I may avoid serious emotional conversations.",
        dimension: "FUN",
      },
    ],
  },
  {
    question: "A friend needs help moving or doing something annoying. You:",
    answers: [
      { text: "Show up because that is what friends do.", dimension: "LOYAL" },
      { text: "Help and check if they are stressed.", dimension: "SUPPORTIVE" },
      {
        text: "Help, but honestly tell them they owe me one.",
        dimension: "HONEST",
      },
      { text: "Make the task fun somehow.", dimension: "FUN" },
    ],
  },
  {
    question: "What do you want your friends to feel around you?",
    answers: [
      { text: "That they can count on me.", dimension: "LOYAL" },
      { text: "That they are emotionally safe.", dimension: "SUPPORTIVE" },
      { text: "That they will always get the truth.", dimension: "HONEST" },
      { text: "That life feels lighter.", dimension: "FUN" },
    ],
  },
  {
    question: "If a friend hurts you, you usually:",
    answers: [
      {
        text: "Try to repair the bond if the friendship matters.",
        dimension: "LOYAL",
      },
      { text: "Need to talk through the feelings.", dimension: "SUPPORTIVE" },
      { text: "Confront the issue directly.", dimension: "HONEST" },
      {
        text: "Try to move past it without making it too heavy.",
        dimension: "FUN",
      },
    ],
  },
  {
    question: "Which compliment would mean the most?",
    answers: [
      { text: "You never abandon people.", dimension: "LOYAL" },
      { text: "You make people feel understood.", dimension: "SUPPORTIVE" },
      { text: "You always tell the truth.", dimension: "HONEST" },
      { text: "You make everything better.", dimension: "FUN" },
    ],
  },
  {
    question: "How do you handle a friend venting repeatedly?",
    answers: [
      {
        text: "I keep showing up because loyalty matters.",
        dimension: "LOYAL",
      },
      { text: "I listen deeply and validate them.", dimension: "SUPPORTIVE" },
      {
        text: "I eventually tell them what pattern I notice.",
        dimension: "HONEST",
      },
      {
        text: "I try to shift their mood when it gets too heavy.",
        dimension: "FUN",
      },
    ],
  },
  {
    question: "Your friendship style is closest to:",
    answers: [
      { text: "Steady and committed.", dimension: "LOYAL" },
      { text: "Warm and emotionally present.", dimension: "SUPPORTIVE" },
      { text: "Real and direct.", dimension: "HONEST" },
      { text: "Light, energetic, and memorable.", dimension: "FUN" },
    ],
  },
  {
    question: "What do you avoid most?",
    answers: [
      { text: "Letting people down.", dimension: "LOYAL" },
      { text: "Making people feel alone.", dimension: "SUPPORTIVE" },
      {
        text: "Pretending everything is fine when it is not.",
        dimension: "HONEST",
      },
      {
        text: "Making relationships feel too serious all the time.",
        dimension: "FUN",
      },
    ],
  },
  {
    question: "At your best as a friend, you are:",
    answers: [
      { text: "Reliable, protective, and steady.", dimension: "LOYAL" },
      {
        text: "Empathetic, caring, and emotionally available.",
        dimension: "SUPPORTIVE",
      },
      { text: "Truthful, brave, and grounding.", dimension: "HONEST" },
      { text: "Joyful, spontaneous, and uplifting.", dimension: "FUN" },
    ],
  },
];

const dimensionLabels: Record<Dimension, string> = {
  LOYAL: "The Loyal Protector",
  SUPPORTIVE: "The Emotional Anchor",
  HONEST: "The Truth Teller",
  FUN: "The Joy Bringer",
};

function calculateScores(selectedAnswers: Record<number, Dimension>): Scores {
  const scores: Scores = {
    LOYAL: 0,
    SUPPORTIVE: 0,
    HONEST: 0,
    FUN: 0,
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
    LOYAL:
      "You are the friend who stays. You value commitment, trust, and showing up when it matters. People feel safer knowing you are not easily shaken by difficult moments.",
    SUPPORTIVE:
      "You are the friend who understands. You listen deeply, notice emotional shifts, and help people feel seen. Your presence can make others feel less alone.",
    HONEST:
      "You are the friend who keeps things real. You value truth, directness, and authenticity. People may come to you when they need clarity, not just comfort.",
    FUN: "You are the friend who brings lightness. You help people laugh, relax, and remember that life is not only problems. Your energy can make ordinary moments feel special.",
  };

  return descriptions[dimension];
}

export default function WhatKindOfFriendAreYouQuizPage() {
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
          quizSlug: "what-kind-of-friend-are-you",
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
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-emerald-300">
            Your friendship style
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-6xl">
            {dominantTrait.label}
          </h1>

          <p className="mb-8 text-lg leading-8 text-slate-200">
            {getResultDescription(dominantTrait.dimension)}
          </p>
          <ResultPrompt slug="what-kind-of-friend-are-you" />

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
                      className="h-full rounded-full bg-emerald-300"
                      style={{ width: `${(score / questions.length) * 100}%` }}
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
              className="h-full rounded-full bg-emerald-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-emerald-300">
          What Kind of Friend Are You?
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
