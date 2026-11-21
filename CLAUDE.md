# AutoQuiz Pro — Project Rules for Claude

## CRITICAL: Preserve Existing Code

**NEVER rewrite or replace an entire file when making changes.** Follow these rules strictly:

1. **Surgical edits only**: When asked to change or add something, modify ONLY the specific lines that need changing. Do NOT delete or rewrite the rest of the file.
2. **Read before editing**: Always read the full file content before making any changes. Understand what already exists.
3. **Additive changes**: When asked to "create a new page" or "add a section", ADD the new code without removing or modifying existing working code.
4. **Never remove working features**: If a page has tabs, charts, tables, or other components that work, do NOT remove them when adding new features.
5. **Use Update tool carefully**: When using the Update/Edit tool, include enough surrounding context to target the exact location. Never replace the entire file content.

## Project Structure

- Frontend: `frontend/` — Vue 3 + Vite + Tailwind CSS + Vue Router
- Backend: `backend/` — Node.js 20 + Express 4, REST API under /api/v1
- Database: PostgreSQL on Supabase
- Authentication: Supabase Auth with Google sign-in
- AI: Google Gemini API

## Code Style

- Vue 3 Single File Components (.vue) with `<script setup>` composition API
- Plain JavaScript (no TypeScript)
- Tailwind CSS for styling (no separate CSS files)
- ES modules throughout

## When Creating New Vue Pages

- Create them as proper `.vue` SFC files in `src/views/`
- Register routes in `src/router/index.js`
- Reuse existing layout patterns (navbar, footer) from other pages
- Do NOT create standalone HTML files

## When Modifying Existing Pages

- READ the file first
- Identify the EXACT lines to change
- Make ONLY those changes
- Verify no existing functionality is removed

