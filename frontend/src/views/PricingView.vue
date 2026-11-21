<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
    <!-- Pricing Hero -->
    <div class="text-center space-y-4">
      <span class="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">Pricing & Access</span>
      <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Institutional Access Model</h1>
      <p class="max-w-2xl mx-auto text-lg text-slate-600 leading-relaxed">
        AutoQuiz Pro is built exclusively for the Punjab Tianjin University of Technology as an internal academic platform.
      </p>
    </div>

    <!-- Pricing Card -->
    <div class="max-w-xl mx-auto bg-white border-2 border-indigo-600 rounded-3xl p-8 sm:p-10 shadow-lg space-y-8 relative overflow-hidden">
      <div class="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
        Internal Utility
      </div>
      <div class="space-y-3">
        <h3 class="text-2xl font-bold text-slate-900">PTUT Campus License</h3>
        <p class="text-slate-600 text-sm">Full access for all verified PTUT faculty, staff, and enrolled students.</p>
        <div class="text-4xl font-extrabold text-slate-900 font-mono">Free <span class="text-base font-normal text-slate-500">/ institutional</span></div>
      </div>
      <ul class="space-y-3 text-sm text-slate-700 border-t border-b border-slate-100 py-6">
        <li class="flex items-center gap-3">✓ Unlimited Student Quiz Attempts</li>
        <li class="flex items-center gap-3">✓ AI Quiz Generation (3/day per course quota)</li>
        <li class="flex items-center gap-3">✓ Secure Google OAuth (.ptut sign-in)</li>
        <li class="flex items-center gap-3">✓ Anti-cheat tab & clipboard logging</li>
        <li class="flex items-center gap-3">✓ Dedicated IT & Admin Support</li>
      </ul>
      <router-link to="/contact" class="block w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-center font-bold rounded-xl shadow-md transition-colors">
        Request Account Provisioning
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PricingView'
}
</script>
