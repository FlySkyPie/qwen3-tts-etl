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
        .groupBy('person_id')
        .execute();

    return result;
};


const result = await queryContribution();
console.log(result);
