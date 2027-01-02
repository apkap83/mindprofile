import Session from "./Session";
import Practice from "./Practice";
import Visit from "../Visit";
import { notFound } from "next/navigation";
import { challengeId, deckOf, sizes } from "../puzzles";
import { title } from "../tasks";

export const metadata = { title, robots: { index: false, follow: true } };

export default async function Page({searchParams}: {searchParams: Promise<Record<string,string|string[]|undefined>>}) {
  const {mode,deck,challenge}=await searchParams;
  if (challenge !== undefined) {
    const id = challengeId(challenge);
    if (id === null) notFound();
    return <><Visit stage="play-view"/><Practice key={id} mode="deck" deck={deckOf(id)} sharedId={id}/></>;
  }
  const index=sizes.findIndex((_,i)=>String(i)===deck);
  return <>
    <Visit stage="play-view"/>
    {mode==="daily" || mode==="mix" || index>=0 ?
      <Practice mode={mode==="daily"?"daily":mode==="mix"?"mix":"deck"} deck={index}/> :
      <Session/>}
  </>;
}
