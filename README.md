# Fidnea - Backend

Task management mobile application backend built with Node.js and Express.

## Tech Stack
-   **Server**: Express.js
-   **Language**: TypeScript (ESM)
-   **ORM**: Prisma
-   **Database**: PostgreSQL
-   **Validation**: Zod
-   **Auth**: JWT

## Getting Started

### Environment Setup
1.  Copy the example environment file:
    ```bash
    cp .env.example .env
    ```
2.  Adjust the variables in `.env` if necessary (e.g., ports, database credentials).

### Database Management
This project uses **Docker Compose** for the PostgreSQL database.

1.  Start the database:
    ```bash
    docker compose up -d
    ```
2.  Run Prisma migrations to initialize the schema:
    ```bash
    npx prisma migrate dev
    ```

### Development
1.  Install dependencies: `npm install`.
2.  Run development server: `npm run dev`.

### Production
1.  Build the project: `npm run build`.
2.  Start the production server: `npm start`.
