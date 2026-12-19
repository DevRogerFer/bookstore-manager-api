import { PostgresGetUserByIdRepository } from '../../repositories/postgres/user/get-user-by-id.js';

export class GetUserByIdService {
    async getUserById(userId) {
        const getUserByIdRepository = new PostgresGetUserByIdRepository();
        const user = await getUserByIdRepository.getUserById(userId);
        return user;
    }
}
