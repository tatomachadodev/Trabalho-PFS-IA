# Sistema Interno de Barbearia

Projeto academico Full Stack para uso interno de uma barbearia.

## Tecnologias

- Front-end: React, TypeScript e Vite
- Back-end: Node.js, Express e TypeScript
- Banco de dados: PostgreSQL
- ORM: Prisma

## Estrutura

```txt
sistema-barbearia/
├── frontend/
└── backend/
```

## Como instalar

Back-end:

```bash
cd backend
npm install
```

Front-end:

```bash
cd frontend
npm install
```

## Configuracao do back-end

Crie um arquivo `.env` dentro da pasta `backend` usando o `.env.example` como base:

```bash
cp .env.example .env
```

Exemplo de URL do PostgreSQL:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/barbearia_db?schema=public"
PORT=3333
```

Depois gere o client do Prisma:

```bash
npx prisma generate
```

## Como rodar localmente

Back-end:

```bash
cd backend
npm run dev
```

Front-end:

```bash
cd frontend
npm run dev
```

URLs padrao:

- Front-end: http://localhost:5173
- Back-end: http://localhost:3333
- Health check: http://localhost:3333/health

## Migrations do Prisma

Com o PostgreSQL rodando e o arquivo `.env` configurado dentro de `backend`,
execute:

```bash
cd backend
npm run prisma:migrate
```

Para gerar novamente o client do Prisma:

```bash
cd backend
npm run prisma:generate
```

## Rotas principais da API

Clientes:

```txt
GET    /clientes
GET    /clientes/:id
POST   /clientes
PUT    /clientes/:id
DELETE /clientes/:id
```

Agendamentos:

```txt
GET    /agendamentos
GET    /agendamentos/:id
POST   /agendamentos
PUT    /agendamentos/:id
DELETE /agendamentos/:id
```

Produtos:

```txt
GET    /produtos
GET    /produtos/:id
POST   /produtos
PUT    /produtos/:id
DELETE /produtos/:id
```

Dashboard:

```txt
GET /dashboard
```
