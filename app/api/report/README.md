# Big Five report checkout

Leave STRIPE_MODE unset until ready. Apply the ReportPurchase migration through the normal release process before enabling checkout. Use a separate test environment and Stripe sandbox first.

Set server-only STRIPE_MODE=test, STRIPE_SECRET_KEY (sk_test_...), STRIPE_WEBHOOK_SECRET (whsec_...) and BETTER_AUTH_URL (exact site origin). Configure a Stripe snapshot webhook at /api/report/webhook on that origin for checkout.session.completed, checkout.session.async_payment_succeeded, checkout.session.expired, charge.refunded and charge.dispute.created. Use the signing secret for that destination.

With a verified account and saved Big Five scores, cancel and retry, complete a test payment, revisit the profile, retake the test and try printing. Check a second account remains locked. Replay the completion event, then issue a sandbox full refund and verify access is revoked on reload. Monitor failed deliveries. Disputes and full refunds pause access until manual review. Partial refunds retain access. Dispute resolution does not automatically reinstate access.

Before launch review pricing, tax, receipts, digital delivery terms, refund process and support details. Configure a separate live webhook at https://mindprofile.io/api/report/webhook and matching live keys with STRIPE_MODE=live on production only. Test purchases do not grant live access. Removing configuration disables access checks for existing buyers too. Keep webhooks running for existing orders.

Restricted keys must match the configured mode (rk_live_ or rk_test_) and allow Checkout Sessions write, Payment Intents read and Charges read.
