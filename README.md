# AI-Training

This repository contains three assignments covering frontend development,
full-stack application development, AI-assisted software engineering, testing,
security review, and human review.

## Repository overview

| Assignment | Description | Technology |
| --- | --- | --- |
| [Assignment 1](./Assignment-1/) | Employee directory application | HTML, CSS, JavaScript |
| [Assignment 2](./Assignment-2/ecommerce-app/) | Full-stack ecommerce application | Next.js, React, Express, MongoDB, Jest |
| [Assignment 3](./Assignment-3/) | AI-agent participant assignment and submission evidence | Issue, plan, diff, tests, security, review |

---

## Assignment 1: Employee Directory

The Employee Directory is a responsive browser application that allows a user
to add, view, and delete employee records.

### Features

- Responsive two-column desktop layout
- Mobile-friendly layout
- Employee name, email, department, and salary fields
- HTML5 and JavaScript validation
- Dynamic employee cards
- Employee deletion
- Success and error status messages
- Corporate-style visual design

### Location

```text
Assignment-1/
  employee-directory/
    index.html
    style.css
    script.js
    README.md
```

### Run

Open `Assignment-1/employee-directory/index.html` directly in a browser, or use
the VS Code Live Server extension.

The employee list is stored only in a JavaScript array in browser memory.
Refreshing or closing the page clears the records.

See [the Assignment 1 README](./Assignment-1/employee-directory/README.md) for
validation rules and test scenarios.

---

## Assignment 2: Ecommerce Application

The ecommerce assignment is a full-stack application with a Next.js frontend,
an Express/TypeScript backend, MongoDB persistence, authentication, product
management, cart handling, and order creation.

### Technology

- Frontend: Next.js, React, TypeScript, CSS
- Backend: Node.js, Express, TypeScript
- Database: MongoDB and Mongoose
- Testing: Jest, React Testing Library, Supertest
- Security: JWT, bcrypt, Helmet, CORS, Zod, Mongoose validation

### Location

```text
Assignment-2/
  ecommerce-app/
    frontend/
    backend/
```

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB Community Server or MongoDB Atlas

### Backend setup

```powershell
cd Assignment-2\ecommerce-app\backend
npm install
Copy-Item .env.example .env
npm run dev
npm run seed
```

The backend normally runs on `http://localhost:4000`.

Configure `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_URL`, and `PORT` in
`Assignment-2/ecommerce-app/backend/.env`.

### Frontend setup

Open a second terminal:

```powershell
cd Assignment-2\ecommerce-app\frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

Create or configure `Assignment-2/ecommerce-app/frontend/.env.local` using
`.env.example` so that `NEXT_PUBLIC_API_URL` points to the backend API.

### Main features

- Product listing and product detail API
- User registration and login
- JWT-protected product creation
- Shopping cart with quantity controls
- Remove-product and clear-cart actions
- Checkout and order creation
- Stock validation and order ownership checks
- Loading, success, empty, and error states

### Backend API

| Method | Endpoint | Authentication | Purpose |
| --- | --- | --- | --- |
| GET | `/api/products` | No | List products |
| GET | `/api/products/:id` | No | Get a product |
| POST | `/api/products` | Yes | Create a product |
| POST | `/api/users/register` | No | Register a user |
| POST | `/api/users/login` | No | Log in |
| POST | `/api/orders` | Yes | Create an order |
| GET | `/api/orders/:id` | Yes | Get an owned order |

### Testing

Backend:

```powershell
cd Assignment-2\ecommerce-app\backend
npm.cmd test -- --runInBand
npm.cmd run typecheck
npm.cmd run build
```

Frontend:

```powershell
cd Assignment-2\ecommerce-app\frontend
npm.cmd test -- --runInBand
npm.cmd run typecheck
npm.cmd run build
```

See [the ecommerce README](./Assignment-2/ecommerce-app/README.md) for API,
environment, security, and known-limitations details.

---

## Assignment 3: Participant Assignment and Rubric

Assignment 3 documents the AI-assisted software-engineering workflow and
participant submission. The implementation used a clear, focused frontend
change: adding a **Clear Cart** button to the ecommerce cart.

### Assignment requirements

The participant submission demonstrates:

1. Writing an issue with scope, non-goals, constraints, and acceptance criteria
2. Requesting an implementation plan before editing
3. Implementing or delegating a focused change
4. Capturing a meaningful source diff and test evidence
5. Adding or improving an instruction, skill, or prompt file
6. Performing a least-privilege security assessment
7. Completing a human review with approve, request-change, or reject judgment

### Implemented change

- Added a `Clear Cart` button to the ecommerce cart summary
- Reused the existing `clearCart` function in `CartContext`
- Added a focused Jest/Testing Library test
- Added minimal secondary-button styling
- Preserved existing quantity, remove, total, and checkout behavior

### Submission contents

```text
Assignment-3/
  01-issue.md
  02-agent-plan.md
  03-diff.patch
  04-test-evidence/
  05-custom-instructions.md
  06-security-assessment.md
  07-human-review.md
  README.md
```

See [the Assignment 3 README](./Assignment-3/README.md) for the submission
summary.

### Validation status

- Frontend: 15 of 15 Jest tests passed
- Frontend: TypeScript type check passed
- Frontend: Next.js production build passed
- Backend: 20 of 20 Jest tests passed
- Backend: TypeScript type check passed
- Backend: TypeScript build passed

Two existing Next.js `<img>` warnings remain non-blocking and are not related
to the Clear Cart behavior.

---

## Repository structure

```text
AI-Training/
  Assignment-1/
    employee-directory/
  Assignment-2/
    ecommerce-app/
      backend/
      frontend/
  Assignment-3/
    01-issue.md
    02-agent-plan.md
    03-diff.patch
    04-test-evidence/
    05-custom-instructions.md
    06-security-assessment.md
    07-human-review.md
  README.md
```

## Security and submission notes

- No credentials or environment secrets should be committed.
- Do not commit real MongoDB credentials, JWT secrets, or customer data.
- No unapproved MCP integration or external service is required.
- Review source diffs rather than relying only on agent summaries.
- Record the exact test commands and actual pass/fail results.