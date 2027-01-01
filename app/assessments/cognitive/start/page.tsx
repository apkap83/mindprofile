import Session from "./Session";
import { title } from "../tasks";

export const metadata = { title, robots: { index: false, follow: true } };

export default function Page() {
  return <Session/>;
}
