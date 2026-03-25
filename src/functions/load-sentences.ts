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

    return new Promise((resolve) => {
        Papa.parse(file, {
            header: true,
            worker: true,
            step: async (results, parser) => {
                parser.pause();

                const row = results.data as SentenceRowItem;

                await (async () => {
                    const sentences = await db
                        .selectFrom('sentence')
                        .select(['id'])
                        .where('id', '=', row.sentence_id)
                        .execute();

                    const existingSentence = sentences[0];
                    if (existingSentence) {
                        console.warn("Seems sentence_id is duplicated")
                        return existingSentence.id;
                    }

                    const result = await db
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

                    console.log("Sentence processed:", result.id);

                    return result.id;
                })();

                parser.resume();
            },
            complete: resolve,
        });
    });
};
