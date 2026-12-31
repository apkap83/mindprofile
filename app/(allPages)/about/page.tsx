import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";
import { ArrowRight } from "lucide-react";


export const metadata = publicMetadata({
  alternates: alternates("/about"),
  title: "How Our Personality Quizzes Work | MindProfile.io",
  description: "Learn who creates MindProfile.io quizzes, how we score answers and what you can learn from a result.",
});

export default function AboutPage() {
  return (
    <main className="wrap reading">
      <SearchData page={metadata} />
      <p className="kicker">About MindProfile.io</p>
      <h1>A closer look at <em>everyday choices.</em></h1>
      <p className="intro">You might take charge in a meeting and hesitate over a personal decision. Both can be true. Our quizzes give you a way to explore what changes from one situation to the next.</p>
      <p>Browse our <Link href="/assessments">four IPIP assessments</Link> or start with the <Link href="/assessments/big-five">IPIP Big Five</Link>. Our <Link href="/science">methodology</Link> explains how it differs from the nine exploratory quizzes below.</p>
      <h2>How an exploratory quiz works</h2>
      <p>Some quizzes ask you to choose a response to a situation. Others ask how closely a statement fits you. Think about a typical week and choose the answer that comes closest to what you actually do.</p>
      <p>Each quiz uses a fixed scoring system. Your browser adds up points from your answers and shows a description based on the total or your strongest scoring trait. There are no right answers.</p>
      <h2 id="scoring">Where the numbers come from</h2>
      <p>In <Link href="/quiz/core-personality/deep-personality">Deep Personality Scan</Link>, “I pay attention to details” and “I struggle to stay organized” both contribute to conscientiousness. Agreeing with the first adds four points. Agreeing with the second adds two because the wording runs in the opposite direction. A neutral answer adds three either way.</p>
      <p>Each of the five traits has ten statements. A score of 40 out of 50 means your answers averaged four points after those adjustments. It tells you nothing about how many other people scored below you.</p>
      <p>In <Link href="/quiz/mindset-and-growth/builder-or-dreamer">Builder or Dreamer?</Link> each choice counts once. Two patterns can share the lead. In <Link href="/quiz/mindset-and-growth/how-disciplined-are-you">How Disciplined Are You?</Link> the overall total determines the headline. Two people can get the same total with quite different scores for focus and consistency.</p>
      <h2>What a result can tell you</h2>
      <p>A result summarises the answers you gave today. These quizzes have not been clinically validated and cannot diagnose a condition or tell you how you compare with the general population.</p>
      <p>Try finding one example that fits your result and one that contradicts it. If you describe yourself as reserved but talk freely with close friends, the setting may matter more than the label.</p>
      <h2>Who publishes these guides?</h2>
      <p>MindProfile.io is an independent quiz project. Our <Link href="/editorial-policy">editorial policy</Link> explains how we write, choose sources and handle corrections. Each guide links to the research it discusses and uses invented examples so you can explore an idea without sharing personal experiences.</p>
      <p>The scoring rules belong to this site. A citation in a guide does not establish the accuracy of a quiz. To flag a factual error or a scoring problem, <Link href="/contact">contact us</Link> with the page title and the passage in question.</p>
      <h2>How we choose a topic</h2>
      <p>We start with something a quiz leaves out. A result about social energy, for example, can’t tell you whether you enjoyed last night’s conversation. Our <Link href="/guides/after-a-first-conversation">guide to first conversations</Link> explores how to separate enjoyment, tiredness and your impression of the other person’s experience.</p>
      <p>In each guide we describe what researchers studied and where the comparison ends. A practical exercise is an invitation to observe your own experience. You can try it privately, without sending us your notes.</p>
      <h2>Access and privacy</h2>
      <p>All quizzes and results are free. Your latest summary saves automatically in your account or, as a guest, in this browser. Sharing quiz data for improvement is a separate choice. Read our <Link href="/privacy-policy">privacy policy</Link> for more information.</p>
      <Link className="action" href="/quiz">Explore quizzes <ArrowRight size={18} /></Link>
    </main>
  );
}
