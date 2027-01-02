import { localeOf } from "@/lib/i18n/locale";
import { betterAuth } from "better-auth";
import { customSession } from "better-auth/plugins";
import { isOwner } from "@/app/insights/summary";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { prisma } from "@/lib/db";

export function providers() {
  const ready = !!process.env.BETTER_AUTH_URL && (process.env.BETTER_AUTH_SECRET?.length ?? 0) >= 32;
  return {
    google: ready && !!process.env.GOOGLE_CLIENT_ID && !!process.env.GOOGLE_CLIENT_SECRET,
    email: ready && !!process.env.RESEND_API_KEY && !!process.env.AUTH_EMAIL_FROM,
  };
}

const emailCopy = {
  de: { reset: "Setzen Sie Ihr MindProfile-Passwort zurück", verify: "Bestätigen Sie Ihre E-Mail-Adresse bei MindProfile", note: "Wenn Sie diese E-Mail nicht angefordert haben, können Sie sie ignorieren." },
  "pt-BR": { reset: "Redefina sua senha do MindProfile", verify: "Confirme seu e-mail do MindProfile", note: "Se você não fez essa solicitação, ignore esta mensagem." },
  fr: { reset: "Réinitialisez votre mot de passe MindProfile", verify: "Confirmez votre adresse e-mail MindProfile", note: "Si vous n’êtes pas à l’origine de cette demande, ignorez ce message." },
  en: { reset: "Reset your MindProfile password", verify: "Verify your MindProfile email", note: "If you didn't request this, you can ignore this message." },
  el: { reset: "Επαναφορά κωδικού στο MindProfile", verify: "Επιβεβαίωση email στο MindProfile", note: "Αν δεν ζητήσατε εσείς αυτή την ενέργεια, αγνοήστε το μήνυμα." },
  es: { reset: "Restablece tu contraseña de MindProfile", verify: "Verifica tu correo de MindProfile", note: "Si no solicitaste este mensaje, puedes ignorarlo." },
};

async function send(to: string, type: "reset" | "verify", url: string, request?: Request) {
  const callback = new URL(url).searchParams.get("callbackURL");
  const source = callback && callback !== "/" ? callback : request?.headers.get("referer");
  let locale = localeOf();
  try { locale = localeOf(new URL(source || "/", url).pathname.split("/")[1]); }
  catch { /* Use English if the referring URL is malformed. */ }
  const subject = emailCopy[locale][type];
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.AUTH_EMAIL_FROM, to, subject,
      text: `${subject}\n\n${url}\n\n${emailCopy[locale].note}` }),
  });
  if (!response.ok) throw new Error("Account email delivery failed");
}

function createAuth() {
  const enabled = providers();
  return betterAuth({
    appName: "MindProfile.io",
    plugins: [customSession(async ({ user, session }) => ({
      user, session,
      canViewInsights: isOwner(process.env.INSIGHTS_OWNER_EMAIL, user),
    }))],
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: prismaAdapter(prisma, { provider: "postgresql" }),
    rateLimit: { enabled: true, storage: "database" },
    account: { encryptOAuthTokens: true },
    emailAndPassword: {
      enabled: enabled.email,
      minPasswordLength: 12,
      requireEmailVerification: true,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({user, url}, request) => send(user.email, "reset", url, request),
    },
    emailVerification: {
      sendOnSignUp: enabled.email,
      sendOnSignIn: enabled.email,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({user, url}, request) => send(user.email, "verify", url, request),
    },
    socialProviders: enabled.google ? {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        prompt: "select_account",
      },
    } : {},
  });
}

let instance: ReturnType<typeof createAuth> | undefined;
export function auth() {
  const { google, email } = providers();
  if (!google && !email) return null;
  return instance ??= createAuth();
}
