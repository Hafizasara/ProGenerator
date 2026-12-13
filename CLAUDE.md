# AutoQuiz Pro — Strict Coding & Preservation Rules

## ABSOLUTE RULE: NEVER DELETE OR OVERWRITE EXISTING WORK

You are working on an active, production-grade application for PTUT (Punjab Tianjin University of Technology).

**NEVER DELETE, TRUNCATE, OR OVERWRITE EXISTING CODE, MODULES, PAGES, OR TABS UNLESS EXPLICITLY INSTRUCTED BY THE USER.**

### 1. Strictly Additive Changes
- When the user asks you to "add a section", "create a page", "add a chart", or "add a feature", your changes must be **100% additive**.
- **PRESERVE ALL EXISTING CODE**: Do not touch or remove existing tabs, cards, tables, methods, styles, computed properties, or mock data.
- Never replace an entire component just to change or add one section.

### 2. Surgical Edits Only
- Always use the `Edit` / `Update` tool with precise `old_string` / `new_string` targeting.
- Include enough surrounding context to match exactly the few lines being changed.
- **NEVER** use the `Write` tool to overwrite a full file if the file already contains working code.
- Always `Read` the file completely first so you know everything that exists.

### 3. Multi-Tab Dashboards
The dashboards (Student `SDashboard.vue`, Teacher `TDashboard.vue`, Admin `ADashboard.vue`, Super Admin `SADashboard.vue`) have multiple active tabs:
- If the user asks for changes in one tab (e.g., "in overview use bar graph"), modify **ONLY that tab's template block**.
- **DO NOT** delete the other tabs (`assessments`, `status`, `results`, etc.) or replace their data arrays with empty arrays `[]`.
- Keep all imported sub-components (like `ResultDetailModal.vue`) in place.

### 4. Git Safety
- The repository is version-controlled with Git.
- Always check `git diff` after making changes to verify that you did NOT accidentally remove existing features.
- If you accidentally delete working code, restore it immediately.

## Tech Stack & Conventions
- **Frontend**: Vue 3 (Composition API / Options API), Vite, Tailwind CSS, Vue Router.
- **Components**: `.vue` Single File Components in `src/views/` or `src/components/`.
- **Backend**: Node.js 20, Express 4, ES modules (`import`/`export`), REST API under `/api/v1`.
- **Database**: PostgreSQL on Supabase.
- **AI Engine**: Google Gemini API.

---

## Authoritative UI Specification: AutoQuiz Pro Design System (v1.0)

Strictly follow all colors, typography, spacing, dimensions, component geometry, charts, logo variants, and layout rules detailed below across every role and page. If a UI detail is not explicitly specified, use the closest consistent design-system pattern, reuse existing components/styles, and never introduce arbitrary themes, colors, or spacing.

### 1. Core Design Philosophy & Brand Identity
- **Design Language**: Modern Light-Mode B2B SaaS & EdTech (Tailwind UI, Shadcn/UI, Linear).
- **Light-First Bento Canvas**: Crisp pure white elevated cards (`#FFFFFF`) on cool off-white background (`#F8FAFC` / `slate-50`), separated by subtle 1px borders (`#E2E8F0` / `slate-200`) instead of heavy drop shadows.
- **High-Contrast Dark Anchors**: Deep Slate (`#0F172A` / `slate-900`) anchors primary headings, navigation sidebars, and AI callout banners.
- **Brand Mark Specification**:
  - Primary Badge: Rounded-square (squircle) Indigo (`#4F46E5`) badge housing a white interlocked "AQ" monogram, a 4-point AI star inside the Q counter, and an Emerald-Teal checkmark tail (`#10B981`).
  - Inverted / Light Alternative: White squircle badge with Indigo/Slate monogram and Emerald checkmark.

### 2. Layout Architecture & App Shell
- **Grid & Spacing Scale**: Responsive, persistent dashboard shell built on a 12-column CSS grid with standardized multiples of 4px / 8px.
- **Left Navigation Sidebar**:
  - Width: `260px` expanded; collapses to `72px` icon-only rail on tablet / focus mode.
  - Surface: Dark Slate (`#0F172A`).
  - Role-Specific Adaptation:
    - University Admins: Multi-department governance, quota controls, role-based access.
    - Teachers / Faculty: Split-screen AI assessment generator, question bank, grading, item-analysis bar charts.
    - Students: Assigned exams, progress, radial progress rings, personal growth line graphs.
