"use client";

import Image from "next/image";
import { useState } from "react";
import { Copy, Download, ImageIcon, Share2, Users } from "lucide-react";
import { challengeKey, deckOf, decks, offset, puzzle } from "../puzzles";
import { categories, categoryPath } from "@/app/puzzles/catalog";
import styles from "../library.module.css";

function drawCard(id: number, title: string) {
  const item = puzzle(id);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1080;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error();
  const background = ctx.createLinearGradient(0,0,1080,1080);
  background.addColorStop(0,"#302443");
  background.addColorStop(1,"#081823");
  ctx.fillStyle = background;
  ctx.fillRect(0,0,1080,1080);
  ctx.strokeStyle = "#dcbeff24";
  for (let i=0; i<14; i++) {
    ctx.beginPath();
    ctx.ellipse(540,540,700,460,i*Math.PI/14,0,2*Math.PI);
    ctx.stroke();
  }
  ctx.textAlign = "center";
  ctx.fillStyle = "#dcbeff";
  ctx.font = "bold 38px sans-serif";
  ctx.fillText("MindProfile.io",540,110);
  ctx.font = "60px Georgia, serif";
  ctx.fillStyle = "#faf8f3";
  ctx.fillText(title,540,227,940);
  ctx.font = "36px sans-serif";
  ctx.fillText(item.question,540,315,940);
  ctx.fillStyle = "#ffde9a";
  const lines = item.clue.split("\n");
  if (item.tiles) {
    [...item.clue].forEach((v,i)=>{
      ctx.fillStyle = v==="1" ? "#ffde9a" : "#434159";
      ctx.fillRect(395+i%3*100,374+Math.floor(i/3)*100,90,90);
    });
  } else {
    ctx.font = "bold 52px monospace";
    if (deckOf(id)===0) {
      ctx.font = "56px Georgia, serif";
      lines.length = 0;
      let line = "";
      for (const word of item.clue.split(" ")) {
        if (ctx.measureText(line+" "+word).width>890) {
          lines.push(line);
          line = "";
        }
        line = (line+" "+word).trim();
      }
      lines.push(line);
    }
    lines.forEach((line,i)=>ctx.fillText(line,545,550+(i-(lines.length-1)/2)*70,930));
  }
  ctx.font = "34px sans-serif";
  item.choices.forEach((choice,i)=>{
    const x = 315+(i%2)*450, y = 755+Math.floor(i/2)*98;
    ctx.fillStyle = "#0e1524";
    ctx.beginPath();
    ctx.roundRect(x-210,y-44,420,88,18);
    ctx.fill();
    ctx.fillStyle = "#faf8f3";
    if (item.tiles) [...choice].forEach((v,j)=>{
      ctx.fillStyle = v==="1" ? "#faf8f3" : "#49465c";
      ctx.fillRect(x-35+j%3*24,y-35+Math.floor(j/3)*24,21,21);
    });
    else ctx.fillText(choice,x,y+12,382);
  });
  ctx.fillStyle = "#a6e5dc";
  ctx.fillText("mindprofile.io"+categoryPath(categories[deckOf(id)].slug)+"   ·   #"+(id-offset(deckOf(id))+1),540,995,950);
  return canvas.toDataURL("image/png");
}

export default function Challenge({id,correct,streak}: {id:number;correct:boolean;streak:number}) {
  const [message,setMessage] = useState("");
  const [manual,setManual] = useState(false);
  const [image,setImage] = useState("");
  const origin = window.location.hostname.endsWith(".vercel.app") ? "https://mindprofile.io" : window.location.origin;
  const url = new URL("/assessments/cognitive/start?challenge="+challengeKey(id),origin).href;
  const title = decks[deckOf(id)];
  const text = [correct ? "I solved this puzzle. Can you?" : "Can you solve this puzzle?", title,
    streak ? "Day streak" + " · " + streak : ""].filter(Boolean).join("\n");
  const encoded = encodeURIComponent(url);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch { setManual(true); }
  }
  async function share() {
    try { await navigator.share({title,text,url}); }
    catch (error) {
      if (!(error instanceof Error && error.name==="AbortError")) setManual(true);
    }
  }
  return <section className={styles.share}>
    <strong><Users size={20}/> Challenge a friend</strong>
    <p>Same puzzle. No spoilers. No account needed.</p>
    <div>
      {typeof navigator.share==="function" && <button onClick={share}><Share2 size={16}/> Share</button>}
      <button onClick={copy}><Copy size={16}/> Copy link</button>
      <button aria-expanded={!!image} onClick={()=>{
        try { setImage(image ? "" : drawCard(id,title)); }
        catch { setMessage("Image unavailable. Copy the link instead."); }
      }}><ImageIcon size={16}/> Preview challenge card</button>
    </div>
    {image && <figure className={styles.card}>
      <Image unoptimized src={image} alt={title} width={1080} height={1080}/>
      <a href={image} download={"mindprofile-"+challengeKey(id)+".png"}><Download size={16}/> Download image</a>
    </figure>}
    {manual && <input readOnly aria-label="Copy link" value={url} onFocus={e=>e.target.select()}/>}
    <span role="status">{message}</span>
    <div>
      <a target="_blank" rel="noopener noreferrer" href={"https://wa.me/?text="+encodeURIComponent(text+"\n"+url)}>WhatsApp</a>
      <a target="_blank" rel="noopener noreferrer" href={"https://www.facebook.com/sharer/sharer.php?u="+encoded}>Facebook</a>
      <a target="_blank" rel="noopener noreferrer" href={"https://twitter.com/intent/tweet?text="+encodeURIComponent(text)+"&url="+encoded}>X</a>
    </div>
  </section>;
}
