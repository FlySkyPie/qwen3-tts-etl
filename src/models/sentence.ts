import type {
    Insertable,
    Selectable,
    Updateable,
} from 'kysely'


export interface SentenceTable {
    id: string;
    sentence: string;
    variant: string;
    sentence_domain: string;
    source: string;
    validated: 0 | 1;
}


export type Sentence = Selectable<SentenceTable>;

export type NewSentence = Insertable<SentenceTable>;

export type SentenceUpdate = Updateable<SentenceTable>;
