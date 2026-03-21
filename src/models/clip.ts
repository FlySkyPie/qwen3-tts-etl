import type {
    ColumnType,
    Generated,
    Insertable,
    Selectable,
    Updateable,
} from 'kysely'

export interface ClipTable {
    id: Generated<number>

    client_id: string;

    filename: string;

    sentence: string;

    up_votes: number;

    down_votes: number;

    age: string | null;

    gender: string | null;

    accents: string | null;

    created_at: ColumnType<Date, string | undefined, never>;
};

export type Clip = Selectable<ClipTable>;

export type NewClip = Insertable<ClipTable>;

export type ClipUpdate = Updateable<ClipTable>;
