import { PrismaClient, type Listing } from "@prisma/client";

const prisma = new PrismaClient();

export interface SearchFilters {
  city?: string;
  fromDate?: Date;
  toDate?: Date;
  guests?: number;
  minPriceCents?: number;
  maxPriceCents?: number;
  amenities?: string[];
  hostLanguages?: string[];
}

export async function searchListings(filters: SearchFilters): Promise<Listing[]> {
  const where: Record<string, unknown> = { deletedAt: null };

  if (filters.city) where.city = filters.city;
  if (filters.guests) where.guestCapacity = { gte: filters.guests };
  if (filters.minPriceCents || filters.maxPriceCents) {
    where.pricePerNightCents = {
      ...(filters.minPriceCents != null && { gte: filters.minPriceCents }),
      ...(filters.maxPriceCents != null && { lte: filters.maxPriceCents }),
    };
  }
  if (filters.amenities?.length) {
    where.amenities = { hasEvery: filters.amenities };
  }
  if (filters.hostLanguages?.length) {
    where.host = { languages: { hasSome: filters.hostLanguages } };
  }

  // Initial query (without date filter — Prisma joins to BookedRange are clunky
  // for a NOT-EXISTS predicate, so we do that in a second pass).
  let listings = await prisma.listing.findMany({ where, take: 100 });

  // Filter out listings that have overlapping booked ranges.
  if (filters.fromDate && filters.toDate) {
    const ids = listings.map((l) => l.id);
    const conflicting = await prisma.bookedRange.findMany({
      where: {
        listingId: { in: ids },
        // Range overlap: fromDate < toDate AND toDate > fromDate
        fromDate: { lt: filters.toDate },
        toDate: { gt: filters.fromDate },
      },
      select: { listingId: true },
    });
    const blocked = new Set(conflicting.map((c) => c.listingId));
    listings = listings.filter((l) => !blocked.has(l.id));
  }

  return listings;
}
