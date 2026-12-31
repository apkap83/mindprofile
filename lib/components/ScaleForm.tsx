import { measurement } from "@/lib/measurement";
import SaveNotice from "@/lib/components/SaveNotice";
import { ArrowRight, Check } from "lucide-react";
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
  const answered = Object.keys(answers).length;
  const progress = 100 * answered / quiz.count;
  const missing = currentQuestions.findIndex((_, i) => answers[startIndex + i] === undefined);

  function focusMissing() {
    const row = document.getElementById("statement-" + (startIndex + missing));
    row?.scrollIntoView({ block: "center" });
    row?.querySelector("button")?.focus({ preventScroll: true });
  }

  return (
    <main className="assessment scale-form">
      <section className="mx-auto">
        <div className="mb-8">
          <div className="scale-heading">
            <span>{scale?.count === 50 ? "Big Five" : scale ? "Assessments" : "Quizzes"}</span>
            <span>
              Step {currentStep + 1} of {totalSteps}
            </span>
          </div>

          <div className="scale-progress" role="progressbar" aria-label="Statements answered" aria-valuenow={answered} aria-valuemin={0} aria-valuemax={quiz.count}>
            <div
              className="h-full rounded-full bg-purple-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-xl">
          <h1 tabIndex={-1}>{quiz.title}</h1>
          <p>{scale?.instruction ?? "Choose how much you agree with each statement based on a typical week."}</p>
          {currentStep === 0 && <SaveNotice/>}
        </div>

        <div className="scale-key grid grid-cols-5 text-center font-medium">
          {answerOptions.map((option) => (
            <div
              key={option.value}
              className="flex flex-col items-center gap-2"
            >
              <span className={`scale-number ${option.className}`}>{option.value}</span>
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
                key={questionIndex}
                id={"statement-" + questionIndex}
                data-answered={selectedValue !== undefined}
                className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-xl backdrop-blur-xl"
              >
                <p className="mb-6 text-lg font-medium text-white md:text-xl">
                  <span className="statement-index">{questionIndex + 1}.</span> {question.question}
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
                          if (answered === 0) {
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
                          {isSelected ? (
                            <Check className="h-7 w-7 stroke-4 text-black" />
                          ) : option.value}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <div className="scale-status">
          <span role="status">{answered} / {quiz.count} answered</span>
          {allCurrentAnswered ? <span><Check size={16} aria-hidden="true"/> All five answered.</span> :
            <button type="button" onClick={focusMissing}>Jump to unanswered statement</button>}
        </div>
        <div className="scale-actions">
          {handleBack && <button type="button" onClick={handleBack}>Previous five</button>}
          <button type="button" className="action" onClick={handleNext} disabled={!allCurrentAnswered}>
            {currentStep === totalSteps - 1 ? "See My Result" : "Next"}
            <ArrowRight size={18} aria-hidden="true"/>
          </button>
        </div>
      </section>
    </main>
  );
}
