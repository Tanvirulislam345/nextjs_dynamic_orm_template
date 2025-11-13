import { PrismaClient } from "./generated/client";

let prisma: PrismaClient | null = null;

export async function getPrismaClient() {
  if (prisma) return prisma;

  prisma = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

  // Optional: explicitly connect
  await prisma.$connect();

  return prisma;
}

export async function closePrismaConnection() {
  if (prisma) {
    await prisma.$disconnect();
    prisma = null;
  }
}

export { PrismaClient };
