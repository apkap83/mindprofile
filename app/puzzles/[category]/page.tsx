import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { alternates } from "@/lib/i18n/locale";
import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { categories, categoryPath } from "../catalog";
import Visit from "../../assessments/cognitive/Visit";
import Practice from "../../assessments/cognitive/start/Practice";
import styles from "../../assessments/cognitive/library.module.css";
import lab from "../../assessments/cognitive/lab.module.css";

const examples = [
  "I have two hands and a face, but no arms. A clock fits both clues. Try reading each body part as the name of something else.",
  "3, 5, 8, 12. The jumps are 2, 3 and 4. A jump of 5 gives 17. Check the rule against every gap.",
  "Two circles make 14, so one is 7. A circle and a triangle make 10, so the triangle is 3. Their product is 21.",
  "Add 35 minutes to 23:50. Ten minutes take you to midnight. The remaining 25 bring you to 00:25.",
  "[5│3] → [6│2] → [0│1]. The left side advances by one and wraps to zero. The right side counts down.",
  "In a left-right reflection, the top left corner moves to the top right. The middle column stays put. A half turn would move that corner to the bottom instead.",
  "Walk five steps east, two west and four north. You are three east and four north of home. The shortest return takes seven steps along the grid.",
  "Three boxes and a 2 kg weight total 20 kg. The boxes alone weigh 18 kg, so each weighs 6 kg.",
  "Which of 12, 18, 22 and 30 stands out for division by six? Only 22 leaves a remainder. It equals three sixes plus four.",
  "(18 ? 3) + 2 = 8. Subtract two to get six inside the brackets. Dividing 18 by three gives six, so the missing sign is ÷.",
  "Start with 2, 5 and 3 along the base. The next row is 7 and 8, making 15 at the top. Notice how the middle number contributes twice.",
];

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map(({slug}) => ({category: slug}));
}

async function details({params}: Props) {
  const {category} = await params;
  const deck = categories.findIndex(c => c.slug === category);
  if (deck < 0) notFound();
  const {title, intro} = categories[deck];
  const metadata = publicMetadata({
    title: title + " | MindProfile.io",
    description: intro,
    alternates: alternates("/puzzles/" + category),
  });
  return {deck, title, intro, metadata, daily: category === "daily"};
}

export async function generateMetadata(props: Props) {
  return (await details(props)).metadata;
}

export default async function Category(props: Props) {
  const {deck, title, intro, metadata, daily} = await details(props);
  const related = daily ? [0, 1, 5] : [
    [5,8], [4,10], [7,9], [6,1], [1,5], [6,4], [3,5], [2,10], [9,0], [8,2], [1,7],
  ][deck].concat(categories.length - 1);
  return <main className={lab.lab + " " + styles.play}>
    <SearchData page={metadata}/>
    <Visit stage="play-view"/>
    {/* Use a full navigation to isolate play sessions from public analytics scripts. */}
    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
    <a className="kicker" href="/assessments/cognitive">Puzzle library</a>
    <h1>{title}</h1>
    <p>{intro}</p>
    <Practice deck={deck} mode={daily ? "daily" : "deck"} embedded/>
    <p className={styles.note}>Progress and streaks stay in this browser. Clearing site data resets them.</p>
    {!daily && <details className={styles.example}>
      <summary>Worked example</summary>
      <p>{examples[deck]}</p>
    </details>}
    <h2>More puzzles</h2>
    <div className={styles.related}>
      {related.map(i => <a key={i} href={categoryPath(categories[i].slug)}>
        {categories[i].title}<ArrowRight size={18}/>
      </a>)}
    </div>
  </main>;
}