- **Top Utility Header**:
  - Height: `64px` fixed sticky height.
  - Surface: `#FFFFFF` with `1px solid #E2E8F0` bottom border.
  - Contents: Current university/course context switcher, breadcrumbs, global search, quick AI generation CTA `[+ Create Assessment]`, role switcher, notifications, user profile menu.
- **Main Bento Workspace**:
  - Fluid width up to `1440px` centered; padding: `24px` desktop (`16px` mobile).
  - Structure: 4-column top KPI stat row followed by an 8/4 or 6/6 asymmetric bento grid for charts, tables, and assessment builders.
    - Primary Analytics Area (8-column): Line / Bar charts.
    - Secondary Panel (4-column): Donut breakdown & recent activity feed.
- **Exam / Focus Mode**:
  - Distraction-free full-screen shell (sidebar hidden) with sticky timer & question palette. Used exclusively during active student assessment attempts.

### 3. Semantic Color Tokens
- **Primary Brand**: `#4F46E5` (`indigo-600`) — Primary buttons (`Create Assessment`), active nav states, focus rings, main AQ icon.
- **Primary Hover / Deep**: `#3730A3` (`indigo-800`) — Button hover/pressed states, gradient endpoints, active tab underlines.
- **Student / Success**: `#10B981` (`emerald-500`) — Student portal badges, passing grades, completed quizzes, logo checkmark accent.
- **Admin / Warning**: `#F59E0B` (`amber-500`) — University Admin governance tags, AI confidence review flags, approaching deadlines.
- **Destructive / Error**: `#EF4444` (`red-500`) — Failing grade thresholds, invalid form inputs, delete/revoke permission actions.
- **App Canvas Background**: `#F8FAFC` (`slate-50`) — Main dashboard page background behind white cards.
- **Card Surface**: `#FFFFFF` (`white`) — Bento cards, modals, dropdowns, data tables, top header bar.
- **Dark Anchor / Text**: `#0F172A` (`slate-900`) — Primary headings, dark sidebar shell, AI prompt hero banners, high-contrast KPIs.
- **Muted Body / Icons**: `#64748B` (`slate-500`) — Secondary descriptions, table headers, axis labels, inactive navigation icons.
- **Subtle Border / Divider**: `#E2E8F0` (`slate-200`) — 1px card outlines, input borders, horizontal table row dividers.

### 4. Typography Scale & Component Geometry
- **Typefaces**: Geometric sans-serif (`Inter` or `Plus Jakarta Sans`) paired with `JetBrains Mono` for quiz codes, timestamps, and tabular analytics.
- **Typography Scale**:
  - **Display / Hero H1**: `30px / 36px` | Weight: `800` | Tracking: `-0.025em` (Landing page hero headlines, welcome banners)
  - **Page Title H2**: `22px / 28px` | Weight: `700` | Tracking: `-0.02em` (Top-level dashboard view titles)
  - **Card / Section H3**: `16px / 24px` | Weight: `600` | Tracking: `-0.01em` (Bento widget headers, modal titles, assessment card names)
  - **Body Default**: `14px / 20px` | Weight: `400` | Tracking: `0em` (Quiz questions, descriptions, form labels, table cells)
  - **Caption / Badge**: `12px / 16px` | Weight: `600` | Tracking: `+0.02em` (Role pills `PRO`, `FACULTY`, chart axis ticks, helper text)
  - **KPI Metric Value**: `28px / 32px` | Weight: `700` | `tabular-nums` (Numeric dashboard counters for vertical alignment across cards)
- **Border Radius & Elevation**:
  - **Cards & Chart Containers**: `12px` (`rounded-xl`) with `1px solid #E2E8F0` border and subtle ambient shadow `0 1px 3px rgba(15, 23, 42, 0.05)`.
  - **Buttons, Inputs & Selects**: `8px` (`rounded-lg`) with `38px–40px` standard touch/click height.
  - **Status Badges & Role Tags**: Full pill radius (`9999px` / `rounded-full`) using 10% opacity tinted backgrounds (e.g., `#EEF2FF` background with `#4F46E5` text).

