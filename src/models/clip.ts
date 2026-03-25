import type {
    Insertable,
    Selectable,
    Updateable,
} from 'kysely'

export interface ClipTable {
    id: string;

    person_id: string;

    filename: string;

    sentence_id: string;

    up_votes: number;

    down_votes: number;

    audio: Buffer;

    validation: 0 | 1 | null;
};

export type Clip = Selectable<ClipTable>;

export type NewClip = Insertable<ClipTable>;

export type ClipUpdate = Updateable<ClipTable>;
