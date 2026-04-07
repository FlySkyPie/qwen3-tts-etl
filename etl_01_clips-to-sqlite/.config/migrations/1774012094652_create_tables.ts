import { Kysely, sql } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('sentence')
    .addColumn('id', 'text', (col) => col.primaryKey())
    .addColumn('sentence', 'text', (col) => col.notNull())
    .addColumn('variant', 'text')
    .addColumn('sentence_domain', 'text')
    .addColumn('source', 'text')
    .addColumn('validated', 'boolean', (col) => col.notNull())
    .execute()

  await db.schema
    .createTable('person')
    .addColumn('id', 'text', (col) => col.primaryKey())
    .addColumn('client_id', 'text', (col) => col.notNull())
    .addColumn('age', 'text')
    .addColumn('gender', 'text')
    .addColumn('accents', 'text')
    .execute()

  await db.schema
    .createTable('clip')
    .addColumn('id', 'text', (col) => col.primaryKey())
    .addColumn('person_id', 'text', (col) =>
      col.references('person.id').onDelete('cascade').notNull(),
    )
    .addColumn('filename', 'text', (col) => col.notNull())
    .addColumn('sentence_id', 'text', (col) =>
      col.references('sentence.id').onDelete('cascade').notNull(),
    )
    .addColumn('up_votes', 'integer', (col) => col.notNull())
    .addColumn('down_votes', 'integer', (col) => col.notNull())
    .addColumn('validation', 'boolean')
    .addColumn('audio', 'blob', (col) => col.notNull())
    .execute()

  await db.schema
    .createIndex('clip_person_id_index')
    .on('clip')
    .column('person_id')
    .execute()

  await db.schema
    .createIndex('clip_sentence_id_index')
    .on('clip')
    .column('sentence_id')
    .execute()
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('clip').execute();
  await db.schema.dropTable('person').execute();
  await db.schema.dropTable('sentence').execute();
}