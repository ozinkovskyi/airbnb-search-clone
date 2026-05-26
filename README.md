# airbnb-search-clone

Learning exercise: clone the Airbnb search experience. Next.js 14 + Prisma + Postgres + Mapbox.

## Status

- [x] Listings CRUD (admin-only)
- [x] Search by location + dates + guest count
- [x] Map view (Mapbox)
- [x] Filters: price, amenities, host language
- [x] Listing detail page
- [ ] Booking flow (out of scope for v1)
- [ ] Payments (out of scope, see disclaimer below)

## Disclaimer

This is a **learning exercise**. It is NOT a real Airbnb clone you'd ship. Notable things missing for a real product:
- Real payments (we stop at "request to book")
- Identity verification of hosts
- Tax / regulatory compliance
- Trust & safety tooling
- Refund / dispute flows
- Most things that make Airbnb actually Airbnb

If you want to ship this for real, you need a 50-person company and 2 years.

## Quickstart

```bash
pnpm install
docker compose up -d  # postgres
pnpm prisma migrate dev
pnpm seed             # 100 fake listings
pnpm dev              # http://localhost:3000
```

## Docs

- [Architecture](./docs/architecture.md)
- [Search algorithm](./docs/search-algorithm.md)
- [What's intentionally missing](./docs/whats-missing.md)
