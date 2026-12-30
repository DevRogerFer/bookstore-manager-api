import { v4 as uuidv4 } from 'uuid';
import { PostgresCreateBookRepository } from '../../repositories/postgres/book/create-book.js';
import { PostgresGetBookByISBNRepository } from '../../repositories/postgres/book/get-book-by-isbn.js';
import { ISBNAlreadyExistsError } from '../../errors/book.js';
export class CreateBookService {
    async createBook(createBookParams) {
        const postgresGetBookByISBNRepository =
            new PostgresGetBookByISBNRepository();
        const existingBookISBN =
            await postgresGetBookByISBNRepository.getBookByISBN(
                createBookParams.isbn,
            );
        const bookID = uuidv4();
        const createdBook = { ...createBookParams, id: bookID };
        const postgresCreateBookRepository = new PostgresCreateBookRepository();
        if (existingBookISBN) {
            throw new ISBNAlreadyExistsError(createBookParams.isbn);
        }
        const createBook =
            await postgresCreateBookRepository.createBook(createdBook);
        return createdBook;
    }
}
