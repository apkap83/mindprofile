"use client";

import { SharingEnabled } from "./SharingProvider";
import { useContext, useState } from "react";
import Link from "next/link";

export default function ShareResult({ submission, includesAnswers }: { submission: string; includesAnswers: boolean }) {
  const [receipt, setReceipt] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  if (!useContext(SharingEnabled)) return null;

  async function changeSharing() {
    setBusy(true);
    try {
      const response = await fetch("/api/quiz-result", {
        method: receipt ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(receipt ? { receipt } : { ...JSON.parse(submission), consent: "quiz-improvement-v1" }),
      });
      if (!response.ok) throw Error();
      const data = await response.json();
      setReceipt(data.receipt ?? "");
      setMessage(receipt ? "Your shared record has been removed." : "Saved. Keep this private reference for later requests.");
    } catch {
      setMessage(receipt ? "Removal could not be confirmed. Retry or contact us with your reference." : "Sharing could not be confirmed. Your result is still available here.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <details className="mt-6 border-t border-white/15 pt-5 text-sm">
      <summary className="cursor-pointer">Help improve this quiz (optional)</summary>
      <p>Optional · Help improve this quiz by sharing your {includesAnswers ? "answers, scores and result" : "score and result"} with MindProfile.io for 90 days. You can withdraw at any time. <Link href="/privacy-policy" target="_blank" rel="noreferrer">Privacy details</Link></p>
      <p role="status">{message} {receipt && <code className="break-all">{receipt}</code>}</p>
      <button type="button" className="mt-3 rounded-lg border border-white/30 px-4 py-2" disabled={busy || !submission} onClick={changeSharing}>
        {busy ? "Please wait…" : receipt ? "Withdraw and delete" : "I consent to sharing"}
      </button>
    </details>
  );
}
