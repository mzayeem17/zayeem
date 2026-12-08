---
title: "SQL for programmatic analysis: ten queries that answer real questions"
description: "The queries I reach for when revenue moves: CPM calculated correctly, revenue by partner, mix shifts, hour-of-day patterns, floor buckets and more. Standard SQL against a daily reporting table."
category: "Analysis"
topics: ["Ad ops", "General"]
kind: "How-to"
order: 70
draft: false
faq:
  - q: "How do you calculate CPM correctly in SQL?"
    a: "Sum revenue and impressions first, then divide: SUM(revenue) * 1000 / NULLIF(SUM(impressions), 0). Averaging row-level CPMs gives the wrong answer because it ignores volume."
  - q: "What table structure is best for ad revenue analysis?"
    a: "A daily fact table with one row per date, partner, country, device, ad unit and format, holding requests, bids, impressions and revenue. Calculate rates in the query, not in the table."
  - q: "Can AI write SQL for ad ops analysis?"
    a: "It drafts queries well if you give it the table schema and the exact question. Always check the logic, especially how rates are aggregated and how NULLs and duplicates are handled."
---
**Short answer:** keep one daily table with **counts** (requests, bids, impressions, revenue) by date, partner, country, device, ad unit and format. Compute every **rate** (CPM, fill, win rate) in the query by summing first and dividing last. The ten queries below cover most "why did revenue move?" questions.

The examples assume a table like this:

```sql
-- daily_ad_stats
-- date, partner, country, device, ad_unit, format,
-- ad_requests, bids, impressions, revenue
```

## 1. CPM done right

```sql
SELECT partner,
       SUM(revenue) * 1000.0 / NULLIF(SUM(impressions), 0) AS ecpm
FROM daily_ad_stats
WHERE date BETWEEN '2026-11-01' AND '2026-11-30'
GROUP BY partner;
```

Never `AVG(cpm)` across rows; a row with 10 impressions would count as much as one with 10 million.

## 2. Revenue, fill and CPM by partner

```sql
SELECT partner,
       SUM(revenue) AS revenue,
       SUM(impressions) * 1.0 / NULLIF(SUM(ad_requests), 0) AS fill_rate,
       SUM(revenue) * 1000.0 / NULLIF(SUM(impressions), 0) AS ecpm
FROM daily_ad_stats
GROUP BY partner
ORDER BY revenue DESC;
```

## 3. Top partners by revenue vs by CPM

Run query 2 twice, ordering by `revenue` and then by `ecpm`. Partners high on CPM but low on revenue may be under-delivering on volume; partners high on revenue but low on CPM may be winning cheap.

## 4. Week-over-week change with decomposition inputs

```sql
SELECT DATE_TRUNC('week', date) AS week,
       SUM(ad_requests) AS requests,
       SUM(impressions) * 1.0 / NULLIF(SUM(ad_requests), 0) AS fill_rate,
       SUM(revenue) * 1000.0 / NULLIF(SUM(impressions), 0) AS ecpm,
       SUM(revenue) AS revenue
FROM daily_ad_stats
GROUP BY 1
ORDER BY 1;
```

Feed these into a [revenue decomposition](/writing/revenue-decomposition/).

## 5. Country and device mix

```sql
SELECT country, device,
       SUM(impressions) * 1.0 / SUM(SUM(impressions)) OVER () AS share_of_impressions,
       SUM(revenue) * 1000.0 / NULLIF(SUM(impressions), 0) AS ecpm
FROM daily_ad_stats
GROUP BY country, device
ORDER BY share_of_impressions DESC;
```

If eCPM fell overall but held in every segment, the mix moved.

## 6. Day-of-week pattern

```sql
SELECT EXTRACT(DOW FROM date) AS weekday,
       SUM(revenue) * 1000.0 / NULLIF(SUM(impressions), 0) AS ecpm
FROM daily_ad_stats
GROUP BY 1
ORDER BY 1;
```

(Hour-of-day needs an hourly table; the shape is the same.)

## 7. Win rate and bid rate

```sql
SELECT partner,
       SUM(bids) * 1.0 / NULLIF(SUM(ad_requests), 0) AS bid_rate,
       SUM(impressions) * 1.0 / NULLIF(SUM(bids), 0) AS win_rate
FROM daily_ad_stats
GROUP BY partner;
```

Read win rate with care. See [why win rate misleads](/writing/win-rate-is-a-dangerous-metric/).

## 8. Floor buckets

If your data has a floor column, bucket it:

```sql
SELECT CASE WHEN floor < 0.5 THEN '<0.50'
            WHEN floor < 1.0 THEN '0.50–0.99'
            WHEN floor < 2.0 THEN '1.00–1.99'
            ELSE '2.00+' END AS floor_bucket,
       SUM(impressions) * 1.0 / NULLIF(SUM(ad_requests), 0) AS fill_rate,
       SUM(revenue) * 1000.0 / NULLIF(SUM(ad_requests), 0) AS revenue_per_1k_requests
FROM daily_ad_stats_with_floor
GROUP BY 1
ORDER BY 1;
```

## 9. Anomaly flag

```sql
WITH daily AS (
  SELECT date, SUM(revenue) AS revenue FROM daily_ad_stats GROUP BY date
)
SELECT date, revenue,
       AVG(revenue) OVER (ORDER BY date ROWS BETWEEN 14 PRECEDING AND 1 PRECEDING) AS baseline
FROM daily
QUALIFY revenue < 0.8 * baseline;   -- or wrap in a subquery if QUALIFY isn't supported
```

## 10. Data quality checks

```sql
SELECT date, partner, COUNT(*) AS rows
FROM daily_ad_stats
GROUP BY date, partner, country, device, ad_unit, format
HAVING COUNT(*) > 1;              -- duplicate rows

SELECT COUNT(*) FROM daily_ad_stats
WHERE impressions > ad_requests   -- impossible values
   OR revenue IS NULL;
```

Bad joins, duplicates and NULLs cause more wrong conclusions than bad maths.

## Using AI to draft queries

Give the model the table schema, the exact question and the definition of each metric. Then read the query: check that rates are computed from sums, that filters match the question, and that NULLs are handled. See [using AI as an ad ops analyst](/writing/ai-as-an-ad-ops-analyst/).

Sources: [Mode SQL tutorial](https://mode.com/sql-tutorial/) · [BigQuery: window functions](https://cloud.google.com/bigquery/docs/reference/standard-sql/window-function-calls)
