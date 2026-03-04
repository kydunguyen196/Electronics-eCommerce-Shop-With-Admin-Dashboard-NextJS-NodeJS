# Electronics eCommerce Shop With Admin Dashboard

Modern full-stack electronics eCommerce app built with Next.js, Node.js/Express, and Prisma/MySQL.

## Features
- Public storefront with category browsing, search, product details, cart, checkout, login, and register.
- Admin dashboard for products, categories, users, merchants, and orders.
- Notification center and bulk product upload flow (CSV).
- Prisma-based MySQL data layer for both frontend and backend workflows.

## Tech Stack
- Frontend: Next.js 15, React 18, Tailwind CSS, NextAuth
- Backend: Node.js, Express, Prisma
- Database: MySQL 8
- Tooling: TypeScript, ESLint

## Project Structure
```text
.
|-- app/                # Next.js app router pages and UI
|-- components/         # Shared UI components
|-- prisma/             # Root Prisma schema (frontend side)
|-- server/             # Express API + backend scripts + backend Prisma schema
|-- public/             # Static assets
`-- README.md
```

## Prerequisites
- Node.js 20+ (22 recommended)
- npm 10+
- MySQL 8 (local install or Docker)

## Quick Start

### 1. Clone and enter project
```powershell
git clone https://github.com/kydunguyen196/Electronics-eCommerce-Shop-With-Admin-Dashboard-NextJS-NodeJS.git
cd Electronics-eCommerce-Shop-With-Admin-Dashboard-NextJS-NodeJS
```

### 2. Create environment files
```powershell
Copy-Item .env.example .env -Force
Copy-Item server\.env.example server\.env -Force
```

Generate `NEXTAUTH_SECRET`:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Set required values in:
- `.env`
- `server/.env`

Important variables:
- `DATABASE_URL` in both files
- `NEXTAUTH_SECRET` in root `.env`
- `NEXTAUTH_URL` and `FRONTEND_URL` set to `http://localhost:3000`

### 3. Install dependencies
```powershell
npm install
npm --prefix server install
```

### 4. Prepare database
If you use Docker:
```powershell
docker run --name shop-mysql -e MYSQL_ROOT_PASSWORD=123456 -e MYSQL_DATABASE=singitronic_nextjs -p 3306:3306 -d mysql:8.0
```

Apply schema:
```powershell
npm --prefix server exec prisma db push
```

### 5. Generate Prisma clients
```powershell
npm run setup
```

### 6. (Optional) Seed demo data
```powershell
$env:DATABASE_URL="mysql://root:123456@localhost:3306/singitronic_nextjs?sslmode=disabled"
node .\server\utills\insertDemoData.js
```

### 7. Run app
```powershell
npm run dev:all
```

Open:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:3001`

## Scripts

### Root scripts
- `npm run setup` - install/generate Prisma for root and server
- `npm run dev` - start Next.js app
- `npm run dev:server` - start backend only
- `npm run dev:all` - start backend + frontend together
- `npm run build` - production build
- `npm run lint` - run lint checks

### Server scripts
- `npm --prefix server run dev` - run backend server
- `npm --prefix server run db:generate` - generate backend Prisma client
- `npm --prefix server run db:migrate` - run Prisma migrate dev
- `npm --prefix server test` - no automated tests yet (placeholder)

## Troubleshooting
- `EADDRINUSE`: some process is already using port 3000/3001. Stop old `node` processes and retry.
- `EPERM ... prisma query_engine`: stop all running Node processes, then run `npm run db:generate`.
- `Permission denied (publickey)` when pushing: use HTTPS remote with PAT or configure SSH key correctly.

## Git Push Checklist
See [GIT-PUSH-CHECKLIST.md](./GIT-PUSH-CHECKLIST.md) before each push.

## Security Notes
- Never commit `.env` or `server/.env`.
- Never commit database dumps, backup files, or runtime logs.
- Keep secrets only in local env files or CI/CD secret store.

## License
MIT (see `LICENSE`).
