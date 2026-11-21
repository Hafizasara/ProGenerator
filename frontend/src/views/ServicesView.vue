<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
    <!-- Services Hero -->
    <div class="text-center space-y-4">
      <span class="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">Our Services</span>
      <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Comprehensive Academic Capabilities</h1>
      <p class="max-w-2xl mx-auto text-lg text-slate-600 leading-relaxed">
        Explore the powerful modules built into AutoQuiz Pro to streamline quizzes, grading, and administrative workflows.
      </p>
    </div>

    <!-- Services Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-4">
        <div class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl font-bold">✨</div>
        <h3 class="text-xl font-bold text-slate-900">AI-Powered Quiz Generation</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          Upload lecture PDFs or notes. Gemini AI parses the text and constructs balanced quizzes featuring MCQs, short answers, and coding prompts with complete answer keys.
        </p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-4">
        <div class="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl font-bold">📊</div>
        <h3 class="text-xl font-bold text-slate-900">Smart AI Grading & Review</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          MCQs are instantly auto-graded. Written and coding answers receive AI-generated confidence scores, allowing teachers to review, override, and finalize grades efficiently.
        </p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-4">
        <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl font-bold">🛡️</div>
        <h3 class="text-xl font-bold text-slate-900">Secure Anti-Cheat Monitoring</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          Active proctoring features block clipboard copy-paste operations and log tab switches during assessments to maintain fairness without punitive automation.
        </p>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-4">
        <div class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl font-bold">⚙️</div>
        <h3 class="text-xl font-bold text-slate-900">Administrative Oversight</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          Centralized management for administrators to invite faculty, establish departments, map course rosters, and inspect privacy-compliant aggregate reports.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ServicesView'
}
</script>
