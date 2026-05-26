import { searchListings } from "@/lib/search";
import Link from "next/link";

export default async function Home() {
  const listings = await searchListings({});

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold">Search</h1>
      <p className="text-sm text-zinc-500 mt-1">
        {listings.length} listings — filtering UI TBD (see /docs/whats-missing.md)
      </p>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {listings.slice(0, 20).map((l) => (
          <li key={l.id}>
            <Link
              href={`/listings/${l.slug}`}
              className="block border rounded-lg p-4 hover:border-zinc-400 no-underline"
            >
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold">{l.title}</h3>
                <span className="text-sm">${(l.pricePerNightCents / 100).toFixed(0)}/n</span>
              </div>
              <p className="text-sm text-zinc-500 mt-1">{l.city}, {l.country}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
