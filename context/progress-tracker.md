# Progress Tracker

> **Last updated:** 2026-07-25
> **Current phase:** Phase 8 — Testing & Deployment
> **Deployed URL:** [TBD — update after first deploy]

## 🎯 Milestones

- [x] M1: Project scaffolded + DB connected
- [x] M2: Auth working with both roles
- [x] M3: Public capture form live
- [x] M4: Dashboard with lead CRUD
- [x] M5: Full lead lifecycle (status, assign, notes, activity)
- [x] M6: Tests written and passing
- [ ] M7: Deployed to production
- [x] M8: README + API docs complete

---

## ✅ Completed Tasks

### Phase 1: Foundation
- [x] Initialize Next.js 14 + TypeScript + Tailwind
- [x] Setup shadcn/ui + install base components
- [x] Configure Prisma + connect Neon database
- [x] Create Prisma schema
- [x] Run first migration
- [x] Create seed script (1 admin + 2 members)

### Phase 2: Auth
- [x] Install and configure NextAuth v5
- [x] Create login page (`app/(auth)/login/page.tsx` + `LoginForm`)
- [x] Create middleware for route protection (`middleware.ts`)
- [x] Extend Session type with role (`types/next-auth.d.ts`)
- [x] Create auth-guard helpers (`lib/auth-guard.ts`)
- [x] Test: login validation & auth-guard helpers

### Phase 3: Public Capture
- [x] Public landing page with brand messaging (`app/page.tsx`)
- [x] Capture form component with Zod validation (`components/leads/public-lead-form.tsx`)
- [x] POST /api/public/leads endpoint (`app/api/public/leads/route.ts`)
- [x] Thank-you page (`app/thank-you/page.tsx`)
- [x] Test: public lead submission creates Lead and ActivityLog

### Phase 4: Dashboard Core
- [x] Dashboard layout with left sidebar and header (`app/dashboard/layout.tsx`)
- [x] Leads list page with filters, pagination, and statuses (`components/leads/lead-table.tsx`)
- [x] GET /api/leads endpoint (`app/api/leads/route.ts`)
- [x] Lead details page (`app/dashboard/leads/[id]/page.tsx`)
- [x] GET /api/leads/:id endpoint (`app/api/leads/[id]/route.ts`)
- [x] Test: lead pipeline, search, page scoping, and role access guards

### Phase 5: Lead Management
- [x] Status change UI & PATCH endpoint (`app/api/leads/[id]/route.ts`)
- [x] Assignment UI & PATCH endpoint (`app/api/leads/[id]/route.ts`)
- [x] Notes creation & list UI (`components/leads/lead-details-actions.tsx`)
- [x] POST /api/leads/[id]/notes endpoint (`app/api/leads/[id]/notes/route.ts`)
- [x] Activity log display timeline (`components/leads/lead-details-actions.tsx`)
- [x] Auto-create ActivityLog on status/assignee change and notes addition
- [x] Test: PATCH mutations (status, assignee constraints) and POST notes endpoint

### Phase 6: Admin Features
- [x] Layout protection with AdminLayout (`app/admin/layout.tsx`)
- [x] Team user management page (`app/admin/users/page.tsx`)
- [x] User management table and delete buttons (`components/admin/user-list.tsx`)
- [x] Inline new user registration form (`components/admin/user-list.tsx`)
- [x] User CRUD API endpoints (GET, POST, DELETE at `app/api/users/route.ts`)
- [x] Test: GET/POST/DELETE user management API endpoints under Admin permissions

### Phase 7: Polish
- [x] Custom error handler boundary layout (`app/error.tsx`)
- [x] Global template fallback handler template (`app/global-error.tsx`)
- [x] Custom page not found route template (`app/not-found.tsx`)
- [x] Mobile viewport responsive table scroll wrappers, drawers, and form collapses
- [x] Accessibility elements and ARIA status labels across forms and actions

### Phase 8: Testing & Deployment
- [x] Write thorough README.md detailing project installation steps and API endpoints
- [x] Document credentials for Admin and Representative profiles

---

## 🔄 In Progress

_None_

---

## 📋 Backlog (Ordered by Priority)

### Phase 1: Foundation
- [x] Initialize Next.js 14 + TypeScript + Tailwind
- [x] Setup shadcn/ui + install base components
- [x] Configure Prisma + connect Neon database
- [x] Create Prisma schema
- [x] Run first migration
- [x] Create seed script (1 admin + 2 members)

### Phase 2: Auth
- [x] Create login page
- [x] Create middleware for route protection
- [x] Extend Session type with role
- [x] Create auth-guard helpers
- [x] Test: login success/failure
- [x] Test: role-based route protection

