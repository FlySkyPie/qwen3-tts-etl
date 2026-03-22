import { Kysely, sql } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('clip')
    .addColumn('id', 'integer', (col) => col.primaryKey().autoIncrement())
    .addColumn('person_id', 'integer', (col) =>
      col.references('person.id').onDelete('cascade').notNull(),
    )
    .addColumn('filename', 'text', (col) => col.notNull())
    .addColumn('sentence', 'text', (col) => col.notNull())
    .addColumn('up_votes', 'integer', (col) => col.notNull())
    .addColumn('down_votes', 'integer', (col) => col.notNull())
    .addColumn('created_at', 'text', (col) =>
      col.defaultTo(sql`CURRENT_TIMESTAMP`).notNull(),
    )
    .execute()

  await db.schema
    .createTable('person')
    .addColumn('id', 'integer', (col) => col.primaryKey().autoIncrement())
    .addColumn('client_id', 'text', (col) => col.notNull())
    .addColumn('age', 'text')
    .addColumn('gender', 'text')
    .addColumn('accents', 'text')
    .addColumn('created_at', 'text', (col) =>
      col.defaultTo(sql`CURRENT_TIMESTAMP`).notNull(),
    )
    .execute()

  await db.schema
    .createIndex('clip_person_id_index')
    .on('clip')
    .column('person_id')
    .execute()
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('clip').execute();
  await db.schema.dropTable('person').execute();
}