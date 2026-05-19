export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-20 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/img/landing-background-image.webp')",
        }}
      />

      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

      <section className="relative z-10 mx-auto max-w-4xl rounded-3xl border border-white/20 bg-white/10 p-10 shadow-2xl backdrop-blur-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-300">
          About MindProfile
        </p>

        <h1 className="mb-8 text-4xl font-bold leading-tight md:text-6xl">
          Understanding yourself should feel meaningful.
        </h1>

        <div className="space-y-6 text-lg leading-8 text-slate-200">
          <p>
            MindProfile was created to help people better understand how they
            think, react, communicate, and grow.
          </p>

          <p>
            The internet is full of personality quizzes that feel shallow,
            repetitive, or designed only to generate clicks. Our goal is
            different.
          </p>

          <p>
            We believe self-discovery should feel thoughtful, visually
            beautiful, and psychologically engaging — not manipulative or
            overwhelming.
          </p>

          <p>
            MindProfile combines structured assessments, behavioral patterns,
            and modern user experience design to create quizzes that are both
            enjoyable and insightful.
          </p>

          <p>
            Every assessment is designed to encourage reflection, curiosity, and
            personal awareness. Whether you are exploring your personality,
            emotional patterns, mindset, relationships, or decision-making
            style, our mission is to make self-understanding more accessible to
            everyone.
          </p>

          <p>
            This project is continuously evolving with new assessments,
            analytical tools, and deeper insights being added over time.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-black/20 p-6">
          <h2 className="mb-3 text-xl font-semibold text-white">
            Our Philosophy
          </h2>

          <p className="leading-7 text-slate-300">
            Self-awareness is one of the most valuable skills a person can
            develop. The better we understand our patterns, emotions,
            motivations, and behaviors, the better decisions we can make in our
            relationships, careers, and personal growth.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="/quiz"
            className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:scale-105 hover:bg-purple-100"
          >
            Explore Quizzes
          </a>

          <a
            href="/contact"
            className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
