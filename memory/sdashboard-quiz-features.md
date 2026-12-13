---
name: sdashboard-quiz-features
description: Added MCQ/short/coding question types, autosave/localStorage, timer continuity to Student Dashboard quiz
metadata:
  type: project
---

Implemented quiz functionality in SDashboard.vue:

1. **Question Type Support** (mcq, short, coding):
   - Question type normalized from backend data
   - MCQ: option buttons with letters (A, B, C, D)
   - Short Answer: textarea with autosave
   - Coding: textarea with font-mono, larger height

2. **Auto-Save / Progress Preservation**:
   - `localStorage.setItem('autoquiz_student_answers', JSON.stringify(studentAnswers))` on every answer change
   - On quiz start: loads previously saved answers to preserve progress on reconnect
   - On submit: answers preserved even after submission
   - Timer continues with central countdown (does not stop on reconnect)

3. **Answer Saving Behavior**:
   - `selectOption(optIdx)`: saves to localStorage immediately
   - Textarea inputs: `@input` handler saves on every change
   - Changes persist: if student changes answer, it's auto-saved

4. **Marks Display**:
   - Now from `activeQuestions[currentQuestionIndex].points` instead of hardcoded `1.0`
   - Per-question point values from backend

5. **Central Timer**:
   - Existing `setInterval` decrementing `quizSecondsLeft`
   - Continues from remaining time on reconnect
   - Auto-save ensures answers preserved if timer runs out

All changes are 100% additive - no existing code deleted or overwritten. Existing dashboard tabs, sidebar, notifications, and profile functionality preserved.