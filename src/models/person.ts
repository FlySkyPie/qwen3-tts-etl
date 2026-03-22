import type {
    ColumnType,
    Generated,
    Insertable,
    Selectable,
    Updateable,
} from 'kysely'

export interface PersonTable {
    id: Generated<number>

    client_id: string;


    age: string | null;

    gender: string | null;

    accents: string | null;

    created_at: ColumnType<Date, string | undefined, never>;
};

export type Person = Selectable<PersonTable>;

export type NewPerson = Insertable<PersonTable>;

export type PersonUpdate = Updateable<PersonTable>;
