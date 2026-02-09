import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { db, client } from './index'

async function runMigrate() {
    console.log('Running migrations...')

    // This will run migrations on the database, skipping the ones already applied
    await migrate(db, { migrationsFolder: 'drizzle' })

    console.log('Migrations completed!')

    // Don't forget to close the connection, otherwise the script will hang
    await client.end()
}

runMigrate().catch((err) => {
    console.error('Migration failed!', err)
    process.exit(1)
})
