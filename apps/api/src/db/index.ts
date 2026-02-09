import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

const connectionString = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/timeout_db'

// Disable prefetch as it is not supported for "Transaction" pool mode which is typical for serverless/pgbouncer
// For a standard service, it's fine, but good practice to keep in mind.
export const client = postgres(connectionString, { prepare: false })
export const db = drizzle(client, { schema })
