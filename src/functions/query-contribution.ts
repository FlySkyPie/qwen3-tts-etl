import { db } from "../database";

export const queryContribution = async () => {
    /**
     * @todo Implement following query in
     *  SELECT COUNT(*) AS contribution, person_id
     *  FROM clip
     *  GROUP BY person_id;
     * 
     */
    const result = await db.selectFrom('clip')
        .select((eb) => [
            eb.fn.countAll().as('contribution'),
            'person_id'
        ])
        .groupBy('person_id')
        .execute();

    return result;
};


