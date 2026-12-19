import { PostgresGetBooksByCategoryRepository } from '../../repositories/postgres/category/get-books-by-category.js';

export class GetBooksByCategoryService {
    async getBooksByCategory() {
        const getBooksByCategoryRepository =
            new PostgresGetBooksByCategoryRepository();
        const booksByCategory =
            await getBooksByCategoryRepository.getBooksByCategory();
        return booksByCategory.map((category) => ({
            ...category,
            book_count: Number(category.book_count),
        }));
    }
}
