export interface Experience {
  id: number
  key: string
  company: string
  location: string
  skills: string[]
  // These fields are loaded from translation keys, but can be fields in the DB directly
  title?: string
  period?: string
  duration?: string
  type?: string
}

// In memory fallback cache
let localCache: Experience[] | null = null

/**
 * Service to manage and fetch professional experiences.
 * This is designed to be easily switched to a database call (like Prisma, Drizzle or PostgreSQL)
 * and caching (like Redis or Next.js unstable_cache) in the future.
 */
export async function getExperiences(): Promise<Experience[]> {
  // --- CACHE LAYER EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // 1. Next.js unstable_cache (highly recommended for server components)
  // import { unstable_cache } from 'next/cache';
  // return unstable_cache(
  //   async () => fetchExperiencesFromDB(),
  //   ['experiences'],
  //   { revalidate: 3600, tags: ['experiences'] }
  // )();

  // 2. Redis Caching
  // import { getRedisClient } from '@/lib/redis';
  // const redis = await getRedisClient();
  // const cachedData = await redis.get('experiences');
  // if (cachedData) return JSON.parse(cachedData);
  */

  if (localCache) {
    return localCache
  }

  // --- DATABASE CALL EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // import { prisma } from "@/lib/prisma"
  // try {
  //   const dbExperiences = await prisma.experience.findMany({
  //     orderBy: { id: 'asc' }
  //   });
  //   
  //   // Cache the result
  //   // await redis.set('experiences', JSON.stringify(dbExperiences), 'EX', 3600);
  //   localCache = dbExperiences;
  //   return dbExperiences;
  // } catch (error) {
  //   console.error("Failed to fetch experiences from database:", error);
  //   // Fallback to static data on failure
  // }
  */

  // Current Static Fallback
  const staticExperiences: Experience[] = [
    {
      id: 1,
      key: "thales",
      company: "Thales SIX GTS",
      location: "Cholet, France",
      skills: ["Python", "IaC"],
    },
    {
      id: 2,
      key: "vmi",
      company: "VMI Mixing Solutions",
      location: "Montaigu-Vendée, France",
      skills: ["React", "TypeScript", "Next.js"],
    },
    {
      id: 3,
      key: "ionis",
      company: "IONIS Education Group (AER)",
      location: "Nantes, France",
      skills: ["C", "C++", "Teaching"],
    },
    {
      id: 4,
      key: "horanet",
      company: "HORANET",
      location: "Fontenay-le-Comte, France",
      skills: ["C", "Node.js", "WebView", "Backend"],
    },
  ]

  localCache = staticExperiences
  return staticExperiences
}

/**
 * Service to add a new experience (e.g., for an admin panel).
 * Designed for DB integration.
 */
export async function addExperience(experience: Omit<Experience, "id">): Promise<Experience> {
  // --- DATABASE WRITE EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // import { prisma } from "@/lib/prisma"
  // const newExp = await prisma.experience.create({ data: experience })
  // 
  // // Invalidate cache
  // localCache = null
  // // await redis.del('experiences')
  // // revalidateTag('experiences')
  // return newExp
  */

  // Mock add
  const mockNewExp: Experience = {
    ...experience,
    id: Date.now(),
  }

  if (localCache) {
    localCache.push(mockNewExp)
  }

  return mockNewExp
}
