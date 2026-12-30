import { badRequest, serverError, success } from '../../errors/helpers.js';
import validator from 'validator';
import { UpdateUserService } from '../../services/user/update-user.js';
import { EmailAlreadyInUseError } from '../../errors/user.js';

export class UpdateUserController {
    async updateUser(httpRequest) {
        try {
            const userId = httpRequest.params.userId;
            const isIdValid = validator.isUUID(userId);

            if (!isIdValid) {
                return badRequest({
                    message: 'The provided user ID is not valid!',
                });
            }

            const updateUserParams = httpRequest.body;
            const allowedFields = ['name', 'password', 'email'];
            const someFieldsNotAllowed = Object.keys(updateUserParams).some(
                (field) => !allowedFields.includes(field),
            );

            if (someFieldsNotAllowed) {
                return badRequest({
                    message: 'Some provided field is not allowed!',
                });
            }

            if (updateUserParams.password) {
                const passwordIsNotValid = updateUserParams.password.length < 6;
                if (passwordIsNotValid) {
                    return badRequest({
                        message: 'Password must be at least 6 characters long!',
                    });
                }
            }
            if (updateUserParams.email) {
                const emailIsValid = validator.isEmail(updateUserParams.email);
                if (!emailIsValid) {
                    return badRequest({
                        message:
                            'Invalid email! Please provide a valid email address.',
                    });
                }
            }

            const updateUserService = new UpdateUserService();
            const updatedUser = await updateUserService.updateUser(
                userId,
                updateUserParams,
            );
            return success(updatedUser);
        } catch (error) {
            if (error instanceof EmailAlreadyInUseError) {
                return badRequest({ message: error.message });
            }
            console.error(error);
            return serverError();
        }
    }
}
