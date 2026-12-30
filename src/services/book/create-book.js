import { v4 as uuidv4 } from 'uuid';
import { PostgresCreateBookRepository } from '../../repositories/postgres/book/create-book.js';
import { PostgresGetBookByISBNRepository } from '../../repositories/postgres/book/get-book-by-isbn.js';
import { PostgresGetCategoryByIdRepository } from '../../repositories/postgres/category/get-category-by-id.js';
import { ISBNAlreadyExistsError } from '../../errors/book.js';
import { CategoryNotFoundError } from '../../errors/category.js';
export class CreateBookService {
    async createBook(createBookParams) {
        const postgresGetBookByISBNRepository =
            new PostgresGetBookByISBNRepository();
        const existingBookISBN =
            await postgresGetBookByISBNRepository.getBookByISBN(
                createBookParams.isbn,
            );
        if (existingBookISBN) {
            throw new ISBNAlreadyExistsError(createBookParams.isbn);
        }
        const categoryRepository = new PostgresGetCategoryByIdRepository();
        const category = await categoryRepository.getCategoryById(
            createBookParams.categoryId,
        );
        if (!category) {
            throw new CategoryNotFoundError();
        }

        const bookID = uuidv4();
        const createdBook = { ...createBookParams, id: bookID };
        const postgresCreateBookRepository = new PostgresCreateBookRepository();
        try {
            await postgresCreateBookRepository.createBook(createdBook);
        } catch (error) {
            if (
                error?.code === '23503' &&
                error.constraint === 'books_category_fkey'
            ) {
                throw new CategoryNotFoundError();
            }
            throw error;
        }
        return createdBook;
    }
}
