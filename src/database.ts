import type { Database } from './types.ts'; // this is the Database interface we defined earlier
// this is the Database interface we defined earlier
import SQLite from 'better-sqlite3'
import { Kysely, SqliteDialect } from 'kysely'
import path from 'node:path';

const dbPath = path.resolve(__dirname, "../data/sqlite.db");

const dialect = new SqliteDialect({
    database: new SQLite(dbPath),
})

// Database interface is passed to Kysely's constructor, and from now on, Kysely 
// knows your database structure.
// Dialect is passed to Kysely's constructor, and from now on, Kysely knows how 
// to communicate with your database.
export const db = new Kysely<Database>({
    dialect,
})