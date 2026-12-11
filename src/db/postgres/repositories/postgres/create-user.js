import { PostgresHelper } from '../../db/postgres/helper.js';

export class PostgresCreateUserRepository {
    async createUser(createUserParams) {
        const results = await PostgresHelper.query(
            'INSERT INTO users (id, name, email, password) VALUES ($1, $2, $3, $4)',
            [
                createUserParams.id,
                createUserParams.name,
                createUserParams.email,
                createUserParams.password,
            ],
        );
        return results[0];
    }
}
