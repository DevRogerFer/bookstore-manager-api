import { GetUserByIdService } from '../../services/user/get-user-by-id.js';
import {
    badRequest,
    serverError,
    success,
    notFound,
} from '../../errors/helpers.js';
import validator from 'validator';

export class GetUserByIdController {
    async getUserById(httpRequest) {
        try {
            const isIDValid = validator.isUUID(httpRequest.params.userId);
            if (!isIDValid) {
                return badRequest({
                    message: 'The provided user ID is invalid!',
                });
            }
            const getUserByIdService = new GetUserByIdService();
            const user = await getUserByIdService.getUserById(
                httpRequest.params.userId,
            );
            if (!user) {
                return notFound({
                    message: 'User not found!',
                });
            }
            return success(user);
        } catch (error) {
            console.error(error);
            return serverError();
        }
    }
}
