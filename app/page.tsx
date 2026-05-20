import BackgroundOverlay from "@/lib/components/BackgroundOverlay";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center px-6 text-white">
      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/35 to-transparent z-0" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl ml-6 md:ml-20">
        <div className="max-w-2xl">
          {/* <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-100 font-semibold">
            MindProfile Assessments
          </p> */}

          <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight mb-6">
            The patterns behind your personality.
          </h1>

          <p className="max-w-xl text-lg md:text-xl leading-8 text-gray-200 mb-10">
            Discover how you think, react, connect, and grow through
            psychology-inspired assessments designed for deep
            self-understanding.
          </p>

          <Link
            href="/quiz"
            className="inline-flex items-center rounded-xl bg-white px-7 py-4 text-lg font-semibold text-black transition hover:scale-105"
          >
            Explore Quizzes
          </Link>
        </div>
      </div>
    </main>
  );
}
