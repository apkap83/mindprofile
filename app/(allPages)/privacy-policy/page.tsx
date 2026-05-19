import config from "@/lib/config";

export default function PrivacyPolicyPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-20 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/img/landing-background-image.webp')",
        }}
      />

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
              We may collect limited information such as quiz responses,
              anonymous analytics, browser information, device information, and
              voluntarily submitted contact information.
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
              Cookies & Analytics
            </h2>

            <p className="leading-8">
              MindProfile may use cookies and analytics technologies to better
              understand user behavior, improve performance, and provide a more
              personalized experience.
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
