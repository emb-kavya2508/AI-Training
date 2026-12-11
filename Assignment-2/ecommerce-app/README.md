# Copilot E-Commerce Application

A beginner-friendly full-stack e-commerce application built with Next.js, Express, MongoDB, Jest, React Testing Library, and GitHub Actions.

## Technology stack

- Frontend: Next.js, React, TypeScript, CSS
- Backend: Node.js, Express, TypeScript
- Database: MongoDB, Mongoose
- Testing: Jest, React Testing Library, Supertest
- CI: GitHub Actions

## Folder structure

```text
ecommerce-app/
  frontend/
  backend/
  .github/workflows/
```

## Prerequisites

- Node.js 20 or later
- npm 10 or later
- MongoDB Community Server or MongoDB Atlas

## Installation

```bash
cd ecommerce-app/backend
npm install
cp .env.example .env

cd ../frontend
npm install
cp .env.example .env.local
```

## MongoDB configuration

Set `MONGODB_URI` in `backend/.env`. For local MongoDB:

```text
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=replace-with-a-long-random-secret
FRONTEND_URL=http://localhost:3000
PORT=4000
```

Create `.env.local` in `frontend/`:

```text
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

## Running locally

```bash
cd ecommerce-app/backend
npm run dev
npm run seed

cd ../frontend
npm run dev
```

Open <http://localhost:3000>.

## API endpoints

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| GET | `/api/products` | No | List products |
| GET | `/api/products/:id` | No | Get a product |
| POST | `/api/products` | Yes | Create a product |
| POST | `/api/users/register` | No | Register a user |
| POST | `/api/users/login` | No | Log in |
| POST | `/api/orders` | Yes | Create an order |
| GET | `/api/orders/:id` | Yes | Get own order |

Send authenticated requests with `Authorization: Bearer <token>`.

Example login response includes a JWT and public user fields. Clients keep the token in JavaScript memory rather than localStorage.

## Testing

```bash
cd backend
npm test
npm run test:ci

cd ../frontend
npm test
```

Backend tests use `mongodb-memory-server`; no production database credentials are required.

## GitHub Actions

`.github/workflows/ci.yml` installs and checks both applications, runs all tests, and builds frontend and backend on pushes to `main` and pull requests.
It uses Node.js 22 and runs the frontend lint script; the backend does not currently define a lint script.

## Security

- Passwords are hashed with bcrypt.
- JWT authentication protects product creation and order routes.
- Order ownership is checked by user ID.
- Order totals and prices are calculated from database products.
- Stock is validated and decremented with MongoDB transactions.
- Helmet adds HTTP security headers and CORS is restricted.
- Zod validates request payloads and Mongoose validates database fields.
- Invalid ObjectIds return a 400 response.

## Known limitations

- JWTs are returned to the browser and held in React memory.
- No real payment gateway is included.
- MongoDB transactions require a replica set in production.
- Product creation authentication is for assignment demonstration; a full admin role system is not included.

## Future improvements

- Refresh-token sessions and role-based authorization
- Pagination and product search
- Payment-provider integration
- Admin dashboard and inventory management
- Image upload storage
