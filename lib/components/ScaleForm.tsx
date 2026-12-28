import { measurement } from "@/lib/measurement";
import SaveNotice from "@/lib/components/SaveNotice";
import { Check } from "lucide-react";
import { getQuiz } from "./catalog";

const defaultOptions = [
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
    className: "border-slate-400 bg-slate-400/10",
    selectedClassName: "bg-slate-200!",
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

type ScaleFormProps = {
  handleBack?: () => void;
  currentStep: number;
  totalSteps: number;
  startIndex: number;
  currentQuestions: readonly { question: string }[];
  answers: Readonly<Record<number, number>>;
  allCurrentAnswered: boolean;
  handleSelect: (questionIndex: number, value: number) => void;
  handleNext: () => void;
} & (
  | { slug: string; scale?: never }
  | { slug?: never; scale: { title: string; count: number; instruction: string; labels: string[] } }
);

export default function ScaleForm({
  slug, scale, handleBack, currentStep, totalSteps, startIndex, currentQuestions,
  answers, allCurrentAnswered, handleSelect, handleNext,
}: ScaleFormProps) {
  const quiz = scale ?? getQuiz(slug);
  const answerOptions = scale
    ? defaultOptions.map((option, i) => ({ ...option, text: scale.labels[i] }))
    : defaultOptions;
  const progress = 100 * Object.keys(answers).length / quiz.count;

  return (
    <main className="assessment scale-form">
      <section className="mx-auto">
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
          {currentStep === 0 && <SaveNotice/>}
          <h1 tabIndex={-1}>{quiz.title}</h1>
          <p>{scale?.instruction ?? "Choose how much you agree with each statement based on a typical week."}</p>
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
                        title={option.text}
                        aria-pressed={isSelected}
                        onClick={() => {
                          if (Object.keys(answers).length === 0) {
                            measurement.start(scale ? (scale.count === 50 ? "big-five" : "short") : "quiz");
                          }
                          handleSelect(questionIndex, option.value);
                        }}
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
            ? "All five answered."
            : "Answer each statement to continue."}
        </p>

        <button
          type="button"
          onClick={handleNext}
          disabled={!allCurrentAnswered}
          className="mt-5 w-full rounded-xl bg-white px-6 py-4 text-xl font-bold text-black shadow-lg transition hover:scale-[1.01] hover:bg-purple-100 disabled:cursor-not-allowed disabled:bg-white/30 disabled:text-white/50"
        >
          {currentStep === totalSteps - 1 ? "See My Result" : "Next"}
        </button>
        {handleBack && <button type="button" className="mt-4 underline" onClick={handleBack}>Previous five</button>}
      </section>
    </main>
  );
}
