import { config } from "./config";

type User = {
  id: string;
  email?: string | null;
  name?: string | null;
  createdAt?: Date;
};

const { dbOrmType, databaseUrl } = config;
let client: any = null;

// Wrap each connector initialization in functions to keep lazy init
async function initPrisma() {
  const { PrismaClient } = await require("@prisma/client");
  const prisma = new PrismaClient();
  // optional: prisma.$connect()
  return prisma;
}

async function initDrizzle() {
  // Drizzle + Node PG (example for postgres)
  const { Pool } = await import("pg");
  const { drizzle } = await import("drizzle-orm/node-postgres");
  const { pgTable, serial, text, timestamp, varchar } = await import(
    "drizzle-orm/pg-core"
  ); // for schema file usage
  const pool = new Pool({ connectionString: databaseUrl });
  const db = drizzle(pool);
  return db;
}

async function initMongoose() {
  const mongoose = await import("mongoose");
  await mongoose.connect(databaseUrl);
  return mongoose;
}

export async function getDbClient() {
  if (client) return client;
  if (dbOrmType === "prisma") {
    client = await initPrisma();
  } else if (dbOrmType === "drizzle") {
    client = await initDrizzle();
  } else if (dbOrmType === "mongoose") {
    client = await initMongoose();
  } else {
    throw new Error(`Unsupported DB_TYPE: ${dbOrmType}`);
  }
  return client;
}
