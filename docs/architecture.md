# Architecture

## Stack

- Next.js 14 App Router for routing + server components
- Prisma for type-safe DB access (Postgres 16)
- Mapbox for map rendering (lazy-loaded, client-side only)
- Server Components for search results — no client-side fetch waterfall

## Why server components

Search results are heavy (50+ listings × all their metadata). If we did client-side fetch:

1. Initial HTML loads
2. JS hydrates
3. Then fetches `/api/search`
4. Then renders results

That's a 3-roundtrip waterfall. With server components, the page comes back already rendered with results — single roundtrip.

The `/api/search` endpoint exists for the client-side filter UI (which is a separate concern). Server components use the same `searchListings()` function directly.

## Database

- Postgres with the standard tooling. No PostGIS — for this scale, lat/lon range queries + a regular index are fine. Production Airbnb-clone would want PostGIS for proper geo math.
- Soft-delete via `deletedAt` — we never hard-delete listings; preserves referential integrity for completed bookings.
- BookedRange is a separate table for availability lookups. Could be modeled as a JSON column on Listing, but the relational approach is easier to reason about + indexable.

## What I didn't build

The booking flow. That's where the real complexity lives:
- Atomic "check availability + reserve" (race conditions)
- Inventory across multiple listings owned by same host
- Cancellation policies + refund rules
- Payment splitting (host payout vs platform fee)

I scoped this exercise to JUST the search experience. Calling out [what's missing](./whats-missing.md) explicitly so future-me doesn't think this is closer to "Airbnb" than it is.
