import fs from "node:fs";
import path from "node:path";
import Papa from "papaparse";

import type { SentenceRowItem } from "../interfaces/sentence-raw-item";
import { db } from "../database";

export const loadSentences = async () => {
    await loadSentence('unvalidated_sentences.tsv');
    await loadSentence('validated_sentences.tsv', true);
};

const loadSentence = async (filename: string, isValidated = false) => {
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

                const row = results.data as SentenceRowItem;

                await (async () => {
                    const sentences = await trx
                        .selectFrom('sentence')
                        .select(['id'])
                        .where('id', '=', row.sentence_id)
                        .execute();

                    const existingSentence = sentences[0];
                    if (existingSentence) {
                        console.warn("Seems sentence_id is duplicated")
                        return existingSentence.id;
                    }

                    const result = await trx
                        .insertInto('sentence')
                        .values({
                            id: row.sentence_id,
                            sentence: row.sentence,
                            sentence_domain: row.sentence_domain,
                            source: row.source,
                            validated: isValidated ? 1 : 0,
                            variant: row.variant,

                        })
                        .returningAll()
                        .executeTakeFirstOrThrow();

                    return result.id;
                })();

                total++;

                if (count >= 1000) {
                    await trx.commit().execute();
                    trx = await db.startTransaction().execute();
                    count = 0;
                    console.log("Sentence batch processed...", total);
                } else {
                    count++;
                }


                parser.resume();
            },
            complete: async () => {
                await trx.commit().execute();
                console.log("Sentence processed.", total);

                resolve();
            },
        });
    });
};
