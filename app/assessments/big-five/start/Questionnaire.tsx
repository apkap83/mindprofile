"use client";

import { useState } from "react";
import Report from "./Report";
import ScaleForm from "@/lib/components/ScaleForm";
import { items } from "../instrument";

const pageSize = 5;
const steps = items.length / pageSize;
const scale = {
  title: "How accurately does each statement describe you?",
  count: items.length,
  instruction: "Consider how you generally are now compared with people you know of roughly your age and sex. Rate the person you are today, even when you wish you were different.",
  labels: ["Very inaccurate", "Moderately inaccurate", "Neither accurate nor inaccurate", "Moderately accurate", "Very accurate"],
};

export default function Questionnaire() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState(0);
  const start = step * pageSize;
  const questions = items.slice(start, start + pageSize);
  function move(next: number) {
    setStep(next);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => document.querySelector<HTMLElement>("main h1")?.focus());
  }

  if (step === steps) {
    return <Report answers={answers} labels={scale.labels} review={() => move(steps - 1)}
      restart={() => { setAnswers({}); move(0); }} />;
  }

  return (
    <ScaleForm
      scale={scale}
      currentStep={step}
      totalSteps={steps}
      startIndex={start}
      currentQuestions={questions}
      answers={answers}
      allCurrentAnswered={questions.every((_, i) => answers[start + i] !== undefined)}
      handleSelect={(i, value) => setAnswers(previous => ({ ...previous, [i]: value }))}
      handleNext={() => move(step + 1)}
      handleBack={step ? () => move(step - 1) : undefined}
    />
  );
}
