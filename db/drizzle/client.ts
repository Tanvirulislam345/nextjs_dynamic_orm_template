import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

let pool: Pool | null = null;
let db: ReturnType<typeof drizzle> | null = null;

export async function getDrizzleClient(databaseUrl: string) {
  if (db) return db;

  pool = new Pool({
    connectionString: databaseUrl,
  });

  db = drizzle(pool, { schema });
  return db;
}

export async function closeDrizzleConnection() {
  if (pool) {
    await pool.end();
    pool = null;
    db = null;
  }
}

export { schema };
