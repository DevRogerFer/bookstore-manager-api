import { PostgresHelper } from '../../../db/postgres/helper.js';

export class PostgresGetCategoryByIdRepository {
    async getCategoryById(categoryId) {
        const categories = await PostgresHelper.query(
            'SELECT * FROM categories WHERE id = $1',
            [categoryId],
        );
        return categories[0];
    }
}
