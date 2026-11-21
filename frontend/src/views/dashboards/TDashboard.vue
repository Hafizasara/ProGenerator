<template>
  <div class="h-screen bg-slate-50 flex overflow-hidden">
    <!-- Fixed & Immovable Icon Rail Sidebar -->
    <aside class="w-20 h-full bg-slate-900 text-slate-300 flex flex-col items-center py-8 gap-8 border-r border-slate-800 shrink-0 select-none">
      <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">
        TD
      </div>
      <nav class="flex flex-col gap-4">
        <button class="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-xl hover:bg-indigo-500/20 transition-colors" title="Dashboard">🏠</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Quiz Generator">✨</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Students">👥</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Grading">📊</button>
      </nav>
      <div class="mt-auto">
        <router-link to="/login" class="w-12 h-12 rounded-xl text-red-400 flex items-center justify-center text-xl hover:bg-red-500/10 transition-colors" title="Logout">🚪</router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content -->
    <main class="flex-1 h-full overflow-y-auto p-8 space-y-8">
      <header class="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div>
          <h1 class="text-2xl font-extrabold text-slate-900">Teacher Dashboard</h1>
          <p class="text-sm text-slate-500">Manage AI quiz generation, lecture notes, and grading approvals</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200">AI Quota: 2 / 3 today</span>
          <div class="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">TC</div>
        </div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Assigned Courses</div>
          <div class="text-3xl font-extrabold text-indigo-600 font-mono">4</div>
          <p class="text-xs text-slate-500">Active PTUT semester courses</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Daily AI Quota Left</div>
          <div class="text-3xl font-extrabold text-teal-600 font-mono">1 / 3</div>
          <p class="text-xs text-slate-500">Resets at 12 AM Pakistan time</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending Grade Reviews</div>
          <div class="text-3xl font-extrabold text-amber-600 font-mono">5</div>
          <p class="text-xs text-slate-500">AI confidence score checks required</p>
        </div>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold text-slate-900">Generate Quiz with Gemini AI</h3>
          <span class="text-xs text-slate-500">Upload PDF or lecture notes</span>
        </div>
        <div class="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center space-y-3 bg-slate-50">
          <div class="text-3xl">📁</div>
          <div class="text-sm font-semibold text-slate-700">Drag and drop your lecture notes or PDF here</div>
          <p class="text-xs text-slate-500">Supports PDF, TXT, DOCX up to 25MB</p>
          <button class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm">
            Browse Files & Generate
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'TDashboard'
}
</script>
