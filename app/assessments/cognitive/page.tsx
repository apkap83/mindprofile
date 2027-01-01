import { ArrowRight, Compass, Grid2x2, Hash, ScanEye, Shapes } from "lucide-react";
import { publicMetadata } from "@/lib/i18n/publicMetadata";
import SearchData from "@/lib/i18n/SearchData";
import { alternates } from "@/lib/i18n/locale";
import { title, description, limits, tasks } from "./tasks";
import styles from "./lab.module.css";

export const metadata = publicMetadata({
  title: title + " | MindProfile.io",
  description,
  alternates: alternates("/assessments/cognitive"),
});

const icons = [Compass, Hash, Shapes, Grid2x2, ScanEye];

export default function Cognitive() {
  return <main className={styles.lab}>
    <SearchData page={metadata}/>
    <div className={styles.intro}>
      <div>
        <p className="kicker">MindProfile.io</p>
        <h1>{title}</h1>
        <p className="intro">{description}</p>
        {/* Keep the session isolated from public analytics scripts. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="action" href="/assessments/cognitive/start">Start the challenges <ArrowRight size={19}/></a>
      </div>
      <ol className={styles.panel}>
        {tasks.map(([name],i) => {
          const Icon = icons[i];
          return <li key={name}><Icon size={23}/>{name}<span>0{i+1}</span></li>;
        })}
      </ol>
    </div>
    <h2>How scoring works</h2>
    <p>Each correct answer earns one point. Only the last three puzzles are timed. Speed does not affect your score.</p>
    <p>{limits}</p>
    <p>Answers stay in this tab. Reloading clears your session.</p>
  </main>;
}
