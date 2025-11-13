import dotenv from "dotenv";

dotenv.config();

export const config = {
  dbOrmType: (process.env.DB_ORM_TYPE || "drizzle").toLocaleLowerCase(),
  databaseUrl: process.env.DATABASE_URL || "",
  clerk: {
    publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || "",
    secretKey: process.env.CLERK_SECRET_KEY || "",
  },
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
};

if (!config.databaseUrl) {
  console.warn("Warning: DATABASE_URL not set. Database connections may fail.");
}
