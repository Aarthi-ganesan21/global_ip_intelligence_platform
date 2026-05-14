import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const dbUrl = process.env.DATABASE_URL;

export const isDbConfigured = !!dbUrl;

if (!dbUrl) {
  console.warn("DATABASE_URL is not set. Database operations will fail or fallback to mock data.");
}

const pool = new pg.Pool({
  connectionString: dbUrl || "postgres://localhost:5432/postgres",
});

export const db = drizzle(pool, { schema });
