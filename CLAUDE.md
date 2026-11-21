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