### 5. Analytics & Data Visualization System
- **Chart Styling Rules**: Minimal `#F1F5F9` dashed gridlines; interactive hover tooltips in Dark Slate (`#0F172A`); semantic color mapping.
- **Vertical & Stacked Bar Charts**: 2.5px grid spacing, rounded top caps (`radius={[4, 4, 0, 0]}`).
  - Teachers: Question-by-question accuracy rate to spot poorly understood topics.
  - University Admins: Assessments created per department or faculty member.
- **Multi-Series Line & Area Graphs**: Smooth monotone curves (2.5px stroke) with subtle 20% vertical gradient fill.
  - Students: Personal score trajectory vs. class average over time.
  - Admins: Monthly active students and AI token/generation usage trends.
- **Donut & Radial Progress Rings**: Hollow center (65% inner radius) displaying primary summary metric in bold Slate.
  - Teachers: Question type breakdown (MCQ, Short Answer, True/False, Coding).
  - Students: Course syllabus mastery and exam completion percentage.
  - Use: Pass/fail ratios, Bloom's Taxonomy question mix, user role distribution.
- **Topic Mastery Heatmaps**: Matrix grid using 4-step Emerald/Indigo intensity scale (`100`, `300`, `500`, `700`).
  - Faculty & Deans: Cohort performance across learning outcomes and Bloom's taxonomy cognitive levels.
- **KPI Sparkline Cards**: 4-column top row combining bold tabular-nums figure, trend pill, and micro line chart (Completion Rate, Avg. Time Spent, Auto-Graded Hours Saved).

### 6. Multi-Role UI Governance Matrix
Shared components adapt dynamically via role permissions while retaining identical structural bones:
- **Students (Emerald Accent `#10B981`)**: Focuses on clean assessment taking, instant AI feedback explanations, radial progress rings, personal growth line graphs.
- **Teachers / Faculty (Indigo Accent `#4F46E5`)**: Centers on split-screen AI Assessment Generator (source document upload on left, live editable quiz preview on right) and item-analysis bar charts.
- **University Admins (Amber Accent `#F59E0B`)**: Emphasizes institutional data tables, department quota controls, role-based access governance, and multi-cohort comparative analytics.

---

## Supabase Schema & RLS Verification Notes
- All 16 tables in `backend/supabase/schema.sql` use Row-Level Security (RLS) and restrictive PostgreSQL role `GRANT`s:
  - `anon` (`SUPABASE_ANON_KEY`) only has `SELECT` on `courses`, `departments`, `programs` (and `INSERT` on `contact_inquiries`).
  - The other 13 tables (`profiles`, `enrollments`, `assessments`, `submissions`, `question_bank`, `notifications`, `teacher_settings`, `course_daily_quotas`, `contact_inquiries` SELECT, `faculty_invitations`, `course_materials`, `export_history`, `audit_logs`) only grant `SELECT` to `authenticated`.
- **Do NOT use `supabase.from(table).select('*', { count: 'exact', head: true })` with `SUPABASE_ANON_KEY` to check whether tables exist.** PostgREST returns HTTP `401` (`42501 permission denied`) with an empty body on `HEAD` requests, which `supabase-js` surfaces as `{ message: '' }`. A missing table returns HTTP `404` (`PGRST205`).
- To verify all 16 Supabase tables accurately, run:
  ```bash
  npm --prefix backend run verify:supabase
  ```

---

## Process & Server Restart Rules (CRITICAL)
- **NEVER run `Get-Process -Name node | Stop-Process`, `taskkill /IM node.exe`, or kill all `node` processes.** The local LLM gateway (`localhost:3001`, FreeLLMAPI) runs on `node.exe`; killing all `node` processes kills your own API connection (`ECONNREFUSED`).
- To restart only the ProGenerator backend (port `5000`) or frontend (port `5173`), stop **only** the PID bound to that specific port:
  ```powershell
  Get-NetTCPConnection -LocalPort 5000 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
  ```
