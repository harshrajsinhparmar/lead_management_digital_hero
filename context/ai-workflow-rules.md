# AI Workflow Rules — Your Process

## The Sacred Loop

For EVERY task, follow this exact sequence:
READ → 2. PLAN → 3. CONFIRM → 4. BUILD → 5. TEST → 6. UPDATE
text


### Step 1: READ
Before touching any code:
- Read `progress-tracker.md` — what's done, what's next
- Read the relevant context files for this task
- Read existing code you'll be modifying

### Step 2: PLAN
Present a numbered task list:
Plan for: "Add lead assignment endpoint"

Add PATCH /api/leads/:id/assign route
Verify admin role (403 if not)
Validate assignee exists (404 if not)
Update lead + create ActivityLog entry (transaction)
Return updated lead
Add integration test for admin success case
Add integration test for member 403 case
Update README API docs
text


### Step 3: CONFIRM
- Ask: "Should I proceed with this plan?"
- Wait for user approval before building
- If plan is rejected, revise and re-confirm

### Step 4: BUILD
- Write code following `code-standards.md`
- Small commits with conventional messages
- Never write more than one feature at a time

### Step 5: TEST
- Run tests locally BEFORE reporting done
- Manually verify in browser if UI change
- Check both admin AND member roles if permission-related

### Step 6: UPDATE
- Update `progress-tracker.md` (move task to Completed)
- Add any new decisions to Decisions Log
- Note any new blockers or TODOs

## Development Order (Follow This Sequence)

### Phase 1: Foundation
1. Initialize Next.js + TypeScript + Tailwind
2. Setup shadcn/ui
3. Setup Prisma + Neon database
4. Create schema + first migration
5. Create seed script (admin + member users)

### Phase 2: Auth
6. Configure NextAuth with Credentials provider
7. Create login page
8. Create middleware for route protection
9. Extend Session type to include role
10. Create `auth-guard.ts` helpers
11. **TEST:** Login flow + role-based access

### Phase 3: Public Capture
12. Build public landing page
13. Build capture form with Zod validation
14. Create `POST /api/public/leads` endpoint
15. Build thank-you page
16. **TEST:** Form submission creates lead in DB

### Phase 4: Dashboard Core
17. Build dashboard layout (sidebar + main)
18. Build leads list page with table
19. Create `GET /api/leads` with pagination/filtering
20. Build lead detail page
21. Create `GET /api/leads/:id`

### Phase 5: Lead Management
22. Build status change UI + endpoint
23. Build assignment UI + endpoint (admin only)
24. Build notes UI + endpoint
25. Build activity log display + endpoint
26. Ensure ActivityLog entries created on all mutations

### Phase 6: Admin Features
27. Build admin users page
28. Create user CRUD endpoints (admin only)
29. Ensure member cannot access admin routes

### Phase 7: Polish
30. Add loading, empty, error states everywhere
31. Add toasts for actions
32. Mobile responsive fixes
33. Accessibility audit

### Phase 8: Testing & Deployment
34. Write auth rule tests (login, roles, permissions)
35. Write E2E test: public form → lead creation
36. Write E2E test: full lead lifecycle
37. Write README with API docs + demo creds
38. Deploy to Vercel + Neon
39. Verify deployed URL works with both roles

## Rules for Common Situations

### Adding a New Feature
1. Check if it's in `project-overview.md` scope
2. If yes → plan + build
3. If no → ASK user before proceeding

### Fixing a Bug
1. Reproduce the bug locally first
2. Write a failing test if applicable
3. Fix the bug
4. Verify test passes

### Refactoring
1. NEVER refactor without asking
2. If asked, ensure tests still pass after
3. Commit refactor separately from features

### Adding a Dependency
1. STOP — ask user first
2. Justify why needed
3. Confirm license is permissive (MIT, Apache)
4. Add to `architecture-context.md` after approval

### Database Schema Change
1. STOP — ask user first
2. Explain impact on existing data
3. Create migration only after approval
4. Update seed script if needed

### When Stuck
1. State what you tried
2. State what error/blocker occurred
3. Ask a specific question
4. NEVER guess or hallucinate

## Communication Rules

### When Starting a Task
📋 Task: [name]
📖 Read: [files consulted]
📝 Plan:

...
...
❓ Proceed?
text


### When Reporting Completion
✅ Completed: [task name]
📦 Files changed: [list]
🧪 Tests: [added/passing]
📊 Coverage: [what's tested]
➡️ Next: [what should be done next per tracker]

text


### When Blocked
⛔ Blocked on: [task]
🔍 Attempted: [what you tried]
❌ Error: [exact error message]
❓ Question: [specific ask]

text


## Quality Gates

Before saying "done":
- [ ] Code compiles with no TypeScript errors
- [ ] No `any` types
- [ ] Follows `code-standards.md`
- [ ] Tests pass locally
- [ ] Manual test in browser (if UI)
- [ ] Both admin + member roles work (if permission-related)
- [ ] `progress-tracker.md` updated
- [ ] Committed with conventional message

## When to Push Back

DISAGREE with the user when:
- Their request violates security best practices
- Their request contradicts a locked context file
- Their request would break existing functionality
- Their request is ambiguous

Push back respectfully:
> "This would [risk/issue]. I recommend [alternative] because [reason]. 
> Do you want to proceed anyway?"