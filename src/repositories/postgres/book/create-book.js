import { PostgresHelper } from '../../../db/postgres/helper.js';

export class PostgresCreateBookRepository {
    async createBook(createBookParams) {
        const results = await PostgresHelper.query(
            'INSERT INTO books (id, cover, isbn, title, author, category, synopsis) VALUES ($1, $2, $3, $4, $5, $6, $7)',
            [
                createBookParams.id,
                createBookParams.cover,
                createBookParams.isbn,
                createBookParams.title,
                createBookParams.author,
                createBookParams.categoryId,
                createBookParams.synopsis,
            ],
        );
    }
}
