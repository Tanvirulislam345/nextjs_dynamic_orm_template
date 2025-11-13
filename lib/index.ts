import { config } from "./config";

// Import ORM clients
import { getDrizzleClient } from "../db/drizzle/client";
import { getPrismaClient } from "../db/prisma/client";
import { getMongooseClient } from "../db/mongoose/client";

// Import query classes
import { DrizzleQueries } from "../db/drizzle/queries";
import { PrismaQueries } from "../db/prisma/queries";
import { MongooseQueries } from "../db/mongoose/queries";

const { dbOrmType, databaseUrl } = config;

// Type for the unified DB instance
type DbInstance = {
  client: any;
  queries: DrizzleQueries | PrismaQueries | MongooseQueries;
  type: "drizzle" | "prisma" | "mongoose";
};

let dbInstance: DbInstance | null = null;

/**
 * Get the database client and queries based on the configured ORM type
 * This function initializes the appropriate ORM client and returns a unified interface
 */
export async function getDb(): Promise<DbInstance> {
  if (dbInstance) return dbInstance;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured in environment variables");
  }

  switch (dbOrmType) {
    case "drizzle": {
      const client = await getDrizzleClient(databaseUrl);
      const queries = new DrizzleQueries(client);
      dbInstance = { client, queries, type: "drizzle" };
      break;
    }

    case "prisma": {
      const client = await getPrismaClient();
      const queries = new PrismaQueries(client);
      dbInstance = { client, queries, type: "prisma" };
      break;
    }

    case "mongoose": {
      const client = await getMongooseClient(databaseUrl);
      const queries = new MongooseQueries();
      dbInstance = { client, queries, type: "mongoose" };
      break;
    }

    default:
      throw new Error(
        `Unsupported DB_ORM_TYPE: ${dbOrmType}. Supported types are: drizzle, prisma, mongoose`
      );
  }

  return dbInstance;
}

/**
 * Get the raw database client without the query wrapper
 * Useful for custom queries or ORM-specific operations
 */
export async function getDbClient() {
  const db = await getDb();
  return db.client;
}

/**
 * Get the query interface for common database operations
 * This provides a consistent API regardless of the underlying ORM
 */
export async function getDbQueries() {
  const db = await getDb();
  return db.queries;
}

/**
 * Get the current ORM type being used
 */
export function getOrmType() {
  return dbOrmType;
}

/**
 * Close database connections (useful for cleanup in serverless environments)
 */
export async function closeDbConnection() {
  if (!dbInstance) return;

  try {
    switch (dbInstance.type) {
      case "drizzle": {
        const { closeDrizzleConnection } = await import("../db/drizzle/client");
        await closeDrizzleConnection();
        break;
      }
      case "prisma": {
        const { closePrismaConnection } = await import("../db/prisma/client");
        await closePrismaConnection();
        break;
      }
      case "mongoose": {
        const { closeMongooseConnection } = await import("../db/mongoose/client");
        await closeMongooseConnection();
        break;
      }
    }
  } finally {
    dbInstance = null;
  }
}

// Export types for convenience
export type { DbInstance };
