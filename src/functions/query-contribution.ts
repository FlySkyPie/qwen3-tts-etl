import { db } from "../database";

export const queryContribution = async () => {
    /**
     * @todo JOIN `person` table, so we have person table result with `contribution` statistics.
     */
    const result = await db.selectFrom('clip')
        .select((eb) => [
            eb.fn.countAll().as('contribution'),
            'person_id'
        ])
        .groupBy('person_id')
        .orderBy('contribution','desc')
        .execute();

    return result;
};


const result = await queryContribution();
console.log(result);
