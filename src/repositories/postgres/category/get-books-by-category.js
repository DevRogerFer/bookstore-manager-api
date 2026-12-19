import { PostgresHelper } from '../../../db/postgres/helper.js';

export class PostgresGetBooksByCategoryRepository {
    async getBooksByCategory() {
        const results = await PostgresHelper.query(`
            SELECT c.id, c.category, COUNT(b.id) AS book_count
            FROM categories AS c
            LEFT JOIN books AS b ON b.category = c.id
            GROUP BY c.id, c.category
            ORDER BY c.category
        `);
        return results;
    }
}
