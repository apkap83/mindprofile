import Session from "./Session";
import Practice from "./Practice";
import Visit from "../Visit";
import { sizes } from "../puzzles";
import { title } from "../tasks";

export const metadata = { title, robots: { index: false, follow: true } };

export default async function Page({searchParams}: {searchParams: Promise<Record<string,string|string[]|undefined>>}) {
  const {mode,deck}=await searchParams;
  const index=sizes.findIndex((_,i)=>String(i)===deck);
  return <>
    <Visit stage="play-view"/>
    {mode==="daily" || mode==="mix" || index>=0 ?
      <Practice mode={mode==="daily"?"daily":mode==="mix"?"mix":"deck"} deck={index}/> :
      <Session/>}
  </>;
}
