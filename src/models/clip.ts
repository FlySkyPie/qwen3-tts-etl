import type {
    Generated,
    Insertable,
    Selectable,
    Updateable,
} from 'kysely'

export interface ClipTable {
    id: Generated<number>

    person_id: number;

    filename: string;

    sentence_id: string;

    up_votes: number;

    down_votes: number;

    validation: 0 | 1 | null;
};

export type Clip = Selectable<ClipTable>;

export type NewClip = Insertable<ClipTable>;

export type ClipUpdate = Updateable<ClipTable>;
