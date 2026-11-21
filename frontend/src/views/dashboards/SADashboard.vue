<template>
  <div class="h-screen bg-slate-900 text-slate-100 flex overflow-hidden">
    <!-- Fixed & Immovable Icon Rail Sidebar -->
    <aside class="w-20 h-full bg-slate-950 text-slate-400 flex flex-col items-center py-8 gap-8 border-r border-slate-800 shrink-0 select-none">
      <div class="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">
        SA
      </div>
      <nav class="flex flex-col gap-4">
        <button class="w-12 h-12 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center text-xl hover:bg-red-500/20 transition-colors" title="System Monitor">⚡</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Global Config">🛠️</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Database">🗄️</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Security Logs">🔒</button>
      </nav>
      <div class="mt-auto">
        <router-link to="/login" class="w-12 h-12 rounded-xl text-red-400 flex items-center justify-center text-xl hover:bg-red-500/10 transition-colors" title="Logout">🚪</router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content -->
    <main class="flex-1 h-full overflow-y-auto p-8 space-y-8">
      <header class="flex items-center justify-between bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-md">
        <div>
          <h1 class="text-2xl font-extrabold text-white">Superadmin Master Control</h1>
          <p class="text-sm text-slate-400">Full system oversight, environment configuration, and database health</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 bg-red-500/10 text-red-400 text-xs font-semibold rounded-full border border-red-500/20">Root Access</span>
          <div class="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">SA</div>
        </div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Database Status</div>
          <div class="text-3xl font-extrabold text-emerald-400 font-mono">Connected</div>
          <p class="text-xs text-slate-500">Supabase PostgreSQL Pool active</p>
        </div>
        <div class="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Gemini API Integration</div>
          <div class="text-3xl font-extrabold text-indigo-400 font-mono">Online</div>
          <p class="text-xs text-slate-500">API keys verified & responding</p>
        </div>
        <div class="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Sessions</div>
          <div class="text-3xl font-extrabold text-amber-400 font-mono">42</div>
          <p class="text-xs text-slate-500">Students and teachers online</p>
        </div>
      </div>

      <div class="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 class="text-lg font-bold text-white">Environment & Configuration</h3>
        <div class="space-y-2 font-mono text-xs text-slate-300 bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div>SUPABASE_URL = https://jijcbkukorexiiklrdqx.supabase.co</div>
          <div>NODE_ENV = development</div>
          <div>SERVER_PORT = 5000</div>
          <div>AI_QUOTA_RESET_TIME = 00:00 PKT</div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'SADashboard'
}
</script>
