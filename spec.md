# College ERP Management System

## Current State
New project — no existing code.

## Requested Changes (Diff)

### Add
- Login page with animated background, email/password form, and register link
- Register page with animated background and sign-up form
- Authenticated dashboard layout with:
  - Collapsible interactive left sidebar with navigation links and icons
  - Top navbar: logo on left, avatar + settings icon on right
  - Main content area with grid layout of ERP module cards
- Dark mode / light mode toggle
- ERP module sections:
  - Overview stats (students, faculty, courses, attendance)
  - Students management
  - Faculty management
  - Courses & curriculum
  - Attendance tracking
  - Fees & payments
  - Examination & results
  - Library management
  - Announcements / notices
- Proper folder structure: pages/, components/layout/, components/ui/, hooks/, context/

### Modify
- index.css: OKLCH design tokens for deep navy/indigo + cyan accent palette, dark/light mode
- tailwind.config.js: custom tokens, Outfit font

### Remove
- Nothing (new project)

## Implementation Plan
1. Set up OKLCH design tokens in index.css (deep navy/slate primary, vibrant cyan accent, neutral grays)
2. Register Outfit font via @font-face + tailwind.config.js
3. Create ThemeContext (dark/light) and AuthContext (mock login state)
4. Build reusable components: Sidebar, Navbar, StatCard, ModuleCard, Avatar
5. Build Login page with glassmorphism form card, animated gradient background, entry animations
6. Build Register page matching login style
7. Build Dashboard home with stat grid (4 KPI cards) + module grid (8 ERP modules)
8. Build stub pages for each ERP module (Students, Faculty, Courses, Attendance, Fees, Exams, Library, Notices)
9. Wire routing with React Router (login → dashboard → module pages)
10. Add sidebar collapse animation, theme toggle, keyboard accessibility
