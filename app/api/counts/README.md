# Test completion report

## Private dashboard

Set the server-only environment variable `INSIGHTS_OWNER_EMAIL` to the verified
email address of one MindProfile account in the intended environment. Redeploy,
sign in with that account, then open `/insights`. Missing configuration, an
unverified email, and other accounts all receive a 404. Remove the variable
and redeploy to disable access. Keep it out of source control.

The English dashboard covers all six site languages. Today includes the current
partial UTC day. The other windows compare complete days with the immediately
preceding period. The paid account count uses current live paid orders grouped
by the start of the checkout attempt. A later payment, refund or account deletion
can change past figures. Use Stripe for financial reporting. The other metrics
use the opt-in aggregate events described below.

## Manual query

Use this read-only query in Neon after the ConversionCount migration has been applied.
The window covers the previous 28 complete UTC days. Remove the category or locale
from both SELECT and GROUP BY to combine segments.

```sql
WITH totals AS (
  SELECT category, locale,
    sum(CASE WHEN stage = 'start' THEN total ELSE 0 END) AS starts,
    sum(CASE WHEN stage = 'finish' THEN total ELSE 0 END) AS finishes,
    sum(CASE WHEN stage = 'save' THEN total ELSE 0 END) AS saves,
    sum(CASE WHEN stage = 'guest-view' THEN total ELSE 0 END) AS guest_views,
    sum(CASE WHEN stage = 'guest-click' THEN total ELSE 0 END) AS guest_clicks,
    sum(CASE WHEN stage = 'offer-view' THEN total ELSE 0 END) AS offer_views,
    sum(CASE WHEN stage = 'offer-click' THEN total ELSE 0 END) AS offer_clicks,
    sum(CASE WHEN stage = 'checkout' THEN total ELSE 0 END) AS checkout_redirects,
    sum(CASE WHEN stage = 'paid-return' THEN total ELSE 0 END) AS paid_returns
  FROM "ConversionCount"
  WHERE day >= (now() AT TIME ZONE 'UTC')::date - 28
    AND day < (now() AT TIME ZONE 'UTC')::date
  GROUP BY category, locale
)
SELECT *,
  round(100.0 * finishes / nullif(starts, 0), 1) AS completion_pct,
  round(100.0 * saves / nullif(finishes, 0), 1) AS saved_pct,
  round(100.0 * guest_clicks / nullif(guest_views, 0), 1) AS guest_click_pct,
  round(100.0 * offer_clicks / nullif(offer_views, 0), 1) AS offer_click_pct,
  round(100.0 * paid_returns / nullif(checkout_redirects, 0), 1) AS paid_return_pct
FROM totals ORDER BY starts DESC;
```

A start is the first answer. A finish is a rendered result. A save is a successful
browser or account save. Retakes count separately. Only opted-in activity is counted.
Existing consent choices need an explicit update to include counts.
These are event ratios, not unique visitors or matched cohorts. Requests can be lost,
replayed or cross midnight. Apply platform rate limits to POST /api/counts before
relying on totals. Never use these counters for billing.

Premium counts require a consent choice saved after the checkout disclosure was added.
A checkout counts a live Stripe redirect. A paid return counts a success redirect
with server-confirmed live entitlement matching the displayed totals. These counts
exclude sandbox activity. A buyer who closes Stripe before returning may be absent.
Compare these totals with live Stripe payments for the same window. No user or
transaction IDs are recorded in the counts, so individual purchases cannot be matched.

Guest counts cover the Premium sign-in button. Offer counts cover the live payment button.
A view counts once per mounted button when half is in the viewport on a visible tab
or the visitor activates it. Revisits can count again. No topic selection is recorded.
The four button events require consent saved after the button disclosure was added.
Older grants can still count Stripe redirects and returns. Compare views with clicks
within each button type. Do not treat guest clicks and live offers as a matched journey.

Cognitive events require a counts grant saved after the puzzle disclosure.
visit and play-view count visible library and play page mounts separately.
preview counts the first homepage puzzle attempt per mount. start and finish
refer to the classic session. daily- and practice- starts count a puzzle
opened for play, finishes count its first submitted answer, right or wrong.
No puzzle ID, streak, score or answer is sent. The dashboard uses UTC days.
