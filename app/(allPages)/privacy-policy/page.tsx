import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import config from "@/lib/config";
import { retentionDays } from "@/app/api/retention/policy";

export const metadata = publicMetadata({
  alternates: alternates("/privacy-policy"),
  title: "Privacy Policy and Data Controls | MindProfile.io",
  description: "Learn what stays in your browser, how to manage cookies and sharing, and how to request access to your data.",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="wrap reading guide">
      <SearchData page={metadata} />
      <p className="kicker">MindProfile.io · Privacy</p>
      <h1>Privacy policy</h1>
      <p className="intro">You can see your results without creating an account, sharing your answers or accepting optional tracking.</p>
      <p>Apostolos Kapetanios is the data controller for MindProfile.io. For questions or requests, email <a className="break-all" href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a>.</p>
      <section>
        <h2>Accounts and saved summaries</h2>
        <p>Signing in is optional. We use your email address and a password hash or Google account identifier to provide your account. Google may also supply your name, profile image and sign-in tokens. Resend delivers email verification and password reset links. A necessary session cookie keeps you signed in. Session records can include the IP address and browser information. We remove expired sessions and verification records during daily cleanup.</p>
        <p>When you finish a test while signed in, we automatically store your latest summary for that test in your account in Neon PostgreSQL. It contains the test, date and result label or scale totals. By default a retake replaces it. You can remove it in My profile. We keep your account details and remaining summaries until account deletion. Contact us from your registered address to request deletion.</p>
        <p>Guest summaries stay in this browser unless you explicitly copy one into your account. Signing out leaves guest copies on the device. Removing a summary from your account does not remove a separate guest copy or an optional quiz improvement submission.</p>
        <p>In My profile you can enable history separately for each test. Each new save then keeps up to five earlier summaries in the same account or guest browser. Turning history off deletes earlier summaries. Removing a test result deletes its history too. Copying a guest result transfers only the latest summary.</p>
        <h2>Assessments and quizzes</h2>
        <p>Our IPIP assessments calculate results in page memory. Your IPIP answers stay on the page. Saving to an account sends only the summary. Reloading clears the active assessment. If you print or save a report, you control that copy.</p>
        <p>When you finish a test as a guest, this browser automatically keeps the activity name, date and result label or scale totals until you replace it, remove it in My profile or clear site data. Anyone using this browser profile can see it. Daily choices stay in page memory. Share cards are created on your device and you decide whether to distribute them.</p>
        <p>Exploratory quizzes also calculate results in your browser. Where sharing is available, you can separately consent to sending a result to help us check scoring patterns and improve questions. Ignoring the invitation leaves your result private. We use consent under GDPR Article 6(1)(a) for this optional processing.</p>
        <p>A shared record contains the quiz identifier, score, result, submission time, a random reference and a record of consent. It also includes individual answers and trait scores except for Who Are You Really?, which shares only the summary and submission details. We do not use quiz answers to target ads or make decisions about eligibility for services.</p>
        <p>We use Neon PostgreSQL for shared results. Our retention period is {retentionDays} days from submission. A daily cleanup removes older records from the active database. This rule includes results saved automatically by earlier versions. Older records may lack a consent marker or individual answers. Backup copies may remain until the hosting provider’s backup cycle expires.</p>
        <p>Use “Withdraw and delete” on the result page to remove your shared record, or email us with your private reference later. Keep that reference safe because it allows deletion. For older results, give the quiz name and approximate completion time. We may be unable to identify a specific record. Please do not send answers or medical information.</p>
      </section>
      <section id="cookies">
            <p className="leading-8">Stripe processes payments. We send a product identifier and a random checkout reference. We do not send your scores or answers to Stripe. We store the checkout reference, session ID, language, date and purchase status with your account until account deletion.</p>
        <h2>Cookies and your choices</h2>
        <p>If you haven’t chosen a language, we use the country estimated from your IP address to choose the homepage language. In Switzerland, Belgium and Canada, we use your browser’s language preferences. We default to English.</p>
        <p>When you choose a language, a first-party cookie (mp_language) remembers your selection for one year. You can change it in the menu or clear the cookie in your browser.</p>
        <p>MindProfile.io stores your choices in this browser for 180 days. Use “Cookie settings” in the footer to change them or withdraw permission at any time. Clearing site data removes your choices.</p>
        <p>You can choose each optional service separately. Advertising is available only in some regions. Changing your choices affects future activity. You can also remove existing cookies in your browser.</p>
        <p>Puzzle progress stays in this browser. If you sync, your account also stores puzzle numbers attempted and solved, weekly progress and streaks until account deletion.</p>
        <p>Optional counts include page sections, referral type, country, screen size, return visits, puzzle plays and sharing actions. We store the last visit date locally.</p>
        <p>With your permission, MindProfile counts first answers, completed tests, saved summaries, views and clicks on the Premium sign-in and payment buttons, redirects to live Stripe checkout and returns with confirmed paid access. We keep daily totals by language and test category. These requests omit cookies, page addresses, account identifiers, answers and scores. You can turn off MindProfile counts in Cookie settings.</p>
        <p>With permission, Google Analytics and Vercel Web Analytics measure page visits and usage. With separate advertising permission, Google AdSense may serve and measure ads. These providers may receive page URLs, IP addresses, device information and online identifiers. We exclude these optional services from questionnaires and personal results. Refusing them does not affect your scores.</p>
        <p>Optional analytics and advertising rely on consent under Article 6(1)(a). Provider storage durations vary by service and settings. See <a href="https://policies.google.com/technologies/partner-sites">Google’s partner site notice</a>, <a href="https://policies.google.com/technologies/cookies">Google’s cookie information</a> and <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel’s analytics privacy information</a>.</p>
      </section>
      <section>
        <h2>Hosting, email and transfers</h2>
        <p>Vercel hosts the site and processes technical request information such as IP addresses, URLs and timestamps. We rely on legitimate interests under Article 6(1)(f) to operate the site, investigate faults, prevent abuse and respond to enquiries. Technical logs follow the hosting service’s retention settings.</p>
        <p>If you email us, we process your address and message via Gmail for as long as needed to resolve the enquiry and any related dispute. We process rights requests and necessary compliance records under Article 6(1)(c) where the law requires it.</p>
        <p>Our providers may process information outside the European Economic Area. Where data protection law requires safeguards, transfers must be covered by an adequacy decision or appropriate safeguards such as the European Commission’s standard contractual clauses. Contact us for details or a copy of applicable safeguards.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>You may ask to access, correct, erase, restrict or obtain a portable copy of your personal data where applicable. You may object to processing based on legitimate interests and withdraw consent at any time. We may need limited information to verify a request.</p>
        <p>You can lodge a complaint with the <a href="https://www.dpa.gr/en">Hellenic Data Protection Authority</a> or the supervisory authority where you live, work or believe an infringement occurred.</p>
      </section>
    </main>
  );
}
