# Signup Form (Express + MongoDB)

Simple signup form with a reset button. Front-end validation plus backend validation & secure password hashing with bcrypt.

## Quick Start

1. Copy env file:

```bash
cp .env.example .env
```

2. (Optional) Edit `.env` for custom values.
3. Install dependencies:

```bash
npm install
```

4. Start server:

```bash
npm run dev
```

5. Open: http://localhost:3000

## API

POST /api/signup
Body: { name, email, password }

## Tech

- Express
- MongoDB & Mongoose
- bcrypt for password hashing
- express-validator for validation

## Notes

- Client performs basic validation; server enforces rules.
- Passwords stored only as hashes.
