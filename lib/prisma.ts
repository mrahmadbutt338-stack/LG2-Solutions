import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

// Proxy handler to prevent crashes if Prisma is not initialized
const prismaProxyHandler = {
  get: (target: any, prop: string) => {
    if (prop in target) return target[prop];
    return new Proxy({}, {
      get: () => {
        return () => {
          console.error(`❌ Prisma attempted to access "${prop}" but client is not initialized.`);
          return Promise.reject(new Error("Database client not initialized"));
        };
      }
    });
  }
};

const createPrismaClient = () => {
  try {
    if (!process.env.DATABASE_URL) {
      console.error('❌ DATABASE_URL is missing in environment variables.');
      return null;
    }
    return new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    });
  } catch (error) {
    console.error('❌ Prisma Client Initialization Error:', error);
    return null;
  }
};

const client = globalForPrisma.prisma ?? createPrismaClient();
export const prisma = (client ?? new Proxy({}, prismaProxyHandler)) as PrismaClient;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
