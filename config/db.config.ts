// Central DB configuration — consumed by lib/db.ts

import { env } from "./env";

export const dbConfig = {
  url:             env.DATABASE_URL,
  poolSize:        10,
  connectionTimeout: 10_000, // ms
  logQueries:      env.NODE_ENV === "development",
};