import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
import { PostgresCreateUserRepository } from '../../repositories/postgres/user/create-user.js';
import { PostgresGetUserByEmailRepository } from '../../repositories/postgres/user/get-user-by-email.js';
import { EmailAlreadyInUseError } from '../../errors/user.js';

export class CreateUserService {
    async createUser(createUserParams) {
        const postgresGetUserByEmailRepository =
            new PostgresGetUserByEmailRepository();
        const userWhithProviderEmail =
            await postgresGetUserByEmailRepository.getUserByEmail(
                createUserParams.email,
            );
        if (userWhithProviderEmail) {
            throw new EmailAlreadyInUseError(createUserParams.email);
        }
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
