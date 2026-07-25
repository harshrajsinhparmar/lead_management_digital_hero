# Code Standards

## TypeScript Rules
- **Strict mode ON** — `strict: true` in tsconfig
- **NEVER use `any`** — use `unknown` if type is truly unknown
- **Prefer type inference** — don't annotate what TS can infer
- **Use `type` for objects, `interface` for extendable contracts**
- **Explicit return types** on exported functions
- **No non-null assertions (`!`)** — use proper narrowing

```typescript
// ❌ Bad
function getUser(id: any): any { ... }
const user = data!.user

// ✅ Good
function getUser(id: string): Promise<User | null> { ... }
if (!data) throw new Error('No data')
const user = data.user

## Naming Conventions
Files: kebab-case.ts (e.g., lead-card.tsx, auth-guard.ts)
Components: PascalCase (e.g., LeadCard, StatusBadge)
Functions: camelCase (e.g., getUserLeads, formatDate)
Constants: SCREAMING_SNAKE_CASE (e.g., MAX_PAGE_SIZE)
Types/Interfaces: PascalCase (e.g., Lead, AuthSession)
Enums: PascalCase values SCREAMING_SNAKE_CASE
Booleans: prefix with is, has, can (e.g., isAdmin, canEdit)
File Organization
Component File Structure
TypeScript

// 1. Imports (grouped, ordered)
import { useState } from 'react'           // React
import { useRouter } from 'next/navigation' // Next
import { Button } from '@/components/ui/button' // Internal absolute
import { formatDate } from '@/lib/utils'
import type { Lead } from '@prisma/client'  // Types last

// 2. Types
type Props = {
  lead: Lead
  onUpdate: (id: string) => void
}

// 3. Component
export function LeadCard({ lead, onUpdate }: Props) {
  // 4. Hooks first
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  // 5. Handlers
  const handleClick = () => { ... }
  
  // 6. Render
  return ( ... )
}

## Import Order
External packages (react, next, etc.)
Internal absolute imports (@/components, @/lib)
Relative imports (./, ../)
Type imports (import type)
Error Handling
API Routes
TypeScript

// ✅ Always wrap in try/catch, always return proper status
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    
    if (!parsed.success) {
      return Response.json(
        { error: 'Invalid input', details: parsed.error.flatten() },
        { status: 400 }
      )
    }
    
    const result = await prisma.lead.create({ data: parsed.data })
    return Response.json({ data: result }, { status: 201 })
    
  } catch (error) {
    console.error('[POST /api/leads]', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
## Client Components
TypeScript

// ✅ Show user-friendly errors, never expose stack traces
try {
  await createLead(data)
  toast.success('Lead created')
} catch (error) {
  toast.error('Could not create lead. Please try again.')
  console.error(error) // Dev-only log
}
## Validation
ALWAYS use Zod for API inputs and form validation
Define schemas in lib/validations.ts
Infer TypeScript types from Zod schemas to avoid duplication
TypeScript

// lib/validations.ts
export const createLeadSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().max(1000).optional(),
})
export type CreateLeadInput = z.infer<typeof createLeadSchema>

## Database (Prisma)
ALWAYS use the singleton client from lib/prisma.ts
NEVER call new PrismaClient() in API routes (causes connection leaks)
Use select to limit fields returned (performance)
Use transactions for multi-step operations
Handle unique constraint errors gracefully

## Security Rules
✅ Hash passwords with bcryptjs (never store plaintext)
✅ Validate ALL user input with Zod
✅ Check auth on EVERY protected API route
✅ Check ownership before returning resources
✅ Use environment variables for secrets
❌ NEVER log passwords, tokens, or PII
❌ NEVER trust client-side role checks alone
❌ NEVER expose Prisma errors directly to clients

## Testing Rules
Auth logic: Must have tests (login, roles, permissions)
Core flows: Must have integration tests (lead creation, status change)
Test files: Same folder or __tests__/ subfolder
Naming: *.test.ts or *.spec.ts
AAA pattern: Arrange, Act, Assert

## Comments
Comment WHY, not WHAT — code should be self-documenting
Use JSDoc for exported functions
TODO comments: Include your initials and date (// TODO(AI 2025-01-15): ...)
NO commented-out code — delete it (git remembers)
Forbidden Patterns
❌ any type
❌ console.log in committed code (use console.error for real errors only)
❌ // @ts-ignore (fix the type instead)
❌ Inline styles (style={{...}}) — use Tailwind
❌ CSS files (except globals.css)
❌ Default exports for components (use named exports)
❌ Fetching data in useEffect (use SWR or Server Components)
❌ Hardcoded strings for statuses/roles (use enums)

## Git Commit Style (Conventional Commits)
feat: add lead assignment endpoint
fix: prevent members from accessing admin routes
test: add auth guard integration tests
docs: update README with API examples
refactor: extract permission logic to auth-guard
chore: update dependencies