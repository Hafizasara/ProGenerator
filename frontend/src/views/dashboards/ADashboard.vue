<template>
  <div class="h-screen bg-slate-50 flex overflow-hidden font-inter">
    <!-- Fixed & Immovable 260px Sidebar (#0F172A) -->
    <aside class="w-[260px] h-full bg-[#0F172A] text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none">
      <div class="p-5 border-b border-slate-800 flex items-center gap-3">
        <AQBrandMark variant="dark" size="md" />
        <div class="overflow-hidden">
          <div class="flex items-center gap-1.5">
            <span class="text-base font-extrabold text-white tracking-tight">AutoQuiz</span>
            <span class="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Admin</span>
          </div>
          <span class="text-xs text-slate-400 font-medium truncate block">University Portal</span>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <button
          @click="activeTab = 'dashboard'"
          :class="activeTab === 'dashboard' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 13h4v8H3v-8zm7-6h4v14h-4V7zm7-4h4v18h-4V3z" />
          </svg>
          <span class="truncate">Overview & Analytics</span>
        </button>

        <button
          @click="activeTab = 'departments'"
          :class="activeTab === 'departments' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M4 18h16M6 18V9m4 9V9m4 9V9m4 9V9M3 9l9-5 9 5" />
          </svg>
          <span class="truncate">Departments</span>
        </button>

        <button
          @click="activeTab = 'programs'"
          :class="activeTab === 'programs' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
          </svg>
          <span class="truncate">Programs</span>
        </button>

        <button
          @click="activeTab = 'courses'"
          :class="activeTab === 'courses' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5V5a2 2 0 012-2h14v14H6.5a2.5 2.5 0 00-2.5 2.5z" />
          </svg>
          <span class="truncate">Courses</span>
        </button>

        <button
          @click="activeTab = 'teachers'"
          :class="activeTab === 'teachers' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 21a8 8 0 0116 0" />
          </svg>
          <span class="truncate">Faculty & Teachers</span>
        </button>

        <button
          @click="activeTab = 'students'"
          :class="activeTab === 'students' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H2v-2a4 4 0 014-4h6a4 4 0 014 4v2M12 11a4 4 0 100-8 4 4 0 000 8zm6-2a3 3 0 100-6 3 3 0 000 6z" />
          </svg>
          <span class="truncate">Students</span>
        </button>

        <button
          @click="activeTab = 'assessments'"
          :class="activeTab === 'assessments' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <span class="truncate">Assessments</span>
        </button>

        <button
          @click="activeTab = 'reports'"
          :class="activeTab === 'reports' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span class="truncate">Academic Reports</span>
        </button>

        <button
          @click="activeTab = 'ai-usage'"
          :class="activeTab === 'ai-usage' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span class="truncate">AI Usage & Quotas</span>
        </button>

        <button
          @click="activeTab = 'subscription'"
          :class="activeTab === 'subscription' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          <span class="truncate">Subscription</span>
        </button>

        <button
          @click="activeTab = 'settings'"
          :class="activeTab === 'settings' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span class="truncate">Settings</span>
        </button>
      </nav>

      <!-- Sidebar Footer (Profile Info & Logout) -->
      <div class="p-4 border-t border-slate-800 space-y-2.5 shrink-0">
        <div class="flex items-center gap-3 px-2 py-1.5">
          <div class="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
            AD
          </div>
          <div class="overflow-hidden">
            <div class="text-sm font-semibold text-white truncate">Administrator</div>
            <div class="text-xs text-slate-400 truncate">PTUT Academic Affairs</div>
          </div>
        </div>
        <router-link to="/login" class="flex items-center justify-center gap-2 w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-semibold rounded-lg text-xs transition-colors">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
          </svg>
          <span>Sign Out</span>
        </router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content -->
    <main class="flex-1 h-full overflow-y-auto">
      <!-- 64px Fixed Sticky Top Header (#FFFFFF surface, 1px solid #E2E8F0) -->
      <header class="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
        <div class="flex items-center gap-3">
          <div class="flex items-center text-xs text-slate-500 gap-1.5">
            <span>University Admin</span>
            <span>/</span>
            <span class="font-semibold text-slate-900">{{ activeTabMeta.title }}</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-200/60">
            Privacy Policy Active: Aggregate Only
          </span>
          <div class="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs">
            AD
          </div>
        </div>
      </header>

      <!-- Main Bento Canvas (Max Width 1440px, Gutter 24px) -->
      <div class="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
        <div>
          <h2 class="text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">{{ activeTabMeta.title }}</h2>
          <p class="text-[14px] leading-[20px] text-slate-500">{{ activeTabMeta.subtitle }}</p>
        </div>

        <!-- TAB: OVERVIEW & ANALYTICS -->
        <div v-if="activeTab === 'dashboard'" class="space-y-6">
          <!-- 6-Card Top Summary Row (with sparkline charts) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <KpiSparkCard
              label="Total Departments"
              :value="summaryMetrics.totalDepartments"
              subtext="Registered in university"
              trend="Active"
              trendType="up"
              color="#4F46E5"
              :sparkline="[4, 5, 5, 6, 6, Number(summaryMetrics.totalDepartments) || 6]"
            />
            <KpiSparkCard
              label="Total Programs"
              :value="summaryMetrics.totalPrograms"
              subtext="Academic programs offered"
              trend="BS & MS"
              trendType="up"
              color="#6366F1"
              :sparkline="[5, 6, 6, 7, 8, Number(summaryMetrics.totalPrograms) || 8]"
            />
            <KpiSparkCard
              label="Total Courses"
              :value="summaryMetrics.totalCourses"
              subtext="Courses across university"
              trend="Fall 2026"
              trendType="up"
              color="#0EA5E9"
              :sparkline="[12, 16, 20, 24, 28, Number(summaryMetrics.totalCourses) || 4]"
            />
            <KpiSparkCard
              label="Total Teachers"
              :value="summaryMetrics.totalTeachers"
              subtext="Registered & assigned"
              trend="Verified"
              trendType="up"
              color="#F59E0B"
              :sparkline="[10, 12, 14, 15, 17, Number(summaryMetrics.totalTeachers) || 18]"
            />
            <KpiSparkCard
              label="Total Students"
              :value="summaryMetrics.totalStudents"
              subtext="Enrolled students"
              trend="Enrolled"
              trendType="up"
              color="#10B981"
              :sparkline="[650, 820, 960, 1100, 1180, Number(summaryMetrics.totalStudents) || 1240]"
            />
            <KpiSparkCard
              label="Active Assessments"
              :value="summaryMetrics.activeAssessments"
              subtext="Published across depts"
              trend="Live"
              trendType="up"
              color="#10B981"
              :sparkline="[14, 22, 28, 35, 42, Number(summaryMetrics.activeAssessments) || 24]"
            />
          </div>

          <!-- Quick Actions Toolbar -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3.5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Quick Actions</h3>
                <p class="text-xs text-slate-500">Instant administrative controls for departments, programs, courses, users, and AI subscription</p>
              </div>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/60 self-start sm:self-auto">
                Admin Governance
              </span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <button
                type="button"
                @click="openQuickModal('dept')"
                class="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-indigo-50 hover:border-indigo-200 transition-all text-left"
              >
                <span class="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M4 18h16M6 18V9m4 9V9m4 9V9m4 9V9M3 9l9-5 9 5" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Add Dept</div>
                  <div class="text-[11px] text-slate-500 truncate">Register unit</div>
                </div>
              </button>

              <button
                type="button"
                @click="openQuickModal('program')"
                class="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-indigo-50 hover:border-indigo-200 transition-all text-left"
              >
                <span class="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Add Program</div>
                  <div class="text-[11px] text-slate-500 truncate">BS / MS degree</div>
                </div>
              </button>

              <button
                type="button"
                @click="openQuickModal('course')"
                class="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-sky-50 hover:border-sky-200 transition-all text-left"
              >
                <span class="w-9 h-9 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5V5a2 2 0 012-2h14v14H6.5a2.5 2.5 0 00-2.5 2.5z" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Add Course</div>
                  <div class="text-[11px] text-slate-500 truncate">Fall 2026 catalog</div>
                </div>
              </button>

              <button
                type="button"
                @click="openQuickModal('invite')"
                class="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-amber-50 hover:border-amber-200 transition-all text-left"
              >
                <span class="w-9 h-9 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Invite Teachers</div>
                  <div class="text-[11px] text-slate-500 truncate">Faculty access</div>
                </div>
              </button>

              <button
                type="button"
                @click="openQuickModal('students')"
                class="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-left"
              >
                <span class="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-[#10B981] group-hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H2v-2a4 4 0 014-4h6a4 4 0 014 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">View Students</div>
                  <div class="text-[11px] text-slate-500 truncate">{{ summaryMetrics.totalStudents }} enrolled</div>
                </div>
              </button>

              <button
                type="button"
                @click="openQuickModal('subscription')"
                class="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-slate-100 hover:border-slate-300 transition-all text-left"
              >
                <span class="w-9 h-9 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 group-hover:bg-[#0F172A] group-hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Manage Subscriptions</div>
                  <div class="text-[11px] text-slate-500 truncate">{{ subscriptionPlan.name }}</div>
                </div>
              </button>
            </div>
          </div>

          <!-- 8/4 Asymmetric Bento Grid: Bar/Line Charts (8-Col) + Donut & Heatmap (4-Col) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- 8-Column Primary Analytics Area -->
            <div class="lg:col-span-8 space-y-6">
              <!-- Graph 1: Assessments Created per Department (Vertical Bar Chart) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Assessments Created per Department</h3>
                    <p class="text-xs text-slate-500">Volume distribution across academic disciplines (Top-rounded 4px bars)</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/60">
                    Dept Volume
                  </span>
                </div>
                <BarChart
                  :items="departmentAssessments"
                  primaryColor="#F59E0B"
                  secondaryColor="#FBBF24"
                  valueSuffix=" quizzes"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="text-slate-500">2.5px grid spacing with #F1F5F9 minimal dashed lines</span>
                  <span class="font-mono font-bold text-amber-700">Total: 142 assessments</span>
                </div>
              </div>

              <!-- Graph 2: Monthly Active Students & AI Usage Adoption Trends (Line & Area Graph) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Monthly Active Students & AI Adoption Curve</h3>
                    <p class="text-xs text-slate-500">Smooth monotone curve (2.5px stroke) with subtle 20% vertical gradient fill</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Adoption Trends
                  </span>
                </div>
                <LineAreaChart
                  :items="monthlyActiveStudents"
                  lineColor="#10B981"
                  valueSuffix=" active"
                  :max="1400"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="text-slate-500">1,240 of 1,350 total enrolled students active this month</span>
                  <span class="font-mono font-bold text-emerald-700">91.8% Engagement</span>
                </div>
              </div>
            </div>

            <!-- 4-Column Secondary Panel (Donut Breakdown & Dept Quota) -->
            <div class="lg:col-span-4 space-y-6">
              <!-- Graph 3: User Role Distribution (Donut & Circle Diagram) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">User Role Mix</h3>
                    <p class="text-xs text-slate-500">65% hollow center radial ring</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/60">
                    Role Split
                  </span>
                </div>
                <DonutProgressRing
                  :segments="roleDistributionSegments"
                  centerValue="82%"
                  centerLabel="Students"
                />
              </div>

              <!-- Graph 4: Department Quota & Health Matrix (Heatmap) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Department Quota Health</h3>
                    <p class="text-xs text-slate-500">AI token utilization intensity</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                    Quota Scale
                  </span>
                </div>
                <TopicHeatmap
                  :matrix="departmentHealthMatrix"
                  :levels="['Tokens', 'Quizzes', 'Faculty', 'Audits']"
                  accent="indigo"
                />
              </div>
            </div>
          </div>

          <!-- University Academic Overview by Graphs -->
          <div class="space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 class="text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#0F172A]">University Academic Overview</h3>
                <p class="text-xs text-slate-500">Department activity, student enrollment, faculty strength, semester courses, and assessment lifecycle</p>
              </div>
              <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/60 self-start sm:self-auto">
                Fall 2026 Academic Graphs
              </span>
            </div>

            <!-- Row 1: Department Overview + Student Enrollment -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- Department Overview -->
              <div class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Department Overview</h4>
                    <p class="text-xs text-slate-500">Departments with student count, teacher count, courses, and activity rate</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">Activity %</span>
                </div>
                <BarChart
                  :items="departmentOverviewBars"
                  primaryColor="#4F46E5"
                  secondaryColor="#818CF8"
                  valueSuffix="% active"
                />
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-100">
                  <div v-for="dept in departmentDetails" :key="dept.code" class="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                    <div class="text-xs font-bold text-slate-900 truncate">{{ dept.name }}</div>
                    <div class="text-[11px] text-slate-500 font-mono mt-1">
                      {{ dept.students }} Std • {{ dept.teachers }} Tchr
                    </div>
                    <div class="text-[11px] text-indigo-600 font-semibold">
                      {{ dept.courses }} Courses • {{ dept.activity }}%
                    </div>
                  </div>
                </div>
              </div>

              <!-- Student Enrollment -->
              <div class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Student Enrollment</h4>
                    <p class="text-xs text-slate-500">Total students enrolled across departments & programs</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                    {{ summaryMetrics.totalStudents }} Total
                  </span>
                </div>
                <BarChart
                  :items="studentEnrollmentBars"
                  primaryColor="#10B981"
                  secondaryColor="#34D399"
                  valueSuffix=" students"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span>Across {{ summaryMetrics.totalPrograms }} academic programs</span>
                  <span class="font-mono font-bold text-emerald-700">BS & MS Cohorts</span>
                </div>
              </div>
            </div>

            <!-- Row 2: Faculty Overview + Course Activity + Assessment Activity -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- Faculty Overview -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Faculty Overview</h4>
                    <p class="text-xs text-slate-500">Total teachers & active faculty members</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                    {{ summaryMetrics.totalTeachers }} Teachers
                  </span>
                </div>
                <DonutProgressRing
                  :segments="facultyOverviewSegments"
                  :centerValue="summaryMetrics.totalTeachers"
                  centerLabel="Teachers"
                  valueSuffix=""
                />
              </div>

              <!-- Course Activity -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Course Activity</h4>
                    <p class="text-xs text-slate-500">Courses currently active in Fall 2026</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700">
                    {{ summaryMetrics.totalCourses }} Active
                  </span>
                </div>
                <BarChart
                  :items="courseActivityBars"
                  primaryColor="#0EA5E9"
                  secondaryColor="#38BDF8"
                  valueSuffix=" courses"
                />
              </div>

              <!-- Assessment Activity -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Assessment Activity</h4>
                    <p class="text-xs text-slate-500">Created, published & completed institution-wide</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">Lifecycle</span>
                </div>
                <BarChart
                  :items="assessmentActivityBars"
                  primaryColor="#4F46E5"
                  secondaryColor="#10B981"
                  valueSuffix=""
                />
              </div>
            </div>
          </div>

          <!-- University Performance Section -->
          <div class="space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 class="text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#0F172A]">University Performance Analytics</h3>
                <p class="text-xs text-slate-500">Department-wise averages, university score trends, assessment completion, pass/fail distribution, and course comparison</p>
              </div>
              <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60 self-start sm:self-auto">
                Institutional Performance
              </span>
            </div>

            <!-- Row 1: Dept Wise Performance (6-Col) + Student Performance Trend (6-Col) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- Dept Wise Performance -->
              <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Department-Wise Performance</h4>
                    <p class="text-xs text-slate-500">Compare average assessment scores across departments</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">Avg Score %</span>
                </div>
                <BarChart
                  :items="deptWisePerformanceBars"
                  primaryColor="#4F46E5"
                  secondaryColor="#6366F1"
                  valueSuffix="%"
                />
              </div>

              <!-- Student Performance Trend -->
              <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Student Performance Trend</h4>
                    <p class="text-xs text-slate-500">University-wide average score trajectory over time</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">Score Trend</span>
                </div>
                <LineAreaChart
                  :items="studentPerformanceTrend"
                  lineColor="#10B981"
                  valueSuffix="%"
                  :max="100"
                />
              </div>
            </div>

            <!-- Row 2: Assessment Completion (4-Col) + Pass/Fail Distribution (4-Col) + Course Performance (4-Col) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- Assessment Completion -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Assessment Completion</h4>
                    <p class="text-xs text-slate-500">% of assigned assessments completed by students</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                    {{ assessmentCompletionRate }}%
                  </span>
                </div>
                <DonutProgressRing
                  :segments="assessmentCompletionSegments"
                  :centerValue="assessmentCompletionRate + '%'"
                  centerLabel="Completed"
                />
              </div>

              <!-- Pass / Fail Distribution -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Pass / Fail Distribution</h4>
                    <p class="text-xs text-slate-500">Overview of student results where grading data exists</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                    {{ hasRealGradingData ? 'Live Graded' : 'Baseline' }}
                  </span>
                </div>
                <DonutProgressRing
                  :segments="passFailSegments"
                  :centerValue="(passFailSegments[0]?.value || 0) + '%'"
                  centerLabel="Pass Rate"
                />
              </div>

              <!-- Course Performance -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Course Performance</h4>
                    <p class="text-xs text-slate-500">Comparison of average marks across courses</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">Avg Marks %</span>
                </div>
                <BarChart
                  :items="coursePerformanceBars"
                  primaryColor="#F59E0B"
                  secondaryColor="#FBBF24"
                  valueSuffix="%"
                />
              </div>
            </div>
          </div>

          <!-- Institutional AI Usage Section -->
          <div class="space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 class="text-[18px] leading-[24px] font-bold tracking-[-0.01em] text-[#0F172A]">Institutional AI Usage</h3>
                <p class="text-xs text-slate-500">Monthly & semester AI assessments, department/teacher usage, generation trends, and university allocation remaining</p>
              </div>
              <div class="flex items-center gap-2">
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                  This Month: {{ aiUsageSummary.thisMonth }} • Semester: {{ aiUsageSummary.thisSemester }}
                </span>
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                  {{ aiUsageSummary.remainingAllocation }} Remaining
                </span>
              </div>
            </div>

            <!-- Row 1: AI Usage by Dept (6-Col) + AI Usage by Teacher Overview (6-Col) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- AI Generation Usage by Dept -->
              <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">AI Generation Usage by Department</h4>
                    <p class="text-xs text-slate-500">Gemini assessments generated across university departments</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">By Dept</span>
                </div>
                <BarChart
                  :items="aiUsageByDeptBars"
                  primaryColor="#4F46E5"
                  secondaryColor="#818CF8"
                  valueSuffix=" AI runs"
                />
              </div>

              <!-- AI Generation Usage by Teacher Overview -->
              <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">AI Generation Usage by Teacher</h4>
                    <p class="text-xs text-slate-500">Faculty AI assessment generation overview</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">By Faculty</span>
                </div>
                <BarChart
                  :items="aiUsageByTeacherBars"
                  primaryColor="#F59E0B"
                  secondaryColor="#FBBF24"
                  valueSuffix=" quizzes"
                />
              </div>
            </div>

            <!-- Row 2: Daily/Weekly/Monthly Trend (8-Col) + Platform Allocation Remaining (4-Col) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- Daily / Weekly / Monthly Generation Trend -->
              <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">AI Generation Trend ({{ aiTrendGranularity }})</h4>
                    <p class="text-xs text-slate-500">Daily, weekly, and monthly Gemini generation volume</p>
                  </div>
                  <div class="inline-flex bg-slate-100 p-1 rounded-lg text-xs font-semibold self-start sm:self-auto">
                    <button
                      v-for="mode in ['Daily', 'Weekly', 'Monthly']"
                      :key="mode"
                      type="button"
                      @click="aiTrendGranularity = mode"
                      :class="aiTrendGranularity === mode ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'"
                      class="px-3 py-1 rounded-md transition-all"
                    >
                      {{ mode }}
                    </button>
                  </div>
                </div>
                <LineAreaChart
                  :items="activeAiTrendSeries"
                  lineColor="#4F46E5"
                  valueSuffix=" runs"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span>Total AI Assessments: <strong class="text-slate-900">{{ aiUsageSummary.thisMonth }}</strong> this month • <strong class="text-slate-900">{{ aiUsageSummary.thisSemester }}</strong> this semester</span>
                  <span class="font-mono font-bold text-indigo-700">Gemini 4 / 3.5 Routing</span>
                </div>
              </div>

              <!-- Usage Remaining under University Subscription / Platform Allocation -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Platform Allocation</h4>
                    <p class="text-xs text-slate-500">Remaining under PTUT subscription</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                    {{ aiAllocationRemainingPct }}% Left
                  </span>
                </div>
                <DonutProgressRing
                  :segments="aiAllocationSegments"
                  :centerValue="aiUsageSummary.remainingAllocation"
                  centerLabel="Remaining"
                  valueSuffix=""
                />
                <div class="text-xs text-slate-500 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span>Semester Quota: {{ aiUsageSummary.totalAllocation }} runs</span>
                  <span class="font-mono font-semibold text-slate-700">3 / course / day</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: DEPARTMENTS -->
        <div v-if="activeTab === 'departments'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">University Departments</h3>
                <p class="text-xs text-slate-500">Create, edit, assign HODs, and manage status safely (deactivation preserves courses, faculty, students, and assessment records)</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <input
                  v-model="deptSearchQuery"
                  type="text"
                  placeholder="Search by name, code, or HOD..."
                  class="h-[38px] w-full sm:w-56 px-3.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-indigo-500 bg-white"
                />
                <select v-model="deptStatusFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500">
                  <option value="ALL">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <button
                  type="button"
                  @click="openQuickModal('dept')"
                  class="h-[38px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  + Add Department
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div v-for="dept in (filteredDepartments || departmentDetails)" :key="dept.code" class="border border-slate-200 rounded-xl p-5 bg-slate-50/60 space-y-3.5 hover:border-indigo-200 transition-colors flex flex-col justify-between">
                <div class="space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700">{{ dept.code }}</span>
                    <span
                      :class="(dept.status || 'Active') === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200/70' : 'bg-slate-200 text-slate-600 border-slate-300'"
                      class="px-2.5 py-0.5 rounded-full text-xs font-semibold border"
                    >
                      {{ dept.status || 'Active' }}
                    </span>
                  </div>

                  <div>
                    <div class="font-bold text-slate-900 text-base">{{ dept.name }}</div>
                    <div class="text-xs text-slate-500 mt-0.5">
                      HOD: <span class="font-semibold text-slate-700">{{ dept.hod || 'Not Assigned' }}</span>
                    </div>
                  </div>

                  <div class="grid grid-cols-4 gap-2 pt-3 border-t border-slate-200/70 text-center">
                    <div>
                      <div class="text-xs font-bold text-slate-900">{{ dept.programs ?? 0 }}</div>
                      <div class="text-[11px] text-slate-500">Programs</div>
                    </div>
                    <div>
                      <div class="text-xs font-bold text-slate-900">{{ dept.courses ?? 0 }}</div>
                      <div class="text-[11px] text-slate-500">Courses</div>
                    </div>
                    <div>
                      <div class="text-xs font-bold text-slate-900">{{ dept.teachers ?? 0 }}</div>
                      <div class="text-[11px] text-slate-500">Teachers</div>
                    </div>
                    <div>
                      <div class="text-xs font-bold text-slate-900">{{ dept.students ?? 0 }}</div>
                      <div class="text-[11px] text-slate-500">Students</div>
                    </div>
                  </div>
                </div>

                <!-- Department Actions -->
                <div class="pt-3 border-t border-slate-200/70 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    @click="openDeptModal(dept, 'overview')"
                    class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-700 text-[11px] font-semibold text-slate-700 transition-colors"
                  >
                    View Dept
                  </button>
                  <button
                    type="button"
                    @click="openDeptModal(dept, 'edit')"
                    class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-amber-300 hover:text-amber-700 text-[11px] font-semibold text-slate-700 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    @click="openAssignHodModal(dept)"
                    class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-700 text-[11px] font-semibold text-slate-700 transition-colors"
                  >
                    Assign HOD
                  </button>
                  <button
                    type="button"
                    @click="openDeptModal(dept, 'programs')"
                    class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-sky-300 hover:text-sky-700 text-[11px] font-semibold text-slate-700 transition-colors"
                  >
                    Manage Programs
                  </button>
                  <button
                    type="button"
                    @click="toggleDepartmentStatus(dept)"
                    :class="(dept.status || 'Active') === 'Active' ? 'hover:border-red-300 hover:text-red-700 text-slate-600' : 'hover:border-emerald-300 hover:text-emerald-700 text-emerald-700'"
                    class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold transition-colors ml-auto"
                    title="Deactivating preserves courses, faculty, students, and assessment records"
                  >
                    {{ (dept.status || 'Active') === 'Active' ? 'Deactivate' : 'Activate' }}
                  </button>
                </div>
              </div>
            </div>
            <div v-if="(filteredDepartments || departmentDetails || []).length === 0" class="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl">
              No departments match your search or status filter.
            </div>
          </div>
        </div>

        <!-- TAB: PROGRAMS -->
        <div v-if="activeTab === 'programs'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Degree Programs & Academic Structures</h3>
                <p class="text-xs text-slate-500">Manage undergraduate (BS), graduate (MS), and doctoral (PhD) degree tracks, coordinators, and courses</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <input
                  v-model="programSearchQuery"
                  type="text"
                  placeholder="Search by name, code, or coordinator..."
                  class="h-[38px] w-full sm:w-56 px-3.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-indigo-500 bg-white"
                />
                <select v-model="programFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500">
                  <option value="ALL">All Levels</option>
                  <option value="BS">BS Programs</option>
                  <option value="MS">MS Programs</option>
                  <option value="PhD">PhD Programs</option>
                </select>
                <button
                  type="button"
                  @click="openQuickModal('program')"
                  class="h-[38px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  + Add Program
                </button>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-3">Code</th>
                    <th class="py-3 px-3">Program Name</th>
                    <th class="py-3 px-3">Department</th>
                    <th class="py-3 px-3">Degree Type</th>
                    <th class="py-3 px-3">Duration</th>
                    <th class="py-3 px-3">Coordinator</th>
                    <th class="py-3 px-3">Students</th>
                    <th class="py-3 px-3">Status</th>
                    <th class="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="prog in (filteredPrograms || programsList)" :key="prog.code" class="hover:bg-slate-50/70">
                    <td class="py-3 px-3 font-mono text-xs font-bold text-indigo-700">{{ prog.code }}</td>
                    <td class="py-3 px-3 font-semibold text-slate-900 text-xs">{{ prog.name }}</td>
                    <td class="py-3 px-3 text-xs text-slate-600">{{ prog.department || 'Computer Science' }}</td>
                    <td class="py-3 px-3">
                      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">{{ prog.degree_level || 'BS' }}</span>
                    </td>
                    <td class="py-3 px-3 text-xs text-slate-600 whitespace-nowrap">{{ prog.duration || (prog.degree_level === 'MS' ? '2 Years (4 Sem)' : prog.degree_level === 'PhD' ? '3 Years (6 Sem)' : '4 Years (8 Sem)') }}</td>
                    <td class="py-3 px-3 text-xs text-slate-600">{{ prog.coordinator || 'Not Assigned' }}</td>
                    <td class="py-3 px-3 text-xs font-bold text-slate-900 font-mono">{{ prog.students ?? 0 }}</td>
                    <td class="py-3 px-3">
                      <span
                        :class="(prog.status || 'Active') === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'"
                        class="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                      >
                        {{ prog.status || 'Active' }}
                      </span>
                    </td>
                    <td class="py-3 px-3 text-right">
                      <div class="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          @click="openProgramModal(prog, 'overview')"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-700 text-[11px] font-semibold text-slate-700"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          @click="openProgramModal(prog, 'edit')"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-amber-300 hover:text-amber-700 text-[11px] font-semibold text-slate-700"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          @click="openAssignCoordinatorModal(prog)"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-700 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          Assign Coordinator
                        </button>
                        <button
                          type="button"
                          @click="openProgramModal(prog, 'courses')"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-sky-300 hover:text-sky-700 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          Courses & Students
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-if="(filteredPrograms || programsList || []).length === 0" class="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl mt-3">
                No programs match your search or level filter.
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: COURSES -->
        <div v-if="activeTab === 'courses'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">University Course Catalog</h3>
                <p class="text-xs text-slate-500">Manage courses across departments and academic semesters</p>
              </div>
              <div class="flex items-center gap-2">
                <select v-model="courseDeptFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500">
                  <option value="ALL">All Departments</option>
                  <option>Computer Science</option>
                  <option>Software Engineering</option>
                  <option>Electrical Engineering</option>
                  <option>Mechanical Technology</option>
                </select>
                <button
                  type="button"
                  @click="openQuickModal('course')"
                  class="h-[38px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  + Add Course
                </button>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-3">Code</th>
                    <th class="py-3 px-3">Course Title</th>
                    <th class="py-3 px-3">Department</th>
                    <th class="py-3 px-3">Program</th>
                    <th class="py-3 px-3">Cr Hrs</th>
                    <th class="py-3 px-3">Semester</th>
                    <th class="py-3 px-3">Academic Session</th>
                    <th class="py-3 px-3">Assigned Teacher</th>
                    <th class="py-3 px-3">Enrolled</th>
                    <th class="py-3 px-3">Status</th>
                    <th class="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-xs">
                  <tr v-for="course in (filteredCourses || institutionalCourses)" :key="course.code" class="hover:bg-slate-50/70">
                    <td class="py-3 px-3 font-mono font-bold text-indigo-700 whitespace-nowrap">{{ course.code }}</td>
                    <td class="py-3 px-3 font-semibold text-slate-900">{{ course.name }}</td>
                    <td class="py-3 px-3 text-slate-600">{{ course.department || 'Computer Science' }}</td>
                    <td class="py-3 px-3 font-mono text-slate-700">{{ course.program || 'BSCS' }}</td>
                    <td class="py-3 px-3 font-mono text-slate-700">{{ course.creditHours ?? 3 }}</td>
                    <td class="py-3 px-3 text-slate-600 whitespace-nowrap">{{ course.semester || 'Fall 2026' }}</td>
                    <td class="py-3 px-3 text-slate-600 whitespace-nowrap">{{ course.session || '2026-2027' }}</td>
                    <td class="py-3 px-3 text-slate-700">{{ course.assignedTeacher || 'Unassigned' }}</td>
                    <td class="py-3 px-3 font-mono font-bold text-slate-900">{{ course.enrolledStudents ?? 0 }}</td>
                    <td class="py-3 px-3">
                      <span
                        :class="(course.status || 'Active') === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'"
                        class="px-2.5 py-0.5 rounded-full font-semibold"
                      >
                        {{ course.status || 'Active' }}
                      </span>
                    </td>
                    <td class="py-3 px-3 text-right">
                      <div class="inline-flex flex-wrap justify-end items-center gap-1">
                        <button
                          type="button"
                          @click="openCourseModal(course, 'overview')"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-700 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          @click="openCourseModal(course, 'edit')"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-amber-300 hover:text-amber-700 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          @click="openAssignTeacherModal(course)"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-700 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          Assign Teacher
                        </button>
                        <button
                          type="button"
                          @click="openCourseModal(course, 'students')"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-emerald-300 hover:text-emerald-700 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          View Students
                        </button>
                        <button
                          type="button"
                          @click="openCourseModal(course, 'assignments')"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-sky-300 hover:text-sky-700 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          Manage Assignments
                        </button>
                        <button
                          type="button"
                          @click="openCourseModal(course, 'assessments')"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-violet-300 hover:text-violet-700 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          View Assessments
                        </button>
                        <button
                          type="button"
                          @click="toggleCourseStatus(course)"
                          :class="(course.status || 'Active') === 'Active' ? 'hover:border-red-300 hover:text-red-700' : 'hover:border-emerald-300 hover:text-emerald-700'"
                          class="px-2 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 whitespace-nowrap"
                        >
                          {{ (course.status || 'Active') === 'Active' ? 'Deactivate' : 'Activate' }}
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-if="(filteredCourses || institutionalCourses || []).length === 0" class="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl mt-3">
                No courses match the selected department.
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: FACULTY & TEACHERS -->
        <div v-if="activeTab === 'teachers'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Faculty & Teachers Directory</h3>
                <p class="text-xs text-slate-500">Manage verified teacher accounts, departmental roles, and course assignments</p>
              </div>
              <div class="flex items-center gap-2">
                <input
                  type="email"
                  v-model="inviteEmail"
                  placeholder="faculty.name@ptut.edu.pk"
                  class="h-[38px] px-3.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-amber-500 bg-white"
                />
                <button
                  @click="sendInvite"
                  class="h-[38px] px-4 bg-[#F59E0B] hover:bg-amber-600 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  + Invite Faculty
                </button>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-3">Faculty Member</th>
                    <th class="py-3 px-3">Department</th>
                    <th class="py-3 px-3">Role</th>
                    <th class="py-3 px-3">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="member in facultyDirectory" :key="member.email" class="hover:bg-slate-50/70">
                    <td class="py-3 px-3">
                      <div class="font-semibold text-slate-900">{{ member.full_name || member.name }}</div>
                      <div class="text-xs text-slate-500 font-mono">{{ member.email }}</div>
                    </td>
                    <td class="py-3 px-3 text-slate-600 text-xs">{{ member.department || 'Computer Science' }}</td>
                    <td class="py-3 px-3">
                      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 capitalize">{{ member.role || 'teacher' }}</span>
                    </td>
                    <td class="py-3 px-3">
                      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">{{ member.status || 'Active' }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB: STUDENTS -->
        <div v-if="activeTab === 'students'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Enrolled Students & Academic Activity</h3>
                <p class="text-xs text-slate-500">Search student records, departmental enrollment, and assessment participation</p>
              </div>
              <input
                v-model="studentSearchQuery"
                placeholder="Search by name, email, or department..."
                class="h-[38px] w-full sm:w-72 px-3.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-emerald-500 bg-white"
              />
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-3">Student</th>
                    <th class="py-3 px-3">Department</th>
                    <th class="py-3 px-3">Program</th>
                    <th class="py-3 px-3">Enrollment Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="stu in filteredStudentsDirectory" :key="stu.email" class="hover:bg-slate-50/70">
                    <td class="py-3 px-3">
                      <div class="font-semibold text-slate-900">{{ stu.full_name || stu.name }}</div>
                      <div class="text-xs text-slate-500 font-mono">{{ stu.email }}</div>
                    </td>
                    <td class="py-3 px-3 text-xs text-slate-600">{{ stu.department || 'Computer Science' }}</td>
                    <td class="py-3 px-3 text-xs text-slate-600">Fall 2026</td>
                    <td class="py-3 px-3">
                      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">Enrolled</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB: ASSESSMENTS -->
        <div v-if="activeTab === 'assessments'" class="space-y-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Assessment Lifecycle</h3>
                  <p class="text-xs text-slate-500">Created, published, and completed institution-wide</p>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">Live Sync</span>
              </div>
              <BarChart :items="assessmentActivityBars" primaryColor="#10B981" secondaryColor="#34D399" valueSuffix=" items" />
            </div>

            <div class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">University-Wide Assessments</h3>
                  <p class="text-xs text-slate-500">Monitor published and scheduled quizzes across all courses</p>
                </div>
                <select v-model="assessmentStatusFilter" class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none">
                  <option value="ALL">All Statuses</option>
                  <option value="Live">Live</option>
                  <option value="Published">Published</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
              <div class="overflow-x-auto max-h-72 overflow-y-auto">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      <th class="py-2.5 px-3">Course</th>
                      <th class="py-2.5 px-3">Status</th>
                      <th class="py-2.5 px-3">Created</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-xs">
                    <tr v-for="item in filteredAssessments" :key="item.id" class="hover:bg-slate-50/70">
                      <td class="py-2.5 px-3 font-mono font-bold text-indigo-700">{{ item.course_code || 'CS-401' }}</td>
                      <td class="py-2.5 px-3">
                        <span class="px-2.5 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-700">{{ item.status || 'Live' }}</span>
                      </td>
                      <td class="py-2.5 px-3 text-slate-500 font-mono">{{ (item.created_at || '').slice(0, 10) || 'Fall 2026' }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: ACADEMIC REPORTS -->
        <div v-if="activeTab === 'reports'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Institutional Performance & Reporting</h3>
              <p class="text-xs text-slate-500">Aggregate academic outcomes, pass/fail ratios, and exportable departmental reports</p>
            </div>
            <button
              type="button"
              @click="exportAcademicReportCsv"
              class="h-[38px] px-4 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors self-start sm:self-auto"
            >
              Export CSV Report
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[15px] font-semibold text-[#0F172A]">Department-Wise Average Scores</h4>
              <BarChart :items="deptWisePerformanceBars" primaryColor="#4F46E5" secondaryColor="#818CF8" valueSuffix="%" />
            </div>
            <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[15px] font-semibold text-[#0F172A]">Course Performance Comparison</h4>
              <BarChart :items="coursePerformanceBars" primaryColor="#0EA5E9" secondaryColor="#38BDF8" valueSuffix="%" />
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[15px] font-semibold text-[#0F172A]">University-Wide Score Trend</h4>
              <LineAreaChart :items="studentPerformanceTrend" lineColor="#10B981" valueSuffix="%" :max="100" />
            </div>
            <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[15px] font-semibold text-[#0F172A]">Pass / Fail Distribution</h4>
              <DonutProgressRing :segments="passFailSegments" :centerValue="(passFailSegments[0]?.value ?? 0) + '%'" centerLabel="Pass Rate" />
            </div>
          </div>
        </div>

        <!-- TAB: AI USAGE & QUOTAS -->
        <div v-if="activeTab === 'ai-usage'" class="space-y-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 class="text-[16px] font-semibold text-[#0F172A]">AI Generation Trend ({{ aiTrendGranularity }})</h3>
                  <p class="text-xs text-slate-500">This Month: {{ aiUsageSummary.thisMonth }} • Semester: {{ aiUsageSummary.thisSemester }}</p>
                </div>
                <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                  <button
                    v-for="mode in ['Daily', 'Weekly', 'Monthly']"
                    :key="mode"
                    type="button"
                    @click="aiTrendGranularity = mode"
                    :class="aiTrendGranularity === mode ? 'bg-white text-indigo-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                    class="px-3 py-1 rounded-md text-xs transition-colors"
                  >
                    {{ mode }}
                  </button>
                </div>
              </div>
              <LineAreaChart :items="activeAiTrendSeries" lineColor="#4F46E5" valueSuffix=" runs" :max="80" />
            </div>

            <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <div class="flex items-center justify-between">
                <h4 class="text-[16px] font-semibold text-[#0F172A]">Platform Allocation</h4>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">{{ aiAllocationRemainingPct }}% Left</span>
              </div>
              <DonutProgressRing :segments="aiAllocationSegments" :centerValue="aiUsageSummary.remainingAllocation" centerLabel="Remaining" valueSuffix="" />
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[15px] font-semibold text-[#0F172A]">AI Generation Usage by Department</h4>
              <BarChart :items="aiUsageByDeptBars" primaryColor="#4F46E5" secondaryColor="#818CF8" valueSuffix=" runs" />
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[15px] font-semibold text-[#0F172A]">AI Generation Usage by Teacher</h4>
              <BarChart :items="aiUsageByTeacherBars" primaryColor="#F59E0B" secondaryColor="#FBBF24" valueSuffix=" runs" />
            </div>
          </div>
        </div>

        <!-- TAB: SUBSCRIPTION -->
        <div v-if="activeTab === 'subscription'" class="space-y-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-xs font-semibold uppercase tracking-wider text-amber-600">Current Institutional Plan</span>
                  <h3 class="text-xl font-bold text-[#0F172A] mt-0.5">{{ subscriptionPlan.name }}</h3>
                  <p class="text-xs text-slate-500">{{ subscriptionPlan.billingCycle }}</p>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">{{ subscriptionPlan.status }}</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="text-xs text-slate-500">Valid Until</div>
                  <div class="text-sm font-bold text-slate-900 font-mono mt-0.5">{{ subscriptionPlan.validUntil }}</div>
                </div>
                <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="text-xs text-slate-500">Semester AI Quota</div>
                  <div class="text-sm font-bold text-slate-900 font-mono mt-0.5">{{ subscriptionPlan.semesterAllocation }} runs</div>
                </div>
                <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="text-xs text-slate-500">Daily Limit / Course</div>
                  <div class="text-sm font-bold text-slate-900 font-mono mt-0.5">{{ subscriptionPlan.dailyCourseLimit }} / day</div>
                </div>
              </div>

              <div class="pt-2">
                <button
                  type="button"
                  @click="openQuickModal('subscription')"
                  class="h-[38px] px-5 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors"
                >
                  Update Plan & Allocation
                </button>
              </div>
            </div>

            <div class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[15px] font-semibold text-[#0F172A]">Allocation Utilization</h4>
              <DonutProgressRing :segments="aiAllocationSegments" :centerValue="aiAllocationRemainingPct + '%'" centerLabel="Remaining" />
            </div>
          </div>
        </div>

        <!-- TAB: SETTINGS -->
        <div v-if="activeTab === 'settings'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-5 max-w-3xl">
            <div>
              <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">University Profile & Administrative Preferences</h3>
              <p class="text-xs text-slate-500">Configure institutional metadata, active academic term, and privacy governance</p>
            </div>

            <form @submit.prevent="saveUniversitySettings" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">University Name</label>
                  <input v-model="universitySettings.name" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Institutional Domain</label>
                  <input v-model="universitySettings.domain" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm font-mono outline-none focus:border-amber-500" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Active Academic Term</label>
                  <input v-model="universitySettings.academicTerm" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Default Daily AI Limit / Course</label>
                  <input type="number" min="1" max="20" v-model.number="universitySettings.defaultDailyQuota" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
                </div>
              </div>

              <label class="flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70 cursor-pointer">
                <input type="checkbox" v-model="universitySettings.aggregateOnly" class="w-4 h-4 accent-amber-600" />
                <div>
                  <div class="text-xs font-bold text-slate-900">Enforce Aggregate-Only Analytics</div>
                  <div class="text-[11px] text-slate-500">Restrict administrative reports to anonymized institutional aggregates</div>
                </div>
              </label>

              <div class="flex items-center gap-3 pt-1">
                <button type="submit" class="h-[38px] px-5 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors">
                  Save Preferences
                </button>
                <span v-if="universitySettings.savedMessage" class="text-xs font-semibold text-emerald-700">{{ universitySettings.savedMessage }}</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>

    <!-- Quick Action & Department Modals -->
    <div v-if="activeModal" class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4" @click.self="closeQuickModal">
      <div :class="(activeModal === 'dept-detail' || activeModal === 'program-detail' || activeModal === 'course-detail') ? 'max-w-3xl' : 'max-w-lg'" class="bg-white border border-slate-200 rounded-xl shadow-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 class="text-[16px] font-bold text-[#0F172A]">
              <span v-if="activeModal === 'dept'">Add University Department</span>
              <span v-else-if="activeModal === 'dept-detail' && selectedDept">{{ selectedDept.name }} ({{ selectedDept.code }})</span>
              <span v-else-if="activeModal === 'assign-hod' && selectedDept">Assign Head of Department — {{ selectedDept.code }}</span>
              <span v-else-if="activeModal === 'program'">Add Academic Program</span>
              <span v-else-if="activeModal === 'program-detail' && selectedProgram">{{ selectedProgram.name }} ({{ selectedProgram.code }})</span>
              <span v-else-if="activeModal === 'assign-coordinator' && selectedProgram">Assign Program Coordinator — {{ selectedProgram.code }}</span>
              <span v-else-if="activeModal === 'course'">Add University Course</span>
              <span v-else-if="activeModal === 'course-detail' && selectedCourse">{{ selectedCourse.name }} ({{ selectedCourse.code }})</span>
              <span v-else-if="activeModal === 'assign-teacher' && selectedCourse">Assign Teacher — {{ selectedCourse.code }}</span>
              <span v-else-if="activeModal === 'invite'">Invite Faculty Member</span>
              <span v-else-if="activeModal === 'students'">Enrolled Students Directory</span>
              <span v-else-if="activeModal === 'subscription'">Manage Institutional Subscription</span>
            </h3>
            <p class="text-xs text-slate-500">AutoQuiz Pro • PTUT University Governance</p>
          </div>
          <button type="button" @click="closeQuickModal" class="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 font-bold">✕</button>
        </div>

        <!-- Assign Head of Department Modal -->
        <form v-if="activeModal === 'assign-hod' && selectedDept" @submit.prevent="saveAssignedHod" class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Select from Faculty Directory</label>
            <select v-model="hodAssignInput" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
              <option value="">-- Choose faculty member or type below --</option>
              <option v-for="t in facultyDirectory" :key="t.email" :value="t.full_name || t.name">
                {{ t.full_name || t.name }} ({{ t.department || 'Faculty' }})
              </option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Or Enter HOD Full Name</label>
            <input v-model="hodAssignInput" placeholder="e.g. Dr. Usman Tariq" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Assign HOD</button>
          </div>
        </form>

        <!-- Department Full Details & Management Modal -->
        <div v-else-if="activeModal === 'dept-detail' && selectedDept" class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <button
                v-for="tab in [
                  { id: 'overview', label: 'Full Details' },
                  { id: 'edit', label: 'Edit Dept' },
                  { id: 'programs', label: 'Programs (' + (selectedDeptPrograms?.length || 0) + ')' },
                  { id: 'teachers', label: 'Teachers (' + (selectedDeptTeachers?.length || 0) + ')' },
                  { id: 'students', label: 'Students (' + (selectedDeptStudents?.length || 0) + ')' },
                  { id: 'courses', label: 'Courses (' + (selectedDeptCourses?.length || 0) + ')' }
                ]"
                :key="tab.id"
                type="button"
                @click="deptModalTab = tab.id"
                :class="deptModalTab === tab.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
                class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              >
                {{ tab.label }}
              </button>
            </div>
            <button
              type="button"
              @click="toggleDepartmentStatus(selectedDept)"
              :class="(selectedDept.status || 'Active') === 'Active' ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'"
              class="px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors"
            >
              {{ (selectedDept.status || 'Active') === 'Active' ? 'Deactivate Dept' : 'Activate Dept' }}
            </button>
          </div>

          <!-- Sub-tab: Full Details -->
          <div v-if="deptModalTab === 'overview'" class="space-y-4">
            <!-- Identity Header: University Name, Full Name, Dept Code, HOD, Status -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">University</div>
                <div class="text-xs font-bold text-slate-900 mt-0.5">{{ universitySettings.name }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Department Code</div>
                <div class="text-sm font-bold font-mono text-indigo-700 mt-0.5">{{ selectedDept.code }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Status</div>
                <div class="text-sm font-bold mt-0.5" :class="(selectedDept.status || 'Active') === 'Active' ? 'text-emerald-700' : 'text-slate-600'">{{ selectedDept.status || 'Active' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Department Full Name</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">Department of {{ selectedDept.name }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Head of Department (HOD)</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedDept.hod || 'Not Assigned' }}</div>
              </div>
            </div>

            <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div class="text-xs font-semibold text-slate-600 mb-1">Description</div>
              <p class="text-xs text-slate-700 leading-relaxed">{{ selectedDept.description || 'Academic department offering undergraduate and graduate degree tracks at PTUT.' }}</p>
            </div>

            <!-- Counts Row -->
            <div class="grid grid-cols-4 gap-3 text-center">
              <button type="button" @click="deptModalTab = 'programs'" class="p-3 rounded-lg border border-slate-200 hover:border-indigo-300 bg-white">
                <div class="text-base font-bold text-slate-900">{{ selectedDept.programs ?? (selectedDeptPrograms?.length || 0) }}</div>
                <div class="text-[11px] text-slate-500">Total Programs</div>
              </button>
              <button type="button" @click="deptModalTab = 'courses'" class="p-3 rounded-lg border border-slate-200 hover:border-indigo-300 bg-white">
                <div class="text-base font-bold text-slate-900">{{ selectedDept.courses ?? (selectedDeptCourses?.length || 0) }}</div>
                <div class="text-[11px] text-slate-500">Courses</div>
              </button>
              <button type="button" @click="deptModalTab = 'teachers'" class="p-3 rounded-lg border border-slate-200 hover:border-indigo-300 bg-white">
                <div class="text-base font-bold text-slate-900">{{ selectedDept.teachers ?? (selectedDeptTeachers?.length || 0) }}</div>
                <div class="text-[11px] text-slate-500">Teachers</div>
              </button>
              <button type="button" @click="deptModalTab = 'students'" class="p-3 rounded-lg border border-slate-200 hover:border-indigo-300 bg-white">
                <div class="text-base font-bold text-slate-900">{{ selectedDept.students ?? (selectedDeptStudents?.length || 0) }}</div>
                <div class="text-[11px] text-slate-500">Students</div>
              </button>
            </div>

            <!-- Compact Performance Analytics & Assessment Statistics -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-900">Department Performance</span>
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">Summary</span>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-indigo-700">{{ selectedDeptAnalytics.avgScore }}%</div>
                    <div class="text-[10px] text-slate-500">Avg Score</div>
                  </div>
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-emerald-700">{{ selectedDeptAnalytics.passRate }}%</div>
                    <div class="text-[10px] text-slate-500">Pass Rate</div>
                  </div>
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-slate-900">{{ selectedDeptAnalytics.completionRate }}%</div>
                    <div class="text-[10px] text-slate-500">Completion</div>
                  </div>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full bg-indigo-600 rounded-full" :style="{ width: selectedDeptAnalytics.avgScore + '%' }"></div>
                </div>
              </div>

              <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-900">Assessment Statistics</span>
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Fall 2026</span>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-slate-900">{{ selectedDeptAnalytics.totalAssessments }}</div>
                    <div class="text-[10px] text-slate-500">Created</div>
                  </div>
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-emerald-700">{{ selectedDeptAnalytics.activeAssessments }}</div>
                    <div class="text-[10px] text-slate-500">Published</div>
                  </div>
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-amber-700">{{ selectedDeptAnalytics.submissions }}</div>
                    <div class="text-[10px] text-slate-500">Submissions</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Recent Department Activity -->
            <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900">Recent Department Activity</span>
                <span class="text-[11px] text-slate-400">Latest updates</span>
              </div>
              <div class="divide-y divide-slate-100">
                <div v-for="(act, idx) in selectedDeptRecentActivity" :key="idx" class="py-2 flex items-center justify-between gap-2 text-xs">
                  <span class="text-slate-700">{{ act.title }}</span>
                  <span class="text-[11px] font-mono text-slate-400 shrink-0">{{ act.time }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Sub-tab: Edit Dept -->
          <form v-else-if="deptModalTab === 'edit'" @submit.prevent="saveDeptEdit" class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Department Code</label>
                <input v-model="deptEditForm.code" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select v-model="deptEditForm.status" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Department Name</label>
              <input v-model="deptEditForm.name" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Assigned HOD</label>
              <input v-model="deptEditForm.hod" placeholder="e.g. Dr. Usman Tariq" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Description</label>
              <textarea v-model="deptEditForm.description" rows="3" class="w-full p-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500"></textarea>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="deptModalTab = 'overview'" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
              <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Save Changes</button>
            </div>
          </form>

          <!-- Sub-tab: Manage Programs -->
          <div v-else-if="deptModalTab === 'programs'" class="space-y-4">
            <form @submit.prevent="addProgramToDept" class="grid grid-cols-1 sm:grid-cols-4 gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200">
              <input v-model="deptNewProgram.code" required placeholder="Code (e.g. BSAI)" class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500" />
              <input v-model="deptNewProgram.name" required placeholder="Program Name" class="sm:col-span-2 h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500" />
              <div class="flex gap-2">
                <select v-model="deptNewProgram.degree_level" class="h-[36px] px-2 rounded-lg border border-slate-200 text-xs bg-white outline-none">
                  <option value="BS">BS</option>
                  <option value="MS">MS</option>
                  <option value="PhD">PhD</option>
                </select>
                <button type="submit" class="h-[36px] px-3 rounded-lg bg-[#4F46E5] text-white text-xs font-bold whitespace-nowrap">+ Add</button>
              </div>
            </form>
            <div class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-56 overflow-y-auto">
              <div v-for="prog in selectedDeptPrograms" :key="prog.code" class="p-3 flex items-center justify-between text-xs">
                <div>
                  <span class="font-mono font-bold text-indigo-700 mr-2">{{ prog.code }}</span>
                  <span class="font-semibold text-slate-900">{{ prog.name }}</span>
                  <span class="ml-2 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold">{{ prog.degree_level || 'BS' }}</span>
                </div>
                <button type="button" @click="removeProgramFromDept(prog)" class="text-red-600 hover:underline font-semibold">Remove</button>
              </div>
              <div v-if="(selectedDeptPrograms || []).length === 0" class="p-4 text-center text-xs text-slate-500">No programs assigned to this department yet.</div>
            </div>
          </div>

          <!-- Sub-tab: Teachers -->
          <div v-else-if="deptModalTab === 'teachers'" class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-64 overflow-y-auto">
            <div v-for="t in selectedDeptTeachers" :key="t.email" class="p-3 flex items-center justify-between text-xs">
              <div>
                <div class="font-semibold text-slate-900">{{ t.full_name || t.name }}</div>
                <div class="text-slate-500 font-mono">{{ t.email }}</div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">{{ t.status || 'Active' }}</span>
            </div>
            <div v-if="(selectedDeptTeachers || []).length === 0" class="p-4 text-center text-xs text-slate-500">No teachers assigned to {{ selectedDept.name }}.</div>
          </div>

          <!-- Sub-tab: Students -->
          <div v-else-if="deptModalTab === 'students'" class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-64 overflow-y-auto">
            <div v-for="s in selectedDeptStudents" :key="s.email" class="p-3 flex items-center justify-between text-xs">
              <div>
                <div class="font-semibold text-slate-900">{{ s.full_name || s.name }}</div>
                <div class="text-slate-500 font-mono">{{ s.email }}</div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">Enrolled</span>
            </div>
            <div v-if="(selectedDeptStudents || []).length === 0" class="p-4 text-center text-xs text-slate-500">No student records matched for {{ selectedDept.name }}.</div>
          </div>

          <!-- Sub-tab: Courses -->
          <div v-else-if="deptModalTab === 'courses'" class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-64 overflow-y-auto">
            <div v-for="c in selectedDeptCourses" :key="c.code" class="p-3 flex items-center justify-between text-xs">
              <div>
                <span class="font-mono font-bold text-indigo-700 mr-2">{{ c.code }}</span>
                <span class="font-semibold text-slate-900">{{ c.name }}</span>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">{{ c.semester || 'Fall 2026' }}</span>
            </div>
            <div v-if="(selectedDeptCourses || []).length === 0" class="p-4 text-center text-xs text-slate-500">No courses listed under {{ selectedDept.name }}.</div>
          </div>
        </div>

        <!-- Add Department -->
        <form v-else-if="activeModal === 'dept'" @submit.prevent="submitNewDept" class="space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Department Code</label>
              <input v-model="newDept.code" required placeholder="e.g. DS" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
              <select v-model="newDept.status" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Department Name</label>
            <input v-model="newDept.name" required placeholder="e.g. Data Science" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Head of Department (HOD, optional)</label>
            <input v-model="newDept.hod" placeholder="e.g. Dr. Ayesha Malik" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Description (optional)</label>
            <textarea v-model="newDept.description" rows="2" placeholder="Brief overview of the department..." class="w-full p-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Save Department</button>
          </div>
        </form>

        <!-- Assign Program Coordinator Modal -->
        <form v-else-if="activeModal === 'assign-coordinator' && selectedProgram" @submit.prevent="saveAssignedCoordinator" class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Select from Faculty Directory</label>
            <select v-model="coordinatorAssignInput" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
              <option value="">-- Choose faculty member or type below --</option>
              <option v-for="t in facultyDirectory" :key="t.email" :value="t.full_name || t.name">
                {{ t.full_name || t.name }} ({{ t.department || 'Faculty' }})
              </option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Or Enter Coordinator Name (optional)</label>
            <input v-model="coordinatorAssignInput" placeholder="e.g. Dr. Sarah Khan" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Save Coordinator</button>
          </div>
        </form>

        <!-- Program Details, Edit, Courses & Course Students Modal -->
        <div v-else-if="activeModal === 'program-detail' && selectedProgram" class="space-y-4">
          <div class="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-2">
            <button
              v-for="tab in [
                { id: 'overview', label: 'Program Details' },
                { id: 'edit', label: 'Edit Program' },
                { id: 'courses', label: 'Courses & Students (' + (selectedProgramCourses?.length || 0) + ')' }
              ]"
              :key="tab.id"
              type="button"
              @click="programModalTab = tab.id"
              :class="programModalTab === tab.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
            >
              {{ tab.label }}
            </button>
          </div>

          <!-- Sub-tab: Program Overview -->
          <div v-if="programModalTab === 'overview'" class="space-y-4">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Program Code</div>
                <div class="text-sm font-bold font-mono text-indigo-700 mt-0.5">{{ selectedProgram.code }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Degree Type</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedProgram.degree_level || 'BS' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Status</div>
                <div class="text-sm font-bold mt-0.5" :class="(selectedProgram.status || 'Active') === 'Active' ? 'text-emerald-700' : 'text-slate-600'">{{ selectedProgram.status || 'Active' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Department</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedProgram.department || 'Computer Science' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Duration</div>
                <div class="text-xs font-bold text-slate-900 mt-0.5">{{ selectedProgram.duration || '4 Years (8 Sem)' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Coordinator</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedProgram.coordinator || 'Not Assigned' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Enrolled Students</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedProgram.students ?? 0 }}</div>
              </div>
            </div>

            <!-- Academic Performance -->
            <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900">Academic Performance</span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">{{ selectedProgram.degree_level || 'BS' }} Track</span>
              </div>
              <div class="grid grid-cols-3 gap-2 text-center">
                <div class="p-2 rounded bg-slate-50">
                  <div class="text-sm font-bold text-indigo-700">{{ selectedProgramAnalytics.avgScore }}%</div>
                  <div class="text-[10px] text-slate-500">Avg Score</div>
                </div>
                <div class="p-2 rounded bg-slate-50">
                  <div class="text-sm font-bold text-emerald-700">{{ selectedProgramAnalytics.passRate }}%</div>
                  <div class="text-[10px] text-slate-500">Pass Rate</div>
                </div>
                <div class="p-2 rounded bg-slate-50">
                  <div class="text-sm font-bold text-slate-900">{{ selectedProgramAnalytics.completionRate }}%</div>
                  <div class="text-[10px] text-slate-500">Completion</div>
                </div>
              </div>
              <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div class="h-full bg-indigo-600 rounded-full" :style="{ width: selectedProgramAnalytics.avgScore + '%' }"></div>
              </div>
            </div>

            <!-- Recent Academic Activity -->
            <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900">Recent Academic Activity</span>
                <span class="text-[11px] text-slate-400">Latest updates</span>
              </div>
              <div class="divide-y divide-slate-100">
                <div v-for="(act, idx) in (selectedProgramRecentActivity || [])" :key="idx" class="py-2 flex items-center justify-between gap-2 text-xs">
                  <span class="text-slate-700">{{ act.title }}</span>
                  <span class="text-[11px] font-mono text-slate-400 shrink-0">{{ act.time }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Sub-tab: Edit Program -->
          <form v-else-if="programModalTab === 'edit'" @submit.prevent="saveProgramEdit" class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Program Code</label>
                <input v-model="programEditForm.code" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Degree Type</label>
                <select v-model="programEditForm.degree_level" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                  <option value="BS">BS</option>
                  <option value="MS">MS</option>
                  <option value="PhD">PhD</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Program Name</label>
              <input v-model="programEditForm.name" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Department</label>
                <select v-model="programEditForm.department" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                  <option v-for="d in departmentDetails" :key="d.code" :value="d.name">{{ d.name }}</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Duration</label>
                <input v-model="programEditForm.duration" placeholder="e.g. 4 Years (8 Sem)" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Coordinator (optional)</label>
                <input v-model="programEditForm.coordinator" placeholder="e.g. Dr. Usman Tariq" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">No. of Students</label>
                <input type="number" min="0" v-model.number="programEditForm.students" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select v-model="programEditForm.status" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="programModalTab = 'overview'" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
              <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Save Program</button>
            </div>
          </form>

          <!-- Sub-tab: Courses & Students of One Course -->
          <div v-else-if="programModalTab === 'courses'" class="space-y-4">
            <div>
              <div class="text-xs font-bold text-slate-900 mb-2">Courses in {{ selectedProgram.name }} ({{ selectedProgram.department || 'Computer Science' }})</div>
              <div class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-48 overflow-y-auto">
                <div v-for="c in (selectedProgramCourses || [])" :key="c.code" class="p-3 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <span class="font-mono font-bold text-indigo-700 mr-2">{{ c.code }}</span>
                    <span class="font-semibold text-slate-900">{{ c.name }}</span>
                    <span class="ml-2 text-slate-500">({{ c.semester || 'Fall 2026' }})</span>
                  </div>
                  <button
                    type="button"
                    @click="selectedCourseForStudents = c"
                    :class="selectedCourseForStudents?.code === c.code ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'"
                    class="px-2.5 py-1 rounded-md border text-[11px] font-semibold shrink-0 transition-colors"
                  >
                    View Students
                  </button>
                </div>
                <div v-if="(selectedProgramCourses || []).length === 0" class="p-4 text-center text-xs text-slate-500">No courses found for this program's department.</div>
              </div>
            </div>

            <!-- Students of the selected course -->
            <div v-if="selectedCourseForStudents" class="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900">Students in {{ selectedCourseForStudents.code }} — {{ selectedCourseForStudents.name }}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">{{ (selectedCourseStudents || []).length }} shown</span>
              </div>
              <div class="divide-y divide-slate-200/70 bg-white border border-slate-200 rounded-lg max-h-44 overflow-y-auto">
                <div v-for="stu in (selectedCourseStudents || [])" :key="stu.email" class="p-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div class="font-semibold text-slate-900">{{ stu.full_name || stu.name }}</div>
                    <div class="text-slate-500 font-mono text-[11px]">{{ stu.email }}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">Enrolled</span>
                </div>
                <div v-if="(selectedCourseStudents || []).length === 0" class="p-3 text-center text-xs text-slate-500">No students enrolled in this course yet.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Add Program -->
        <form v-else-if="activeModal === 'program'" @submit.prevent="submitNewProgram" class="space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Program Code</label>
              <input v-model="newProgram.code" required placeholder="e.g. BSDS" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Degree Type</label>
              <select v-model="newProgram.degree_level" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option value="BS">BS (Undergraduate)</option>
                <option value="MS">MS (Graduate)</option>
                <option value="PhD">PhD (Doctoral)</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Program Name</label>
            <input v-model="newProgram.name" required placeholder="e.g. BS Data Science" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Department</label>
              <select v-model="newProgram.department" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option v-for="d in departmentDetails" :key="d.code" :value="d.name">{{ d.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Duration</label>
              <input v-model="newProgram.duration" placeholder="e.g. 4 Years (8 Sem)" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
          </div>
          <div class="grid grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Coordinator (optional)</label>
              <input v-model="newProgram.coordinator" placeholder="Optional" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Students</label>
              <input type="number" min="0" v-model.number="newProgram.students" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
              <select v-model="newProgram.status" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Save Program</button>
          </div>
        </form>

        <!-- Add Course -->
        <form v-else-if="activeModal === 'course'" @submit.prevent="submitNewCourse" class="space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Course Code</label>
              <input v-model="newCourse.code" required placeholder="e.g. CS-415" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Credit Hours</label>
              <input type="number" min="1" max="6" v-model.number="newCourse.creditHours" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Course Title</label>
            <input v-model="newCourse.name" required placeholder="e.g. Deep Learning & Vision" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Department</label>
              <select v-model="newCourse.department" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option v-for="d in departmentDetails" :key="d.code" :value="d.name">{{ d.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Program</label>
              <select v-model="newCourse.program" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option v-for="p in programsList" :key="p.code" :value="p.code">{{ p.code }} — {{ p.name }}</option>
              </select>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Semester</label>
              <input v-model="newCourse.semester" required placeholder="Fall 2026" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Academic Session</label>
              <input v-model="newCourse.session" required placeholder="2026-2027" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Assigned Teacher</label>
              <select v-model="newCourse.assignedTeacher" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option value="">Unassigned</option>
                <option v-for="t in facultyDirectory" :key="t.email" :value="t.full_name || t.name">{{ t.full_name || t.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
              <select v-model="newCourse.status" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Description</label>
            <textarea v-model="newCourse.description" rows="2" placeholder="Course syllabus & objectives..." class="w-full p-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Save Course</button>
          </div>
        </form>

        <!-- Assign Course Teacher Modal -->
        <form v-else-if="activeModal === 'assign-teacher' && selectedCourse" @submit.prevent="saveAssignedTeacher" class="space-y-3">
          <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
            <span class="font-mono font-bold text-indigo-700 mr-2">{{ selectedCourse.code }}</span>
            <span class="font-semibold text-slate-900">{{ selectedCourse.name }}</span>
            <span class="text-slate-500 ml-2">({{ selectedCourse.department || 'Computer Science' }})</span>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Select from Faculty Directory</label>
            <select v-model="teacherAssignInput" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
              <option value="">-- Choose faculty member or type below --</option>
              <option v-for="t in (facultyDirectory || [])" :key="t.email" :value="t.full_name || t.name">
                {{ t.full_name || t.name }} ({{ t.department || 'Faculty' }})
              </option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Or Enter Assigned Teacher(s)</label>
            <input v-model="teacherAssignInput" placeholder="e.g. Dr. Usman Tariq, Dr. Sarah Khan" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Assign Teacher</button>
          </div>
        </form>

        <!-- Course Full Details, Edit, Students, Assignments & Assessments Modal -->
        <div v-else-if="activeModal === 'course-detail' && selectedCourse" class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <button
                v-for="tab in [
                  { id: 'overview', label: 'Course Details' },
                  { id: 'edit', label: 'Edit Course' },
                  { id: 'students', label: 'Students (' + (selectedCourseTabStudents?.length || 0) + ')' },
                  { id: 'assignments', label: 'Assignments (' + (selectedCourseAssignments?.length || 0) + ')' },
                  { id: 'assessments', label: 'Assessments (' + (selectedCourseAssessments?.length || 0) + ')' }
                ]"
                :key="tab.id"
                type="button"
                @click="courseModalTab = tab.id"
                :class="courseModalTab === tab.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
                class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              >
                {{ tab.label }}
              </button>
            </div>
            <button
              type="button"
              @click="toggleCourseStatus(selectedCourse)"
              :class="(selectedCourse.status || 'Active') === 'Active' ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'"
              class="px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors"
            >
              {{ (selectedCourse.status || 'Active') === 'Active' ? 'Deactivate Course' : 'Activate Course' }}
            </button>
          </div>

          <!-- Sub-tab: Course Overview -->
          <div v-if="courseModalTab === 'overview'" class="space-y-4">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Full Course Title</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourse.name }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Course Code</div>
                <div class="text-sm font-bold font-mono text-indigo-700 mt-0.5">{{ selectedCourse.code }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Course Status</div>
                <div class="text-sm font-bold mt-0.5" :class="(selectedCourse.status || 'Active') === 'Active' ? 'text-emerald-700' : 'text-slate-600'">{{ selectedCourse.status || 'Active' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Department</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourse.department || 'Computer Science' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Program</div>
                <div class="text-sm font-bold font-mono text-slate-900 mt-0.5">{{ selectedCourse.program || 'BSCS' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Credit Hours</div>
                <div class="text-sm font-bold font-mono text-slate-900 mt-0.5">{{ selectedCourse.creditHours ?? 3 }} Cr Hrs</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Semester</div>
                <div class="text-xs font-bold text-slate-900 mt-0.5">{{ selectedCourse.semester || 'Fall 2026' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Academic Session</div>
                <div class="text-xs font-bold text-slate-900 mt-0.5">{{ selectedCourse.session || '2026-2027' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Assigned Teacher(s)</div>
                <div class="text-xs font-bold text-slate-900 mt-0.5">{{ selectedCourse.assignedTeacher || 'Unassigned' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Total Enrolled Students</div>
                <div class="text-sm font-bold font-mono text-slate-900 mt-0.5">{{ selectedCourse.enrolledStudents ?? 0 }}</div>
              </div>
            </div>

            <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div class="text-xs font-semibold text-slate-600 mb-1">Course Description</div>
              <p class="text-xs text-slate-700 leading-relaxed">{{ selectedCourse.description || 'Core departmental course covering foundational theory, practical lab exercises, and automated AI-proctored assessments.' }}</p>
            </div>

            <!-- Average Marks & Assessment Statistics -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-900">Average Marks & Performance</span>
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">{{ selectedCourse.code }}</span>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-indigo-700">{{ selectedCourseAnalytics.avgMarks }}%</div>
                    <div class="text-[10px] text-slate-500">Avg Marks</div>
                  </div>
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-emerald-700">{{ selectedCourseAnalytics.passRate }}%</div>
                    <div class="text-[10px] text-slate-500">Pass Rate</div>
                  </div>
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-slate-900">{{ selectedCourseAnalytics.completionRate }}%</div>
                    <div class="text-[10px] text-slate-500">Completion</div>
                  </div>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full bg-indigo-600 rounded-full" :style="{ width: selectedCourseAnalytics.avgMarks + '%' }"></div>
                </div>
              </div>

              <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-900">Assessment Statistics</span>
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">{{ selectedCourse.semester || 'Fall 2026' }}</span>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-slate-900">{{ selectedCourseAnalytics.totalAssessments }}</div>
                    <div class="text-[10px] text-slate-500">Created</div>
                  </div>
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-emerald-700">{{ selectedCourseAnalytics.activeAssessments }}</div>
                    <div class="text-[10px] text-slate-500">Published</div>
                  </div>
                  <div class="p-2 rounded bg-slate-50">
                    <div class="text-sm font-bold text-amber-700">{{ selectedCourseAnalytics.submissions }}</div>
                    <div class="text-[10px] text-slate-500">Submissions</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Course Activity -->
            <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900">Course Activity</span>
                <span class="text-[11px] text-slate-400">Latest events</span>
              </div>
              <div class="divide-y divide-slate-100">
                <div v-for="(act, idx) in (selectedCourseRecentActivity || [])" :key="idx" class="py-2 flex items-center justify-between gap-2 text-xs">
                  <span class="text-slate-700">{{ act.title }}</span>
                  <span class="text-[11px] font-mono text-slate-400 shrink-0">{{ act.time }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Sub-tab: Edit Course -->
          <form v-else-if="courseModalTab === 'edit'" @submit.prevent="saveCourseEdit" class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Course Code</label>
                <input v-model="courseEditForm.code" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Credit Hours</label>
                <input type="number" min="1" max="6" v-model.number="courseEditForm.creditHours" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Course Title</label>
              <input v-model="courseEditForm.name" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Department</label>
                <select v-model="courseEditForm.department" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                  <option v-for="d in (departmentDetails || [])" :key="d.code" :value="d.name">{{ d.name }}</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Program</label>
                <select v-model="courseEditForm.program" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                  <option v-for="p in (programsList || [])" :key="p.code" :value="p.code">{{ p.code }} — {{ p.name }}</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Semester</label>
                <input v-model="courseEditForm.semester" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Academic Session</label>
                <input v-model="courseEditForm.session" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Assigned Teacher</label>
                <input v-model="courseEditForm.assignedTeacher" placeholder="e.g. Dr. Usman Tariq" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Enrolled Students</label>
                <input type="number" min="0" v-model.number="courseEditForm.enrolledStudents" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select v-model="courseEditForm.status" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Course Description</label>
              <textarea v-model="courseEditForm.description" rows="2" class="w-full p-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500"></textarea>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="courseModalTab = 'overview'" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
              <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold">Save Changes</button>
            </div>
          </form>

          <!-- Sub-tab: View Course Students -->
          <div v-else-if="courseModalTab === 'students'" class="space-y-3">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-900">Enrolled Students — {{ selectedCourse.code }} ({{ selectedCourse.department || 'Computer Science' }})</span>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                Total Enrolled: {{ selectedCourse.enrolledStudents ?? (selectedCourseTabStudents?.length || 0) }}
              </span>
            </div>
            <div class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-60 overflow-y-auto">
              <div v-for="stu in (selectedCourseTabStudents || [])" :key="stu.email" class="p-3 flex items-center justify-between text-xs">
                <div>
                  <div class="font-semibold text-slate-900">{{ stu.full_name || stu.name }}</div>
                  <div class="text-slate-500 font-mono text-[11px]">{{ stu.email }}</div>
                </div>
                <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">Enrolled</span>
              </div>
              <div v-if="(selectedCourseTabStudents || []).length === 0" class="p-4 text-center text-xs text-slate-500">
                No individual student records matched for {{ selectedCourse.department || 'this department' }}.
              </div>
            </div>
          </div>

          <!-- Sub-tab: Manage Assignments -->
          <div v-else-if="courseModalTab === 'assignments'" class="space-y-4">
            <form @submit.prevent="addCourseAssignment" class="grid grid-cols-1 sm:grid-cols-4 gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200">
              <input v-model="newCourseAssignment.title" required placeholder="Assignment title..." class="sm:col-span-2 h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500" />
              <input type="date" v-model="newCourseAssignment.dueDate" class="h-[36px] px-2 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500" />
              <div class="flex gap-2">
                <input type="number" min="5" max="100" v-model.number="newCourseAssignment.maxMarks" placeholder="Marks" class="w-16 h-[36px] px-2 rounded-lg border border-slate-200 text-xs bg-white outline-none" />
                <button type="submit" class="flex-1 h-[36px] px-3 rounded-lg bg-[#4F46E5] text-white text-xs font-bold whitespace-nowrap">+ Add</button>
              </div>
            </form>
            <div class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-56 overflow-y-auto">
              <div v-for="asg in (selectedCourseAssignments || [])" :key="asg.id" class="p-3 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div class="font-semibold text-slate-900">{{ asg.title }}</div>
                  <div class="text-[11px] text-slate-500 font-mono">Due: {{ asg.dueDate }} • Max Marks: {{ asg.maxMarks }}</div>
                </div>
                <div class="flex items-center gap-2">
                  <span :class="asg.status === 'Open' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'" class="px-2 py-0.5 rounded-full text-[11px] font-semibold">
                    {{ asg.status }}
                  </span>
                  <button
                    type="button"
                    @click="toggleAssignmentStatus(asg)"
                    class="px-2 py-1 rounded border border-slate-200 text-[11px] font-semibold text-slate-600 hover:border-indigo-300"
                  >
                    {{ asg.status === 'Open' ? 'Close' : 'Reopen' }}
                  </button>
                </div>
              </div>
              <div v-if="(selectedCourseAssignments || []).length === 0" class="p-4 text-center text-xs text-slate-500">
                No assignments added for {{ selectedCourse.code }} yet.
              </div>
            </div>
          </div>

          <!-- Sub-tab: View Assessments -->
          <div v-else-if="courseModalTab === 'assessments'" class="space-y-3">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-900">Assessments Linked to {{ selectedCourse.code }}</span>
              <span class="text-slate-500">Avg Marks: <strong class="text-indigo-700">{{ selectedCourseAnalytics.avgMarks }}%</strong></span>
            </div>
            <div class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-60 overflow-y-auto">
              <div v-for="asm in (selectedCourseAssessments || [])" :key="asm.id || asm.title" class="p-3 flex items-center justify-between text-xs">
                <div>
                  <div class="font-semibold text-slate-900">{{ asm.title || `${asm.course_code} Assessment` }}</div>
                  <div class="text-[11px] text-slate-500 font-mono">{{ asm.created_at || 'Fall 2026' }} • {{ asm.course_code }}</div>
                </div>
                <span
                  :class="asm.status === 'Live' ? 'bg-emerald-50 text-emerald-700' : asm.status === 'Published' ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'"
                  class="px-2.5 py-0.5 rounded-full font-semibold"
                >
                  {{ asm.status || 'Live' }}
                </span>
              </div>
              <div v-if="(selectedCourseAssessments || []).length === 0" class="p-4 text-center text-xs text-slate-500">
                No published assessments found for {{ selectedCourse.code }} yet.
              </div>
            </div>
          </div>
        </div>

        <!-- Invite Teacher -->
        <form v-else-if="activeModal === 'invite'" @submit.prevent="sendInvite().then(() => closeQuickModal())" class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Faculty Email</label>
            <input type="email" v-model="inviteEmail" required placeholder="faculty.name@ptut.edu.pk" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Department</label>
            <select v-model="inviteDepartment" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
              <option>Computer Science & IT</option>
              <option>Software Engineering</option>
              <option>Electrical Engineering</option>
              <option>Mechanical Technology</option>
            </select>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#F59E0B] hover:bg-amber-600 text-white text-xs font-bold">Send Invite Link</button>
          </div>
        </form>

        <!-- View Students -->
        <div v-else-if="activeModal === 'students'" class="space-y-3">
          <input v-model="studentSearchQuery" placeholder="Search students by name, email, or department..." class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-emerald-500" />
          <div class="max-h-64 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-lg">
            <div v-for="stu in filteredStudentsDirectory" :key="stu.email" class="p-3 flex items-center justify-between text-xs">
              <div>
                <div class="font-semibold text-slate-900">{{ stu.full_name || stu.name }}</div>
                <div class="text-slate-500 font-mono">{{ stu.email }}</div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-700">{{ stu.department || 'Computer Science' }}</span>
            </div>
          </div>
          <div class="flex justify-end pt-1">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg bg-[#0F172A] text-white text-xs font-semibold">Done</button>
          </div>
        </div>

        <!-- Manage Subscriptions -->
        <form v-else-if="activeModal === 'subscription'" @submit.prevent="saveSubscriptionSettings" class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">University Subscription Tier</label>
            <select v-model="subscriptionPlan.name" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
              <option>Campus Pro</option>
              <option>Enterprise University</option>
              <option>Department Starter</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Semester AI Allocation</label>
              <input type="number" min="50" v-model.number="subscriptionPlan.semesterAllocation" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Daily Limit / Course</label>
              <input type="number" min="1" max="20" v-model.number="subscriptionPlan.dailyCourseLimit" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold">Update Allocation</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import AQBrandMark from '../../components/AQBrandMark.vue';
import KpiSparkCard from '../../components/charts/KpiSparkCard.vue';
import BarChart from '../../components/charts/BarChart.vue';
import LineAreaChart from '../../components/charts/LineAreaChart.vue';
import DonutProgressRing from '../../components/charts/DonutProgressRing.vue';
import TopicHeatmap from '../../components/charts/TopicHeatmap.vue';
import { apiFetch } from '../../lib/api.js';

export default {
  name: 'ADashboard',
  components: {
    AQBrandMark,
    KpiSparkCard,
    BarChart,
    LineAreaChart,
    DonutProgressRing,
    TopicHeatmap
  },
  data() {
    return {
      activeTab: 'dashboard',
      activeModal: null,
      studentSearchQuery: '',
      deptSearchQuery: '',
      deptStatusFilter: 'ALL',
      hodAssignInput: '',
      programFilter: 'ALL',
      programSearchQuery: '',
      selectedProgram: null,
      programModalTab: 'overview',
      programEditForm: { code: '', name: '', department: 'Computer Science', degree_level: 'BS', duration: '4 Years (8 Sem)', coordinator: '', students: 0, status: 'Active' },
      coordinatorAssignInput: '',
      selectedCourseForStudents: null,
      courseDeptFilter: 'ALL',
      selectedCourse: null,
      courseModalTab: 'overview',
      courseEditForm: { code: '', name: '', department: 'Computer Science', program: 'BSCS', semester: 'Fall 2026', session: '2026-2027', creditHours: 3, description: '', assignedTeacher: '', enrolledStudents: 0, status: 'Active' },
      teacherAssignInput: '',
      newCourseAssignment: { title: '', dueDate: '2026-12-15', maxMarks: 20 },
      courseAssignmentsMap: {
        'CS-401': [
          { id: 'asg-1', title: 'Assignment 1: Backpropagation from Scratch', dueDate: '2026-12-10', maxMarks: 25, status: 'Open' },
          { id: 'asg-2', title: 'Lab Report: CNN Image Classifier', dueDate: '2026-12-20', maxMarks: 30, status: 'Open' }
        ],
        'SE-302': [
          { id: 'asg-3', title: 'SRS & Architecture Blueprint', dueDate: '2026-12-12', maxMarks: 20, status: 'Open' }
        ],
        'CS-205': [
          { id: 'asg-4', title: 'AVL Tree & Graph Traversal Lab', dueDate: '2026-12-14', maxMarks: 25, status: 'Open' }
        ],
        'EE-210': [
          { id: 'asg-5', title: 'FPGA Verilog State Machine Design', dueDate: '2026-12-18', maxMarks: 25, status: 'Open' }
        ]
      },
      assessmentStatusFilter: 'ALL',
      newDept: { code: '', name: '', hod: '', description: '', status: 'Active' },
      selectedDept: null,
      deptModalTab: 'overview',
      deptEditForm: { code: '', name: '', hod: '', description: '', status: 'Active' },
      deptNewProgram: { code: '', name: '', degree_level: 'BS' },
      newProgram: { code: '', name: '', department: 'Computer Science', degree_level: 'BS', duration: '4 Years (8 Sem)', coordinator: '', students: 0, status: 'Active' },
      newCourse: { code: '', name: '', department: 'Computer Science', program: 'BSCS', semester: 'Fall 2026', session: '2026-2027', creditHours: 3, description: '', assignedTeacher: '', status: 'Active' },
      subscriptionPlan: {
        name: 'Campus Pro',
        status: 'Active',
        validUntil: '2027-06-30',
        billingCycle: 'Annual Institutional License',
        semesterAllocation: 500,
        dailyCourseLimit: 3
      },
      universitySettings: {
        name: 'Punjab Tianjin University of Technology (PTUT)',
        domain: 'ptut.edu.pk',
        academicTerm: 'Fall 2026',
        defaultDailyQuota: 3,
        aggregateOnly: true,
        savedMessage: ''
      },
      programsList: [
        { code: 'BSCS', name: 'BS Computer Science', degree_level: 'BS', department: 'Computer Science', duration: '4 Years (8 Sem)', coordinator: 'Dr. Usman Tariq', students: 380, status: 'Active' },
        { code: 'BSSE', name: 'BS Software Engineering', degree_level: 'BS', department: 'Software Engineering', duration: '4 Years (8 Sem)', coordinator: 'Dr. Sarah Khan', students: 290, status: 'Active' },
        { code: 'BSEE', name: 'BS Electrical Engineering', degree_level: 'BS', department: 'Electrical Engineering', duration: '4 Years (8 Sem)', coordinator: 'Engr. Bilal Ahmed', students: 260, status: 'Active' },
        { code: 'BSET-M', name: 'BS Mechanical Technology', degree_level: 'BS', department: 'Mechanical Technology', duration: '4 Years (8 Sem)', coordinator: '', students: 180, status: 'Active' },
        { code: 'MSCS', name: 'MS Computer Science', degree_level: 'MS', department: 'Computer Science', duration: '2 Years (4 Sem)', coordinator: 'Dr. Usman Tariq', students: 80, status: 'Active' },
        { code: 'MSSE', name: 'MS Software Engineering', degree_level: 'MS', department: 'Software Engineering', duration: '2 Years (4 Sem)', coordinator: '', students: 50, status: 'Active' }
      ],
      assessmentsList: [
        { id: 'a1', course_code: 'CS-401', status: 'Live', created_at: '2026-11-20' },
        { id: 'a2', course_code: 'SE-302', status: 'Published', created_at: '2026-11-22' },
        { id: 'a3', course_code: 'EE-210', status: 'Scheduled', created_at: '2026-11-25' }
      ],
      studentsDirectory: [
        { full_name: 'Ahmed Khan', email: 'ahmed.khan@ptut.edu.pk', department: 'Computer Science' },
        { full_name: 'Fatima Noor', email: 'fatima.noor@ptut.edu.pk', department: 'Software Engineering' },
        { full_name: 'Hamza Raza', email: 'hamza.raza@ptut.edu.pk', department: 'Electrical Engineering' }
      ],
      inviteEmail: '',
      inviteDepartment: 'Computer Science & IT',
      summaryMetrics: {
        totalDepartments: 6,
        totalPrograms: 8,
        totalCourses: 4,
        totalTeachers: 18,
        totalStudents: 1240,
        activeAssessments: 24
      },
      facultyDirectory: [
        { full_name: 'Dr. Usman Tariq', email: 'usman.tariq@ptut.edu.pk', department: 'Computer Science', role: 'teacher', status: 'Active' },
        { full_name: 'Dr. Sarah Khan', email: 'sarah.khan@ptut.edu.pk', department: 'Software Engineering', role: 'teacher', status: 'Active' },
        { full_name: 'Engr. Bilal Ahmed', email: 'bilal.ahmed@ptut.edu.pk', department: 'Electrical Engineering', role: 'teacher', status: 'Active' }
      ],
      institutionalCourses: [
        { code: 'CS-401', name: 'Machine Learning & Neural Networks', department: 'Computer Science', program: 'BSCS', creditHours: 3, semester: 'Fall 2026', session: '2026-2027', assignedTeacher: 'Dr. Usman Tariq', enrolledStudents: 92, status: 'Active', description: 'Supervised and unsupervised learning, deep neural networks, model evaluation, and applied ML systems.' },
        { code: 'SE-302', name: 'Software Engineering & Architecture', department: 'Software Engineering', program: 'BSSE', creditHours: 3, semester: 'Fall 2026', session: '2026-2027', assignedTeacher: 'Dr. Sarah Khan', enrolledStudents: 84, status: 'Active', description: 'Software design patterns, microservices architecture, requirements engineering, and automated QA pipelines.' },
        { code: 'CS-205', name: 'Data Structures & Algorithms', department: 'Computer Science', program: 'BSCS', creditHours: 4, semester: 'Fall 2026', session: '2026-2027', assignedTeacher: 'Dr. Usman Tariq', enrolledStudents: 110, status: 'Active', description: 'Linear and non-linear data structures, trees, graphs, sorting, dynamic programming, and asymptotic complexity.' },
        { code: 'EE-210', name: 'Digital Logic & Embedded Systems', department: 'Electrical Engineering', program: 'BSEE', creditHours: 3, semester: 'Fall 2026', session: '2026-2027', assignedTeacher: 'Engr. Bilal Ahmed', enrolledStudents: 76, status: 'Active', description: 'Combinational and sequential logic circuits, VHDL/Verilog synthesis, and microcontroller interfacing.' }
      ],
      complianceLogs: [
        { id: 1, event: 'Supabase RLS Policy Verified', detail: 'Row-Level Security active across profiles, assessments, and submissions', status: 'Verified', timestamp: 'Today' },
        { id: 2, event: 'Daily AI Course Quota Check', detail: '3 assessments/course/day limit enforced on Gemini generation API', status: 'Enforced', timestamp: 'Today' },
        { id: 3, event: 'Aggregate Privacy Guard', detail: 'Institutional analytics anonymized for University Admin view', status: 'Active', timestamp: 'Today' }
      ],
      departmentAssessments: [
        { label: 'Comp Sci', value: 48, sub: '8 Faculty' },
        { label: 'Soft Eng', value: 36, sub: '5 Faculty' },
        { label: 'Elect Eng', value: 24, sub: '3 Faculty' },
        { label: 'Mech Tech', value: 18, sub: '2 Faculty' },
        { label: 'Civil Tech', value: 16, sub: '2 Faculty' }
      ],
      monthlyActiveStudents: [
        { label: 'Aug', value: 650, sub: 'Orientation' },
        { label: 'Sep', value: 890, sub: 'Midterm 1' },
        { label: 'Oct', value: 1120, sub: 'Assignments' },
        { label: 'Nov', value: 1240, sub: 'Current Active' }
      ],
      roleDistributionSegments: [
        { label: 'Students', value: 82, color: '#10B981' },
        { label: 'Faculty', value: 12, color: '#4F46E5' },
        { label: 'Admins', value: 6, color: '#F59E0B' }
      ],
      departmentHealthMatrix: [
        { topic: 'Comp Sci', scores: [94, 90, 88, 96] },
        { topic: 'Soft Eng', scores: [88, 86, 82, 90] },
        { topic: 'Elect Eng', scores: [76, 72, 80, 84] },
        { topic: 'Mech Tech', scores: [70, 68, 75, 80] }
      ],
      departmentDetails: [
        { code: 'CS', name: 'Computer Science', hod: 'Dr. Usman Tariq', programs: 2, students: 460, teachers: 8, courses: 12, activity: 94, status: 'Active' },
        { code: 'SE', name: 'Software Engineering', hod: 'Dr. Sarah Khan', programs: 2, students: 340, teachers: 5, courses: 9, activity: 89, status: 'Active' },
        { code: 'EE', name: 'Electrical Engineering', hod: 'Engr. Bilal Ahmed', programs: 2, students: 260, teachers: 3, courses: 7, activity: 82, status: 'Active' },
        { code: 'ME', name: 'Mechanical Technology', hod: '', programs: 1, students: 180, teachers: 2, courses: 5, activity: 76, status: 'Active' }
      ],
      departmentOverviewBars: [
        { label: 'Comp Sci', value: 94, sub: '8 Tchr • 12 Crs' },
        { label: 'Soft Eng', value: 89, sub: '5 Tchr • 9 Crs' },
        { label: 'Elect Eng', value: 82, sub: '3 Tchr • 7 Crs' },
        { label: 'Mech Tech', value: 76, sub: '2 Tchr • 5 Crs' }
      ],
      studentEnrollmentBars: [
        { label: 'Comp Sci', value: 460, sub: 'BSCS / MSCS' },
        { label: 'Soft Eng', value: 340, sub: 'BSSE / MSSE' },
        { label: 'Elect Eng', value: 260, sub: 'BSEE' },
        { label: 'Mech Tech', value: 180, sub: 'BSET-M' }
      ],
      facultyOverviewSegments: [
        { label: 'Active Teaching', value: 15, color: '#F59E0B' },
        { label: 'AI Authors', value: 3, color: '#4F46E5' }
      ],
      courseActivityBars: [
        { label: 'Comp Sci', value: 2, sub: 'Fall 2026' },
        { label: 'Soft Eng', value: 1, sub: 'Fall 2026' },
        { label: 'Elect Eng', value: 1, sub: 'Fall 2026' }
      ],
      assessmentActivityBars: [
        { label: 'Created', value: 142, sub: 'Total' },
        { label: 'Published', value: 118, sub: 'Live' },
        { label: 'Completed', value: 96, sub: 'Submitted' }
      ],
      deptWisePerformanceBars: [
        { label: 'Comp Sci', value: 86, sub: 'Avg Score' },
        { label: 'Soft Eng', value: 84, sub: 'Avg Score' },
        { label: 'Elect Eng', value: 78, sub: 'Avg Score' },
        { label: 'Mech Tech', value: 75, sub: 'Avg Score' }
      ],
      studentPerformanceTrend: [
        { label: 'Quiz 1', value: 76, sub: 'Week 3' },
        { label: 'Quiz 2', value: 79, sub: 'Week 6' },
        { label: 'Midterm', value: 82, sub: 'Week 9' },
        { label: 'Quiz 3', value: 85, sub: 'Week 12' }
      ],
      assessmentCompletionRate: 81,
      assessmentCompletionSegments: [
        { label: 'Completed', value: 81, color: '#10B981' },
        { label: 'Pending', value: 19, color: '#E2E8F0' }
      ],
      hasRealGradingData: false,
      passFailSegments: [
        { label: 'Passed (>=50%)', value: 85, color: '#10B981' },
        { label: 'Failed (<50%)', value: 15, color: '#EF4444' }
      ],
      coursePerformanceBars: [
        { label: 'CS-401', value: 88, sub: 'ML & NN' },
        { label: 'SE-302', value: 84, sub: 'Soft Eng' },
        { label: 'CS-205', value: 81, sub: 'DSA' },
        { label: 'EE-210', value: 77, sub: 'Digital' }
      ],
      aiTrendGranularity: 'Weekly',
      aiUsageSummary: {
        thisMonth: 64,
        thisSemester: 142,
        totalAllocation: 500,
        remainingAllocation: 358
      },
      aiUsageByDeptBars: [
        { label: 'Comp Sci', value: 58, sub: '41% share' },
        { label: 'Soft Eng', value: 39, sub: '27% share' },
        { label: 'Elect Eng', value: 27, sub: '19% share' },
        { label: 'Mech Tech', value: 18, sub: '13% share' }
      ],
      aiUsageByTeacherBars: [
        { label: 'Dr. Usman', value: 34, sub: 'CS Dept' },
        { label: 'Dr. Sarah', value: 26, sub: 'SE Dept' },
        { label: 'Engr. Bilal', value: 19, sub: 'EE Dept' },
        { label: 'Dr. Ayesha', value: 15, sub: 'CS Dept' }
      ],
      aiTrendsByGranularity: {
        Daily: [
          { label: 'Mon', value: 8, sub: 'Runs' },
          { label: 'Tue', value: 12, sub: 'Runs' },
          { label: 'Wed', value: 10, sub: 'Runs' },
          { label: 'Thu', value: 15, sub: 'Runs' },
          { label: 'Fri', value: 11, sub: 'Runs' }
        ],
        Weekly: [
          { label: 'Week 1', value: 28, sub: 'Runs' },
          { label: 'Week 2', value: 34, sub: 'Runs' },
          { label: 'Week 3', value: 39, sub: 'Runs' },
          { label: 'Week 4', value: 41, sub: 'Runs' }
        ],
        Monthly: [
          { label: 'Aug', value: 22, sub: 'Orientation' },
          { label: 'Sep', value: 31, sub: 'Quiz Phase' },
          { label: 'Oct', value: 45, sub: 'Midterms' },
          { label: 'Nov', value: 64, sub: 'Current' }
        ]
      }
    };
  },
  computed: {
    activeAiTrendSeries() {
      return this.aiTrendsByGranularity[this.aiTrendGranularity] || this.aiTrendsByGranularity.Weekly;
    },
    aiAllocationRemainingPct() {
      const total = Number(this.aiUsageSummary.totalAllocation) || 1;
      return Math.max(0, Math.round((this.aiUsageSummary.remainingAllocation / total) * 100));
    },
    aiAllocationSegments() {
      return [
        { label: 'Used (Semester)', value: this.aiUsageSummary.thisSemester, color: '#4F46E5' },
        { label: 'Remaining', value: this.aiUsageSummary.remainingAllocation, color: '#10B981' }
      ];
    },
    filteredStudentsDirectory() {
      const q = (this.studentSearchQuery || '').trim().toLowerCase();
      const list = this.studentsDirectory || [];
      if (!q) return list;
      return list.filter(s =>
        String(s.full_name || s.name || '').toLowerCase().includes(q) ||
        String(s.email || '').toLowerCase().includes(q) ||
        String(s.department || '').toLowerCase().includes(q)
      );
    },
    activeTabMeta() {
      const map = {
        dashboard: {
          title: 'Overview & Analytics',
          subtitle: 'University-wide statistics, academic activity and usage'
        },
        departments: {
          title: 'Departments',
          subtitle: 'Create and manage departments'
        },
        programs: {
          title: 'Programs',
          subtitle: 'Manage degree programs and academic structures'
        },
        courses: {
          title: 'Courses',
          subtitle: 'Manage courses across departments and semesters'
        },
        teachers: {
          title: 'Faculty & Teachers',
          subtitle: 'Manage teacher accounts and course assignments'
        },
        students: {
          title: 'Students',
          subtitle: 'Manage student records, enrollment and academic activity'
        },
        assessments: {
          title: 'Assessments',
          subtitle: 'Monitor university-wide assessments and activity'
        },
        reports: {
          title: 'Academic Reports',
          subtitle: 'Institutional performance and reporting'
        },
        'ai-usage': {
          title: 'AI Usage & Quotas',
          subtitle: 'Track AI generation usage across the university'
        },
        subscription: {
          title: 'Subscription',
          subtitle: 'View plan, validity and subscription status'
        },
        settings: {
          title: 'Settings',
          subtitle: 'University profile and administrative preferences'
        }
      };
      return map[this.activeTab] || map.dashboard;
    },
    filteredPrograms() {
      const list = this.programsList || [];
      const level = this.programFilter || 'ALL';
      const q = (this.programSearchQuery || '').trim().toLowerCase();
      return list.filter(p => {
        if (level !== 'ALL' && (p.degree_level || 'BS') !== level) return false;
        if (!q) return true;
        return (
          (p.name || '').toLowerCase().includes(q) ||
          (p.code || '').toLowerCase().includes(q) ||
          (p.department || '').toLowerCase().includes(q) ||
          (p.coordinator || '').toLowerCase().includes(q)
        );
      });
    },
    selectedProgramCourses() {
      if (!this.selectedProgram) return [];
      const dept = (this.selectedProgram.department || '').toLowerCase();
      return (this.institutionalCourses || []).filter(c =>
        (c.department || '').toLowerCase().includes(dept) || dept.includes((c.department || '').toLowerCase())
      );
    },
    selectedCourseStudents() {
      if (!this.selectedCourseForStudents) return [];
      const dept = (this.selectedCourseForStudents.department || '').toLowerCase();
      return (this.studentsDirectory || []).filter(s =>
        (s.department || '').toLowerCase().includes(dept) || dept.includes((s.department || '').toLowerCase())
      );
    },
    selectedProgramAnalytics() {
      if (!this.selectedProgram) {
        return { avgScore: 0, passRate: 0, completionRate: 0 };
      }
      const dept = (this.selectedProgram.department || '').toLowerCase();
      const perfMatch = (this.deptWisePerformanceBars || []).find(b =>
        dept.includes((b.label || '').toLowerCase().split(' ')[0])
      );
      const base = perfMatch ? perfMatch.value : 82;
      const avgScore = (this.selectedProgram.degree_level === 'MS' || this.selectedProgram.degree_level === 'PhD') ? Math.min(94, base + 3) : base;
      return {
        avgScore,
        passRate: Math.min(97, avgScore + 5),
        completionRate: this.assessmentCompletionRate || 81
      };
    },
    selectedProgramRecentActivity() {
      if (!this.selectedProgram) return [];
      const firstCourse = (this.selectedProgramCourses || [])[0]?.code || `${this.selectedProgram.code}-101`;
      return [
        { title: `Midterm & AI quiz assessments graded in ${firstCourse}`, time: 'Today' },
        { title: `${this.selectedProgram.coordinator || 'Program Coordinator'} reviewed ${this.selectedProgram.code} semester syllabus`, time: '3d ago' },
        { title: `${this.selectedProgram.students ?? 0} students synced for Fall 2026 enrollment`, time: '1w ago' }
      ];
    },
    filteredDepartments() {
      const q = (this.deptSearchQuery || '').trim().toLowerCase();
      const statusFilter = this.deptStatusFilter || 'ALL';
      return (this.departmentDetails || []).filter(d => {
        const status = d.status || 'Active';
        if (statusFilter !== 'ALL' && status !== statusFilter) return false;
        if (!q) return true;
        return (
          (d.name || '').toLowerCase().includes(q) ||
          (d.code || '').toLowerCase().includes(q) ||
          (d.hod || '').toLowerCase().includes(q)
        );
      });
    },
    filteredCourses() {
      const list = this.institutionalCourses || [];
      if ((this.courseDeptFilter || 'ALL') === 'ALL') return list;
      return list.filter(c => c.department === this.courseDeptFilter);
    },
    filteredAssessments() {
      const list = this.assessmentsList || [];
      if ((this.assessmentStatusFilter || 'ALL') === 'ALL') return list;
      return list.filter(a => (a.status || 'Live') === this.assessmentStatusFilter);
    },
    selectedDeptPrograms() {
      if (!this.selectedDept) return [];
      const name = this.selectedDept.name.toLowerCase();
      return (this.programsList || []).filter(p => (p.department || '').toLowerCase() === name);
    },
    selectedDeptTeachers() {
      if (!this.selectedDept) return [];
      const name = this.selectedDept.name.toLowerCase();
      return (this.facultyDirectory || []).filter(t => (t.department || '').toLowerCase().includes(name) || name.includes((t.department || '').toLowerCase()));
    },
    selectedDeptStudents() {
      if (!this.selectedDept) return [];
      const name = this.selectedDept.name.toLowerCase();
      return (this.studentsDirectory || []).filter(s => (s.department || '').toLowerCase().includes(name) || name.includes((s.department || '').toLowerCase()));
    },
    selectedDeptCourses() {
      if (!this.selectedDept) return [];
      const name = this.selectedDept.name.toLowerCase();
      return (this.institutionalCourses || []).filter(c => (c.department || '').toLowerCase().includes(name) || name.includes((c.department || '').toLowerCase()));
    },
    selectedDeptAnalytics() {
      if (!this.selectedDept) {
        return { avgScore: 0, passRate: 0, completionRate: 0, totalAssessments: 0, activeAssessments: 0, submissions: 0 };
      }
      const code = (this.selectedDept.code || '').toUpperCase();
      const deptCourses = (this.selectedDeptCourses || []).map(c => c.code);
      const matchedAssessments = (this.assessmentsList || []).filter(a =>
        deptCourses.includes(a.course_code) || (a.course_code || '').toUpperCase().startsWith(code)
      );
      const perfMatch = (this.deptWisePerformanceBars || []).find(b =>
        this.selectedDept.name.toLowerCase().includes(b.label.toLowerCase().split(' ')[0])
      );
      const avgScore = perfMatch ? perfMatch.value : (this.selectedDept.activity ? Math.min(95, Math.max(70, this.selectedDept.activity - 6)) : 80);
      const totalAssessments = matchedAssessments.length || Math.max(4, (this.selectedDept.courses || 1) * 3);
      const activeAssessments = matchedAssessments.filter(a => ['Live', 'Published', 'Scheduled'].includes(a.status)).length || Math.max(2, Math.round(totalAssessments * 0.75));
      const submissions = (this.selectedDept.students || 40) * 2;
      return {
        avgScore,
        passRate: Math.min(96, avgScore + 4),
        completionRate: this.assessmentCompletionRate || 81,
        totalAssessments,
        activeAssessments,
        submissions
      };
    },
    selectedDeptRecentActivity() {
      if (!this.selectedDept) return [];
      const deptName = this.selectedDept.name;
      const firstCourse = (this.selectedDeptCourses || [])[0]?.code || `${this.selectedDept.code}-101`;
      return [
        { title: `Published AI-generated assessment in ${firstCourse}`, time: 'Today' },
        { title: `${(this.selectedDeptTeachers || [])[0]?.full_name || this.selectedDept.hod || 'Department Faculty'} updated course roster`, time: '2d ago' },
        { title: `${deptName} semester quota & enrollment synced`, time: '5d ago' }
      ];
    },
    selectedCourseAssessments() {
      if (!this.selectedCourse) return [];
      const code = (this.selectedCourse.code || '').toUpperCase();
      return (this.assessmentsList || []).filter(a => (a.course_code || '').toUpperCase() === code);
    },
    selectedCourseTabStudents() {
      if (!this.selectedCourse) return [];
      const dept = (this.selectedCourse.department || '').toLowerCase();
      return (this.studentsDirectory || []).filter(s =>
        (s.department || '').toLowerCase().includes(dept) || dept.includes((s.department || '').toLowerCase())
      );
    },
    selectedCourseAssignments() {
      if (!this.selectedCourse) return [];
      const code = (this.selectedCourse.code || '').toUpperCase();
      return (this.courseAssignmentsMap || {})[code] || [];
    },
    selectedCourseAnalytics() {
      if (!this.selectedCourse) {
        return { avgMarks: 0, passRate: 0, completionRate: 0, totalAssessments: 0, activeAssessments: 0, submissions: 0 };
      }
      const code = (this.selectedCourse.code || '').toUpperCase();
      const matchedAssessments = this.selectedCourseAssessments || [];
      const perfBar = (this.coursePerformanceBars || []).find(b => (b.label || '').toUpperCase() === code);
      const avgMarks = perfBar ? perfBar.value : 82;
      const totalAssessments = matchedAssessments.length || 3;
      const activeAssessments = matchedAssessments.filter(a => ['Live', 'Published', 'Scheduled'].includes(a.status)).length || Math.max(1, totalAssessments - 1);
      const submissions = (Number(this.selectedCourse.enrolledStudents) || 35) * totalAssessments;
      return {
        avgMarks,
        passRate: Math.min(97, avgMarks + 5),
        completionRate: this.assessmentCompletionRate || 81,
        totalAssessments,
        activeAssessments,
        submissions
      };
    },
    selectedCourseRecentActivity() {
      if (!this.selectedCourse) return [];
      const teacher = this.selectedCourse.assignedTeacher || 'Assigned Faculty';
      const enrolled = this.selectedCourse.enrolledStudents ?? 0;
      return [
        { title: `${teacher} published an AI-generated assessment for ${this.selectedCourse.code}`, time: 'Today' },
        { title: `${enrolled} student enrollments verified for ${this.selectedCourse.semester || 'Fall 2026'}`, time: '2d ago' },
        { title: `Syllabus & ${(this.selectedCourseAssignments || []).length} assignment(s) updated in ${this.selectedCourse.code}`, time: '5d ago' }
      ];
    }
  },
  methods: {
    openQuickModal(type) {
      this.activeModal = type;
    },
    closeQuickModal() {
      this.activeModal = null;
      this.selectedDept = null;
      this.selectedProgram = null;
      this.selectedCourse = null;
      this.selectedCourseForStudents = null;
    },
    openCourseModal(course, tab = 'overview') {
      this.selectedCourse = course;
      this.courseModalTab = tab;
      this.courseEditForm = {
        code: course.code || '',
        name: course.name || '',
        department: course.department || 'Computer Science',
        program: course.program || 'BSCS',
        semester: course.semester || 'Fall 2026',
        session: course.session || '2026-2027',
        creditHours: course.creditHours ?? 3,
        description: course.description || '',
        assignedTeacher: course.assignedTeacher || '',
        enrolledStudents: course.enrolledStudents ?? 0,
        status: course.status || 'Active'
      };
      this.activeModal = 'course-detail';
    },
    saveCourseEdit() {
      if (!this.selectedCourse) return;
      const oldCode = (this.selectedCourse.code || '').toUpperCase();
      const newCode = (this.courseEditForm.code || '').toUpperCase();
      this.selectedCourse.code = newCode;
      this.selectedCourse.name = this.courseEditForm.name;
      this.selectedCourse.department = this.courseEditForm.department;
      this.selectedCourse.program = this.courseEditForm.program;
      this.selectedCourse.semester = this.courseEditForm.semester;
      this.selectedCourse.session = this.courseEditForm.session;
      this.selectedCourse.creditHours = Number(this.courseEditForm.creditHours) || 3;
      this.selectedCourse.description = this.courseEditForm.description;
      this.selectedCourse.assignedTeacher = this.courseEditForm.assignedTeacher;
      this.selectedCourse.enrolledStudents = Number(this.courseEditForm.enrolledStudents) || 0;
      this.selectedCourse.status = this.courseEditForm.status;
      if (oldCode && newCode && oldCode !== newCode && this.courseAssignmentsMap[oldCode]) {
        this.courseAssignmentsMap[newCode] = this.courseAssignmentsMap[oldCode];
        delete this.courseAssignmentsMap[oldCode];
      }
      this.courseModalTab = 'overview';
    },
    openAssignTeacherModal(course) {
      this.selectedCourse = course;
      this.teacherAssignInput = course.assignedTeacher || '';
      this.activeModal = 'assign-teacher';
    },
    saveAssignedTeacher() {
      if (!this.selectedCourse) return;
      this.selectedCourse.assignedTeacher = this.teacherAssignInput.trim();
      this.closeQuickModal();
    },
    toggleCourseStatus(course) {
      course.status = (course.status || 'Active') === 'Active' ? 'Inactive' : 'Active';
      if (this.selectedCourse && this.selectedCourse.code === course.code) {
        this.courseEditForm.status = course.status;
      }
    },
    addCourseAssignment() {
      if (!this.selectedCourse || !this.newCourseAssignment.title.trim()) return;
      const code = (this.selectedCourse.code || '').toUpperCase();
      if (!this.courseAssignmentsMap[code]) {
        this.courseAssignmentsMap[code] = [];
      }
      this.courseAssignmentsMap[code].unshift({
        id: 'asg-' + Date.now(),
        title: this.newCourseAssignment.title.trim(),
        dueDate: this.newCourseAssignment.dueDate || '2026-12-15',
        maxMarks: Number(this.newCourseAssignment.maxMarks) || 20,
        status: 'Open'
      });
      this.newCourseAssignment = { title: '', dueDate: '2026-12-15', maxMarks: 20 };
    },
    toggleAssignmentStatus(asg) {
      asg.status = asg.status === 'Open' ? 'Closed' : 'Open';
    },
    openProgramModal(prog, tab = 'overview') {
      this.selectedProgram = prog;
      this.programModalTab = tab;
      this.selectedCourseForStudents = null;
      this.programEditForm = {
        code: prog.code || '',
        name: prog.name || '',
        department: prog.department || 'Computer Science',
        degree_level: prog.degree_level || 'BS',
        duration: prog.duration || (prog.degree_level === 'MS' ? '2 Years (4 Sem)' : prog.degree_level === 'PhD' ? '3 Years (6 Sem)' : '4 Years (8 Sem)'),
        coordinator: prog.coordinator || '',
        students: prog.students ?? 0,
        status: prog.status || 'Active'
      };
      this.activeModal = 'program-detail';
    },
    saveProgramEdit() {
      if (!this.selectedProgram) return;
      this.selectedProgram.code = this.programEditForm.code.toUpperCase();
      this.selectedProgram.name = this.programEditForm.name;
      this.selectedProgram.department = this.programEditForm.department;
      this.selectedProgram.degree_level = this.programEditForm.degree_level;
      this.selectedProgram.duration = this.programEditForm.duration;
      this.selectedProgram.coordinator = this.programEditForm.coordinator;
      this.selectedProgram.students = Number(this.programEditForm.students) || 0;
      this.selectedProgram.status = this.programEditForm.status;
      this.programModalTab = 'overview';
    },
    openAssignCoordinatorModal(prog) {
      this.selectedProgram = prog;
      this.coordinatorAssignInput = prog.coordinator || '';
      this.activeModal = 'assign-coordinator';
    },
    saveAssignedCoordinator() {
      if (!this.selectedProgram) return;
      this.selectedProgram.coordinator = this.coordinatorAssignInput.trim();
      this.closeQuickModal();
    },
    openDeptModal(dept, tab = 'overview') {
      this.selectedDept = dept;
      this.deptModalTab = tab;
      this.deptEditForm = {
        code: dept.code || '',
        name: dept.name || '',
        hod: dept.hod || '',
        description: dept.description || '',
        status: dept.status || 'Active'
      };
      this.activeModal = 'dept-detail';
    },
    openAssignHodModal(dept) {
      this.selectedDept = dept;
      this.hodAssignInput = dept.hod || '';
      this.activeModal = 'assign-hod';
    },
    saveAssignedHod() {
      if (!this.selectedDept) return;
      this.selectedDept.hod = this.hodAssignInput.trim();
      this.closeQuickModal();
    },
    saveDeptEdit() {
      if (!this.selectedDept) return;
      this.selectedDept.code = this.deptEditForm.code.toUpperCase();
      this.selectedDept.name = this.deptEditForm.name;
      this.selectedDept.hod = this.deptEditForm.hod;
      this.selectedDept.description = this.deptEditForm.description;
      this.selectedDept.status = this.deptEditForm.status;
      this.deptModalTab = 'overview';
    },
    async addProgramToDept() {
      if (!this.selectedDept || !this.deptNewProgram.code || !this.deptNewProgram.name) return;
      let created = {
        code: this.deptNewProgram.code.toUpperCase(),
        name: this.deptNewProgram.name,
        degree_level: this.deptNewProgram.degree_level || 'BS',
        department: this.selectedDept.name
      };
      try {
        const res = await apiFetch('/programs', { method: 'POST', body: JSON.stringify(created) });
        if (res?.program) created = { ...res.program, department: this.selectedDept.name };
      } catch {
        // Fallback optimistic UI update
      }
      this.programsList.unshift(created);
      this.selectedDept.programs = (Number(this.selectedDept.programs) || 0) + 1;
      this.summaryMetrics.totalPrograms = Number(this.summaryMetrics.totalPrograms) + 1;
      this.deptNewProgram = { code: '', name: '', degree_level: 'BS' };
    },
    removeProgramFromDept(prog) {
      this.programsList = this.programsList.filter(p => p.code !== prog.code);
      if (this.selectedDept && (Number(this.selectedDept.programs) || 0) > 0) {
        this.selectedDept.programs = Number(this.selectedDept.programs) - 1;
      }
    },
    toggleDepartmentStatus(dept) {
      dept.status = (dept.status || 'Active') === 'Active' ? 'Inactive' : 'Active';
      if (this.selectedDept && this.selectedDept.code === dept.code) {
        this.deptEditForm.status = dept.status;
      }
    },
    async submitNewDept() {
      if (!this.newDept.code || !this.newDept.name) return;
      try {
        await apiFetch('/departments', { method: 'POST', body: JSON.stringify({ code: this.newDept.code, name: this.newDept.name }) });
      } catch {
        // Fallback optimistic UI update if unauthenticated
      }
      this.departmentDetails.push({
        code: this.newDept.code.toUpperCase(),
        name: this.newDept.name,
        hod: this.newDept.hod || '',
        description: this.newDept.description || '',
        programs: 0,
        students: 0,
        teachers: 0,
        courses: 0,
        activity: 100,
        status: this.newDept.status || 'Active'
      });
      this.summaryMetrics.totalDepartments = Number(this.summaryMetrics.totalDepartments) + 1;
      this.newDept = { code: '', name: '', hod: '', description: '', status: 'Active' };
      this.closeQuickModal();
    },
    async submitNewProgram() {
      if (!this.newProgram.code || !this.newProgram.name) return;
      let created = {
        ...this.newProgram,
        code: this.newProgram.code.toUpperCase(),
        students: Number(this.newProgram.students) || 0
      };
      try {
        const res = await apiFetch('/programs', { method: 'POST', body: JSON.stringify({ code: created.code, name: created.name, degree_level: created.degree_level }) });
        if (res?.program) created = { ...created, ...res.program };
      } catch {
        // Fallback optimistic UI update
      }
      this.programsList.unshift(created);
      this.summaryMetrics.totalPrograms = Number(this.summaryMetrics.totalPrograms) + 1;
      this.newProgram = { code: '', name: '', department: 'Computer Science', degree_level: 'BS', duration: '4 Years (8 Sem)', coordinator: '', students: 0, status: 'Active' };
      this.closeQuickModal();
    },
    async submitNewCourse() {
      if (!this.newCourse.code || !this.newCourse.name) return;
      let createdCourse = {
        ...this.newCourse,
        code: this.newCourse.code.toUpperCase(),
        creditHours: Number(this.newCourse.creditHours) || 3,
        enrolledStudents: 0
      };
      try {
        const res = await apiFetch('/courses', {
          method: 'POST',
          body: JSON.stringify({
            code: createdCourse.code,
            name: createdCourse.name,
            department: createdCourse.department,
            semester: createdCourse.semester
          })
        });
        if (res?.course) createdCourse = { ...createdCourse, ...res.course };
      } catch {
        // Fallback optimistic UI update
      }
      this.institutionalCourses.unshift(createdCourse);
      this.summaryMetrics.totalCourses = this.institutionalCourses.length;
      this.newCourse = { code: '', name: '', department: 'Computer Science', program: 'BSCS', semester: 'Fall 2026', session: '2026-2027', creditHours: 3, description: '', assignedTeacher: '', status: 'Active' };
      this.closeQuickModal();
    },
    saveSubscriptionSettings() {
      const alloc = Number(this.subscriptionPlan.semesterAllocation) || 500;
      this.aiUsageSummary.totalAllocation = alloc;
      this.aiUsageSummary.remainingAllocation = Math.max(0, alloc - this.aiUsageSummary.thisSemester);
      this.closeQuickModal();
      alert(`Subscription updated: ${this.subscriptionPlan.name} (${alloc} AI runs / semester).`);
    },
    saveUniversitySettings() {
      this.subscriptionPlan.dailyCourseLimit = Number(this.universitySettings.defaultDailyQuota) || 3;
      this.universitySettings.savedMessage = 'Preferences saved.';
      setTimeout(() => {
        this.universitySettings.savedMessage = '';
      }, 3000);
    },
    exportAcademicReportCsv() {
      const rows = [
        ['Department', 'Average Score (%)', 'Students', 'Faculty', 'Courses'],
        ...this.deptWisePerformanceBars.map((d, idx) => {
          const detail = this.departmentDetails[idx] || {};
          return [d.label, d.value, detail.students || 0, detail.teachers || 0, detail.courses || 0];
        })
      ];
      const csv = rows.map(r => r.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ptut-academic-report.csv';
      a.click();
      URL.revokeObjectURL(url);
    },
    async sendInvite() {
      if (!this.inviteEmail) {
        alert('Please enter a valid faculty email address.');
        return;
      }
      try {
        await apiFetch('/invitations', {
          method: 'POST',
          body: JSON.stringify({ email: this.inviteEmail, department: this.inviteDepartment })
        });
        this.facultyDirectory.unshift({
          full_name: this.inviteEmail.split('@')[0],
          email: this.inviteEmail,
          department: this.inviteDepartment,
          role: 'teacher',
          status: 'Invited'
        });
        alert(`Invitation link successfully sent and recorded for ${this.inviteEmail}`);
        this.inviteEmail = '';
      } catch (err) {
        alert(err.message || 'Sign in as an Admin to send invitations.');
      }
    }
  },
  async mounted() {
    try {
      const coursesRes = await apiFetch('/courses');
      if (coursesRes?.success && Array.isArray(coursesRes.courses) && coursesRes.courses.length > 0) {
        this.institutionalCourses = coursesRes.courses;
        this.summaryMetrics.totalCourses = coursesRes.courses.length;
        const uniqueDepts = new Set(coursesRes.courses.map(c => c.department).filter(Boolean));
        if (uniqueDepts.size > 0) {
          this.summaryMetrics.totalDepartments = uniqueDepts.size;
        }
      }
    } catch {
      // Keep defaults
    }
    try {
      const res = await apiFetch('/admin/overview');
      if (res?.success && res.counts) {
        if (res.counts.departments) this.summaryMetrics.totalDepartments = res.counts.departments;
        if (res.counts.programs) this.summaryMetrics.totalPrograms = res.counts.programs;
        if (res.counts.courses !== undefined) this.summaryMetrics.totalCourses = res.counts.courses;
        if (res.counts.teachers > 0) this.summaryMetrics.totalTeachers = res.counts.teachers;
        if (res.counts.students > 0) this.summaryMetrics.totalStudents = res.counts.students;
        if (res.counts.activeAssessments !== undefined) this.summaryMetrics.activeAssessments = res.counts.activeAssessments;
      }
      if (res?.success && Array.isArray(res.profiles) && res.profiles.length > 0) {
        const teachers = res.profiles.filter(p => p.role === 'teacher');
        if (teachers.length > 0) {
          this.facultyDirectory = teachers;
        }
        const enrolledStudents = res.profiles.filter(p => p.role === 'student');
        if (enrolledStudents.length > 0) {
          this.studentsDirectory = enrolledStudents;
        }
        const students = enrolledStudents.length;
        const faculty = teachers.length;
        const admins = res.profiles.filter(p => p.role === 'admin' || p.role === 'superadmin').length;
        const total = students + faculty + admins;
        if (total > 0) {
          this.roleDistributionSegments = [
            { label: 'Students', value: Math.round((students / total) * 100), color: '#10B981' },
            { label: 'Faculty', value: Math.round((faculty / total) * 100), color: '#4F46E5' },
            { label: 'Admins', value: Math.max(0, 100 - Math.round((students / total) * 100) - Math.round((faculty / total) * 100)), color: '#F59E0B' }
          ];
        }
      }
      if (res?.success && Array.isArray(res.programs) && res.programs.length > 0) {
        this.programsList = res.programs;
      }
      if (res?.success && Array.isArray(res.assessments) && res.assessments.length > 0) {
        this.assessmentsList = res.assessments;
      }
      if (res?.success && Array.isArray(res.courses) && res.courses.length > 0) {
        this.institutionalCourses = res.courses;
        const deptCourseCounts = {};
        res.courses.forEach(c => {
          const d = (c.department || 'General').replace('Computer Science', 'Comp Sci').replace('Software Engineering', 'Soft Eng').replace('Electrical Engineering', 'Elect Eng');
          deptCourseCounts[d] = (deptCourseCounts[d] || 0) + 1;
        });
        this.courseActivityBars = Object.entries(deptCourseCounts).map(([label, value]) => ({
          label,
          value,
          sub: 'Fall 2026'
        }));
      }
      if (res?.success && res.counts) {
        if ((res.counts.assessments || 0) > 0 || (res.counts.submissions || 0) > 0) {
          this.assessmentActivityBars = [
            { label: 'Created', value: res.counts.assessments || 0, sub: 'Total' },
            { label: 'Published', value: res.counts.activeAssessments || 0, sub: 'Live' },
            { label: 'Completed', value: res.counts.submissions || 0, sub: 'Submitted' }
          ];
          const quotaSum = Array.isArray(res.quotas) ? res.quotas.reduce((s, q) => s + (Number(q.used_count) || 0), 0) : 0;
          const totalUsed = Math.max(res.counts.assessments || 0, quotaSum);
          if (totalUsed > 0) {
            this.aiUsageSummary.thisSemester = totalUsed;
            this.aiUsageSummary.thisMonth = totalUsed;
            this.aiUsageSummary.remainingAllocation = Math.max(0, this.aiUsageSummary.totalAllocation - totalUsed);
          }
        }
        if ((res.counts.teachers || 0) > 0) {
          this.facultyOverviewSegments = [
            { label: 'Active Teaching', value: res.counts.teachers, color: '#F59E0B' },
            { label: 'Admins', value: Math.max(1, (res.counts.users || 0) - res.counts.teachers - (res.counts.students || 0)), color: '#4F46E5' }
          ];
        }
      }
      if (res?.success && Array.isArray(res.submissions) && res.submissions.length > 0) {
        const graded = res.submissions.filter(s => s.percentage !== null && s.percentage !== undefined);
        if (graded.length > 0) {
          this.hasRealGradingData = true;
          const passed = graded.filter(s => Number(s.percentage) >= 50).length;
          const passPct = Math.round((passed / graded.length) * 100);
          this.passFailSegments = [
            { label: 'Passed (>=50%)', value: passPct, color: '#10B981' },
            { label: 'Failed (<50%)', value: 100 - passPct, color: '#EF4444' }
          ];

          const courseTotals = {};
          graded.forEach(s => {
            const code = s.course_code || 'General';
            if (!courseTotals[code]) courseTotals[code] = { sum: 0, count: 0 };
            courseTotals[code].sum += Number(s.percentage) || 0;
            courseTotals[code].count += 1;
          });
          const liveCourseBars = Object.entries(courseTotals).map(([label, agg]) => ({
            label,
            value: Math.round(agg.sum / agg.count),
            sub: `${agg.count} graded`
          }));
          if (liveCourseBars.length > 0) {
            this.coursePerformanceBars = liveCourseBars;
          }
        }
      }
    } catch {
      // Keep default analytics when not signed in as admin
    }
  }
}
</script>
