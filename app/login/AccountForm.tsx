"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { navigateToProfile } from "@/lib/components/AdSense";
import { useState, type FormEvent } from "react";
import { client } from "@/lib/components/auth-client";

const titles = { login: "Sign in", register: "Create account", forgot: "Send reset link", reset: "Set new password" };
type Mode = keyof typeof titles;

export default function AccountForm({ google, email, token, failed, register, report, importGuest }: {
  google: boolean; email: boolean; token?: string; failed: boolean; register: boolean; report: boolean; importGuest: boolean;
}) {
  const callbackURL = report ? "/profile?intent=report" : importGuest ? "/profile?intent=import" : "/";
  const loginURL = report ? "/login?intent=report" : importGuest ? "/login?intent=import" : "/login";
  const [mode, change] = useState<Mode>(token ? "reset" : register ? "register" : "login");
  const [message, notify] = useState(failed ? "That link or sign-in attempt failed. Try again." : "");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const account = client.useSession();
  const regular = mode === "login" || mode === "register";
  function switchTo(next: Mode) {
    notify("");
    change(next);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    let leaving = false;
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    setBusy(true);
    notify("");
    try {
      if (mode === "forgot") {
        const response = await client.requestPasswordReset({email, redirectTo: loginURL});
        if (response.error) throw Error();
        notify("If this address has an account, check your inbox for a reset link.");
      } else if (mode === "reset" && token) {
        const response = await client.resetPassword({ token, newPassword: password });
        if (response.error) throw Error();
        window.location.replace(loginURL);
      } else if (mode === "register") {
        const response = await client.signUp.email({ email, password, name: "Member", callbackURL });
        if (response.error) throw Error();
        notify("Check your email to verify your address. If you already have an account, sign in instead.");
      } else {
        const response = await client.signIn.email({email, password});
        if (response.error) {
          notify(response.error.code === "EMAIL_NOT_VERIFIED" ? "Check your inbox for a verification link." : "Couldn’t sign in. Check your details or reset your password.");
        } else {
          router.replace(callbackURL);
          leaving = true;
        }
      }
    } catch { notify("Request failed. Check your details or request a fresh link."); }
    finally { if (!leaving) setBusy(false); }
  }
  async function social() {
    setBusy(true);
    try {
      const response = await client.signIn.social({ provider: "google", callbackURL, errorCallbackURL: report ? "/login?intent=report&error=google" : importGuest ? "/login?intent=import&error=google" : "/login?error=google" });
      if (response.error) throw Error();
    } catch { notify("Couldn’t start Google sign-in. Please try again."); }
    finally { setBusy(false); }
  }
  if (account.data && !token && !busy) return <><h1>Your account</h1>{report ? <a className="action" href={callbackURL}>Continue to Big Five Premium →</a> : <Link className="action" href="/profile" onNavigate={navigateToProfile}>Open my profile →</Link>}</>;
  return <div className="daily-box">
    <p className="kicker">MindProfile.io</p>
    <h1 className="my-5 text-4xl">{titles[mode]}</h1>
    {report && regular ? <p>Sign in or create an account to review your Big Five scores before checkout. Signing in is free.</p> : <p>Save your latest results across devices. You can still take every test as a guest.</p>}
    {regular && google && (
      <button
        type="button"
        className="mt-6 flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#747775] bg-white px-3 py-2 text-sm font-medium tracking-[0.25px] text-[#1f1f1f] transition-colors enabled:hover:bg-[#f2f6fc] enabled:active:bg-[#e2e8f0] disabled:opacity-60"
        style={{ fontFamily: "Roboto, Arial, sans-serif" }}
        disabled={busy}
        onClick={social}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48" className="shrink-0">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.14-3.08-.4-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.16l7.73 6c4.51-4.18 7.09-10.36 7.09-17.63Z"/>
          <path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.54 2.56 10.78Z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.82l-7.73-6c-2.15 1.44-4.92 2.32-8.16 2.32-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48Z"/>
        </svg>
        {mode === "register" ? "Sign up with Google" : "Sign in with Google"}
      </button>
    )}
    {regular && email && google && <p className="mt-5 text-center text-sm">or use email</p>}
    {!google && !email && <p role="status">Sign-in is currently unavailable.</p>}
    {email && <form key={mode} className="my-6 grid gap-5" onSubmit={submit}>
      {mode !== "reset" && <label>Email<input className="profile-btn mt-1 block w-full" type="email" name="email" autoComplete="username" required /></label>}
      {mode !== "forgot" && <label>{mode === "login" ? "Password" : "New password · 12 characters minimum"}
        <input className="profile-btn mt-1 block w-full" type="password" name="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={12} maxLength={128} required /></label>}
      <button className="action" disabled={busy}>{busy ? "Please wait…" : titles[mode]}</button>
    </form>}
    <div role="status" className="my-3 text-purple-200">{message}</div>
    {email && <div className="flex flex-wrap justify-between gap-4 text-sm underline">
      <button disabled={busy} onClick={() => switchTo(mode === "login" ? "register" : "login")}>{mode === "login" ? "Create account" : "Back to sign in"}</button>
      {mode === "login" && <button disabled={busy} onClick={() => switchTo("forgot")}>Forgot password?</button>}
    </div>}
    <p className="mt-6 text-sm"><a className="underline" href="/privacy-policy">How we handle your data</a></p>
  </div>;
}
