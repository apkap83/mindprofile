import { providers } from "@/app/api/auth/service";
import AccountForm from "./AccountForm";

export const metadata = { title: "Your account", robots: { index: false } };

export default async function Login({ searchParams }: {
  searchParams: Promise<{ token?: string; error?: string; mode?: string; intent?: string }>;
}) {
  const { token, error, mode, intent } = await searchParams;
  return <main className="wrap reading max-w-lg">
    <AccountForm {...providers()} token={typeof token === "string" ? token : undefined}
      report={intent === "report"} importGuest={intent === "import"} failed={!!error} register={mode === "register"} />
  </main>;
}
