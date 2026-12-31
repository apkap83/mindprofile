import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import Link from "next/link";

export const metadata = publicMetadata({
  title: "Editorial Policy and Corrections | MindProfile.io",
  description: "See how we choose research, write guides, use AI and respond to requests for corrections.",
  alternates: alternates("/editorial-policy"),
});

export default function EditorialPolicy() {
  return (
    <main className="wrap reading">
      <SearchData page={metadata} />
      <p className="kicker">MindProfile.io</p>
      <h1>Editorial policy</h1>
      <p>MindProfile.io publishes free quizzes and essays about everyday behaviour. We use the project name as our byline. It identifies the publisher and makes no claim to a professional qualification.</p>
      <h2>How the writing is made</h2>
      <p>We use generative AI to develop ideas, find research, draft and edit articles, and build interactive examples. AI can misinterpret a paper or miss important context. Each research note links to the original publication or its abstract so you can check the claim yourself.</p>
      <h2>Where the evidence ends</h2>
      <p>Consider the <Link href="/guides/after-the-tutorial">drawing exercise</Link>. The researchers studied recall of written material. Trying to draw from memory is our extension of that idea. A reader should be able to tell the difference without opening the study.</p>
      <p>The people and conversations in our examples are fictional. The exercises and illustrations in the guides use illustrative data. We do not present visitors’ quiz answers as research findings.</p>
      <h2>What a score means</h2>
      <p>The <Link href="/science">IPIP methodology</Link> identifies which parts come from the IPIP and which we wrote. Our exploratory quiz labels describe patterns in selected answers. The linked studies do not validate our scoring systems. You can read <Link href="/about">how the quizzes work</Link> before taking one.</p>
      <h2>Corrections</h2>
      <p>If a source seems misquoted or a result contradicts the explanation, <Link href="/contact">send us the page address</Link> and the sentence or step in question. Please leave out private conversations and identifying details.</p>
    </main>
  );
}
