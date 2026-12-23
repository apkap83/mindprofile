"use client";
import { useState, type FormEvent } from "react";
import { client } from "@/lib/components/auth-client";

const titles = { login: "Sign in", register: "Create account", forgot: "Send reset link", reset: "Set new password" };
type Mode = keyof typeof titles;

export default function AccountForm({ google, email, token, failed, register, importGuest }: {
  google: boolean; email: boolean; token?: string; failed: boolean; register: boolean; importGuest: boolean;
}) {
  const callbackURL = importGuest ? "/profile?intent=import" : "/";
  const loginURL = importGuest ? "/login?intent=import" : "/login";
  const [mode, change] = useState<Mode>(token ? "reset" : register ? "register" : "login");
  const [message, notify] = useState(failed ? "That link or sign-in attempt failed. Try again." : "");
  const [busy, setBusy] = useState(false);
  const account = client.useSession();
  const regular = mode === "login" || mode === "register";
  function switchTo(next: Mode) {
    notify("");
    change(next);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
        const response = await client.signIn.email({email, password, callbackURL});
        if (response.error) {
          notify(response.error.code === "EMAIL_NOT_VERIFIED" ? "Check your inbox for a verification link." : "Couldn’t sign in. Check your details or reset your password.");
        } else window.location.replace(callbackURL);
      }
    } catch { notify("Request failed. Check your details or request a fresh link."); }
    finally { setBusy(false); }
  }
  async function social() {
    setBusy(true);
    try {
      const response = await client.signIn.social({ provider: "google", callbackURL, errorCallbackURL: importGuest ? "/login?intent=import&error=google" : "/login?error=google" });
      if (response.error) throw Error();
    } catch { notify("Couldn’t start Google sign-in. Please try again."); }
    finally { setBusy(false); }
  }
  if (account.data && !token) return <><h1>Your account</h1><a className="action" href="/profile">Open my profile →</a></>;
  return <div className="daily-box">
    <p className="kicker">MindProfile.io</p>
    <h1 className="my-5 text-4xl">{titles[mode]}</h1>
    <p>Save your latest results across devices. You can still take every test as a guest.</p>
    {regular && google && <button className="profile-btn mt-6 w-full" disabled={busy} onClick={social}>Continue with Google →</button>}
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
