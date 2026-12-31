import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
export const metadata = publicMetadata({
  alternates: alternates("/terms-of-service"),
  title: "Terms of Service | MindProfile.io",
  description: "Read the terms for using MindProfile.io and its free self-reflection quizzes.",
});

export default function TermsOfServicePage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-24 text-white">
      <SearchData page={metadata} />
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

      <section className="relative z-10 mx-auto max-w-4xl rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl md:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
          Legal
        </p>

        <h1 className="mb-8 text-4xl font-bold md:text-5xl">
          Terms of Service
        </h1>

        <div className="space-y-8 text-white/85">
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              1. Acceptance of Terms
            </h2>

            <p className="leading-8">
              By accessing or using MindProfile, you agree to be bound by these
              Terms of Service. If you do not agree with any part of these
              terms, you should not use the platform.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              2. Educational & Informational Purpose
            </h2>

            <p className="leading-8">
              MindProfile provides psychology-inspired quizzes for educational,
              entertainment, and self-reflection purposes only. The results are
              not medical diagnoses, psychological evaluations, or professional
              mental health advice.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              3. User Responsibilities
            </h2>

            <p className="leading-8">
              You agree not to misuse the platform, attempt unauthorized access,
              interfere with system functionality, or use automated systems to
              abuse the service.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              4. Intellectual Property
            </h2>

            <p className="leading-8">
              All quiz content, branding, design, text, graphics, and platform
              functionality belong to MindProfile unless otherwise stated. You
              may not copy, redistribute, or commercially exploit the content
              without permission.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              5. Limitation of Liability
            </h2>

            <p className="leading-8">
              MindProfile is provided “as is” without warranties of any kind. We
              are not responsible for decisions, interpretations, or actions
              taken based on quiz results.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              6. Privacy
            </h2>

            <p className="leading-8">
              Your use of the platform is also governed by our Privacy Policy,
              which explains how information may be collected and processed.
            </p>
            <p className="leading-8">The optional Big Five report costs €9.99 once per account and includes future retakes. Standard results remain free. You can cancel before paying on Stripe. Contact us for payment or refund questions. Deleting your account removes access.</p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              7. Changes to Terms
            </h2>

            <p className="leading-8">
              We may update these Terms of Service at any time. Continued use of
              MindProfile after updates means you accept the revised terms.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              8. Contact
            </h2>

            <p className="leading-8">
              If you have questions regarding these terms, please contact us
              through the contact page on the website.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
