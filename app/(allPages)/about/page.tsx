import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "How our quizzes work | MindProfile.io" };

export default function AboutPage() {
  return (
    <main className="wrap reading">
      <p className="kicker">About MindProfile.io</p>
      <h1>A closer look at <em>everyday choices.</em></h1>
      <p className="intro">You might take charge in a meeting and hesitate over a personal decision. Both can be true. Our quizzes give you a way to explore what changes from one situation to the next.</p>
      <h2>How a quiz works</h2>
      <p>Some quizzes ask you to choose a response to a situation. Others ask how closely a statement fits you. Think about a typical week and choose the answer that comes closest to what you actually do.</p>
      <p>Each quiz uses a fixed scoring system. Your browser adds up points from your answers and shows a description based on the total or your strongest scoring trait. There are no right answers.</p>
      <h2>What a result can tell you</h2>
      <p>A result summarises the answers you gave today. These quizzes have not been clinically validated and cannot diagnose a condition or tell you how you compare with the general population.</p>
      <p>Try finding one example that fits your result and one that contradicts it. If you describe yourself as reserved but talk freely with close friends, the setting may matter more than the label.</p>
      <h2>Access and privacy</h2>
      <p>All quizzes and results are free. We do not require an account or payment details. When you finish, the site sends your score and result to our server. Most quizzes also send your individual answers. Read our <Link href="/privacy-policy">privacy policy</Link> for more information.</p>
      <Link className="action" href="/quiz">Explore quizzes <ArrowRight size={18} /></Link>
    </main>
  );
}
