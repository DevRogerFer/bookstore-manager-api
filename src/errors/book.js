export class ISBNAlreadyExistsError extends Error {
    constructor(isbn) {
        super(`ISBN ${isbn} already exists`);
        this.name = 'ISBNAlreadyExistsError';
    }
}
