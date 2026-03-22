import fs from "node:fs";
import path from "node:path";
import Papa from "papaparse";

import type { RowItem } from "./interfaces/raw-item";
import { db } from "./database";

const listPath = path.resolve(__dirname, "..", "data/invalidated.tsv");
const file = fs.createReadStream(listPath);

Papa.parse(file, {
  header: true,
  worker: true,
  step: async (results, parser) => {
    parser.pause();

    const row = results.data as RowItem;

    const personId: number = await (async () => {
      const persons = await db
        .selectFrom('person')
        .select(['id'])
        .where('client_id', '=', row.client_id)
        .execute();

      const existingPerson = persons[0];
      if (existingPerson) {
        return existingPerson.id;
      }

      const result = await db
        .insertInto('person')
        .values({
          client_id: row.client_id,
          age: row.age,
          gender: row.gender,
          accents: row.accents
        })
        .returningAll()
        .executeTakeFirstOrThrow();

      console.log("Person processed:", result.id);

      return result.id;
    })();

    const result = await db
      .insertInto('clip')
      .values({
        person_id: personId,
        filename: row.path,
        sentence: row.sentence,
        up_votes: Number(row.up_votes) ?? 0,
        down_votes: Number(row.down_votes) ?? 0,
      })
      .executeTakeFirst()

    console.log("Clip processed:", result.insertId);

    parser.resume();
  },
});

// Papa.parse(file, config);

// const csv = Papa.unparse(data[, config]);
