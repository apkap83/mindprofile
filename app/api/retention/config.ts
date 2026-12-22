export function sharingEnabled() {
  return process.env.VERCEL_ENV === "production" &&
    (process.env.CRON_SECRET?.length ?? 0) >= 16 &&
    process.env.QUIZ_RETENTION_MODE !== "preview";
}
