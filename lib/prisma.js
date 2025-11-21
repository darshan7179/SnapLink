import { PrismaClient } from '@prisma/client';

let prisma;

if (!process.env.DATABASE_URL) {
  const handler = { get() { throw new Error('DATABASE_URL environment variable is not set. Prisma client is unavailable.'); } };
  prisma = new Proxy({}, handler);
} else {
  if (!global.prisma) global.prisma = new PrismaClient();
  prisma = global.prisma;
}

export default prisma;
