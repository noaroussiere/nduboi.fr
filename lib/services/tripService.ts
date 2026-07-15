import { Trip, tripsData } from "@/app/trips/data/tripsData"

let localCache: Trip[] | null = null

/**
 * Service to manage and fetch trips.
 * Designed to easily incorporate database calls (e.g. Prisma) and caching (e.g. Redis/Next.js cache) in the future.
 */
export async function getTrips(): Promise<Trip[]> {
  // --- CACHE LAYER EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // 1. Next.js unstable_cache
  // import { unstable_cache } from 'next/cache';
  // return unstable_cache(
  //   async () => fetchTripsFromDB(),
  //   ['trips'],
  //   { revalidate: 3600, tags: ['trips'] }
  // )();

  // 2. Redis Caching
  // import { getRedisClient } from '@/lib/redis';
  // const redis = await getRedisClient();
  // const cachedData = await redis.get('trips');
  // if (cachedData) return JSON.parse(cachedData);
  */

  if (localCache) {
    return localCache
  }

  // --- DATABASE CALL EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // import { prisma } from "@/lib/prisma"
  // try {
  //   const dbTrips = await prisma.trip.findMany({
  //     include: { media: true },
  //     orderBy: { id: 'asc' }
  //   });
  //   localCache = dbTrips;
  //   return dbTrips;
  // } catch (error) {
  //   console.error("Failed to fetch trips from database:", error);
  //   // Fallback to static data on failure
  // }
  */

  localCache = tripsData
  return tripsData
}

/**
 * Fetch a single trip by ID.
 */
export async function getTripById(id: number): Promise<Trip | null> {
  const allTrips = await getTrips()
  return allTrips.find((t) => t.id === id) || null
}

/**
 * Service to add a new trip.
 * Designed for DB integration.
 */
export async function addTrip(trip: Omit<Trip, "id">): Promise<Trip> {
  // --- DATABASE WRITE EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // import { prisma } from "@/lib/prisma"
  // const newTrip = await prisma.trip.create({
  //   data: {
  //     ...trip,
  //     media: {
  //       create: trip.media
  //     }
  //   }
  // })
  // localCache = null
  // return newTrip
  */

  const mockNewTrip: Trip = {
    ...trip,
    id: Date.now(),
  }

  if (localCache) {
    localCache.push(mockNewTrip)
  }

  return mockNewTrip
}
