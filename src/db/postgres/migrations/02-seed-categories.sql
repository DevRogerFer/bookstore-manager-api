CREATE UNIQUE INDEX IF NOT EXISTS categories_category_unique
    ON categories (category);

INSERT INTO categories (id, category)
VALUES
    ('6c014535-45ea-469d-a434-280e909353bf', 'Ficção Especulativa e Pop'),
    ('9f850676-2ee5-4025-bba5-00d2195c89df', 'Policial, Mistério e Suspense'),
    ('bb573e48-dd59-418f-86d6-80cfdaef3cb5', 'Literatura Geral e Clássicos'),
    ('1d11b14a-5fde-4d61-909d-4e4b3c638e40', 'Biografias e Histórias Reais'),
    ('901c5efc-c998-4901-94bc-47bf793edc56', 'Humanidades e Sociedade'),
    ('87b7283c-8352-4cc6-ab1e-e28e3a50f33d', 'Ciência, Tecnologia e Acadêmico'),
    ('8ef76cb1-f656-43d2-964c-8bee07a99f26', 'Psicologia e Comportamento'),
    ('9c96fc81-f10e-409c-b938-1bb87eb93800', 'Negócios, Carreira e Finanças')
ON CONFLICT (category) DO NOTHING;
