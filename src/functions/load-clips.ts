import fs from "node:fs";
import path from "node:path";
import Papa from "papaparse";

import type { ClipRowItem } from "../interfaces/clip-raw-item";
import { db } from "../database";

export const loadClips = async () => {
    await loadClip("invalidated.tsv", 0);
    await loadClip("other.tsv");
    await loadClip("validated.tsv", 1);
};

export const loadClip = async (filename: string, isValidated: 0 | 1 | null = null) => {

    const listPath = path.resolve(__dirname, "../..", "data", filename);
    const file = fs.createReadStream(listPath);

    return new Promise((resolve) => {
        Papa.parse(file, {
            header: true,
            worker: true,
            step: async (results, parser) => {
                parser.pause();

                const row = results.data as ClipRowItem;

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

                const sentenceId: string = await (async () => {
                    const sentences = await db
                        .selectFrom('sentence')
                        .select(['id'])
                        .where('id', '=', row.sentence_id)
                        .execute();

                    const existingSentence = sentences[0];
                    if (existingSentence) {
                        return existingSentence.id;
                    }

                    const result = await db
                        .insertInto('sentence')
                        .values({
                            id: row.sentence_id,
                            sentence: row.sentence,
                            sentence_domain: row.sentence_domain,
                            source: null,
                            validated: 0,
                            variant: row.variant,
                        })
                        .returningAll()
                        .executeTakeFirstOrThrow();

                    console.warn("Sentence processed:", result.id);

                    return result.id;
                })();

                const result = await db
                    .insertInto('clip')
                    .values({
                        person_id: personId,
                        filename: row.path,
                        sentence_id: sentenceId,
                        up_votes: Number(row.up_votes) ?? 0,
                        down_votes: Number(row.down_votes) ?? 0,
                        validation: isValidated,
                    })
                    .executeTakeFirst()

                console.log("Clip processed:", result.insertId);

                parser.resume();
            },
            complete: resolve,
        });
    });
};
