import { Project, projectsData } from "@/app/projects/data/projectsData"

let localCache: Project[] | null = null

/**
 * Service to manage and fetch projects.
 * Designed to easily incorporate database calls (e.g. Prisma) and caching (e.g. Redis/Next.js cache) in the future.
 */
export async function getProjects(): Promise<Project[]> {
  // --- CACHE LAYER EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // 1. Next.js unstable_cache
  // import { unstable_cache } from 'next/cache';
  // return unstable_cache(
  //   async () => fetchProjectsFromDB(),
  //   ['projects'],
  //   { revalidate: 3600, tags: ['projects'] }
  // )();

  // 2. Redis Caching
  // import { getRedisClient } from '@/lib/redis';
  // const redis = await getRedisClient();
  // const cachedData = await redis.get('projects');
  // if (cachedData) return JSON.parse(cachedData);
  */

  if (localCache) {
    return localCache
  }

  // --- DATABASE CALL EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // import { prisma } from "@/lib/prisma"
  // try {
  //   const dbProjects = await prisma.project.findMany({
  //     include: { media: true },
  //     orderBy: { id: 'asc' }
  //   });
  //   localCache = dbProjects;
  //   return dbProjects;
  // } catch (error) {
  //   console.error("Failed to fetch projects from database:", error);
  //   // Fallback to static data on failure
  // }
  */

  // Current Static Fallback
  localCache = projectsData
  return projectsData
}

/**
 * Fetch a single project by ID.
 */
export async function getProjectById(id: number): Promise<Project | null> {
  const allProjects = await getProjects()
  return allProjects.find((p) => p.id === id) || null
}

/**
 * Service to add a new project.
 * Designed for DB integration.
 */
export async function addProject(project: Omit<Project, "id">): Promise<Project> {
  // --- DATABASE WRITE EXAMPLE (COMMENTED OUT FOR FUTURE USE) ---
  /*
  // import { prisma } from "@/lib/prisma"
  // const newProj = await prisma.project.create({
  //   data: {
  //     ...project,
  //     media: {
  //       create: project.media
  //     }
  //   }
  // })
  // localCache = null
  // return newProj
  */

  const mockNewProj: Project = {
    ...project,
    id: Date.now(),
  }

  if (localCache) {
    localCache.push(mockNewProj)
  }

  return mockNewProj
}
