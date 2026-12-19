import { PostgresHelper } from '../../../db/postgres/helper.js';

export class PostgresGetUserByIdRepository {
    async getUserById(userId) {
        const user = await PostgresHelper.query(
            'SELECT * FROM users WHERE id = $1',
            [userId],
        );
        return user[0];
    }
}
