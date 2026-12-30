type Settings = Record<string, string | undefined>;

export function paymentConfig(env: Settings) {
  const { STRIPE_SECRET_KEY: key, STRIPE_WEBHOOK_SECRET: secret, STRIPE_MODE: mode,
    BETTER_AUTH_URL: base, VERCEL_ENV: deployment } = env;

  // Only fixed field names and reasons may reach runtime logs.
  const issues: string[] = [];
  function check(name: string, value: string | undefined, problem: string | false) {
    if (!value) issues.push(name + " missing");
    else if (value.trim() !== value) issues.push(name + " has surrounding whitespace");
    else if (/^["']|["']$/.test(value)) issues.push(name + " contains surrounding quotes");
    else if (problem) issues.push(name + " " + problem);
  }

  const live = mode === "live";
  const url = base ? URL.parse(base) : null;
  check("BETTER_AUTH_URL", base, !url ? "invalid URL" :
    live && url.protocol !== "https:" && "requires HTTPS in live mode");
  check("STRIPE_MODE", mode, !live && mode !== "test" && "must be live or test");
  check("STRIPE_WEBHOOK_SECRET", secret, !secret?.startsWith("whsec_") && "expected whsec_ prefix");
  check("STRIPE_SECRET_KEY", key, !key || !/^(sk|rk)_(live|test)_/.test(key)
    ? "invalid secret key prefix"
    : (live || mode === "test") && key.split("_", 2)[1] !== mode && "does not match STRIPE_MODE");
  if (live && deployment && deployment !== "production") {
    issues.push("VERCEL_ENV must be production for live payments");
  }
  if (issues.length || !url || !key || !secret) {
    console.warn("[stripe-config] Checkout disabled", issues.join(", "));
    return null;
  }
  return { key, secret, live, origin: url.origin };
}
