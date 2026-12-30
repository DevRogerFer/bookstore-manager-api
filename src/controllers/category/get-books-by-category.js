import { GetBooksByCategoryService } from '../../services/category/get-books-by-category.js';
import { serverError, success } from '../../errors/helpers.js';

export class GetBooksByCategoryController {
    async getBooksByCategory(httpRequest) {
        try {
            const getBooksByCategoryService = new GetBooksByCategoryService();
            const booksByCategory =
                await getBooksByCategoryService.getBooksByCategory();
            return success(booksByCategory);
        } catch (error) {
            console.error(error);
            return serverError();
        }
    }
}
