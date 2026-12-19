import 'dotenv/config.js';
import express from 'express';
import { CreateUserController } from './src/controllers/user/create-user.js';
import { GetUserByIdController } from './src/controllers/user/get-user-by-id.js';
import { UpdateUserController } from './src/controllers/user/update-user.js';
import { GetBooksByCategoryController } from './src/controllers/category/get-books-by-category.js';

const app = express();

app.use(express.json());

app.post('/api/users', async (req, res) => {
    const createUserController = new CreateUserController();
    const { statusCode, body } = await createUserController.createUser(req);
    res.status(statusCode).send(body);
});

app.get('/api/users/:userId', async (req, res) => {
    const getUserByIdController = new GetUserByIdController();
    const { statusCode, body } = await getUserByIdController.getUserById(req);
    res.status(statusCode).send(body);
});

app.patch('/api/users/:userId', async (req, res) => {
    const updateUserController = new UpdateUserController();
    const { statusCode, body } = await updateUserController.updateUser(req);
    res.status(statusCode).send(body);
});

app.get('/api/dashboard/categories', async (req, res) => {
    const getBooksByCategoryController = new GetBooksByCategoryController();
    const { statusCode, body } =
        await getBooksByCategoryController.getBooksByCategory(req);
    res.status(statusCode).send(body);
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
