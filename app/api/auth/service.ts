import { betterAuth } from "better-auth";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { prisma } from "@/lib/db";

export function providers() {
  const ready = !!process.env.BETTER_AUTH_URL && (process.env.BETTER_AUTH_SECRET?.length ?? 0) >= 32;
  return {
    google: ready && !!process.env.GOOGLE_CLIENT_ID && !!process.env.GOOGLE_CLIENT_SECRET,
    email: ready && !!process.env.RESEND_API_KEY && !!process.env.AUTH_EMAIL_FROM,
  };
}

async function send(to: string, subject: string, url: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.AUTH_EMAIL_FROM, to, subject,
      text: `${subject}\n\n${url}\n\nIf you didn't request this, you can ignore this message.` }),
  });
  if (!response.ok) throw new Error("Account email delivery failed");
}

function createAuth() {
  const enabled = providers();
  return betterAuth({
    appName: "MindProfile.io",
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
      sendResetPassword: async ({user, url}) => send(user.email, "Reset your MindProfile password", url),
    },
    emailVerification: {
      sendOnSignUp: enabled.email,
      sendOnSignIn: enabled.email,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({user, url}) => send(user.email, "Verify your MindProfile email", url),
    },
    socialProviders: enabled.google ? {
      google: { clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET! },
    } : {},
  });
}

let instance: ReturnType<typeof createAuth> | undefined;
export function auth() {
  const { google, email } = providers();
  if (!google && !email) return null;
  return instance ??= createAuth();
}
