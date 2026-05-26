# What's intentionally missing

This is a learning project. Here's what would have to be built to make it "real".

## The booking flow

- Atomic reservation (race condition between two simultaneous bookings)
- Hold-then-confirm pattern (24h hold while payment processes)
- Cancellation policy enforcement
- Refund logic, including partial refunds

## Payments

We stop at "request to book". A real payment integration needs:
- Stripe Connect for multi-party payments (host gets paid, platform takes fee, taxes handled)
- 3DS challenge handling
- Refund flow
- Chargeback handling

## Identity verification

- Email + phone verification (table stakes)
- ID document upload + verification (Persona / Sumsub / Onfido)
- Background checks in some jurisdictions

## Reviews

- Two-sided: guest reviews host AND host reviews guest
- Time-bounded (90 days post-stay)
- Moderation queue for reported reviews
- Display logic that handles edge cases (no reviews yet, recently changed listing, etc.)

## Messaging

- In-app messaging between guests and hosts
- Translation (huge for cross-language hosts/guests)
- Phishing/scam detection (Airbnb has invested heavily here)

## Trust & safety

This is where Airbnb spends most of its engineering. None of it is in this exercise:
- Fake listing detection
- Identity fraud detection
- Payment fraud detection
- Discrimination detection (algorithmic + human review)

## Search ranking

Today: insertion order. Real: ML model with 100+ features. Not a weekend project.

## Why I'm calling all this out

So a future reader of this repo doesn't mistake "I built an Airbnb clone over a weekend" for "this is a viable Airbnb competitor". The hard parts of Airbnb are NOT the listings table.
