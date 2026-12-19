import { PostgresHelper } from '../../../db/postgres/helper.js';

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
        const createdUser = await PostgresHelper.query(
            'SELECT * FROM users WHERE id = $1',
            [createUserParams.id],
        );
        return createdUser[0];
    }
}
