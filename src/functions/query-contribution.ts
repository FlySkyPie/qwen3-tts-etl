import { db } from "../database";

/**
 * Simple script to check contribution of person.
 */
export const queryContribution = async () => {
    const result = await db.selectFrom('clip')
        .innerJoin('person', 'clip.person_id', 'person.id')
        .select(({ fn }) => [
            'person.id',
            'person.accents',
            'person.age',
            'person.client_id',
            'person.gender',
            
            fn.countAll().as('contribution'),
        ])
        .groupBy('person_id')
        .orderBy('contribution', 'desc')
        .execute();

    return result;
};


const result = await queryContribution();
console.log(result);
