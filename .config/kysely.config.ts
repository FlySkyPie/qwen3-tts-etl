import path from 'node:path';
import {
	DummyDriver,
	PostgresIntrospector,
	PostgresQueryCompiler,
	SqliteDialect,
} from 'kysely'
import { defineConfig } from 'kysely-ctl'
import SQLite from 'better-sqlite3'

const dialect = new SqliteDialect({
	database: new SQLite(path.resolve(__dirname, "../data/sqlite.db")),
});

export default defineConfig({
	// replace me with a real dialect instance OR a dialect name + `dialectConfig` prop.
	dialect: dialect,
	migrations: {
		migrationFolder: "migrations",
	},
	//   plugins: [],
	//   seeds: {
	//     seedFolder: "seeds",
	//   }
})
