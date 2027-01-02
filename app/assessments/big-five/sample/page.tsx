import { FullReport } from "@/lib/components/PracticeReport";
import { premiumReport } from "@/lib/components/practice";

export const metadata = { title: "Sample Big Five report", robots: { index: false, follow: true } };

export default function Sample() {
  // Only this fixed example crosses the server boundary. Never accept scores here.
  const report = premiumReport([22, 38, 31, 25, 42])!;
  return <main className="wrap reading max-w-3xl">
    <p className="kicker">Big Five · Premium</p>
    <h1>Sample Big Five report</h1>
    <p>This example uses fictional scores. Your results stay unchanged.</p>
    <FullReport {...report} show sample/>
    {/* Use a full navigation to isolate play sessions from public analytics scripts. */}
    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
    <a className="action" href="/assessments/big-five/start">Take the free assessment →</a>
  </main>;
}
