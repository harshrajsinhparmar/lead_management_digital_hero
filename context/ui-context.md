# UI Context — Design System

## Design Philosophy
**Clean, professional, functional.** Think Linear, Notion, Vercel Dashboard. 
NOT flashy, NOT overly animated. A tool salespeople will use 8 hours a day.

## Component Library
- **Primary:** shadcn/ui (Radix + Tailwind)
- **Icons:** lucide-react (consistent stroke width)
- **NEVER use:** Material UI, Ant Design, Bootstrap, Chakra

## Color System (Tailwind Defaults)

### Semantic Colors
| Purpose      | Color Class            | Hex        |
|--------------|------------------------|------------|
| Primary      | `bg-slate-900`         | #0f172a    |
| Primary text | `text-slate-900`       | #0f172a    |
| Background   | `bg-white`             | #ffffff    |
| Muted bg     | `bg-slate-50`          | #f8fafc    |
| Border       | `border-slate-200`     | #e2e8f0    |
| Muted text   | `text-slate-500`       | #64748b    |
| Success      | `bg-emerald-500`       | #10b981    |
| Warning      | `bg-amber-500`         | #f59e0b    |
| Danger       | `bg-red-500`           | #ef4444    |
| Info         | `bg-blue-500`          | #3b82f6    |

### Lead Status Colors
| Status       | Badge Style                          |
|--------------|--------------------------------------|
| NEW          | `bg-blue-100 text-blue-700`          |
| CONTACTED    | `bg-purple-100 text-purple-700`      |
| QUALIFIED    | `bg-indigo-100 text-indigo-700`      |
| PROPOSAL     | `bg-amber-100 text-amber-700`        |
| NEGOTIATION  | `bg-orange-100 text-orange-700`      |
| WON          | `bg-emerald-100 text-emerald-700`    |
| LOST         | `bg-red-100 text-red-700`            |

## Typography
- **Font:** Inter (via `next/font/google`)
- **Sizes:**
  - Page title: `text-2xl font-semibold`
  - Section title: `text-lg font-semibold`
  - Body: `text-sm`
  - Muted/label: `text-xs text-slate-500`
- **Line height:** default (`leading-normal`)

## Layout Standards

### Public Pages
- Max width: `max-w-2xl mx-auto`
- Padding: `px-6 py-12`
- Centered card layout

### Dashboard Pages
- Sidebar: `w-64 border-r` (fixed left)
- Main content: `flex-1 p-8`
- Max content width: `max-w-7xl`
- Card padding: `p-6`
- Section spacing: `space-y-6`

## Component Patterns

### Buttons
```tsx
// Primary action
<Button>Save Lead</Button>

// Secondary action
<Button variant="outline">Cancel</Button>

// Destructive
<Button variant="destructive">Delete</Button>

// Ghost (subtle)
<Button variant="ghost" size="sm">More</Button>
Forms
Label above input (never floating)
Error message below input in text-red-500 text-xs
Required indicator: red asterisk *
Submit button full-width on mobile, auto width on desktop
Loading state: disable + show spinner in button
Data Tables
Sticky header
Row hover: hover:bg-slate-50
Selected row: bg-slate-100
Empty state: centered message + action button
Pagination: bottom right
Cards
React

<div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
  ...
</div>
Badges (Status Pills)
React

<span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-blue-100 text-blue-700">
  NEW
</span>
Required UI States
Every data-fetching page MUST handle:

Loading — Skeleton or spinner
Empty — Friendly message + CTA
Error — Message + retry button
Success — The actual data
Example Empty State
React

<div className="flex flex-col items-center justify-center py-12 text-center">
  <Inbox className="h-12 w-12 text-slate-300 mb-4" />
  <h3 className="text-lg font-semibold">No leads yet</h3>
  <p className="text-sm text-slate-500 mt-1">
    New leads from your capture form will appear here.
  </p>
</div>
Responsive Breakpoints
Mobile: default (< 640px)
Tablet: md: (≥ 768px)
Desktop: lg: (≥ 1024px)
Wide: xl: (≥ 1280px)
Rules:

Mobile: Sidebar becomes hamburger menu
Tables: horizontal scroll on mobile, or convert to card list
Forms: single column on mobile, two-column on desktop
Buttons: full width on mobile
Accessibility (WCAG AA)
✅ All interactive elements keyboard accessible
✅ Focus rings visible (focus-visible:ring-2)
✅ Semantic HTML (<button>, <nav>, <main>)
✅ Alt text on all images
✅ Form labels properly associated (htmlFor)
✅ Color contrast ≥ 4.5:1 for text
✅ Error messages announced to screen readers
Animations
Keep minimal. Only for feedback (hover, focus, loading).
Transitions: transition-colors duration-150
Loading spinners: animate-spin
❌ NO scroll animations, parallax, page transitions
Toasts / Notifications
Use sonner (comes with shadcn)
Success: 3s auto-dismiss
Error: 5s auto-dismiss with dismiss button
Position: top-right on desktop, top-center on mobile
Required Footer (ALL PAGES)
React

<footer className="border-t border-slate-200 py-6 mt-auto">
  <div className="max-w-7xl mx-auto px-6 text-center text-sm text-slate-500">
    <a 
      href="https://digitalheroesco.com" 
      target="_blank" 
      rel="noopener noreferrer"
      className="hover:text-slate-900 underline"
    >
      Built for Digital Heroes Training Task
    </a>
  </div>
</footer>
Icons Usage
Size: h-4 w-4 (small), h-5 w-5 (default), h-6 w-6 (large)
Always with aria-label if standalone (no text)
Common icons:
Add: Plus
Edit: Pencil
Delete: Trash2
Search: Search
Filter: Filter
User: User
Logout: LogOut
Menu: Menu