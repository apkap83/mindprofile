"use client";

import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import ScaleForm from "@/lib/components/ScaleForm";


const pageSize = 5;
const validationNotice: Record<string, string> = {
  el: " Η ελληνική έκδοση δεν έχει επικυρωθεί ανεξάρτητα στο MindProfile.io.",
  es: " La versión en español no se ha validado de forma independiente en MindProfile.io.",
  de: " Die deutsche Fassung wurde auf MindProfile.io nicht unabhängig validiert.",
  fr: " La version française n’a pas fait l’objet d’une validation indépendante sur MindProfile.io.",
  "pt-BR": " A versão em português do Brasil não passou por validação independente no MindProfile.io.",
};

const scale = {
  title: "How accurately does each statement describe you?",

  instruction: "Consider how you generally are now compared with people you know of roughly your age and sex. Rate the person you are today, even when you wish you were different.",
  labels: ["Very inaccurate", "Moderately inaccurate", "Neither accurate nor inaccurate", "Moderately accurate", "Very accurate"],
};

export type ReportProps = {
  answers: Record<number, number>;
  labels: string[];
  review: () => void;
  restart: () => void;
};

export default function IpipForm({ items, title, render }: {
  items: readonly { question: string }[];
  title?: string;
  render: (props: ReportProps) => ReactNode;
}) {
  const locale = usePathname().split("/")[1];
  const steps = items.length / pageSize;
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
    return render({ answers, labels: scale.labels, review: () => move(steps - 1),
      restart: () => { setAnswers({}); move(0); } });
  }

  return (
    <ScaleForm
      scale={{ ...scale, instruction: scale.instruction + (validationNotice[locale] ?? ""), title: title ?? scale.title, count: items.length }}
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
