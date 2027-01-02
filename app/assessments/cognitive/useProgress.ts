"use client";

import { useSyncExternalStore } from "react";
import { complete, mergeProgress, parseProgress, today } from "./progress";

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
  const state=parseProgress(raw,day);
  return {...state,day, snapshot:state, streak:day===state.last || day===state.last+1 ? state.streak : 0};
}
export function record(id:number,correct:boolean,day?:number) {
  return store(complete(parseProgress(read()),id,day,correct));
}
export function mergeSaved(raw:string) {
  return store(mergeProgress(parseProgress(read()),parseProgress(raw)));
}
function store(progress:ReturnType<typeof parseProgress>) {
  const raw=JSON.stringify(progress);
  try { localStorage.setItem(key,raw); fallback=undefined; }
  catch { fallback=raw; }
  window.dispatchEvent(new Event(changed));
  return fallback===undefined;
}
