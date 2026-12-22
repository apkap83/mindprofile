import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap reading">
      <p className="kicker">404 · MindProfile.io</p>
      <h1>We can’t find that page.</h1>
      <p>The link may be out of date. Browse the <Link href="/guides">reading list</Link> or find a topic in the quiz library.</p>
      <Link className="action" href="/quiz">Browse quizzes →</Link>
    </main>
  );
}
