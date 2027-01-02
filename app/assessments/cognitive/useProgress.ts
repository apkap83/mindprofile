"use client";

import { useSyncExternalStore } from "react";
import { complete, parseProgress, today } from "./progress";

const key="mindprofile:puzzles:v1";
const changed="mp-puzzles";
let fallback:string|undefined;
function read() {
  try { return fallback ?? localStorage.getItem(key) ?? ""; }
  catch { return fallback ?? ""; }
}
function subscribe(update:()=>void) {
  window.addEventListener("storage",update);
  window.addEventListener(changed,update);
  window.addEventListener("focus",update);
  const timer=setInterval(update,30000);
  return ()=>{
    window.removeEventListener("storage",update);
    window.removeEventListener(changed,update);
    window.removeEventListener("focus",update);
    clearInterval(timer);
  };
}
export function useProgress() {
  const raw=useSyncExternalStore(subscribe,read,()=>"");
  const day=useSyncExternalStore(subscribe,today,()=>-1);
  const state=parseProgress(raw);
  return {...state,day, streak:day===state.last || day===state.last+1 ? state.streak : 0};
}
export function record(id:number,day?:number) {
  const raw=JSON.stringify(complete(parseProgress(read()),id,day));
  try { localStorage.setItem(key,raw); fallback=undefined; }
  catch { fallback=raw; }
  window.dispatchEvent(new Event(changed));
  return fallback===undefined;
}
