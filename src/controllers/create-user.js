import { CreateUserService } from '../services/create-user.js';
import validator from 'validator';

export class CreateUserController {
    async createUser(httpRequest) {
        const params = httpRequest.body;
        try {
            const requiredFields = ['name', 'email', 'password'];
            for (const field of requiredFields) {
                if (!params[field] || params[field].trim().length === 0) {
                    return {
                        statusCode: 400,
                        body: {
                            errorMessage: `Missing param: ${field}`,
                        },
                    };
                }
            }
            // validar formato do email
            const mailIsValid = validator.isEmail(params.email);
            if (!mailIsValid) {
                return {
                    statusCode: 400,
                    body: {
                        errorMessage:
                            'Invalid email! Please provide a valid email address.',
                    },
                };
            }
            // validar tamanho da senha
            const passwordIsValid = params.password.length < 6;
            if (passwordIsValid) {
                return {
                    statusCode: 400,
                    body: {
                        errorMessage:
                            'Password must be at least 6 characters long!',
                    },
                };
            }
            const createUserService = new CreateUserService();
            const createdUser = await createUserService.createUser(params);
            return {
                statusCode: 201,
                body: createdUser,
            };
        } catch (error) {
            console.error(error);
            return {
                statusCode: 500,
                body: {
                    errorMessage: 'Internal server error!',
                },
            };
        }
    }
}
