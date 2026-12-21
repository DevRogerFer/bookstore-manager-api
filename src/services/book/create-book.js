import { PostgresCreateBookRepository } from '../../repositories/postgres/book/create-book.js';

export class CreateBookService {
    async createBook(createBookParams) {
        const postgresCreateBookRepository = new PostgresCreateBookRepository();
        const createBook =
            await postgresCreateBookRepository.createBook(createBookParams);
        return createBook;
    }
}
