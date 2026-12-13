# Quizly

Quizly is a modern, full-stack quiz platform built with Nuxt 3, Pinia, and a custom GraphQL backend. It allows users to create, manage, and participate in quizzes with real-time analytics and AI-powered features.

## Features

- **Quiz Creation & Management**: Create quizzes with multiple question types (MCQ, True/False, Open-Ended).
- **User Authentication**: Secure login and session management.
- **Participant Tracking**: Track quiz participants, their scores, and time spent.
- **Real-Time Analytics**: Visualize quiz analytics with ECharts.
- **AI Integration**: Leverage AI for document processing and quiz generation (via OpenAI and Unstructured APIs).
- **Responsive UI**: Built with Vue 3 and Nuxt 3 for a seamless user experience.
- **Admin Dashboard**: Manage quizzes, participants, and view analytics.

## Tech Stack

- **Frontend**: Nuxt 3, Vue 3, Pinia, SCSS
- **Backend**: NestJS, GraphQL, Prisma ORM, PostgreSQL
- **AI/ML**: OpenAI, LangChain, Unstructured
- **Visualization**: ECharts

## Getting Started

### Prerequisites

- Node.js 20.19+ (Node.js 22 recommended)
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd quizly
   ```
2. Install dependencies:
   ```sh
   pnpm install
   # or
   npm install
   ```
3. Configure environment variables:

   - Copy `.env.example` to `.env`. `GQL_HOST` is the backend's full GraphQL URL, including `/graphql`.
   - Configure and start the backend below before using the app.

4. Run the development server:

   ```sh
   pnpm dev
   # or
   npm run dev
   ```

5. Access the app at `http://localhost:3000`

### Build for Production

```sh
pnpm build
pnpm preview
```

Set `GQL_HOST` before building for production. Development defaults to
`http://localhost:3002/graphql`.

### Deploy the frontend to Vercel

1. Use the repository root as the Vercel Root Directory, with the Nuxt framework
   preset, `pnpm install` as the install command, and `pnpm build` as the build command.
2. Add `GQL_HOST=https://your-backend.example.com/graphql` in the Vercel project's
   environment variables for each environment you deploy (Production and/or Preview).
   Local `.env` files are ignored by Git and are not uploaded with the repository.
3. Redeploy after saving the environment variables.

`nuxt-graphql-client` needs a host to register the generated `#gql/default` module.
Without it, the build previously warned about a missing host and then failed to
resolve that import. Builds now stop with an explicit `GQL_HOST` configuration error.
Do not add `#gql/default` to Rollup's external modules.

The committed `backend/schema.gql` supplies the schema for client generation, so
frontend builds do not require a running backend or public schema introspection.
After changing backend resolvers or generated types, start the backend to regenerate
`backend/schema.gql`, then commit the updated schema with the API changes.

Deploy the NestJS backend as a separate service with access to PostgreSQL, Redis,
and Kafka. Building the Nuxt project does not start or deploy `backend/`. On the
backend, set `DOMAIN` to the frontend origin (for example, `https://your-app.vercel.app`)
and `GOOGLE_CALLBACK_URL` to the backend's public `/auth/google/callback` URL. Register
that callback in Google OAuth as well. Keep backend credentials in the backend's
environment, separate from Nuxt's public runtime configuration.

## Project Structure

- `components/` — Vue components (UI, quiz, admin, etc.)
- `composables/` — Pinia stores and composable logic
- `layouts/` — Nuxt layouts
- `middleware/` — Route guards and middleware
- `pages/` — Nuxt pages (routing)
- `public/` — Static assets
- `server/` — API routes and server logic
- `assets/style/` — SCSS styles
- `utils/` — Utility functions

## Backend Overview

Quizly's backend is built with NestJS, Prisma, GraphQL, and PostgreSQL.

- **NestJS**: Modular architecture for maintainable code.
- **GraphQL API**: Flexible queries and mutations for quizzes, questions, answers, and users.
- **Prisma ORM**: Type-safe database access for PostgreSQL.
- **Authentication**: JWT-based auth with Redis session management.
- **Google OAuth**: Login/signup via Google.
- **Seeding**: Populate the database with sample users, quizzes, questions, and answers.
- **Environment Config**: Easily configurable via `.env`.

### Backend Setup

The backend is included in `backend/`; no separate clone is needed. See
[`backend/.env.example`](backend/.env.example) for its environment variables.

1. Install its dependencies:
   ```sh
   cd backend
   pnpm install
   ```
2. Copy `backend/.env.example` to `backend/.env` (or `.env.example` to `.env` while
   inside `backend/`). Supply a JWT secret and Google OAuth credentials.
3. Start Docker Desktop, then start the local PostgreSQL, Redis, and Kafka services:
   ```sh
   pnpm services:up
   ```
   The example environment uses these local services. Existing databases can be
   configured through `DATABASE_URL` instead.
4. Generate Prisma client and GraphQL types, then apply the schema to your development database:
   ```sh
   pnpm run gen
   pnpm run push
   ```
5. Optionally seed your development database:
   ```sh
   pnpm run seed
   ```
6. Run the server at `http://localhost:3002/graphql`:
   ```sh
   pnpm run dev
   ```

For production, run `pnpm build` followed by `pnpm start:prod` from `backend/`.
The build generates Prisma and GraphQL types before compiling NestJS. Database
schema changes are a separate deployment step.

## AI & Document Processing

- Integrates with OpenAI and Unstructured for AI-powered quiz generation and document parsing.
- Configure API keys in your environment variables.

## Scripts

- `pnpm dev` — Start development server
- `pnpm build` — Build for production
- `pnpm generate` — Generate static site
- `pnpm preview` — Preview production build

## License

MIT

---

**Quizly** — Effortless quiz creation, analytics, and AI-powered features.
