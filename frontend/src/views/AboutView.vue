<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
    <!-- About Hero Section -->
    <div class="text-center space-y-4">
      <span class="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">About Us</span>
      <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Modernizing PTUT Academic Assessments</h1>
      <p class="max-w-2xl mx-auto text-lg text-slate-600 leading-relaxed">
        AutoQuiz Pro is built specifically for the Punjab Tianjin University of Technology to bridge faculty workload and student evaluation through secure, intelligent automation.
      </p>
    </div>

    <!-- Mission & Vision -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-4">
        <div class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl font-bold">🎯</div>
        <h3 class="text-xl font-bold text-slate-900">Our Core Mission</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          To eliminate the administrative burden of test creation and grading for PTUT faculty members while upholding absolute academic rigor and anti-cheat compliance.
        </p>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-4">
        <div class="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl font-bold">💡</div>
        <h3 class="text-xl font-bold text-slate-900">Privacy & Transparency</h3>
        <p class="text-slate-600 text-sm leading-relaxed">
          We adhere to strict privacy boundaries: administrators oversee system health and aggregates, leaving grade evaluations and overrides exclusively in the hands of teachers.
        </p>
      </div>
    </div>

    <!-- University Context Section -->
    <div class="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm space-y-6">
      <h2 class="text-2xl font-bold text-slate-900">Engineered for Academic Excellence</h2>
      <p class="text-slate-600 leading-relaxed">
         Punjab Tianjin University of Technology (PTUT) fosters technical and vocational mastery. AutoQuiz Pro supports this mission by enabling complex question formats including multiple-choice questions, descriptive written answers, and practical coding challenges parsed directly from lecture materials.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
        <div>
          <div class="font-mono text-2xl font-bold text-indigo-600 mb-1">Secure</div>
          <p class="text-xs text-slate-500">Google OAuth with .ptut domain validation</p>
        </div>
        <div>
          <div class="font-mono text-2xl font-bold text-indigo-600 mb-1">Controlled</div>
          <p class="text-xs text-slate-500">Daily AI generation limits per teacher & course</p>
        </div>
        <div>
          <div class="font-mono text-2xl font-bold text-indigo-600 mb-1">Transparent</div>
          <p class="text-xs text-slate-500">Tab-switch logging and auto-autosave resilience</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>
