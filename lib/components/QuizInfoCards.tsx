// lib/components/QuizInfoCards.tsx
type QuizInfoCardsProps = {
  discover: string[];
  details?: string[];
};

export default function QuizInfoCards({
  discover,
  details = [
    "20 carefully designed questions",
    "Approximately 3–5 minutes",
    "Instant personality profile",
    "Completely free",
    "No registration required",
  ],
}: QuizInfoCardsProps) {
  return (
    <section className="mt-24 grid gap-8 md:grid-cols-2">
      <div className="rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
        <h2 className="mb-4 text-2xl font-bold">What You'll Discover</h2>

        <ul className="space-y-3 text-slate-100">
          {discover.map((item) => (
            <li key={item}>✓ {item}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-white/15 bg-black/50 p-8 backdrop-blur-md">
        <h2 className="mb-4 text-2xl font-bold">Quiz Details</h2>

        <ul className="space-y-3 text-slate-100">
          {details.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
