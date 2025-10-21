# Tarefa 3 - Backend (Autenticação e Middleware)

API desenvolvida em Node.js, TypeScript, Express, Prisma e Zod para implementar autenticação JWT e rotas protegidas.

## Requisitos

- Node.js
- Docker (para o banco PostgreSQL)
- Insomnia (ou similar)

## Passo a Passo para Executar

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/marlonjcarmo/Tarefa3BackEnd.git](https://github.com/marlonjcarmo/Tarefa3BackEnd.git)
    cd Tarefa3BackEnd
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as Variáveis de Ambiente:**
    Crie um arquivo `.env` na raiz do projeto, baseado no `.env.example`.
    ```env
    DATABASE_URL="postgresql://docker:docker@localhost:5432/tarefa3?schema=public"
    JWT_SECRET="SEU_SEGREDO_AQUI"
    ```

4.  **Inicie o Banco de Dados (Docker):**
    ```bash
    docker compose up -d
    ```

5.  **Aplique as Migrações do Prisma:**
    ```bash
    npx prisma migrate dev
    ```

6.  **Inicie o Servidor de Desenvolvimento:**
    ```bash
    npm run dev
    ```

O servidor estará rodando em `http://localhost:3000`.

## Exemplos de Payloads (Insomnia)

### Autenticação

**`POST /api/auth/register`** 
```json
{
  "name": "Marlon",
  "email": "marlon@teste.com",
  "password": "password123"
}