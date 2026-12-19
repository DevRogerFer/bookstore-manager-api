import bcrypt from 'bcrypt';
import { PostgresUpdateUserRepository } from '../../repositories/postgres/user/update-user.js';
import { PostgresGetUserByEmailRepository } from '../../repositories/postgres/user/get-user-by-email.js';
import { EmailAlreadyInUseError } from '../../errors/user.js';

export class UpdateUserService {
    async updateUser(userId, updateUserParams) {
        // 1. caso o e-mail esteja sendo atualizado, verificar se já existe outro usuário com o mesmo e-mail
        if (updateUserParams.email) {
            const postgresGetUserByEmailRepository =
                new PostgresGetUserByEmailRepository();
            const userWithProviderEmail =
                await postgresGetUserByEmailRepository.getUserByEmail(
                    updateUserParams.email,
                );
            if (userWithProviderEmail && userWithProviderEmail.id !== userId) {
                throw new EmailAlreadyInUseError(updateUserParams.email);
            }
        }
        const user = {
            ...updateUserParams,
        };
        // 2. caso a senha esteja sendo atualizada, criptografar a nova senha
        if (updateUserParams.password) {
            const hashedPassword = await bcrypt.hash(
                updateUserParams.password,
                10,
            );
            user.password = hashedPassword;
        }
        // 3. atualizar o usuário no repositório
        const postgresUpdateUserRepository = new PostgresUpdateUserRepository();
        const updatedUser = await postgresUpdateUserRepository.updateUser(
            userId,
            user,
        );
        return updatedUser;
    }
}