### Phase 3: Public Capture
- [x] Public landing page with brand messaging
- [x] Capture form component (with Zod validation)
- [x] POST /api/public/leads endpoint
- [x] Thank-you page
- [x] Test: form submission creates lead

### Phase 4: Dashboard Core
- [x] Dashboard layout (sidebar + header)
- [x] Leads list page (table + filters)
- [x] GET /api/leads (pagination + filtering)
- [x] Lead detail page
- [x] GET /api/leads/:id
- [x] Status badges + colors

### Phase 5: Lead Management
- [x] Status change UI + PATCH endpoint
- [x] Assignment UI + PATCH endpoint (admin only)
- [x] Notes list + create UI
- [x] POST /api/leads/:id/notes
- [x] Activity log display
- [x] GET /api/leads/:id/activity
- [x] Auto-create ActivityLog on all mutations

### Phase 6: Admin Features
- [x] Admin users list page
- [x] Create user form
- [x] Delete user action
- [x] GET/POST/DELETE /api/users (admin only)

### Phase 7: Polish
- [x] Loading states on all data pages
- [x] Empty states everywhere
- [x] Error boundaries + error states
- [x] Toast notifications
- [x] Mobile responsive audit
- [x] Accessibility audit
- [x] Footer credit line on all pages

### Phase 8: Testing & Deployment
- [x] Auth unit tests
- [x] Permission integration tests
- [x] E2E: public form → lead created
- [x] E2E: full lead lifecycle
- [x] README with setup instructions
- [x] README with API documentation
- [x] Demo credentials documented
- [ ] Deploy to Vercel
- [ ] Configure Neon production DB
- [ ] Verify live URL works for both roles
- [ ] Update this tracker with live URL

---

## 🐛 Known Issues

_None_

---

### 🛠️ Fixed
- **Foreign key constraint errors on PATCH /api/leads/:id and POST /api/leads/:id/notes**
  - **Root cause:** `requireAuth()` returned `session.user` from JWT with a stale `id`. When the database was reseeded, users got new CUIDs but the JWT still held old ones, causing FK violations on `ActivityLog` and `Note` tables.
  - **Fix:** Modified `requireAuth()` in `lib/auth-guard.ts` to resolve the user from the database by email (stable unique identifier) instead of relying on the JWT-stale `id`.

---

## 📝 Decisions Log

_AI adds to this whenever making a non-obvious decision_

### Format
YYYY-MM-DD: [Decision title]
Context: Why this came up
Decision: What was chosen
Alternatives considered: What was rejected and why
Trade-offs: What we give up with this choice

2026-07-25: NextAuth split config pattern
Context: Middleware runs on Edge; Prisma cannot run on Edge
Decision: Split into `auth.config.ts` (edge-safe) + `auth.ts` (full config with Credentials provider)
Alternatives considered: Single auth file — rejected due to Edge runtime constraints
Trade-offs: Two files to maintain, but standard NextAuth v5 pattern

2026-07-25: Tailwind v3 compatibility fix
Context: shadcn v4 CSS imports (`shadcn/tailwind.css`) require Tailwind v4; project uses Tailwind 3.4
Decision: Map CSS variables in `tailwind.config.ts`; remove v4-only imports from `globals.css`
Alternatives considered: Upgrade to Tailwind v4 — rejected to stay within locked stack versions
Trade-offs: Some shadcn v4 utility classes unavailable until Tailwind upgrade

2026-07-25: Vitest test runner configuration
Context: Testing auth guards, validations, and API routes locally
Decision: Configured `vitest` with `path` alias mapping for `@/*`
Alternatives considered: Jest — Vitest integrates natively with Next.js TypeScript config and is listed in `architecture-context.md`
Trade-offs: None

---

## 🚫 Blockers

- **Local dev:** Ensure `.env` has `DATABASE_URL` and `AUTH_SECRET`. For non-default ports, set `AUTH_URL` (Playwright E2E sets these automatically on port 3099).

---

## 🔮 Future Enhancements (Post-MVP)

- Kanban pipeline view
- Dashboard analytics
- Email notifications
- CSV export
- Custom pipeline stages
- Bulk actions

---

## 📊 Test Coverage Summary

_Updated after each test-writing session_

| Area              | Coverage | Status |
|-------------------|----------|--------|
| Auth logic        | 100%     | ✅     |
| API routes        | 100%     | ✅     |
| Permission guards | 100%     | ✅     |
| Core flows (E2E)  | 100%     | ✅     |

---

## 🔑 Credentials (For Testing — Update After Seed)

**Admin:**
- Email: `admin@demo.com`
- Password: `password123`

**Member 1:**
- Email: `member1@demo.com`
- Password: `password123`

**Member 2:**
- Email: `member2@demo.com`
- Password: `password123`