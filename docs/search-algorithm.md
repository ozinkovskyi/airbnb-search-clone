# Search algorithm

## How it works (today)

Single function, `searchListings()` in `src/lib/search.ts`. Filter-only. No ranking, no personalization.

```typescript
1. Build WHERE clause from filters (city, price, amenities, host languages)
2. Query listings WHERE clause matches
3. Second query: for the result IDs, find any BookedRange overlapping the requested dates
4. Filter out blocked listings
5. Return result
```

## Why two queries instead of one

The booked-range exclusion is a NOT-EXISTS subquery, which Prisma doesn't model elegantly. The two-query approach is:
- Easy to reason about
- ~5ms total for typical result sizes (< 100 candidates)
- Indexes on both queries

The "right" way for scale would be a single SQL with an anti-join, but at this scale the simpler approach wins.

## What's missing for "real" search

### Geographic search
Right now you can filter by exact city name. Real search needs:
- Free-text input ("near the beach in Lisbon")
- Geocoding to lat/lon + radius query
- "Within map viewport" (bounding box)

### Ranking
We return listings in DB insertion order. Real Airbnb ranks by a complex model: predicted booking probability, host trust score, location-quality, price-quality, recency of last review, etc.

### Personalization
We return the same results to everyone. Real Airbnb uses user history, time-of-year preferences, and dozens of other signals.

### Pagination
We `take: 100`. Real search needs cursor-based pagination + "load more on scroll".

### Performance
At 1M listings + 100K QPS, this approach falls over. The path would be:
1. Elasticsearch (or similar) as the primary search index
2. Postgres as the source-of-truth, replicated to ES via CDC
3. Cache the hot queries

But that's a totally different architecture, and the point of this exercise was "build the demo", not "build the real thing".
