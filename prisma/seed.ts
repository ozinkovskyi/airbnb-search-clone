/**
 * Seeds 100 fake listings around 10 cities. Idempotent — uses upsert
 * by slug so re-running won't duplicate.
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const CITIES = [
  { name: "Lisbon", country: "Portugal", lat: 38.722, lon: -9.139 },
  { name: "Barcelona", country: "Spain", lat: 41.385, lon: 2.173 },
  { name: "Amsterdam", country: "Netherlands", lat: 52.370, lon: 4.895 },
  { name: "Berlin", country: "Germany", lat: 52.520, lon: 13.405 },
  { name: "Athens", country: "Greece", lat: 37.984, lon: 23.728 },
  { name: "Prague", country: "Czechia", lat: 50.075, lon: 14.437 },
  { name: "Krakow", country: "Poland", lat: 50.064, lon: 19.945 },
  { name: "Porto", country: "Portugal", lat: 41.158, lon: -8.629 },
  { name: "Valencia", country: "Spain", lat: 39.470, lon: -0.376 },
  { name: "Naples", country: "Italy", lat: 40.851, lon: 14.268 },
];

const AMENITIES = ["wifi", "kitchen", "pool", "ac", "heating", "tv", "washer", "free-parking", "balcony", "elevator"];

async function main() {
  const host = await prisma.host.upsert({
    where: { email: "demo-host@example.com" },
    create: {
      email: "demo-host@example.com",
      displayName: "Demo Host",
      languages: ["en", "pt", "es"],
      isSuperhost: true,
    },
    update: {},
  });

  let n = 0;
  for (const city of CITIES) {
    for (let i = 0; i < 10; i++) {
      const slug = `${city.name.toLowerCase()}-${i + 1}`;
      const lat = city.lat + (Math.random() - 0.5) * 0.05;
      const lon = city.lon + (Math.random() - 0.5) * 0.05;
      const amenitySubset = AMENITIES
        .slice()
        .sort(() => Math.random() - 0.5)
        .slice(0, 5 + Math.floor(Math.random() * 4));

      await prisma.listing.upsert({
        where: { slug },
        create: {
          slug,
          title: `Cozy place in ${city.name} #${i + 1}`,
          description: `A lovely place in ${city.name} sleeping ${2 + (i % 4)}.`,
          pricePerNightCents: 4000 + Math.floor(Math.random() * 12000),
          guestCapacity: 2 + (i % 4),
          bedrooms: 1 + (i % 3),
          bathrooms: 1 + (i % 2),
          addressLine: `Sample Street ${100 + i}`,
          city: city.name,
          country: city.country,
          latitude: lat,
          longitude: lon,
          amenities: amenitySubset,
          images: [`/sample/${1 + (i % 5)}.jpg`],
          hostId: host.id,
        },
        update: {},
      });
      n++;
    }
  }

  console.log(`seeded ${n} listings under host ${host.email}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
