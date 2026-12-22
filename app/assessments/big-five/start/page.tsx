import Questionnaire from "./Questionnaire";

export const metadata = {
  title: "Take the Big Five assessment | MindProfile.io",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <Questionnaire />;
}
