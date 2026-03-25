import type {
    Insertable,
    Selectable,
    Updateable,
} from 'kysely'

export interface PersonTable {
    /**
     * Due to requirement from Mozilla Common Voice, data usage not allowed identified voice contributor,
     * this id used for internal recognization.
     */
    id: string;

    client_id: string;


    age: string | null;

    gender: string | null;

    accents: string | null;
};

export type Person = Selectable<PersonTable>;

export type NewPerson = Insertable<PersonTable>;

export type PersonUpdate = Updateable<PersonTable>;
