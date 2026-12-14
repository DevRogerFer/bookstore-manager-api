import { CreateUserService } from '../services/create-user.js';
import validator from 'validator';
import { badRequest, created, serverError } from './helpers.js';

export class CreateUserController {
    async createUser(httpRequest) {
        const params = httpRequest.body;
        try {
            // validar a requisição (campos obrigatórios, tamanho de senha e e-mail)
            const requiredFields = ['name', 'email', 'password'];
            for (const field of requiredFields) {
                if (!params[field] || params[field].trim().length === 0) {
                    return badRequest({
                        errorMessage: `Missing param: ${field}`,
                    });
                }
            }
            // validar tamanho da senha
            const passwordIsValid = params.password.length < 6;
            if (passwordIsValid) {
                return badRequest({
                    errorMessage:
                        'Password must be at least 6 characters long!',
                });
            }
            // validar formato do email
            const emailIsValid = validator.isEmail(params.email);
            if (!emailIsValid) {
                return badRequest({
                    errorMessage:
                        'Invalid email! Please provide a valid email address.',
                });
            }
            // chamar o service para criar o usuário
            const createdUser = await new CreateUserService().createUser(
                params,
            );
            return created(createdUser);
        } catch (error) {
            console.error(error);
            return serverError({
                errorMessage: 'Internal server error!',
            });
        }
    }
}
