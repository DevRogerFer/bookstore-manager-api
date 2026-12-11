import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
import { PostgresCreateUserRepository } from '../repositories/postgres/create-user.js';

export class CreateUserService {
    async createUser(createUserParams) {
        // TODO: verificar se o e-mail já está em uso
        const userID = uuidv4();
        const hashedPassword = await bcrypt.hash(createUserParams.password, 10);
        const user = {
            ...createUserParams,
            id: userID,
            password: hashedPassword,
        };
        const postgresCreateUserRepository = new PostgresCreateUserRepository();
        const createUser = await postgresCreateUserRepository.createUser(user);
        return createUser;
    }
}
