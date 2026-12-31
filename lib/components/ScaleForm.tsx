import { measurement } from "@/lib/measurement";
import SaveNotice from "@/lib/components/SaveNotice";
import { ArrowRight, Check } from "lucide-react";
import { getQuiz } from "./catalog";

const defaultOptions = [
  {
    text: "Strongly Disagree",
    value: 1,
  },
  {
    text: "Disagree",
    value: 2,
  },
  {
    text: "Neutral",
    value: 3,
  },
  {
    text: "Agree",
    value: 4,
  },
  {
    text: "Strongly Agree",
    value: 5,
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

        <div className="scale-intro">
          <h1 tabIndex={-1}>{quiz.title}</h1>
          <p>{scale?.instruction ?? "Choose how much you agree with each statement based on a typical week."}</p>
          {currentStep === 0 && <SaveNotice/>}
        </div>

        <div className="scale-key">
          <span className="scale-count" role="status">{answered} / {quiz.count} answered</span>
          <div className="scale-labels">
            {answerOptions.map((option) => (
              <div
                key={option.value}
                className="scale-label"
              >
                <span className="scale-number">{option.value}</span>
                <span>{option.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="scale-rows">
          {currentQuestions.map((question, localIndex) => {
            const questionIndex = startIndex + localIndex;
            const selectedValue = answers[questionIndex];

            return (
              <article
                key={questionIndex}
                id={"statement-" + questionIndex}
                data-answered={selectedValue !== undefined}
                className="scale-row"
              >
                <p className="scale-question">
                  <span className="statement-index">{questionIndex + 1}.</span> {question.question}
                </p>

                <div className="scale-options">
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
                        <span>{option.value}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <div className="scale-status">
          {allCurrentAnswered ? <span><Check size={16} aria-hidden="true"/> All five answered.</span> :
            <button type="button" onClick={focusMissing}>Jump to unanswered statement</button>}
          <div className="scale-actions">
            {handleBack && <button type="button" onClick={handleBack}>Previous five</button>}
            <button type="button" className="action" onClick={handleNext} disabled={!allCurrentAnswered}>
              {currentStep === totalSteps - 1 ? "See My Result" : "Next"}
              <ArrowRight size={18} aria-hidden="true"/>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
