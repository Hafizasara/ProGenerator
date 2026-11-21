<template>
  <div class="h-screen bg-slate-50 flex overflow-hidden">
    <!-- Fixed & Immovable Icon Rail Sidebar -->
    <aside class="w-20 h-full bg-slate-900 text-slate-300 flex flex-col items-center py-8 gap-8 border-r border-slate-800 shrink-0 select-none">
      <div class="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">
        AD
      </div>
      <nav class="flex flex-col gap-4">
        <button class="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl hover:bg-amber-500/20 transition-colors" title="Dashboard">🏠</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Teachers">👨‍🏫</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Departments">🏛️</button>
        <button class="w-12 h-12 rounded-xl text-slate-400 flex items-center justify-center text-xl hover:bg-slate-800 hover:text-white transition-colors" title="Logs">📋</button>
      </nav>
      <div class="mt-auto">
        <router-link to="/login" class="w-12 h-12 rounded-xl text-red-400 flex items-center justify-center text-xl hover:bg-red-500/10 transition-colors" title="Logout">🚪</router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content -->
    <main class="flex-1 h-full overflow-y-auto p-8 space-y-8">
      <header class="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div>
          <h1 class="text-2xl font-extrabold text-slate-900">Admin Dashboard</h1>
          <p class="text-sm text-slate-500">Manage departments, teacher invitations, and privacy-safe aggregate statistics</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-200">Privacy Restricted</span>
          <div class="w-10 h-10 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold">AD</div>
        </div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Teachers</div>
          <div class="text-3xl font-extrabold text-amber-600 font-mono">18</div>
          <p class="text-xs text-slate-500">Invited and verified faculty</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Departments</div>
          <div class="text-3xl font-extrabold text-slate-900 font-mono">6</div>
          <p class="text-xs text-slate-500">Engineering & Applied Sciences</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
          <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider">System Aggregate Status</div>
          <div class="text-3xl font-extrabold text-teal-600 font-mono">Normal</div>
          <p class="text-xs text-slate-500">No student mark visibility (Privacy policy)</p>
        </div>
      </div>

      <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold text-slate-900">Invite New Teacher</h3>
          <span class="text-xs text-slate-500">Email invitation system</span>
        </div>
        <div class="flex gap-4">
          <input type="email" placeholder="teacher.email@ptut.edu.pk" class="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm outline-none focus:border-amber-500" />
          <button class="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-sm">
            Send Invite
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'ADashboard'
}
</script>
