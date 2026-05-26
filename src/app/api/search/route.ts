import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { searchListings } from "@/lib/search";

const Query = z.object({
  city: z.string().optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  guests: z.coerce.number().int().min(1).max(20).optional(),
  minPrice: z.coerce.number().int().optional(),
  maxPrice: z.coerce.number().int().optional(),
  amenities: z.string().optional(), // comma-separated
  langs: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const parsed = Query.safeParse({
    city: sp.get("city") ?? undefined,
    from: sp.get("from") ?? undefined,
    to: sp.get("to") ?? undefined,
    guests: sp.get("guests") ?? undefined,
    minPrice: sp.get("minPrice") ?? undefined,
    maxPrice: sp.get("maxPrice") ?? undefined,
    amenities: sp.get("amenities") ?? undefined,
    langs: sp.get("langs") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const q = parsed.data;
  const results = await searchListings({
    city: q.city,
    fromDate: q.from ? new Date(q.from) : undefined,
    toDate: q.to ? new Date(q.to) : undefined,
    guests: q.guests,
    minPriceCents: q.minPrice,
    maxPriceCents: q.maxPrice,
    amenities: q.amenities?.split(","),
    hostLanguages: q.langs?.split(","),
  });

  return NextResponse.json({ results });
}
