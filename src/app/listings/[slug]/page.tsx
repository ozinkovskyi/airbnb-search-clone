import { PrismaClient } from "@prisma/client";
import { notFound } from "next/navigation";
import { format } from "date-fns";

const prisma = new PrismaClient();

interface Props {
  params: { slug: string };
}

export default async function ListingPage({ params }: Props) {
  const listing = await prisma.listing.findUnique({
    where: { slug: params.slug },
    include: { host: true },
  });
  if (!listing || listing.deletedAt) notFound();

  return (
    <article className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold">{listing.title}</h1>
      <p className="text-zinc-500 mt-1">
        {listing.city}, {listing.country}
      </p>

      <section className="mt-6 prose">
        <p>{listing.description}</p>
      </section>

      <section className="mt-6 grid grid-cols-2 gap-4 text-sm">
        <div>
          <strong>Price</strong>: ${(listing.pricePerNightCents / 100).toFixed(0)} / night
        </div>
        <div>
          <strong>Sleeps</strong>: {listing.guestCapacity}
        </div>
        <div>
          <strong>Bedrooms</strong>: {listing.bedrooms}
        </div>
        <div>
          <strong>Bathrooms</strong>: {listing.bathrooms}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-semibold">Amenities</h2>
        <ul className="grid grid-cols-2 gap-1 mt-2 text-sm">
          {listing.amenities.map((a) => <li key={a}>· {a}</li>)}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-semibold">Host</h2>
        <p className="mt-1">
          {listing.host.displayName}
          {listing.host.isSuperhost && <span className="ml-2 text-xs bg-amber-100 text-amber-900 px-2 py-0.5 rounded">Superhost</span>}
        </p>
        <p className="text-xs text-zinc-500 mt-1">
          Speaks: {listing.host.languages.join(", ")}
        </p>
        <p className="text-xs text-zinc-500">
          Joined: {format(listing.host.joinedAt, "MMMM yyyy")}
        </p>
      </section>
    </article>
  );
}
