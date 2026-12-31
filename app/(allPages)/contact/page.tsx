import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import config from "@/lib/config";
export const metadata = publicMetadata({
  alternates: alternates("/contact"),
  title: "Contact MindProfile | MindProfile.io",
  description: "Ask a question about a test, report a problem or suggest a correction to the MindProfile.io team.",
});

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-20 text-white">
      <SearchData page={metadata} />
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

      <section className="relative z-10 mx-auto max-w-4xl rounded-3xl border border-white/20 bg-white/10 p-10 shadow-2xl backdrop-blur-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-300">
          Contact MindProfile
        </p>

        <h1 className="mb-8 text-4xl font-bold leading-tight md:text-6xl">
          Get in touch.
        </h1>

        <p className="intro">
          Have a question about a result or spotted a problem? Include the quiz
          title and the step where it happened. You can leave out your answers
          and any personal details.
        </p>

        <section className="mt-8 rounded-2xl border border-purple-300/30 bg-black/20 p-6">
          <h2 className="mb-3 text-xl font-semibold text-purple-200">
            Important clarification
          </h2>
          <p className="leading-7 text-slate-200">
            MindProfile.io is an independent website and is not affiliated with
            MindProfile.co. All our personality tests are free. We do not offer
            paid subscriptions or process recurring payments.
          </p>
          <p className="mt-3 leading-7 text-slate-200">
            If you have questions about a charge or subscription from
            MindProfile.co, please contact that service directly.
          </p>
        </section>

        <div className="mt-12 rounded-2xl border border-white/10 bg-black/20 p-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
            Email
          </p>

          <a
            href={`mailto:${config.contactEmail}`}
            className="break-all text-xl font-semibold text-white transition hover:text-purple-300"
          >
            {config.contactEmail}
          </a>

          <p className="mt-4 text-sm leading-7 text-slate-400">
            For support, partnerships, collaborations, or general questions.
          </p>
        </div>

      </section>
    </main>
  );
}
