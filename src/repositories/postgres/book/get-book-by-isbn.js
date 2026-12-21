import { PostgresHelper } from '../../../db/postgres/helper.js';

export class PostgresGetBookByISBNRepository {
    async getBookByISBN(isbn) {
        const book = await PostgresHelper.query(
            'SELECT * FROM books WHERE isbn = $1',
            [isbn],
        );
        return book[0];
    }
}
