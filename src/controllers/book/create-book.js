import { CreateBookService } from '../../services/book/create-book.js';
import validator from 'validator';
import {
    badRequest,
    created,
    notFound,
    serverError,
} from '../../errors/helpers.js';
import { ISBNAlreadyExistsError } from '../../errors/book.js';
import { CategoryNotFoundError } from '../../errors/category.js';

export class CreateBookController {
    async createBook(httpRequest) {
        const params = httpRequest.body;
        try {
            // validar a requisição (campos obrigatórios e ISBN)
            const requiredFields = [
                'cover',
                'isbn',
                'title',
                'categoryId',
                'author',
                'synopsis',
            ];
            for (const field of requiredFields) {
                if (
                    typeof params[field] !== 'string' ||
                    params[field].trim().length === 0
                ) {
                    return badRequest({
                        errorMessage: `Missing param: ${field}`,
                    });
                }
            }
            if (!validator.isUUID(params.categoryId)) {
                return badRequest({ message: 'Invalid category ID' });
            }
            // validar formato do ISBN
            const isbnIsValid = validator.isISBN(params.isbn);
            if (!isbnIsValid) {
                return badRequest({
                    errorMessage: 'Invalid ISBN format',
                });
            }
            // criar o livro
            const createBookService = new CreateBookService();
            const createdBook = await createBookService.createBook(params);
            return created(createdBook);
        } catch (error) {
            if (error instanceof ISBNAlreadyExistsError) {
                return badRequest({ message: error.message });
            }
            if (error instanceof CategoryNotFoundError) {
                return notFound({ message: error.message });
            }
            console.error(error);
            return serverError();
        }
    }
}
