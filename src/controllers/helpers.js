// Funções auxiliares para validação de dados de entrada, como e-mail e senha.
// badRequest retorna um erro de requisição com status code 400 e uma mensagem de erro.
export const badRequest = (body) => {
    return {
        statusCode: 400,
        body,
    };
};

// Função para retornar a criação de um usuário com status code 201.
export const created = (body) => {
    return {
        statusCode: 201,
        body,
    };
};

// Função para retornar erro de servidor com status code 500.
export const serverError = (body) => {
    return {
        statusCode: 500,
        body: { message: 'Internal server error' },
    };
};

// Função para retornar sucesso com status code 200.
export const success = (body) => {
    return {
        statusCode: 200,
        body,
    };
};

// Função para retornar notFound com status code 404.
export const notFound = (body) => ({
    statusCode: 404,
    body,
});
