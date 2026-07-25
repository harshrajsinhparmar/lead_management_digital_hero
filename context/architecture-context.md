# Architecture Context — Technical Blueprint

## System Type
**Monolithic Full-Stack App** — Single Next.js codebase handling frontend, 
backend, and API. Deployed as one unit on Vercel with a serverless PostgreSQL 
database on Neon.

## Tech Stack (LOCKED — Do Not Substitute)

| Layer          | Technology                    | Version    |
|----------------|-------------------------------|------------|
| Framework      | Next.js (App Router)          | 14.x       |
| Language       | TypeScript                    | 5.x        |
| UI Library     | React                         | 18.x       |
| Styling        | Tailwind CSS                  | 3.x        |
| Components     | shadcn/ui                     | latest     |
| Icons          | lucide-react                  | latest     |
| Auth           | NextAuth.js (Auth.js)         | v5 (beta)  |
| Password Hash  | bcryptjs                      | 2.x        |
| ORM            | Prisma                        | 5.x        |
| Database       | PostgreSQL (Neon)             | 16.x       |
| Validation     | Zod                           | 3.x        |
| Data Fetching  | SWR                           | 2.x        |
| Testing        | Vitest + Playwright           | latest     |
| API Testing    | Supertest                     | latest     |
| Deployment     | Vercel                        | Free tier  |
| DB Hosting     | Neon                          | Free tier  |

## Folder Structure (STRICT)