import BackgroundOverlay from "@/lib/components/BackgroundOverlay";
import Link from "next/link";
import { Brain } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Compass } from "lucide-react";
import { Check, Sparkles } from "lucide-react";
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
            className="
                      inline-flex items-center gap-3
                      px-8 py-4
                      rounded-2xl
                      bg-white/10
                      backdrop-blur-md
                      border border-white/20
                      text-white
                      font-semibold
                      hover:bg-white/15
                      hover:border-white/30
                      hover:scale-105
                      transition-all duration-200
                      shadow-2xl
            "
          >
            <Sparkles className="w-5 h-5" />
            Explore Quizzes
          </Link>
          <p className="mt-5 flex items-start gap-2 text-base font-semibold leading-6 text-white">
            <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-purple-200" />
            Free personality tests. No subscriptions. No recurring charges.
          </p>
        </div>
      </div>
    </main>
  );
}
