import { Pool } from "pg"

const globalForDb = globalThis as unknown as { authPool?: Pool }

export const pool =
  globalForDb.authPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  })

if (process.env.NODE_ENV !== "production") {
  globalForDb.authPool = pool
}
