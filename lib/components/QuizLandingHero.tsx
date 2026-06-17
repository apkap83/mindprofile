import Link from "next/link";

type QuizLandingHeroProps = {
  badge: string;
  title: string;
  description: string;
  href: string;
  questions?: number;
  duration?: string;

  badgeBorderColor?: string;
  badgeBgColor?: string;
  badgeTextColor?: string;
};

export default function QuizLandingHero({
  badge,
  title,
  description,
  href,
  questions = 20,
  duration = "3–5 min",

  badgeBorderColor = "border-purple-400/30",
  badgeBgColor = "bg-purple-500/10",
  badgeTextColor = "text-purple-300",
}: QuizLandingHeroProps) {
  return (
    <>
      <div className="mb-8">
        <span
          className={`rounded-full border px-4 py-2 text-sm font-medium ${badgeBorderColor} ${badgeBgColor} ${badgeTextColor}`}
        >
          {badge}
        </span>
      </div>

      <h1 className="mb-6 text-5xl font-bold md:text-7xl">{title}</h1>

      <div className="mb-8 flex flex-wrap items-center gap-4">
        <Link
          href={href}
          className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-lg font-semibold text-black shadow-xl transition-all hover:scale-105"
        >
          Start The Quiz
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
          <span>⏱ {duration}</span>
          <span>•</span>
          <span>{questions} questions</span>
          <span>•</span>
          <span>Free</span>
        </div>
      </div>

      <p className="mb-10 max-w-4xl text-xl leading-9 text-slate-200">
        {description}
      </p>
    </>
  );
}
