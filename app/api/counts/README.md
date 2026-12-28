# Test completion report

Use this read-only query in Neon after the ConversionCount migration has been applied.
The window covers the previous 28 complete UTC days. Remove the category or locale
from both SELECT and GROUP BY to combine segments.

```sql
WITH totals AS (
  SELECT category, locale,
    sum(CASE WHEN stage = 'start' THEN total ELSE 0 END) AS starts,
    sum(CASE WHEN stage = 'finish' THEN total ELSE 0 END) AS finishes,
    sum(CASE WHEN stage = 'save' THEN total ELSE 0 END) AS saves
  FROM "ConversionCount"
  WHERE day >= (now() AT TIME ZONE 'UTC')::date - 28
    AND day < (now() AT TIME ZONE 'UTC')::date
  GROUP BY category, locale
)
SELECT *,
  round(100.0 * finishes / nullif(starts, 0), 1) AS completion_pct,
  round(100.0 * saves / nullif(finishes, 0), 1) AS saved_pct
FROM totals ORDER BY starts DESC;
```

A start is the first answer. A finish is a rendered result. A save is a successful
browser or account save. Retakes count separately. Only opted-in activity is counted.
Existing consent choices need an explicit update to include counts.
These are event ratios, not unique visitors or matched cohorts. Requests can be lost,
replayed or cross midnight. Apply platform rate limits to POST /api/counts before
relying on totals. Never use these counters for billing.
