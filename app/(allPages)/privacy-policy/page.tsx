import config from "@/lib/config";

export const metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy policy | MindProfile.io",
  description: "How MindProfile.io handles quiz answers, results, analytics and contact information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-20 text-white">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

      <section className="relative z-10 mx-auto max-w-5xl rounded-3xl border border-white/20 bg-white/10 p-10 shadow-2xl backdrop-blur-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-300">
          Legal
        </p>

        <h1 className="mb-10 text-4xl font-bold md:text-6xl">Privacy Policy</h1>

        <div className="space-y-8 text-slate-200">
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              Introduction
            </h2>

            <p className="leading-8">
              MindProfile respects your privacy and is committed to protecting
              your personal information. This Privacy Policy explains what data
              we collect, how we use it, and the choices available to you when
              using our platform.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              Information We Collect
            </h2>

            <p className="leading-8">
              The IPIP Big Five assessment keeps your answers and scores in page memory
              and does not send them to our quiz database. Reloading clears them.
              For our nine exploratory quizzes, your browser calculates your result. When you finish, it sends
              the quiz identifier, score and result to our server for storage
              with a timestamp. Most quizzes also send your individual answers
              and trait scores. You do not need to enter your name or email to
              take a quiz. If you contact us, we receive your email address and
              the details you choose to share.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              How We Use Information
            </h2>

            <ul className="list-disc space-y-3 pl-6 leading-8">
              <li>Improve quizzes and platform functionality</li>
              <li>Analyze platform performance and usage trends</li>
              <li>Provide support and respond to inquiries</li>
              <li>Improve user experience and content quality</li>
              <li>Protect against abuse, spam, or malicious activity</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              Cookies, analytics and advertising
            </h2>

            <p className="leading-8">
              We use Google Analytics and Vercel Analytics to understand site
              usage. We use Secure Privacy to manage cookie preferences and
              control Google AdSense on public pages. We exclude questionnaires
              and personal result screens from AdSense. Google may use cookies
              to serve and measure ads in line with your consent settings. Google and
              other providers may use cookies, IP addresses and browser
              information to measure activity. Learn more about{" "}
              <a className="underline" href="https://policies.google.com/technologies/partner-sites">
                how Google uses data from partner sites
              </a>.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              Third-Party Services
            </h2>

            <p className="leading-8">
              We may use third-party services such as hosting providers,
              analytics providers, advertising networks, or database services
              that may process limited technical information necessary for the
              operation of the platform.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              Data Security
            </h2>

            <p className="leading-8">
              We take reasonable technical and organizational measures to help
              protect user information from unauthorized access, misuse, or
              disclosure.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">
              Your Rights
            </h2>

            <p className="leading-8">
              Depending on your location, you may have rights related to access,
              correction, deletion, or restriction of your personal information.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-white">Contact</h2>

            <p className="leading-8">
              If you have questions regarding this Privacy Policy, you may
              contact us at:
            </p>

            <a
              href={`mailto:${config.contactEmail}`}
              className="mt-3 inline-block text-xl font-semibold text-purple-300 hover:text-purple-200"
            >
              {config.contactEmail}
            </a>
          </section>
        </div>
      </section>
    </main>
  );
}
