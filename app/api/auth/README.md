# MindProfile accounts

The normal build runs Prisma migrations before Next.js. The accounts migration creates new tables and leaves anonymous quiz submissions alone. Use a separate database and OAuth client for development.

Set these server-only variables in the deployment environment. Never commit their values.

- BETTER_AUTH_URL — https://mindprofile.io (or the exact origin in development)
- BETTER_AUTH_SECRET — a dedicated random secret generated with openssl rand -hex 32
- GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET — Google OAuth web application credentials. Register https://mindprofile.io/api/auth/callback/google as an authorized redirect URI. Use the same path on the local origin for development.
- RESEND_API_KEY and AUTH_EMAIL_FROM — sending key and sender address on a verified Resend domain. Email registration, verification and password resets use these.
- DATABASE_URL and CRON_SECRET — retain the existing Neon connection and Vercel cron secret. Keep QUIZ_RETENTION_MODE unset in production to enable deletion.

Providers are enabled independently. Missing credentials disable that method. Redeploy after setting credentials. Check both email links and Google sign-in with test accounts on the final domain.

Account saves replace the latest summary per user and activity. Guest saves remain local. The owner header guards against stale tabs and never grants access. The authenticated session determines ownership. Completed tests automatically save a summary until replacement, removal or account deletion. The daily retention job expires separately shared quiz submissions after 90 days and cleans expired auth records. A user deletion cascades to associated sessions, linked accounts and saved summaries.
