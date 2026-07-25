# Project Overview — Lead Management Platform

## Elevator Pitch
A lightweight, production-ready lead management platform that a small sales 
team (2–10 people) can actually use to capture, track, and convert leads 
through a full sales pipeline.

## The Problem
Small sales teams waste time with disconnected tools — a Typeform for capture, 
a spreadsheet for tracking, WhatsApp for notes. Leads fall through cracks. 
No accountability. No history.

## The Solution
A single web app that handles:
1. **Public lead capture** (embeddable form on any website)
2. **Team dashboard** to manage leads through a pipeline
3. **Role-based access** so admins oversee, members focus on their leads
4. **Full audit trail** so every action is tracked

## Target Users

### 👑 Admin (Sales Manager)
- Sees all leads across the team
- Assigns leads to team members
- Manages team users (create, delete)
- Views team-wide activity and performance
- Can override any lead status

### 👤 Member (Sales Rep)
- Sees only leads assigned to them
- Updates status of their leads
- Adds notes and logs activity
- Cannot access admin panel or other members' leads

### 🌐 Public Visitor (No Auth)
- Fills out the public capture form
- Receives confirmation
- Never sees the dashboard

## Core Features (MVP Scope)

### Must Have
- [x] Public lead capture form (name, email, phone, company, message)
- [x] Email + password authentication (NextAuth)
- [x] Role-based access (Admin, Member)
- [x] Lead list with filters (status, assignee, search)
- [x] Lead detail page (info, notes, activity trail)
- [x] Status pipeline (7 stages: NEW → CONTACTED → QUALIFIED → PROPOSAL → NEGOTIATION → WON/LOST)
- [x] Lead assignment (admin assigns to member)
- [x] Timestamped notes on each lead
- [x] Activity log (auto-generated on status change, assignment, notes)
- [x] JSON REST API with pagination + filtering
- [x] Admin user management page
- [x] Automated tests (auth + 2 core flows)
- [x] Deployed on free tier (Vercel + Neon)

### Nice to Have (If Time Permits)
- [ ] Kanban board pipeline view
- [ ] Dashboard analytics (leads per status, conversion rate)
- [ ] Email notifications on assignment
- [ ] CSV export of leads

### OUT OF SCOPE
- ❌ Multi-tenant / multi-organization support
- ❌ Payment integration
- ❌ Mobile app
- ❌ SSO / OAuth providers
- ❌ Email campaigns / automation
- ❌ Custom pipeline stages per team

## Success Criteria
- ✅ Public form submits → lead appears in dashboard
- ✅ Admin can log in, see all leads, assign to member
- ✅ Member logs in, sees only their leads, can update status
- ✅ Every action creates an activity log entry
- ✅ API returns proper status codes and paginated data
- ✅ All tests pass in CI
- ✅ Deployed URL is accessible with demo credentials
- ✅ Footer shows "Built for Digital Heroes Training Task" linked to digitalheroesco.com

## Constraints
- Must deploy on **free tier** (Vercel + Neon PostgreSQL)
- Must be a **public GitHub repo** with tests
- Must include **API documentation** in README
- Must include **demo credentials** for both roles
- Must include **footer credit line** linked to digitalheroesco.com

## Non-Functional Requirements
- **Performance:** Pages load in <2s on 3G
- **Security:** Passwords hashed with bcrypt, JWT sessions, CSRF protection
- **Accessibility:** WCAG AA (keyboard nav, alt text, semantic HTML)
- **Responsiveness:** Works on mobile, tablet, desktop
- **Reliability:** No unhandled errors, graceful failure states