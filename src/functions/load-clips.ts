import fs from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Papa from "papaparse";
import { nanoid } from 'nanoid';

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

    let trx = await db.startTransaction().execute();
    let count = 0, total = 0;

    return new Promise<void>((resolve) => {
        Papa.parse(file, {
            header: true,
            worker: true,
            step: async (results, parser) => {
                parser.pause();

                const row = results.data as ClipRowItem;

                const personId: string = await (async () => {
                    const persons = await trx
                        .selectFrom('person')
                        .select(['id'])
                        .where('client_id', '=', row.client_id)
                        .execute();

                    const existingPerson = persons[0];
                    if (existingPerson) {
                        return existingPerson.id;
                    }

                    const result = await trx
                        .insertInto('person')
                        .values({
                            id: nanoid(),
                            client_id: row.client_id,
                            age: row.age,
                            gender: row.gender,
                            accents: row.accents
                        })
                        .returningAll()
                        .executeTakeFirstOrThrow();

                    return result.id;
                })();

                const sentenceId: string = await (async () => {
                    const sentences = await trx
                        .selectFrom('sentence')
                        .select(['id'])
                        .where('id', '=', row.sentence_id)
                        .execute();

                    const existingSentence = sentences[0];
                    if (existingSentence) {
                        return existingSentence.id;
                    }

                    const result = await trx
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

                const filename = path.resolve(__dirname, "../..", "data/clips", row.path);
                const audio = await readFile(filename);

                await trx
                    .insertInto('clip')
                    .values({
                        id: nanoid(),
                        person_id: personId,
                        filename: row.path,
                        sentence_id: sentenceId,
                        up_votes: Number(row.up_votes) ?? 0,
                        down_votes: Number(row.down_votes) ?? 0,
                        validation: isValidated,
                        audio,
                    })
                    .executeTakeFirst()

                total++;
                if (count >= 1000) {
                    await trx.commit().execute();
                    trx = await db.startTransaction().execute();
                    count = 0;
                    console.log("Clip and Person batch processed...", total);
                } else {
                    count++;
                }

                parser.resume();
            },
            complete: async () => {
                await trx.commit().execute();
                console.log("Clip and Person processed.", total);

                resolve();
            },
        });
    });
};
