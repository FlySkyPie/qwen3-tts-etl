import type {
    ColumnType,
    Generated,
    Insertable,
    Selectable,
    Updateable,
} from 'kysely'

export interface ClipTable {
    id: Generated<number>

    person_id: number;

    filename: string;

    sentence: string;

    up_votes: number;

    down_votes: number;

    created_at: ColumnType<Date, string | undefined, never>;
};

export type Clip = Selectable<ClipTable>;

export type NewClip = Insertable<ClipTable>;

export type ClipUpdate = Updateable<ClipTable>;
