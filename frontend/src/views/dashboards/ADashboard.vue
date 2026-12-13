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
          <div class="flex items-center gap-1.5 min-w-0">
            <img
              v-if="universitySettings.logoUrl"
              :src="universitySettings.logoUrl"
              :alt="universitySettings.name"
              class="w-4 h-4 rounded-sm bg-white object-contain p-0.5 shrink-0"
            />
            <span class="text-xs text-slate-400 font-medium truncate block">University Portal</span>
          </div>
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
          @click="activeTab = 'admins'"
          :class="activeTab === 'admins' ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span class="truncate">Authorized Admins</span>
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
        <div
          @click="activeTab = 'settings'"
          title="Open Administrator Profile"
          class="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-slate-800/60 cursor-pointer transition-colors"
        >
          <div class="w-9 h-9 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden border border-slate-700">
            <img v-if="adminProfile.avatarUrl" :src="adminProfile.avatarUrl" :alt="adminProfile.full_name" class="w-full h-full object-cover" />
            <span v-else>{{ adminInitials }}</span>
          </div>
          <div class="overflow-hidden">
            <div class="text-sm font-semibold text-white truncate">{{ adminProfile.full_name || 'Administrator' }}</div>
            <div class="text-xs text-slate-400 truncate">{{ adminProfile.designation || 'PTUT Academic Affairs' }}</div>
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
          <button
            v-if="universitySettings.logoUrl"
            type="button"
            @click="activeTab = 'settings'"
            title="University Profile & Branding"
            class="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full transition-colors"
          >
            <img :src="universitySettings.logoUrl" :alt="universitySettings.name" class="w-5 h-5 rounded object-contain bg-white" />
            <span class="text-xs font-semibold text-slate-700 max-w-[140px] truncate">{{ universitySettings.domain || 'PTUT' }}</span>
          </button>
          <NightModeToggle compact />
          <span class="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-200/60">
            Privacy Policy Active: Aggregate Only
          </span>
          <button
            type="button"
            @click="activeTab = 'settings'"
            :title="adminProfile.full_name || 'Administrator Profile'"
            class="w-9 h-9 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs overflow-hidden border border-slate-200 hover:ring-2 hover:ring-amber-400 transition-all shrink-0"
          >
            <img v-if="adminProfile.avatarUrl" :src="adminProfile.avatarUrl" :alt="adminProfile.full_name" class="w-full h-full object-cover" />
            <span v-else>{{ adminInitials }}</span>
          </button>
        </div>
      </header>

      <!-- Main Bento Canvas (Max Width 1440px, Gutter 24px) -->
      <div class="max-w-[1440px] mx-auto p-5 lg:p-6 space-y-4">
        <div>
          <h2 class="text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">{{ activeTabMeta.title }}</h2>
          <p class="text-[14px] leading-[20px] text-slate-500">{{ activeTabMeta.subtitle }}</p>
        </div>

        <!-- TAB: OVERVIEW & ANALYTICS -->
        <div v-if="activeTab === 'dashboard'" class="space-y-4">
          <!-- Institutional Identity Banner (shown when University Logo is uploaded) -->
          <div v-if="universitySettings.logoUrl" class="bg-white border border-slate-200 rounded-xl px-5 py-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="w-11 h-11 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-2xs">
                <img :src="universitySettings.logoUrl" :alt="universitySettings.name" class="w-full h-full object-contain" />
              </div>
              <div class="min-w-0">
                <div class="text-sm font-bold text-[#0F172A] truncate">{{ universitySettings.name }}</div>
                <div class="text-xs text-slate-500 truncate">{{ universitySettings.domain }} • {{ universitySettings.academicTerm }}</div>
              </div>
            </div>
            <div class="flex items-center gap-2.5 shrink-0">
              <div v-if="adminProfile.avatarUrl" class="w-7 h-7 rounded-full overflow-hidden border border-slate-200">
                <img :src="adminProfile.avatarUrl" :alt="adminProfile.full_name" class="w-full h-full object-cover" />
              </div>
              <span class="text-xs font-medium text-slate-600">{{ adminProfile.full_name }}</span>
            </div>
          </div>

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
                @click="activeModal = 'import-dept'"
                class="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-indigo-50/70 hover:bg-indigo-100 hover:border-indigo-200 transition-all text-left text-xs font-semibold"
              >
                <span class="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-slate-900 truncate">Import Depts</div>
                  <div class="text-[10px] text-indigo-600 truncate">from CSV</div>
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
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <!-- 8-Column Primary Analytics Area -->
            <div class="lg:col-span-8 space-y-4">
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
            <div class="lg:col-span-4 space-y-4">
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
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <!-- Department Overview -->
              <div class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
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
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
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
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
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
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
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
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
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
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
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
        <div v-if="activeTab === 'departments'" class="space-y-4">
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
                  @click="exportDepartmentsCsv"
                  class="h-[38px] px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  Export CSV
                </button>
                <button
                  type="button"
                  @click="activeModal = 'import-dept'"
                  class="h-[38px] px-3 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  Import CSV
                </button>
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
        <div v-if="activeTab === 'programs'" class="space-y-4">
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
                  @click="exportProgramsCsv"
                  class="h-[38px] px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  Export CSV
                </button>
                <button
                  type="button"
                  @click="activeModal = 'import-program'"
                  class="h-[38px] px-3 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                >
                  Import CSV
                </button>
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
        <div v-if="activeTab === 'courses'" class="space-y-4">
          <!-- Summary Stats Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiSparkCard
              label="Total Courses"
              :value="(filteredCourses || institutionalCourses || []).length"
              subtext="Across all departments"
              trend="Active"
              trendType="up"
              color="#4F46E5"
              :sparkline="[4, 4, 4, 4, 4, 4]"
            />
            <KpiSparkCard
              label="Total Enrollment"
              :value="(filteredCourses || institutionalCourses || []).reduce((sum, c) => sum + (c.enrolledStudents || 0), 0)"
              subtext="Students enrolled"
              trend="Growing"
              trendType="up"
              color="#10B981"
              :sparkline="[120, 145, 160, 180, 200, 220]"
            />
            <KpiSparkCard
              label="Active Courses"
              :value="(filteredCourses || institutionalCourses || []).filter(c => (c.status || 'Active') === 'Active').length"
              subtext="Currently running"
              trend="Live"
              trendType="up"
              color="#0EA5E9"
              :sparkline="[3, 3, 4, 4, 4, 4]"
            />
            <KpiSparkCard
              label="Unassigned"
              :value="(filteredCourses || institutionalCourses || []).filter(c => !c.assignedTeacher || c.assignedTeacher === 'Unassigned').length"
              subtext="Need teacher assignment"
              trend="Action needed"
              trendType="warning"
              color="#F59E0B"
              :sparkline="[2, 1, 1, 0, 0, 0]"
            />
          </div>

          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <!-- Header with Filters & Actions -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">University Course Catalog</h3>
                <p class="text-xs text-slate-500">Manage courses across departments and academic semesters</p>
              </div>
              <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
                <div class="flex items-center gap-2 flex-wrap">
                  <select v-model="courseDeptFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500 min-w-[180px]">
                    <option value="ALL">All Departments</option>
                    <option>Computer Science</option>
                    <option>Software Engineering</option>
                    <option>Electrical Engineering</option>
                    <option>Mechanical Technology</option>
                    <option>Civil Technology</option>
                    <option>Artificial Intelligence</option>
                  </select>
                  <select v-model="courseProgramFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500 min-w-[160px]">
                    <option value="ALL">All Programs</option>
                    <option>BSCS</option>
                    <option>BSSE</option>
                    <option>BSAI</option>
                    <option>BSEE</option>
                    <option>BSET-M</option>
                    <option>BSET-C</option>
                    <option>MSCS</option>
                    <option>MSSE</option>
                  </select>
                  <select v-model="courseSemesterFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500 min-w-[160px]">
                    <option value="ALL">All Semesters</option>
                    <option>Fall 2026</option>
                    <option>Spring 2027</option>
                    <option>Summer 2027</option>
                    <option>Fall 2025</option>
                    <option>Spring 2026</option>
                  </select>
                  <select v-model="courseSessionFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500 min-w-[160px]">
                    <option value="ALL">All Sessions</option>
                    <option>2026-2027</option>
                    <option>2025-2026</option>
                    <option>2027-2028</option>
                  </select>
                  <select v-model="courseStatusFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500 min-w-[140px]">
                    <option value="ALL">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Archived">Archived</option>
                  </select>
                  <select v-model="courseTeacherFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-indigo-500 min-w-[160px]">
                    <option value="ALL">All Teachers</option>
                    <option value="UNASSIGNED">Unassigned</option>
                    <option value="ASSIGNED">Assigned</option>
                  </select>
                </div>
                <div class="flex items-center gap-2">
                  <input
                    type="text"
                    v-model="courseSearchQuery"
                    placeholder="Search course code, title..."
                    class="h-[38px] px-3.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-indigo-500 bg-white w-full sm:w-64"
                  />
                  <button
                    type="button"
                    @click="exportCoursesCsv"
                    class="h-[38px] px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    Export CSV
                  </button>
                  <button
                    type="button"
                    @click="activeModal = 'import-course'"
                    class="h-[38px] px-3 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    Import CSV
                  </button>
                  <button
                    type="button"
                    @click="openQuickModal('course')"
                    class="h-[38px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    + Add Course
                  </button>
                </div>
              </div>
            </div>

            <!-- View Toggle -->
            <div class="flex items-center gap-2">
              <span class="text-xs text-slate-500">View:</span>
              <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  @click="courseViewMode = 'cards'"
                  :class="courseViewMode === 'cards' ? 'bg-white text-indigo-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                  class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                  <span class="hidden sm:inline">Cards</span>
                </button>
                <button
                  type="button"
                  @click="courseViewMode = 'table'"
                  :class="courseViewMode === 'table' ? 'bg-white text-indigo-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                  class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                  <span class="hidden sm:inline">Table</span>
                </button>
              </div>
              <span class="text-xs text-slate-400 ml-auto">{{ (filteredCourses || institutionalCourses || []).length }} courses</span>
            </div>

            <!-- Card Grid View -->
            <div v-if="courseViewMode === 'cards'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <div
                v-for="course in (filteredCourses || institutionalCourses || [])"
                :key="course.code"
                class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col"
                :class="(course.status || 'Active') === 'Active' ? '' : 'opacity-70 bg-slate-50/50'"
              >
                <!-- Course Header -->
                <div class="flex items-start justify-between gap-2 mb-3">
                  <div class="flex-1 min-w-0">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-50 text-indigo-700 border border-indigo-100 whitespace-nowrap">
                      {{ course.code }}
                    </span>
                    <h4 class="text-sm font-bold text-slate-900 mt-1.5 leading-snug truncate">{{ course.name }}</h4>
                  </div>
                  <span
                    :class="(course.status || 'Active') === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-100 text-slate-600 border-slate-200'"
                    class="px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap shrink-0"
                  >
                    {{ course.status || 'Active' }}
                  </span>
                </div>

                <!-- Course Details Grid -->
                <div class="space-y-2 text-xs flex-1">
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                    <span class="truncate font-medium">{{ course.department || 'Computer Science' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/></svg>
                    <span class="truncate font-mono font-medium">{{ course.program || 'BSCS' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <span class="font-mono font-medium">{{ course.semester || 'Fall 2026' }} · {{ course.session || '2026-2027' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
                    <span class="font-mono font-medium">{{ course.creditHours ?? 3 }} Credit Hours</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H2v-2a4 4 0 014-4h6a4 4 0 014 4v2M12 11a4 4 0 100-8 4 4 0 000 8zm6-2a3 3 0 100-6 3 3 0 000 6z"/></svg>
                    <span class="truncate">{{ course.assignedTeacher || 'Unassigned' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                    <span class="font-mono font-bold text-slate-900">{{ course.enrolledStudents ?? 0 }} Enrolled</span>
                  </div>
                  <div class="pt-2 border-t border-slate-100">
                    <span class="text-[10px] text-slate-400 font-medium">Description</span>
                    <p class="text-xs text-slate-600 mt-1 line-clamp-2">{{ course.description || 'No description provided.' }}</p>
                  </div>
                </div>

                <!-- Quick Stats -->
                <div class="pt-3 border-t border-slate-100 grid grid-cols-3 gap-3 text-center">
                  <div class="p-2 rounded-lg bg-slate-50">
                    <div class="text-xs font-bold text-violet-700">{{ course.assessmentCount || 0 }}</div>
                    <div class="text-[10px] text-slate-500">Assessments</div>
                  </div>
                  <div class="p-2 rounded-lg bg-slate-50">
                    <div class="text-xs font-bold text-emerald-700">{{ course.avgScore !== undefined ? course.avgScore + '%' : '—' }}</div>
                    <div class="text-[10px] text-slate-500">Avg Score</div>
                  </div>
                  <div class="p-2 rounded-lg bg-slate-50">
                    <div class="text-xs font-bold text-indigo-700">{{ course.activityScore || '—' }}</div>
                    <div class="text-[10px] text-slate-500">Activity</div>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="pt-3 mt-auto border-t border-slate-100 flex flex-wrap gap-2">
                  <div class="relative flex-1 min-w-[120px]">
                    <button
                      type="button"
                      @click.stop="openCourseActionMenu(course, $event)"
                      class="w-full px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
                      <span>Actions</span>
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    <!-- Dropdown Menu -->
                    <div
                      v-show="courseActionMenuOpen === course.code"
                      @click.stop
                      :style="actionMenuStyle"
                      class="fixed bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-[60] min-w-[185px]"
                    >
                      <button
                        type="button"
                        @click="openCourseModal(course, 'overview'); courseActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        View Full Details
                      </button>
                      <button
                        type="button"
                        @click="openCourseModal(course, 'edit'); courseActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                        Edit Course
                      </button>
                      <button
                        type="button"
                        @click="openAssignTeacherModal(course); courseActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 21a8 8 0 0116 0"/></svg>
                        Assign Teacher
                      </button>
                      <button
                        type="button"
                        @click="openCourseModal(course, 'students'); courseActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                        View Students
                      </button>
                      <button
                        type="button"
                        @click="openCourseModal(course, 'assignments'); courseActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                        Manage Assignments
                      </button>
                      <button
                        type="button"
                        @click="openCourseModal(course, 'assessments'); courseActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                        View Assessments
                      </button>
                      <hr class="my-1 border-slate-100">
                      <button
                        type="button"
                        @click="toggleCourseStatus(course); courseActionMenuOpen = null"
                        :class="(course.status || 'Active') === 'Active' ? 'text-red-600' : 'text-emerald-600'"
                        class="w-full px-3 py-2 text-left text-xs font-medium hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4" :class="(course.status || 'Active') === 'Active' ? 'text-red-600' : 'text-emerald-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="(course.status || 'Active') === 'Active' ? 'M6 18L18 6M6 6l12 12' : 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'"/></svg>
                        {{ (course.status || 'Active') === 'Active' ? 'Deactivate' : 'Activate' }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="(filteredCourses || institutionalCourses || []).length === 0" class="col-span-full py-12 text-center">
                <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                <p class="text-slate-500">No courses match the selected filters.</p>
                <button
                  type="button"
                  @click="courseDeptFilter = 'ALL'; courseProgramFilter = 'ALL'; courseSemesterFilter = 'ALL'; courseSessionFilter = 'ALL'; courseStatusFilter = 'ALL'; courseTeacherFilter = 'ALL'; courseSearchQuery = ''"
                  class="mt-2 text-xs font-bold text-indigo-600 hover:text-indigo-800"
                >
                  Clear filters
                </button>
              </div>
            </div>

            <!-- Table View (Compact) -->
            <div v-else class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-3">Code</th>
                    <th class="py-3 px-3">Course Title</th>
                    <th class="py-3 px-3">Department</th>
                    <th class="py-3 px-3">Program</th>
                    <th class="py-3 px-3 hidden md:table-cell">Semester</th>
                    <th class="py-3 px-3 hidden lg:table-cell">Session</th>
                    <th class="py-3 px-3 hidden lg:table-cell">Cr Hrs</th>
                    <th class="py-3 px-3 hidden xl:table-cell">Teacher</th>
                    <th class="py-3 px-3">Enrolled</th>
                    <th class="py-3 px-3 hidden xl:table-cell">Avg Score</th>
                    <th class="py-3 px-3">Status</th>
                    <th class="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-xs">
                  <tr v-for="course in (filteredCourses || institutionalCourses)" :key="course.code" class="hover:bg-slate-50/70">
                    <td class="py-3 px-3 font-mono font-bold text-indigo-700 whitespace-nowrap">{{ course.code }}</td>
                    <td class="py-3 px-3 font-semibold text-slate-900 max-w-[200px] truncate">{{ course.name }}</td>
                    <td class="py-3 px-3 text-slate-600">{{ course.department || 'Computer Science' }}</td>
                    <td class="py-3 px-3 font-mono text-slate-700">{{ course.program || 'BSCS' }}</td>
                    <td class="py-3 px-3 text-slate-600 whitespace-nowrap hidden md:table-cell">{{ course.semester || 'Fall 2026' }}</td>
                    <td class="py-3 px-3 text-slate-600 whitespace-nowrap hidden lg:table-cell">{{ course.session || '2026-2027' }}</td>
                    <td class="py-3 px-3 font-mono text-slate-700 hidden lg:table-cell">{{ course.creditHours ?? 3 }}</td>
                    <td class="py-3 px-3 text-slate-700 hidden xl:table-cell">{{ course.assignedTeacher || 'Unassigned' }}</td>
                    <td class="py-3 px-3 font-mono font-bold text-slate-900">{{ course.enrolledStudents ?? 0 }}</td>
                    <td class="py-3 px-3 font-mono font-bold text-emerald-700 hidden xl:table-cell">{{ course.avgScore !== undefined ? course.avgScore + '%' : '—' }}</td>
                    <td class="py-3 px-3">
                      <span
                        :class="(course.status || 'Active') === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'"
                        class="px-2.5 py-0.5 rounded-full font-semibold"
                      >
                        {{ course.status || 'Active' }}
                      </span>
                    </td>
                    <td class="py-3 px-3 text-right">
                      <div class="relative inline-flex">
                        <button
                          type="button"
                          @click.stop="openCourseActionMenu(course, $event)"
                          class="px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50 transition-colors flex items-center gap-1.5"
                        >
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
                          <span class="hidden sm:inline">Actions</span>
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div
                          v-show="courseActionMenuOpen === course.code"
                          @click.stop
                          :style="actionMenuStyle"
                          class="fixed bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-[60] min-w-[185px]"
                        >
                          <button
                            type="button"
                            @click="openCourseModal(course, 'overview'); courseActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Full Details
                          </button>
                          <button
                            type="button"
                            @click="openCourseModal(course, 'edit'); courseActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Edit Course
                          </button>
                          <button
                            type="button"
                            @click="openAssignTeacherModal(course); courseActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Assign Teacher
                          </button>
                          <button
                            type="button"
                            @click="openCourseModal(course, 'students'); courseActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Students
                          </button>
                          <button
                            type="button"
                            @click="openCourseModal(course, 'assignments'); courseActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Manage Assignments
                          </button>
                          <button
                            type="button"
                            @click="openCourseModal(course, 'assessments'); courseActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Assessments
                          </button>
                          <hr class="my-1 border-slate-100">
                          <button
                            type="button"
                            @click="toggleCourseStatus(course); courseActionMenuOpen = null"
                            :class="(course.status || 'Active') === 'Active' ? 'text-red-600' : 'text-emerald-600'"
                            class="w-full px-3 py-2 text-left text-xs font-medium hover:bg-slate-50"
                          >
                            {{ (course.status || 'Active') === 'Active' ? 'Deactivate' : 'Activate' }}
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-if="(filteredCourses || institutionalCourses || []).length === 0" class="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl mt-3">
                No courses match the selected filters.
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: FACULTY & TEACHERS -->
        <div v-if="activeTab === 'teachers'" class="space-y-4">
          <!-- Summary Stats Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiSparkCard
              label="Total Faculty"
              :value="facultyDirectory.length"
              subtext="Verified teacher accounts"
              trend="Active"
              trendType="up"
              color="#4F46E5"
              :sparkline="[3, 4, 4, 5, 5, 6]"
            />
            <KpiSparkCard
              label="Departments"
              :value="new Set(facultyDirectory.map(f => f.department).filter(Boolean)).size"
              subtext="Covered by faculty"
              trend="Diverse"
              trendType="up"
              color="#10B981"
              :sparkline="[2, 3, 3, 4, 4, 4]"
            />
            <KpiSparkCard
              label="Active Faculty"
              :value="facultyDirectory.filter(f => (f.status || 'Active') === 'Active').length"
              subtext="Currently teaching"
              trend="Live"
              trendType="up"
              color="#0EA5E9"
              :sparkline="[3, 3, 4, 4, 4, 4]"
            />
            <KpiSparkCard
              label="Pending Invites"
              :value="facultyDirectory.filter(f => (f.status || 'Active') === 'Invited').length"
              subtext="Awaiting acceptance"
              trend="Action needed"
              trendType="warning"
              color="#F59E0B"
              :sparkline="[1, 0, 1, 0, 0, 0]"
            />
          </div>

          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <!-- Header with Filters & Actions -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Faculty & Teachers Directory</h3>
                <p class="text-xs text-slate-500">Manage verified teacher accounts, departmental roles, and course assignments</p>
              </div>
              <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
                <div class="flex items-center gap-2 flex-wrap">
                  <select v-model="teacherDeptFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[180px]">
                    <option value="ALL">All Departments</option>
                    <option>Computer Science</option>
                    <option>Software Engineering</option>
                    <option>Electrical Engineering</option>
                    <option>Mechanical Technology</option>
                    <option>Civil Technology</option>
                    <option>Artificial Intelligence</option>
                  </select>
                  <select v-model="teacherCourseFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[160px]">
                    <option value="ALL">All Courses</option>
                    <option>CS-401</option>
                    <option>SE-302</option>
                    <option>CS-205</option>
                    <option>EE-210</option>
                  </select>
                  <select v-model="teacherStatusFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[140px]">
                    <option value="ALL">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Invited">Invited</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                  <select v-model="teacherRoleFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[140px]">
                    <option value="ALL">All Roles</option>
                    <option value="teacher">Teacher</option>
                    <option value="professor">Professor</option>
                    <option value="associate_professor">Associate Professor</option>
                    <option value="assistant_professor">Assistant Professor</option>
                    <option value="lecturer">Lecturer</option>
                  </select>
                </div>
                <div class="flex items-center gap-2">
                  <input
                    type="text"
                    v-model="teacherSearchQuery"
                    placeholder="Search by name, email..."
                    class="h-[38px] px-3.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-amber-500 bg-white w-full sm:w-64"
                  />
                  <button
                    type="button"
                    @click="exportTeachersCsv"
                    class="h-[38px] px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    Export CSV
                  </button>
                  <button
                    type="button"
                    @click="activeModal = 'import-teacher'"
                    class="h-[38px] px-3 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    Import CSV
                  </button>
                  <button
                    @click="openQuickModal('invite')"
                    class="h-[38px] px-4 bg-[#F59E0B] hover:bg-amber-600 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    + Invite Faculty
                  </button>
                </div>
              </div>
            </div>

            <!-- View Toggle -->
            <div class="flex items-center gap-2">
              <span class="text-xs text-slate-500">View:</span>
              <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  @click="teacherViewMode = 'cards'"
                  :class="teacherViewMode === 'cards' ? 'bg-white text-amber-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                  class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                  <span class="hidden sm:inline">Cards</span>
                </button>
                <button
                  type="button"
                  @click="teacherViewMode = 'table'"
                  :class="teacherViewMode === 'table' ? 'bg-white text-amber-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                  class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                  <span class="hidden sm:inline">Table</span>
                </button>
              </div>
              <span class="text-xs text-slate-400 ml-auto">{{ filteredFaculty.length }} faculty</span>
            </div>

            <!-- Card Grid View -->
            <div v-if="teacherViewMode === 'cards'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <div
                v-for="member in filteredFaculty"
                :key="member.email"
                class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col"
                :class="(member.status || 'Active') === 'Active' ? '' : 'opacity-70 bg-slate-50/50'"
              >
                <!-- Faculty Header -->
                <div class="flex items-center gap-3 mb-3">
                  <div class="w-10 h-10 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {{ (member.full_name || member.name || 'T').charAt(0) }}
                  </div>
                  <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-bold text-slate-900 truncate">{{ member.full_name || member.name }}</h4>
                    <div class="text-xs text-slate-500 font-mono truncate">{{ member.email }}</div>
                    <div class="text-[10px] text-slate-400 font-mono">Faculty ID: {{ member.facultyId || 'TCH-' + (member.email?.split('@')[0] || '000') }}</div>
                  </div>
                  <span
                    :class="(member.status || 'Active') === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : (member.status || 'Active') === 'Invited' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-slate-100 text-slate-600 border-slate-200'"
                    class="px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap shrink-0"
                  >
                    {{ member.status || 'Active' }}
                  </span>
                </div>

                <!-- Faculty Details -->
                <div class="space-y-2 text-xs flex-1">
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                    <span class="truncate font-medium">{{ member.department || 'Computer Science' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                    <span
                      class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-700 capitalize"
                    >
                      {{ member.role || 'teacher' }}
                    </span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600" v-if="member.courses && member.courses.length > 0">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                    <span class="font-mono font-medium">{{ member.courses.length }} Courses</span>
                    <span class="text-slate-400">|</span>
                    <span class="font-mono font-medium">{{ member.assessmentsCreated || 0 }} Assessments</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600" v-if="member.totalStudents">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                    <span class="font-mono font-bold text-slate-900">{{ member.totalStudents }} Students</span>
                    <span class="text-slate-400">|</span>
                    <span class="font-mono font-medium text-indigo-600">{{ member.aiGenerationsUsed || 0 }} AI Gens</span>
                  </div>
                </div>

                <!-- Quick Stats -->
                <div class="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
                  <div class="p-2 rounded-lg bg-slate-50">
                    <div class="font-bold text-violet-700">{{ member.assessmentsCreated || 0 }}</div>
                    <div class="text-[10px] text-slate-500">Assessments</div>
                  </div>
                  <div class="p-2 rounded-lg bg-slate-50">
                    <div class="font-bold text-emerald-700">{{ member.totalStudents || 0 }}</div>
                    <div class="text-[10px] text-slate-500">Students</div>
                  </div>
                  <div class="p-2 rounded-lg bg-slate-50">
                    <div class="font-bold text-indigo-700">{{ member.aiGenerationsUsed || 0 }}</div>
                    <div class="text-[10px] text-slate-500">AI Used</div>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="pt-3 mt-auto border-t border-slate-100 flex flex-wrap gap-2">
                  <div class="relative flex-1 min-w-[100px]">
                    <button
                      type="button"
                      @click.stop="openTeacherActionMenu(member, $event)"
                      class="w-full px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
                      <span>Actions</span>
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    <div
                      v-show="teacherActionMenuOpen === member.email"
                      @click.stop
                      :style="actionMenuStyle"
                      class="fixed bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-[60] min-w-[195px]"
                    >
                      <button
                        type="button"
                        @click="openTeacherDetailModal(member); teacherActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        View Profile
                      </button>
                      <button
                        type="button"
                        @click="openTeacherDetailModal(member, 'edit'); teacherActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                        Edit Profile
                      </button>
                      <button
                        type="button"
                        @click="openAssignCoursesModal(member); teacherActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                        Assign Courses
                      </button>
                      <button
                        type="button"
                        @click="openTeacherDetailModal(member, 'courses'); teacherActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                        View Courses
                      </button>
                      <button
                        type="button"
                        @click="openTeacherDetailModal(member, 'assessments'); teacherActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                        View Assessment Activity
                      </button>
                      <button
                        type="button"
                        @click="openTeacherDetailModal(member, 'ai-usage'); teacherActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                        View AI Usage
                      </button>
                      <button
                        type="button"
                        @click="openTeacherDetailModal(member, 'students'); teacherActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                        View Students
                      </button>
                      <hr class="my-1 border-slate-100">
                      <button
                        type="button"
                        @click="toggleTeacherStatus(member); teacherActionMenuOpen = null"
                        :class="(member.status || 'Active') === 'Active' ? 'text-red-600' : 'text-emerald-600'"
                        class="w-full px-3 py-2 text-left text-xs font-medium hover:bg-slate-50 flex items-center gap-2"
                      >
                        {{ (member.status || 'Active') === 'Active' ? 'Deactivate' : 'Activate' }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="filteredFaculty.length === 0" class="col-span-full py-12 text-center">
                <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H2v-2a4 4 0 014-4h6a4 4 0 014 4v2M12 11a4 4 0 100-8 4 4 0 000 8zm6-2a3 3 0 100-6 3 3 0 000 6z"/></svg>
                <p class="text-slate-500">No faculty match the selected filters.</p>
                <button
                  type="button"
                  @click="teacherDeptFilter = 'ALL'; teacherCourseFilter = 'ALL'; teacherStatusFilter = 'ALL'; teacherRoleFilter = 'ALL'; teacherSearchQuery = ''"
                  class="mt-2 text-xs font-bold text-amber-600 hover:text-amber-800"
                >
                  Clear filters
                </button>
              </div>
            </div>

            <!-- Table View (Compact) -->
            <div v-else class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-3">Faculty Member</th>
                    <th class="py-3 px-3 hidden md:table-cell">Faculty ID</th>
                    <th class="py-3 px-3">Email</th>
                    <th class="py-3 px-3 hidden md:table-cell">Department</th>
                    <th class="py-3 px-3">Role</th>
                    <th class="py-3 px-3 hidden lg:table-cell">Courses</th>
                    <th class="py-3 px-3 hidden lg:table-cell">Assessments</th>
                    <th class="py-3 px-3 hidden lg:table-cell">Students</th>
                    <th class="py-3 px-3 hidden xl:table-cell">AI Gens</th>
                    <th class="py-3 px-3">Status</th>
                    <th class="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="member in filteredFaculty" :key="member.email" class="hover:bg-slate-50/70">
                    <td class="py-3 px-3">
                      <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {{ (member.full_name || member.name || 'T').charAt(0) }}
                        </div>
                        <div class="min-w-0">
                          <div class="font-semibold text-slate-900 truncate">{{ member.full_name || member.name }}</div>
                          <div class="text-xs text-slate-500 font-mono truncate">{{ member.facultyId || 'TCH-' + (member.email?.split('@')[0] || '000') }}</div>
                        </div>
                      </div>
                    </td>
                    <td class="py-3 px-3 text-xs text-slate-500 font-mono hidden md:table-cell">{{ member.facultyId || 'TCH-' + (member.email?.split('@')[0] || '000') }}</td>
                    <td class="py-3 px-3 text-xs text-slate-500 font-mono">{{ member.email }}</td>
                    <td class="py-3 px-3 text-xs text-slate-600 hidden md:table-cell">{{ member.department || 'Computer Science' }}</td>
                    <td class="py-3 px-3">
                      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 capitalize">{{ member.role || 'teacher' }}</span>
                    </td>
                    <td class="py-3 px-3 text-xs text-slate-600 hidden lg:table-cell">{{ member.courses ? member.courses.length : 0 }} Courses</td>
                    <td class="py-3 px-3 text-xs text-slate-600 hidden lg:table-cell">{{ member.assessmentsCreated || 0 }}</td>
                    <td class="py-3 px-3 font-mono font-bold text-slate-900 hidden lg:table-cell">{{ member.totalStudents || 0 }}</td>
                    <td class="py-3 px-3 font-mono font-bold text-indigo-700 hidden xl:table-cell">{{ member.aiGenerationsUsed || 0 }}</td>
                    <td class="py-3 px-3">
                      <span
                        :class="(member.status || 'Active') === 'Active' ? 'bg-emerald-50 text-emerald-700' : (member.status || 'Active') === 'Invited' ? 'bg-amber-50 text-amber-700' : 'bg-slate-200 text-slate-600'"
                        class="px-2.5 py-0.5 rounded-full text-xs font-semibold border"
                      >
                        {{ member.status || 'Active' }}
                      </span>
                    </td>
                    <td class="py-3 px-3 text-right">
                      <div class="relative inline-flex">
                        <button
                          type="button"
                          @click.stop="openTeacherActionMenu(member, $event)"
                          class="px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50 transition-colors flex items-center gap-1.5"
                        >
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
                          <span class="hidden sm:inline">Actions</span>
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div
                          v-show="teacherActionMenuOpen === member.email"
                          @click.stop
                          :style="actionMenuStyle"
                          class="fixed bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-[60] min-w-[195px]"
                        >
                          <button
                            type="button"
                            @click="openTeacherDetailModal(member); teacherActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Profile
                          </button>
                          <button
                            type="button"
                            @click="openTeacherDetailModal(member, 'edit'); teacherActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Edit Profile
                          </button>
                          <button
                            type="button"
                            @click="openAssignCoursesModal(member); teacherActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Assign Courses
                          </button>
                          <button
                            type="button"
                            @click="openTeacherDetailModal(member, 'courses'); teacherActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Courses
                          </button>
                          <button
                            type="button"
                            @click="openTeacherDetailModal(member, 'assessments'); teacherActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Assessment Activity
                          </button>
                          <button
                            type="button"
                            @click="openTeacherDetailModal(member, 'ai-usage'); teacherActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View AI Usage
                          </button>
                          <button
                            type="button"
                            @click="openTeacherDetailModal(member, 'students'); teacherActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Students
                          </button>
                          <hr class="my-1 border-slate-100">
                          <button
                            type="button"
                            @click="toggleTeacherStatus(member); teacherActionMenuOpen = null"
                            :class="(member.status || 'Active') === 'Active' ? 'text-red-600' : 'text-emerald-600'"
                            class="w-full px-3 py-2 text-left text-xs font-medium hover:bg-slate-50"
                          >
                            {{ (member.status || 'Active') === 'Active' ? 'Deactivate' : 'Activate' }}
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-if="filteredFaculty.length === 0" class="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl mt-3">
                No faculty match the selected filters.
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: STUDENTS -->
        <div v-if="activeTab === 'students'" class="space-y-4">
          <!-- Summary Stats Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiSparkCard
              label="Total Students"
              :value="filteredStudentsDirectory.length"
              subtext="Across all departments"
              trend="Enrolled"
              trendType="up"
              color="#10B981"
              :sparkline="[5, 6, 7, 8, 8, 9]"
            />
            <KpiSparkCard
              label="Departments"
              :value="new Set(filteredStudentsDirectory.map(s => s.department).filter(Boolean)).size"
              subtext="Represented"
              trend="Diverse"
              trendType="up"
              color="#4F46E5"
              :sparkline="[3, 3, 4, 4, 4, 4]"
            />
            <KpiSparkCard
              label="Programs"
              :value="new Set(filteredStudentsDirectory.map(s => s.program).filter(Boolean)).size"
              subtext="Enrolled programs"
              trend="Multiple"
              trendType="up"
              color="#0EA5E9"
              :sparkline="[2, 3, 3, 4, 4, 4]"
            />
            <KpiSparkCard
              label="Active Enrollment"
              :value="filteredStudentsDirectory.filter(s => (s.enrollmentStatus || 'Enrolled') === 'Enrolled').length"
              subtext="Currently active"
              trend="Live"
              trendType="up"
              color="#8B5CF6"
              :sparkline="[5, 6, 7, 8, 8, 9]"
            />
          </div>

          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <!-- Header with Filters & Actions -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Enrolled Students & Academic Activity</h3>
                <p class="text-xs text-slate-500">Search student records, departmental enrollment, and assessment participation</p>
              </div>
              <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
                <div class="flex items-center gap-2 flex-wrap">
                  <select v-model="studentDeptFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-emerald-500 min-w-[180px]">
                    <option value="ALL">All Departments</option>
                    <option>Computer Science</option>
                    <option>Software Engineering</option>
                    <option>Electrical Engineering</option>
                    <option>Mechanical Technology</option>
                    <option>Civil Technology</option>
                    <option>Artificial Intelligence</option>
                  </select>
                  <select v-model="studentProgramFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-emerald-500 min-w-[180px]">
                    <option value="ALL">All Programs</option>
                    <option>BSCS</option>
                    <option>BSSE</option>
                    <option>BSAI</option>
                    <option>BSEE</option>
                    <option>BSET-M</option>
                    <option>BSET-C</option>
                    <option>MSCS</option>
                    <option>MSSE</option>
                  </select>
                  <select v-model="studentSemesterFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-emerald-500 min-w-[140px]">
                    <option value="ALL">All Semesters</option>
                    <option v-for="sem in studentSemesters" :key="sem" :value="sem">{{ sem }}</option>
                  </select>
                  <select v-model="studentSessionFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-emerald-500 min-w-[140px]">
                    <option value="ALL">All Sessions</option>
                    <option v-for="ses in studentSessions" :key="ses" :value="ses">{{ ses }}</option>
                  </select>
                  <select v-model="studentStatusFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-emerald-500 min-w-[140px]">
                    <option value="ALL">All Statuses</option>
                    <option value="Enrolled">Enrolled</option>
                    <option value="Graduated">Graduated</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Suspended">Suspended</option>
                    <option value="Withdrawn">Withdrawn</option>
                  </select>
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  <input
                    type="text"
                    v-model="studentSearchQuery"
                    placeholder="Search by name, student ID, email..."
                    class="h-[38px] px-3.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-emerald-500 bg-white w-full sm:w-64"
                  />
                  <button
                    type="button"
                    @click="exportStudentsCsv"
                    class="h-[38px] px-4 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    Export CSV
                  </button>
                  <button
                    type="button"
                    @click="activeModal = 'import-students'"
                    class="h-[38px] px-4 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    Import CSV
                  </button>
                  <button
                    type="button"
                    @click="activeModal = 'register'"
                    class="h-[38px] px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
                  >
                    + Register Student
                  </button>
                </div>
              </div>
            </div>

            <!-- View Toggle -->
            <div class="flex items-center gap-2">
              <span class="text-xs text-slate-500">View:</span>
              <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  @click="studentViewMode = 'cards'"
                  :class="studentViewMode === 'cards' ? 'bg-white text-emerald-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                  class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                  <span class="hidden sm:inline">Cards</span>
                </button>
                <button
                  type="button"
                  @click="studentViewMode = 'table'"
                  :class="studentViewMode === 'table' ? 'bg-white text-emerald-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                  class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                  <span class="hidden sm:inline">Table</span>
                </button>
              </div>
              <span class="text-xs text-slate-400 ml-auto">{{ filteredStudentsDirectory.length }} students</span>
            </div>

            <!-- Card Grid View -->
            <div v-if="studentViewMode === 'cards'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <div
                v-for="stu in filteredStudentsDirectory"
                :key="stu.email"
                class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col"
                :class="(stu.enrollmentStatus || 'Enrolled') === 'Enrolled' ? '' : 'opacity-70 bg-slate-50/50'"
              >
                <!-- Student Header -->
                <div class="flex items-center gap-3 mb-3">
                  <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {{ (stu.full_name || stu.name || 'S').charAt(0) }}
                  </div>
                  <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-bold text-slate-900 truncate">{{ stu.full_name || stu.name }}</h4>
                    <div class="text-xs text-slate-500 font-mono truncate">{{ stu.email }}</div>
                    <div class="text-xs text-slate-400 font-mono mt-0.5">{{ stu.studentId || stu.rollNo || 'ID-N/A' }} • {{ stu.semester || 'Fall 2026' }}</div>
                  </div>
                  <span
                    :class="(stu.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : (stu.enrollmentStatus || 'Enrolled') === 'Graduated' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-slate-100 text-slate-600 border-slate-200'"
                    class="px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap shrink-0"
                  >
                    {{ stu.enrollmentStatus || 'Enrolled' }}
                  </span>
                </div>

                <!-- Student Details -->
                <div class="space-y-2 text-xs flex-1">
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                    <span class="truncate font-medium">{{ stu.department || 'Computer Science' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/></svg>
                    <span
                      class="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-slate-100 text-slate-700"
                    >
                      {{ stu.program || 'BSCS' }}
                    </span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    <span class="font-mono font-medium">{{ stu.academicSession || '2026-2027' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600" v-if="stu.rollNo">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <span class="font-mono font-medium">{{ stu.rollNo }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600" v-if="stu.cgpa !== undefined && stu.cgpa !== null">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                    <span class="font-bold text-emerald-700">{{ Number(stu.cgpa).toFixed(2) }} CGPA</span>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="pt-3 mt-auto border-t border-slate-100 flex flex-wrap gap-2">
                  <div class="relative flex-1 min-w-[100px]">
                    <button
                      type="button"
                      @click.stop="openStudentActionMenu(stu, $event)"
                      class="w-full px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
                      <span>Actions</span>
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    <div
                      v-show="studentActionMenuOpen === stu.email"
                      @click.stop
                      :style="actionMenuStyle"
                      class="fixed bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-[60] min-w-[185px]"
                    >
                      <button
                        type="button"
                        @click="openStudentDetailModal(stu); studentActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        View Profile
                      </button>
                      <button
                        type="button"
                        @click="openStudentDetailModal(stu, 'edit'); studentActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                        Edit Profile
                      </button>
                      <button
                        type="button"
                        @click="openStudentDetailModal(stu, 'enrollments'); studentActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                        View Enrollments
                      </button>
                      <button
                        type="button"
                        @click="openStudentDetailModal(stu, 'assessments'); studentActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                        View Assessments
                      </button>
                      <button
                        type="button"
                        @click="openStudentDetailModal(stu, 'results'); studentActionMenuOpen = null"
                        class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                        View Results
                      </button>
                      <hr class="my-1 border-slate-100">
                      <button
                        type="button"
                        @click="toggleStudentStatus(stu); studentActionMenuOpen = null"
                        :class="(stu.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'text-red-600' : 'text-emerald-600'"
                        class="w-full px-3 py-2 text-left text-xs font-medium hover:bg-slate-50 flex items-center gap-2"
                      >
                        {{ (stu.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'Deactivate' : 'Activate' }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="filteredStudentsDirectory.length === 0" class="col-span-full py-12 text-center">
                <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                <p class="text-slate-500">No students match the selected filters.</p>
                <button
                  type="button"
                  @click="studentDeptFilter = 'ALL'; studentProgramFilter = 'ALL'; studentStatusFilter = 'ALL'; studentSearchQuery = ''"
                  class="mt-2 text-xs font-bold text-emerald-600 hover:text-emerald-800"
                >
                  Clear filters
                </button>
              </div>
            </div>

            <!-- Table View (Compact) -->
            <div v-else class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-3">Student</th>
                    <th class="py-3 px-3 hidden md:table-cell">Department</th>
                    <th class="py-3 px-3 hidden lg:table-cell">Email</th>
                    <th class="py-3 px-3">Program</th>
                    <th class="py-3 px-3 hidden md:table-cell">Student ID</th>
                    <th class="py-3 px-3 hidden lg:table-cell">Semester</th>
                    <th class="py-3 px-3 hidden xl:table-cell">CGPA</th>
                    <th class="py-3 px-3">Status</th>
                    <th class="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="stu in filteredStudentsDirectory" :key="stu.email" class="hover:bg-slate-50/70">
                    <td class="py-3 px-3">
                      <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {{ (stu.full_name || stu.name || 'S').charAt(0) }}
                        </div>
                        <div class="min-w-0">
                          <div class="font-semibold text-slate-900 truncate">{{ stu.full_name || stu.name }}</div>
                          <div class="text-xs text-slate-500 font-mono truncate">{{ stu.email }}</div>
                        </div>
                      </div>
                    </td>
                    <td class="py-3 px-3 text-xs text-slate-600 hidden md:table-cell">{{ stu.department || 'Computer Science' }}</td>
                    <td class="py-3 px-3 text-xs text-slate-500 font-mono hidden lg:table-cell">{{ stu.email || '—' }}</td>
                    <td class="py-3 px-3">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-slate-100 text-slate-700">{{ stu.program || 'BSCS' }}</span>
                    </td>
                    <td class="py-3 px-3 text-xs text-slate-600 font-mono hidden md:table-cell">{{ stu.studentId || stu.rollNo || '—' }}</td>
                    <td class="py-3 px-3 text-xs text-slate-600 hidden lg:table-cell">{{ stu.semester || 'Fall 2026' }}</td>
                    <td class="py-3 px-3 font-mono font-bold text-emerald-700 hidden xl:table-cell">{{ Number(stu.cgpa || 0).toFixed(2) }}</td>
                    <td class="py-3 px-3">
                      <span
                        :class="(stu.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'bg-emerald-50 text-emerald-700' : (stu.enrollmentStatus || 'Enrolled') === 'Graduated' ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-200 text-slate-600'"
                        class="px-2.5 py-0.5 rounded-full text-xs font-semibold border"
                      >
                        {{ stu.enrollmentStatus || 'Enrolled' }}
                      </span>
                    </td>
                    <td class="py-3 px-3 text-right">
                      <div class="relative inline-flex">
                        <button
                          type="button"
                          @click.stop="openStudentActionMenu(stu, $event)"
                          class="px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-colors flex items-center gap-1.5"
                        >
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/></svg>
                          <span class="hidden sm:inline">Actions</span>
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <div
                          v-show="studentActionMenuOpen === stu.email"
                          @click.stop
                          :style="actionMenuStyle"
                          class="fixed bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-[60] min-w-[185px]"
                        >
                          <button
                            type="button"
                            @click="openStudentDetailModal(stu); studentActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Profile
                          </button>
                          <button
                            type="button"
                            @click="openStudentDetailModal(stu, 'edit'); studentActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Edit Profile
                          </button>
                          <button
                            type="button"
                            @click="openStudentDetailModal(stu, 'enrollments'); studentActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Enrollments
                          </button>
                          <button
                            type="button"
                            @click="openStudentDetailModal(stu, 'assessments'); studentActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Assessments
                          </button>
                          <button
                            type="button"
                            @click="openStudentDetailModal(stu, 'results'); studentActionMenuOpen = null"
                            class="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            View Results
                          </button>
                          <hr class="my-1 border-slate-100">
                          <button
                            type="button"
                            @click="toggleStudentStatus(stu); studentActionMenuOpen = null"
                            :class="(stu.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'text-red-600' : 'text-emerald-600'"
                            class="w-full px-3 py-2 text-left text-xs font-medium hover:bg-slate-50"
                          >
                            {{ (stu.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'Deactivate' : 'Activate' }}
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-if="filteredStudentsDirectory.length === 0" class="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl mt-3">
                No students match the selected filters.
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: ASSESSMENTS -->
        <div v-if="activeTab === 'assessments'" class="space-y-4">
          <!-- Assessment Monitoring Summary Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            <KpiSparkCard
              label="Total Assessments"
              :value="assessmentStats.total"
              subtext="Across all departments"
              :trend="assessmentStats.trend"
              trendType="up"
              color="#4F46E5"
              :sparkline="[12, 15, 18, 22, 24, 28]"
            />
            <KpiSparkCard
              label="Active (Live + Published)"
              :value="assessmentStats.active"
              subtext="Currently running"
              trend="+3 this week"
              trendType="up"
              color="#10B981"
              :sparkline="[5, 7, 8, 9, 11, 12]"
            />
            <KpiSparkCard
              label="Upcoming (Scheduled)"
              :value="assessmentStats.upcoming"
              subtext="Ready to launch"
              trend="2 pending review"
              trendType="warning"
              color="#0EA5E9"
              :sparkline="[2, 3, 3, 4, 4, 5]"
            />
            <KpiSparkCard
              label="Completed (Closed)"
              :value="assessmentStats.completed"
              subtext="Graded & archived"
              trend="+8 this month"
              trendType="up"
              color="#8B5CF6"
              :sparkline="[8, 10, 12, 15, 17, 19]"
            />
            <KpiSparkCard
              label="Submission Rate"
              :value="assessmentStats.completionRate + '%'"
              subtext="Avg. completion"
              :trend="assessmentStats.rateTrend"
              trendType="up"
              color="#F59E0B"
              :sparkline="[72, 75, 78, 80, 81, 83]"
            />
            <KpiSparkCard
              label="Draft/Archived"
              :value="assessmentStats.draftArchived"
              subtext="In preparation / stored"
              trend="Review needed"
              trendType="neutral"
              color="#64748B"
              :sparkline="[4, 4, 5, 6, 6, 7]"
            />
          </div>

          <!-- Assessment Activity by Department & Filters -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <!-- Left: Filters & Search -->
            <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Assessment Filters</h3>
                <p class="text-xs text-slate-500">Search and filter assessments institution-wide</p>
              </div>

              <div class="space-y-3">
                <!-- Search -->
                <div class="relative">
                  <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                  <input
                    v-model="assessmentSearchQuery"
                    type="text"
                    placeholder="Search title, course, teacher..."
                    class="w-full h-[38px] pl-10 pr-4 py-2 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <!-- Department Filter -->
                <div>
                  <label class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Department</label>
                  <select v-model="assessmentDeptFilter" class="w-full h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500">
                    <option value="ALL">All Departments</option>
                    <option>Computer Science</option>
                    <option>Software Engineering</option>
                    <option>Electrical Engineering</option>
                    <option>Mechanical Technology</option>
                    <option>Civil Technology</option>
                    <option>Artificial Intelligence</option>
                  </select>
                </div>

                <!-- Course Filter -->
                <div>
                  <label class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Course</label>
                  <select v-model="assessmentCourseFilter" class="w-full h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500">
                    <option value="ALL">All Courses</option>
                    <option v-for="c in filteredCoursesForFilter" :key="c.code" :value="c.code">{{ c.code }} - {{ c.name }}</option>
                  </select>
                </div>

                <!-- Teacher Filter -->
                <div>
                  <label class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Teacher</label>
                  <select v-model="assessmentTeacherFilter" class="w-full h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500">
                    <option value="ALL">All Teachers</option>
                    <option v-for="t in filteredTeachersForFilter" :key="t.email" :value="t.full_name">{{ t.full_name }} ({{ t.department }})</option>
                  </select>
                </div>

                <!-- Status Filter -->
                <div>
                  <label class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Status</label>
                  <select v-model="assessmentStatusFilter" class="w-full h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500">
                    <option value="ALL">All Statuses</option>
                    <option value="Live">Live</option>
                    <option value="Published">Published</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Draft">Draft</option>
                    <option value="Closed">Closed</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <!-- Type Filter -->
                <div>
                  <label class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Type</label>
                  <select v-model="assessmentTypeFilter" class="w-full h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500">
                    <option value="ALL">All Types</option>
                    <option>Quiz</option>
                    <option>Midterm</option>
                    <option>Final</option>
                    <option>Assignment</option>
                  </select>
                </div>

                <!-- Date Range Filter -->
                <div>
                  <label class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Date Range</label>
                  <div class="grid grid-cols-2 gap-2">
                    <input v-model="assessmentDateFrom" type="date" class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500" placeholder="From" />
                    <input v-model="assessmentDateTo" type="date" class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500" placeholder="To" />
                  </div>
                </div>

                <!-- Clear Filters -->
                <button
                  @click="clearAssessmentFilters"
                  class="w-full h-[36px] px-3 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>

              <!-- Assessment Activity by Department Chart -->
              <div class="pt-4 border-t border-slate-100 space-y-3">
                <div>
                  <h4 class="text-[14px] font-semibold text-[#0F172A]">Assessments by Department</h4>
                  <p class="text-xs text-slate-500">Active + Published + Scheduled</p>
                </div>
                <BarChart
                  :items="assessmentsByDeptBars"
                  primaryColor="#4F46E5"
                  secondaryColor="#818CF8"
                  valueSuffix=" active"
                  :max="20"
                />
              </div>
            </div>

            <!-- Right: Assessment List Table -->
            <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">University-Wide Assessments</h3>
                  <p class="text-xs text-slate-500">{{ filteredAssessments.length }} assessments · {{ assessmentStats.total }} total</p>
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  <select v-model="assessmentTableView" class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white outline-none focus:border-indigo-500">
                    <option value="table">Table View</option>
                    <option value="cards">Card View</option>
                  </select>
                </div>
              </div>

              <!-- Card View -->
              <div v-if="assessmentTableView === 'cards'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div
                  v-for="item in filteredAssessments"
                  :key="item.id"
                  class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col"
                >
                  <div class="flex items-start justify-between gap-2 mb-3">
                    <div class="flex-1 min-w-0">
                      <h4 class="text-sm font-bold text-slate-900 truncate">{{ item.title || 'Untitled Assessment' }}</h4>
                      <div class="text-xs text-slate-500 font-mono mt-0.5">{{ item.course_code }} - {{ item.course_name }}</div>
                    </div>
                    <span :class="{
                      'bg-emerald-50 text-emerald-700 border-emerald-200': (item.status || 'Active') === 'Live',
                      'bg-indigo-50 text-indigo-700 border-indigo-200': (item.status || 'Active') === 'Published',
                      'bg-sky-50 text-sky-700 border-sky-200': (item.status || 'Active') === 'Scheduled',
                      'bg-slate-50 text-slate-700 border-slate-200': (item.status || 'Active') === 'Draft',
                      'bg-amber-50 text-amber-700 border-amber-200': (item.status || 'Active') === 'Closed',
                      'bg-violet-50 text-violet-700 border-violet-200': (item.status || 'Active') === 'Archived'
                    }" class="px-2 py-0.5 rounded-full font-semibold border text-[10px] shrink-0 whitespace-nowrap">
                      {{ item.status || 'Active' }}
                    </span>
                  </div>

                  <div class="space-y-2 text-xs flex-1">
                    <div class="flex items-center gap-2 text-slate-600">
                      <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                      <span class="truncate font-medium">{{ item.department || 'Computer Science' }}</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-600">
                      <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 21a8 8 0 0116 0"/></svg>
                      <span class="truncate font-medium">{{ item.teacher_name || 'TBD' }}</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-600">
                      <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/></svg>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-slate-100 text-slate-700">{{ item.type || 'Quiz' }}</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-600">
                      <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                      <span class="font-mono font-bold text-emerald-700">{{ item.total_marks || 0 }} Marks</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-600">
                      <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H2v-2a4 4 0 014-4h6a4 4 0 014 4v2M12 11a4 4 0 100-8 4 4 0 000 8zm6-2a3 3 0 100-6 3 3 0 000 6z"/></svg>
                      <span class="font-mono font-medium">{{ item.assigned_students || 0 }} Students</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-600">
                      <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
                      <span class="font-mono font-medium">{{ item.submissions || 0 }} Submissions</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-600">
                      <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                      <span class="font-mono font-medium">{{ item.deadline || 'Not set' }}</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-600">
                      <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                      <span class="text-[10px] font-mono text-slate-500">{{ item.questions_count || 0 }} Questions</span>
                    </div>
                    <div class="pt-2 border-t border-slate-100">
                      <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          class="h-full bg-emerald-600 rounded-full transition-all duration-500"
                          :style="{ width: (item.assigned_students > 0 ? ((item.submissions || 0) / item.assigned_students * 100) : 0) + '%' }"
                        ></div>
                      </div>
                      <div class="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
                        <span>Completion Rate</span>
                        <span class="font-bold text-emerald-700">
                          {{ item.assigned_students > 0 ? Math.round(((item.submissions || 0) / item.assigned_students) * 100) : 0 }}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <!-- Action Buttons -->
                  <div class="pt-3 mt-auto border-t border-slate-100 flex flex-wrap gap-2">
                    <button
                      @click.stop="openAssessmentDetailModal(item)"
                      class="flex-1 min-w-[90px] px-2.5 py-1.5 text-[10px] font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      View Assessment
                    </button>
                    <button
                      @click.stop="openCourseFromAssessment(item)"
                      class="flex-1 min-w-[90px] px-2.5 py-1.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5V5a2 2 0 012-2h14v14H6.5a2.5 2.5 0 00-2.5 2.5z"/></svg>
                      View Course
                    </button>
                    <button
                      @click.stop="openTeacherFromAssessment(item)"
                      class="flex-1 min-w-[90px] px-2.5 py-1.5 text-[10px] font-semibold text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 21a8 8 0 0116 0"/></svg>
                      View Teacher
                    </button>
                    <button
                      @click.stop="openSubmissionStatsFromAssessment(item)"
                      class="flex-1 min-w-[90px] px-2.5 py-1.5 text-[10px] font-semibold text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                      Submissions
                    </button>
                  </div>
                </div>
              </div>

              <!-- Table View -->
              <div v-else class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      <th class="py-2.5 px-2">Title</th>
                      <th class="py-2.5 px-2">Course</th>
                      <th class="py-2.5 px-2 hidden md:table-cell">Department</th>
                      <th class="py-2.5 px-2 hidden md:table-cell">Teacher</th>
                      <th class="py-2.5 px-2 hidden lg:table-cell">Type</th>
                      <th class="py-2.5 px-2 hidden lg:table-cell">Total Marks</th>
                      <th class="py-2.5 px-2 hidden lg:table-cell">Assigned</th>
                      <th class="py-2.5 px-2 hidden xl:table-cell">Submissions</th>
                      <th class="py-2.5 px-2 hidden xl:table-cell">Completion</th>
                      <th class="py-2.5 px-2 hidden xl:table-cell">Deadline</th>
                      <th class="py-2.5 px-2">Status</th>
                      <th class="py-2.5 px-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-xs">
                    <tr v-for="item in filteredAssessments" :key="item.id" class="hover:bg-slate-50/70">
                      <td class="py-2.5 px-2 font-semibold text-slate-900 truncate max-w-[200px]">{{ item.title || 'Untitled Assessment' }}</td>
                      <td class="py-2.5 px-2 font-mono font-bold text-indigo-700">{{ item.course_code || 'CS-401' }}</td>
                      <td class="py-2.5 px-2 text-slate-600 hidden md:table-cell">{{ item.department || 'Computer Science' }}</td>
                      <td class="py-2.5 px-2 text-slate-600 hidden md:table-cell">{{ item.teacher_name || 'TBD' }}</td>
                      <td class="py-2.5 px-2 text-slate-600 hidden lg:table-cell">{{ item.type || 'Quiz' }}</td>
                      <td class="py-2.5 px-2 font-mono font-bold text-emerald-700 hidden lg:table-cell">{{ item.total_marks || 0 }}</td>
                      <td class="py-2.5 px-2 text-slate-600 hidden lg:table-cell">{{ item.assigned_students || 0 }}</td>
                      <td class="py-2.5 px-2 text-slate-600 hidden xl:table-cell">{{ item.submissions || 0 }}</td>
                      <td class="py-2.5 px-2 hidden xl:table-cell">
                        <div class="flex items-center gap-2">
                          <div class="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              class="h-full bg-emerald-600 rounded-full transition-all duration-500"
                              :style="{ width: (item.assigned_students > 0 ? ((item.submissions || 0) / item.assigned_students * 100) : 0) + '%' }"
                            ></div>
                          </div>
                          <span class="font-mono font-bold text-emerald-700 text-[10px]">{{ item.assigned_students > 0 ? Math.round(((item.submissions || 0) / item.assigned_students) * 100) : 0 }}%</span>
                        </div>
                      </td>
                      <td class="py-2.5 px-2 text-slate-500 font-mono hidden xl:table-cell">{{ item.deadline || 'Not set' }}</td>
                      <td class="py-2.5 px-2">
                        <span :class="{
                          'bg-emerald-50 text-emerald-700 border-emerald-200': (item.status || 'Active') === 'Live',
                          'bg-indigo-50 text-indigo-700 border-indigo-200': (item.status || 'Active') === 'Published',
                          'bg-sky-50 text-sky-700 border-sky-200': (item.status || 'Active') === 'Scheduled',
                          'bg-slate-50 text-slate-700 border-slate-200': (item.status || 'Active') === 'Draft',
                          'bg-amber-50 text-amber-700 border-amber-200': (item.status || 'Active') === 'Closed',
                          'bg-violet-50 text-violet-700 border-violet-200': (item.status || 'Active') === 'Archived'
                        }" class="px-2 py-0.5 rounded-full font-semibold border text-[10px]">
                          {{ item.status || 'Active' }}
                        </span>
                      </td>
                      <td class="py-2.5 px-2 text-right">
                        <div class="relative inline-flex">
                          <button
                            @click.stop="openAssessmentDetailModal(item)"
                            class="px-2.5 py-1.5 text-[10px] font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                          >
                            View Assessment
                          </button>
                          <button
                            @click.stop="openCourseFromAssessment(item)"
                            class="px-2.5 py-1.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors ml-1"
                          >
                            Course
                          </button>
                          <button
                            @click.stop="openTeacherFromAssessment(item)"
                            class="px-2.5 py-1.5 text-[10px] font-semibold text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors ml-1"
                          >
                            Teacher
                          </button>
                          <button
                            @click.stop="openSubmissionStatsFromAssessment(item)"
                            class="px-2.5 py-1.5 text-[10px] font-semibold text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg transition-colors ml-1"
                          >
                            Submissions
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div v-if="filteredAssessments.length === 0" class="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl mt-3">
                  No assessments match the selected filters.
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: ACADEMIC REPORTS -->
        <div v-if="activeTab === 'reports'" class="space-y-4">
          <!-- Report Filters -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 class="text-[18px] leading-[26px] font-bold tracking-[-0.015em] text-[#0F172A]">Academic Reports & Analytics</h3>
                <p class="text-xs text-slate-500">Comprehensive institutional performance analytics with exportable reports</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <select v-model="reportAcademicSession" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[160px]">
                  <option value="ALL">All Academic Sessions</option>
                  <option>2026-2027</option>
                  <option>2025-2026</option>
                  <option>2024-2025</option>
                  <option>2023-2024</option>
                </select>
                <select v-model="reportSemester" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[160px]">
                  <option value="ALL">All Semesters</option>
                  <option>Fall 2026</option>
                  <option>Spring 2026</option>
                  <option>Fall 2025</option>
                  <option>Spring 2025</option>
                </select>
                <select v-model="reportDeptFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[160px]">
                  <option value="ALL">All Departments</option>
                  <option>Computer Science</option>
                  <option>Software Engineering</option>
                  <option>Electrical Engineering</option>
                  <option>Mechanical Technology</option>
                  <option>Civil Technology</option>
                  <option>Artificial Intelligence</option>
                </select>
                <select v-model="reportProgramFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[160px]">
                  <option value="ALL">All Programs</option>
                  <option>BSCS</option>
                  <option>BSSE</option>
                  <option>BSAI</option>
                  <option>BSEE</option>
                  <option>BSET-M</option>
                  <option>BSET-C</option>
                  <option>MSCS</option>
                  <option>MSSE</option>
                </select>
                <select v-model="reportCourseFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[180px]">
                  <option value="ALL">All Courses</option>
                  <option v-for="c in filteredCoursesForReportFilter" :key="c.code" :value="c.code">{{ c.code }} - {{ c.name }}</option>
                </select>
                <select v-model="reportAssessmentFilter" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none focus:border-amber-500 min-w-[180px]">
                  <option value="ALL">All Assessments</option>
                  <option v-for="a in filteredAssessmentsForReport" :key="a.id" :value="a.id">{{ a.title || 'Untitled' }}</option>
                </select>
                <button
                  @click="exportAcademicReportCsv"
                  class="h-[38px] px-4 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
                >
                  Export CSV
                </button>
                <button
                  @click="exportAcademicReportPdf"
                  class="h-[38px] px-4 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
                >
                  Export PDF
                </button>
              </div>
            </div>
          </div>

          <!-- University Performance Summary -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <KpiSparkCard
              label="Overall Avg Assessment Score"
              :value="universityPerformance.overallAvgScore + '%'"
              subtext="Across all filtered assessments"
              :trend="universityPerformance.overallTrend"
              trendType="up"
              color="#4F46E5"
              :sparkline="universityPerformance.scoreTrend"
            />
            <KpiSparkCard
              label="Total Assessments Completed"
              :value="universityPerformance.totalCompleted"
              subtext="Closed & archived assessments"
              trend="+12 this month"
              trendType="up"
              color="#10B981"
              :sparkline="[4, 6, 8, 9, 10, 12]"
            />
            <KpiSparkCard
              label="Assessment Completion Rate"
              :value="universityPerformance.completionRate + '%'"
              subtext="Avg. student completion"
              :trend="universityPerformance.completionTrend"
              trendType="up"
              color="#0EA5E9"
              :sparkline="[72, 75, 78, 80, 81, 83]"
            />
            <KpiSparkCard
              label="Avg Course Performance"
              :value="universityPerformance.avgCourseScore + '%'"
              subtext="Course-level averages"
              trend="+3.2% cohort"
              trendType="up"
              color="#F59E0B"
              :sparkline="[78, 80, 81, 82, 83, 84]"
            />
            <KpiSparkCard
              label="Student Participation"
              :value="universityPerformance.participationRate + '%'"
              subtext="Enrolled vs. attempting"
              trend="On track"
              trendType="up"
              color="#8B5CF6"
              :sparkline="[75, 78, 80, 82, 84, 86]"
            />
          </div>

          <!-- Assessment Reports Section -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <!-- Left: Assessment Score Distribution & Question Performance -->
            <div class="lg:col-span-7 space-y-4">
              <!-- Assessment Score Distribution -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Assessment Score Distribution</h4>
                    <p class="text-xs text-slate-500">Histogram of student scores across all filtered assessments</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                    Score Distribution
                  </span>
                </div>
                <BarChart
                  :items="assessmentScoreDistribution"
                  primaryColor="#4F46E5"
                  secondaryColor="#818CF8"
                  valueSuffix=" students"
                />
                <div class="grid grid-cols-4 gap-4 pt-2 border-t border-slate-100 text-xs">
                  <div class="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                    <div class="text-emerald-700 font-semibold">Highest Score</div>
                    <div class="text-2xl font-bold font-mono text-emerald-700">{{ assessmentScoreStats.highest }}%</div>
                  </div>
                  <div class="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                    <div class="text-indigo-700 font-semibold">Average Score</div>
                    <div class="text-2xl font-bold font-mono text-indigo-700">{{ assessmentScoreStats.average }}%</div>
                  </div>
                  <div class="p-3 bg-red-50 border border-red-100 rounded-lg">
                    <div class="text-red-700 font-semibold">Lowest Score</div>
                    <div class="text-2xl font-bold font-mono text-red-700">{{ assessmentScoreStats.lowest }}%</div>
                  </div>
                  <div class="p-3 bg-amber-50 border border-amber-100 rounded-lg">
                    <div class="text-amber-700 font-semibold">Completion Rate</div>
                    <div class="text-2xl font-bold font-mono text-amber-700">{{ assessmentScoreStats.completionRate }}%</div>
                  </div>
                </div>
              </div>

              <!-- Question Performance Analysis -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Question Performance Analysis</h4>
                    <p class="text-xs text-slate-500">Difficulty & discrimination index per question across assessments</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Question Analytics
                  </span>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                      <tr>
                        <th class="px-4 py-3">Assessment</th>
                        <th class="px-4 py-3">Question</th>
                        <th class="px-4 py-3 text-center">Type</th>
                        <th class="px-4 py-3 text-center">Difficulty</th>
                        <th class="px-4 py-3 text-center">Discrimination</th>
                        <th class="px-4 py-3 text-center">Avg Score</th>
                        <th class="px-4 py-3 text-center">Correct %</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 text-xs">
                      <tr v-for="(q, idx) in questionPerformanceData" :key="idx" class="hover:bg-slate-50/70">
                        <td class="px-4 py-3 font-mono text-indigo-700">{{ q.assessment }}</td>
                        <td class="px-4 py-3 font-medium text-slate-900">{{ q.question }}</td>
                        <td class="px-4 py-3 text-center">
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-slate-100 text-slate-700">{{ q.type }}</span>
                        </td>
                        <td class="px-4 py-3 text-center">
                          <span :class="q.difficulty >= 0.8 ? 'bg-emerald-50 text-emerald-700' : q.difficulty >= 0.5 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'" class="px-2 py-0.5 rounded-full text-[10px] font-bold">{{ (q.difficulty * 100).toFixed(0) }}%</span>
                        </td>
                        <td class="px-4 py-3 text-center font-mono font-bold text-slate-900">{{ q.discrimination.toFixed(2) }}</td>
                        <td class="px-4 py-3 text-center font-mono font-bold text-slate-900">{{ q.avgScore }}%</td>
                        <td class="px-4 py-3 text-center font-mono font-bold" :class="q.correctPct >= 70 ? 'text-emerald-700' : q.correctPct >= 50 ? 'text-amber-700' : 'text-red-700'">{{ q.correctPct }}%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- Right: Assessment Summary Stats -->
            <div class="lg:col-span-5 space-y-6">
              <!-- Assessment Completion Rate -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Assessment Completion Overview</h4>
                    <p class="text-xs text-slate-500">Overall completion vs. pending</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Completion
                  </span>
                </div>
                <DonutProgressRing
                  :segments="completionOverviewSegments"
                  :centerValue="completionOverviewSegments[0]?.value + '%'"
                  centerLabel="Completed"
                />
                <div class="grid grid-cols-2 gap-3 text-xs">
                  <div class="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                    <div class="text-emerald-700 font-semibold">Completed</div>
                    <div class="text-xl font-bold font-mono text-emerald-700">{{ completionOverviewSegments[0]?.value }}%</div>
                  </div>
                  <div class="p-3 bg-slate-50 border border-slate-100 rounded-lg">
                    <div class="text-slate-700 font-semibold">Pending</div>
                    <div class="text-xl font-bold font-mono text-slate-700">{{ completionOverviewSegments[1]?.value }}%</div>
                  </div>
                </div>
              </div>

              <!-- Top Performing Courses -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Top Performing Courses</h4>
                </div>
                <div class="space-y-2">
                  <div v-for="(course, idx) in topPerformingCourses" :key="idx" class="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <div class="flex items-center gap-3">
                      <span class="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">{{ idx + 1 }}</span>
                      <div>
                        <div class="text-sm font-bold text-slate-900 font-mono">{{ course.code }}</div>
                        <div class="text-xs text-slate-500">{{ course.name }}</div>
                      </div>
                    </div>
                    <div class="text-right">
                      <div class="text-lg font-bold font-mono text-emerald-700">{{ course.avgScore }}%</div>
                      <div class="text-xs text-slate-500">{{ course.completion }}% completion</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Lowest Performing Courses -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Courses Needing Attention</h4>
                </div>
                <div class="space-y-2">
                  <div v-for="(course, idx) in lowestPerformingCourses" :key="idx" class="flex items-center justify-between p-2.5 rounded-lg bg-red-50 border border-red-100">
                    <div class="flex items-center gap-3">
                      <span class="w-7 h-7 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs">{{ idx + 1 }}</span>
                      <div>
                        <div class="text-sm font-bold text-slate-900 font-mono">{{ course.code }}</div>
                        <div class="text-xs text-slate-500">{{ course.name }}</div>
                      </div>
                    </div>
                    <div class="text-right">
                      <div class="text-lg font-bold font-mono text-red-700">{{ course.avgScore }}%</div>
                      <div class="text-xs text-slate-500">{{ course.completion }}% completion</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Student Performance Trends Section -->
          <div class="space-y-6 pt-6 border-t border-slate-100">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 class="text-[18px] leading-[26px] font-bold tracking-[-0.015em] text-[#0F172A]">Student Performance Trends</h3>
                <p class="text-xs text-slate-500">Longitudinal performance analytics and completion tracking</p>
              </div>
              <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  v-for="mode in ['Weekly', 'Monthly', 'Semester']"
                  :key="mode"
                  type="button"
                  @click="studentTrendGranularity = mode"
                  :class="studentTrendGranularity === mode ? 'bg-white text-amber-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                  class="px-3 py-1 rounded-md text-xs transition-colors"
                >
                  {{ mode }}
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <!-- Score Trend Over Time -->
              <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Score Trend Over Time</h4>
                    <p class="text-xs text-slate-500">Average assessment scores by {{ studentTrendGranularity.toLowerCase() }}</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Line & Area Graph
                  </span>
                </div>
                <LineAreaChart
                  :items="studentScoreTrendData"
                  :secondarySeries="studentBenchmarkData"
                  lineColor="#10B981"
                  valueSuffix="%"
                  :max="100"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <div class="flex items-center gap-4">
                    <span class="flex items-center gap-1.5">
                      <span class="w-4 h-0.5 bg-emerald-600 inline-block"></span>
                      <span>Avg Score</span>
                    </span>
                    <span class="flex items-center gap-1.5">
                      <span class="w-4 h-0.5 border-t-2 border-dashed border-slate-400 inline-block"></span>
                      <span>75% Benchmark</span>
                    </span>
                  </div>
                  <span class="font-mono font-bold text-emerald-700">Latest: {{ studentScoreTrendData[studentScoreTrendData.length - 1]?.value }}%</span>
                </div>
              </div>

              <!-- Performance by Semester -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div>
                  <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Performance by Semester</h4>
                  <p class="text-xs text-slate-500">Average scores per semester</p>
                </div>
                <BarChart
                  :items="semesterPerformanceData"
                  primaryColor="#4F46E5"
                  secondaryColor="#818CF8"
                  valueSuffix="%"
                  :max="100"
                />
              </div>

              <!-- Course-wise Student Performance -->
              <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Course-Wise Student Performance</h4>
                    <p class="text-xs text-slate-500">Average scores and completion rates per course</p>
                  </div>
                  <select v-model="selectedPerformanceCourse" class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none">
                    <option value="ALL">All Courses</option>
                    <option v-for="c in institutionalCourses" :key="c.code" :value="c.code">{{ c.code }} - {{ c.name }}</option>
                  </select>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                      <tr>
                        <th class="px-4 py-3">Course</th>
                        <th class="px-4 py-3 text-center">Avg Score</th>
                        <th class="px-4 py-3 text-center">Highest</th>
                        <th class="px-4 py-3 text-center">Lowest</th>
                        <th class="px-4 py-3 text-center">Completion</th>
                        <th class="px-4 py-3 text-center">Pass Rate</th>
                        <th class="px-4 py-3 text-center">Students</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 text-xs">
                      <tr v-for="course in coursePerformanceDetails" :key="course.code" class="hover:bg-slate-50/70">
                        <td class="px-4 py-3 font-mono font-bold text-indigo-700">{{ course.code }} - {{ course.name }}</td>
                        <td class="px-4 py-3 text-center font-bold font-mono text-slate-900">{{ course.avgScore }}%</td>
                        <td class="px-4 py-3 text-center font-mono font-bold text-emerald-700">{{ course.highest }}%</td>
                        <td class="px-4 py-3 text-center font-mono font-bold text-red-700">{{ course.lowest }}%</td>
                        <td class="px-4 py-3 text-center font-mono font-bold text-amber-700">{{ course.completion }}%</td>
                        <td class="px-4 py-3 text-center font-mono font-bold" :class="course.passRate >= 80 ? 'text-emerald-700' : course.passRate >= 60 ? 'text-amber-700' : 'text-red-700'">{{ course.passRate }}%</td>
                        <td class="px-4 py-3 text-center font-mono text-slate-600">{{ course.studentCount }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Assessment Completion Trends -->
              <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div>
                  <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Assessment Completion Trends</h4>
                  <p class="text-xs text-slate-500">Completion rates by {{ studentTrendGranularity.toLowerCase() }}</p>
                </div>
                <LineAreaChart
                  :items="completionTrendData"
                  lineColor="#4F46E5"
                  valueSuffix="%"
                  :max="100"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: AI USAGE & QUOTAS -->
        <div v-if="activeTab === 'ai-usage'" class="space-y-4">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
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

          <div class="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider">Total AI Generations Today</p>
                  <p class="text-3xl font-bold text-[#0F172A] mt-1">{{ aiUsageSummary.todayCount }}</p>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                  <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253a5.968 5.968 0 013.678 2.042 5.967 5.967 0 01-3.187 5.859A5.927 5.927 0 0112 12c.03 0.888.058 1.8 0.115 2.725 1.809-2.473 3.383-4.67 3.998-6.393.939.405 1.927.698 3.088.533 1.162-.165 2.29-.457 3.268-.643A13.913 13.913 0 0122 7.5c.088-.677-.04-1.333-.823-1.815a5.948 5.948 0 01-1.058-.045 5.957 5.957 0 01-.823-.515 5.934 5.934 0 01-.515-.823A5.968 5.968 0 0112 6.253z"/></svg>
                </div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider">Total AI Generations This Month</p>
                  <p class="text-3xl font-bold text-[#0F172A] mt-1">{{ aiUsageSummary.thisMonth }}</p>
                </div>
                <div class="p-3 rounded-lg bg-indigo-50 border border-indigo-200">
                  <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253a5.968 5.968 0 013.678 2.042 5.967 5.967 0 01-3.187 5.859A5.927 5.927 0 0112 12c.03 0.888.058 1.8 0.115 2.725 1.809-2.473 3.383-4.67 3.998-6.393.939.405 1.927.698 3.088.533 1.162-.165 2.29-.457 3.268-.643A13.913 13.913 0 0122 7.5c.088-.677-.04-1.333-.823-1.815a5.948 5.948 0 01-1.058-.045 5.957 5.957 0 01-.823-.515 5.934 5.934 0 01-.515-.823A5.968 5.968 0 0112 6.253z"/></svg>
                </div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider">Active Teachers Using AI</p>
                  <p class="text-3xl font-bold text-[#0F172A] mt-1">{{ activeTeachersCount }}</p>
                </div>
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider">Course with Most AI Activity</p>
                  <p class="text-3xl font-bold text-[#0F172A] mt-1">{{ topCourseName }}</p>
                </div>
                <div class="p-3 rounded-lg bg-violet-50 border border-violet-200">
                  <svg class="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 3h5m0 0L12 12m0 0L7 3m5 0H3"/></svg>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[16px] font-semibold text-[#0F172A] mb-3">Department-wise AI Usage</h4>
              <div class="space-y-3">
                <div v-for="dept in deptUsageSummary" :key="dept.dept" class="flex items-center justify-between p-3 rounded-lg border border-slate-200">
                  <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">{{ dept.shortName }}</div>
                    <div>
                      <p class="font-medium text-slate-900">{{ dept.deptName }}</p>
                      <p class="text-xs text-slate-500">{{ dept.teacherCount }} teachers</p>
                    </div>
                  </div>
                  <div class="text-right">
                    <p class="font-semibold text-slate-700">{{ dept.totalGens }} gens</p>
                    <p class="text-xs text-slate-400">{{ dept.activeUsers }} active</p>
                  </div>
                </div>
                <div v-if="deptUsageSummary.length === 0" class="p-4 text-center text-slate-400 border border-dashed border-slate-200 rounded-xl">
                  No department usage data available.
                </div>
              </div>
            </div>

            <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[16px] font-semibold text-[#0F172A] mb-3">Usage Trend</h4>
              <div class="h-64">
                <div v-if="deptUsageTrend.length > 0">
                  <BarChart :items="deptUsageTrend" primaryColor="#4F46E5" secondaryColor="#818CF8" valueSuffix=" gens" />
                </div>
                <div v-else class="h-full flex items-center justify-center text-slate-500">No trend data</div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[16px] font-semibold text-[#0F172A] mb-3">Teacher-wise AI Usage</h4>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                  <thead>
                    <tr class="border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      <th class="py-3 px-3">Teacher</th>
                      <th class="py-3 px-3">Department</th>
                      <th class="py-3 px-3">Course</th>
                      <th class="py-3 px-3">Gens Today</th>
                      <th class="py-3 px-3">Daily Quota</th>
                      <th class="py-3 px-3">Last Generation</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-xs">
                    <tr v-for="teacher in teacherUsage" :key="teacher.facultyId" class="hover:bg-slate-50/70">
                      <td class="py-3 px-3 font-medium text-slate-900">{{ teacher.fullName }}</td>
                      <td class="py-3 px-3 text-slate-600">{{ teacher.department }}</td>
                      <td class="py-3 px-3 text-slate-600">{{ teacher.courseName }}</td>
                      <td class="py-3 px-3 font-mono font-bold text-emerald-600">{{ teacher.gensToday }}</td>
                      <td class="py-3 px-3">{{ teacher.quotaRemaining }} / {{ teacher.dailyQuota }}</td>
                      <td class="py-3 px-3 text-slate-500">{{ teacher.lastGenDate }}</td>
                    </tr>
                    <tr v-if="teacherUsage.length === 0">
                      <td colspan="6" class="py-8 text-center text-slate-500">No teacher usage data</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="text-xs text-slate-500 mt-2">Showing teachers with active AI generation this period</p>
            </div>

            <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[16px] font-semibold text-[#0F172A] mb-3">Usage by Course</h4>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead>
                    <tr class="border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      <th class="py-3 px-3">Course</th>
                      <th class="py-3 px-3">Total Generations</th>
                      <th class="py-3 px-3">Unique Teachers</th>
                      <th class="py-3 px-3">Daily Avg</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr v-for="course in courseUsage" :key="course.code" class="hover:bg-slate-50/70">
                      <td class="py-3 px-3 font-medium text-slate-900">{{ course.name || course.code }}</td>
                      <td class="py-3 px-3 font-mono text-emerald-600">{{ course.totalGens }}</td>
                      <td class="py-3 px-3">{{ course.uniqueTeachers }}</td>
                      <td class="py-3 px-3">{{ course.dailyAvg }}</td>
                    </tr>
                    <tr v-if="courseUsage.length === 0">
                      <td colspan="4" class="py-8 text-center text-slate-500">No course usage data</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <h4 class="text-[16px] font-semibold text-[#0F172A] mb-4">Daily Quota Policy</h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p class="text-sm text-slate-600 mb-1">Per Course Daily Limit</p>
                  <p class="font-medium text-slate-900" v-if="subscriptionPlan.dailyCourseLimit">
                    {{ subscriptionPlan.dailyCourseLimit }} generations per course per day
                  </p>
                  <p class="text-sm text-amber-600 mt-1" v-else>
                    No daily limit enforced
                  </p>
                </div>
                <div>
                  <p class="text-sm text-slate-600 mb-1">Semester Allocation</p>
                  <p class="font-medium text-slate-900">{{ aiUsageSummary.totalAllocation || subscriptionPlan.semesterAllocation }} AI runs per semester</p>
                </div>
              </div>

              <div>
                <p class="text-sm text-slate-600 mb-1">Reset Time</p>
                <p class="font-medium text-slate-900">Daily quota resets at {{ dailyResetTime }} daily</p>
                <p class="text-sm text-amber-600">Semester quota resets on {{ semesterResetDate }}</p>
              </div>

              <div>
                <p class="text-sm text-slate-600 mb-1">Usage Information</p>
                <ul class="list-disc list-inside text-slate-500 space-y-1">
                  <li>AI generation counts are tracked per course per day</li>
                  <li>Exceeding daily limits will block further generations until reset</li>
                  <li>Aggregate-only mode restricts administrative reports to anonymized data</li>
                  <li>All usage is logged for compliance and optimization</li>
                </ul>
              </div>
            </div>

            <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <h4 class="text-[16px] font-semibold text-[#0F172A] mb-4">Usage Metrics Overview</h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p class="text-sm text-slate-600 mb-1">Total This Month</p>
                  <p class="font-bold text-2xl text-[#0F172A]">{{ aiUsageSummary.thisMonth }}</p>
                </div>
                <div>
                  <p class="text-sm text-slate-600 mb-1">Remaining This Month</p>
                  <p class="font-bold text-2xl text-emerald-600">{{ aiUsageSummary.remainingAllocation }}</p>
                </div>
              </div>

              <div class="mt-4">
                <p class="text-sm text-slate-600 mb-1">Generation Trend</p>
                <div class="h-24">
                  <LineAreaChart :items="activeAiTrendSeries" lineColor="#4F46E5" valueSuffix=" runs" :max="80" />
                </div>
              </div>

              <div class="mt-4 pt-4 border-t border-slate-200">
                <p class="text-sm text-slate-600">Active AI Users</p>
                <p class="font-bold text-2xl text-indigo-600">{{ activeAiUsersCount }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: SUBSCRIPTION -->
        <div v-if="activeTab === 'subscription'" class="space-y-4">
          <!-- Subscription Overview -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-xs font-semibold uppercase tracking-wider text-amber-600">Current Institutional Plan</span>
                  <h3 class="text-xl font-bold text-[#0F172A] mt-0.5">{{ subscriptionPlan.name }}</h3>
                  <p class="text-xs text-slate-500">{{ subscriptionPlan.billingCycle }}</p>
                </div>
                <span :class="subscriptionStatusClass" class="px-3 py-1 rounded-full text-xs font-bold border">
                  {{ subscriptionPlan.status }}
                </span>
              </div>

              <!-- Subscription Overview Cards -->
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="text-xs text-slate-500 uppercase tracking-wider mb-1">Plan</div>
                  <div class="font-semibold text-slate-900">{{ subscriptionPlan.name }}</div>
                  <div class="text-xs text-slate-500 mt-1">{{ subscriptionPlan.billingCycle }}</div>
                </div>
                <div class="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="text-xs text-slate-500 uppercase tracking-wider mb-1">Status</div>
                  <div :class="['font-semibold', subscriptionStatusColorClass]">{{ subscriptionPlan.status }}</div>
                </div>
                <div class="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="text-xs text-slate-500 uppercase tracking-wider mb-1">Start Date</div>
                  <div class="font-semibold text-slate-900 font-mono">{{ subscriptionPlan.startDate || '2026-01-15' }}</div>
                </div>
                <div class="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="text-xs text-slate-500 uppercase tracking-wider mb-1">Expiry Date</div>
                  <div class="font-semibold text-slate-900 font-mono">{{ subscriptionPlan.validUntil }}</div>
                </div>
                <div class="p-4 rounded-lg bg-slate-50 border border-slate-200 sm:col-span-2 lg:col-span-1">
                  <div class="text-xs text-slate-500 uppercase tracking-wider mb-1">Remaining Validity</div>
                  <div class="font-bold text-2xl text-emerald-700 font-mono">{{ remainingValidityDays }} days</div>
                </div>
                <div class="p-4 rounded-lg bg-slate-50 border border-slate-200 sm:col-span-2 lg:col-span-1">
                  <div class="text-xs text-slate-500 uppercase tracking-wider mb-1">Subscription Duration</div>
                  <div class="font-semibold text-slate-900">{{ subscriptionPlan.duration || '1 Year' }}</div>
                  <div class="text-xs text-slate-500 mt-1">{{ subscriptionPlan.duration === '1 Year' ? 'Annual' : 'Semi-Annual' }} billing</div>
                </div>
              </div>

              <!-- Plan Limits & Quotas -->
              <div class="pt-4 border-t border-slate-200">
                <h4 class="text-[16px] font-semibold text-[#0F172A] mb-3">Plan Limits & AI Quotas</h4>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div class="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                    <div class="text-xs text-emerald-600 uppercase tracking-wider mb-1">Semester AI Allocation</div>
                    <div class="font-bold text-2xl text-emerald-800 font-mono">{{ subscriptionPlan.semesterAllocation }} runs</div>
                    <div class="text-xs text-emerald-600 mt-1">{{ aiUsageSummary.remainingAllocation }} remaining this semester</div>
                  </div>
                  <div class="p-4 rounded-lg bg-indigo-50 border border-indigo-200">
                    <div class="text-xs text-indigo-600 uppercase tracking-wider mb-1">Daily Limit / Course</div>
                    <div class="font-bold text-2xl text-indigo-800 font-mono">{{ subscriptionPlan.dailyCourseLimit }} / day</div>
                    <div class="text-xs text-indigo-600 mt-1">Per course per day limit</div>
                  </div>
                  <div class="p-4 rounded-lg bg-amber-50 border border-amber-200">
                    <div class="text-xs text-amber-600 uppercase tracking-wider mb-1">Total Allocation Used</div>
                    <div class="font-bold text-2xl text-amber-800 font-mono">{{ aiUsageSummary.thisSemester }} runs</div>
                    <div class="text-xs text-amber-600 mt-1">{{ Math.round((aiUsageSummary.thisSemester / subscriptionPlan.semesterAllocation) * 100) }}% of semester quota</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Status & Utilization -->
            <div class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <h4 class="text-[15px] font-semibold text-[#0F172A]">Allocation Utilization</h4>
              <DonutProgressRing :segments="aiAllocationSegments" :centerValue="aiAllocationRemainingPct + '%'" centerLabel="Remaining" />

              <!-- Quick Status Indicators -->
              <div class="pt-4 border-t border-slate-200 space-y-3">
                <div class="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span class="text-sm text-slate-600">Subscription Status</span>
                  <span :class="subscriptionStatusBadgeClass" class="px-2.5 py-1 rounded-full text-xs font-bold">
                    {{ subscriptionPlan.status }}
                  </span>
                </div>
                <div class="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span class="text-sm text-slate-600">Days Until Expiry</span>
                  <span class="font-bold text-xl text-slate-900 font-mono">{{ remainingValidityDays }}</span>
                </div>
                <div class="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span class="text-sm text-slate-600">Auto-Renewal</span>
                  <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Enabled</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Subscription Information Tabs -->
          <div class="bg-white border border-slate-200 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div class="border-b border-slate-200">
              <nav class="flex -mb-px" aria-label="Subscription info tabs">
                <button
                  v-for="tab in subscriptionInfoTabs"
                  :key="tab.id"
                  type="button"
                  @click="subscriptionInfoTab = tab.id"
                  :class="[
                    subscriptionInfoTab === tab.id
                      ? 'border-amber-500 text-amber-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300',
                    'inline-flex items-center px-4 py-3 border-b-2 font-semibold text-xs uppercase tracking-wider transition-colors'
                  ]"
                >
                  {{ tab.label }}
                </button>
              </nav>
            </div>

            <div class="p-6 space-y-4">
              <!-- Current Subscription Details -->
              <div v-if="subscriptionInfoTab === 'current'" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h5 class="text-sm font-semibold text-slate-900 mb-2">Subscription Details</h5>
                    <dl class="space-y-3 text-sm">
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Plan Name</dt>
                        <dd class="font-semibold text-slate-900 col-span-2">{{ subscriptionPlan.name }}</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Billing Cycle</dt>
                        <dd class="font-semibold text-slate-900 col-span-2">{{ subscriptionPlan.billingCycle }}</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Start Date</dt>
                        <dd class="font-semibold text-slate-900 font-mono col-span-2">{{ subscriptionPlan.startDate || '2026-01-15' }}</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Expiry Date</dt>
                        <dd class="font-semibold text-slate-900 font-mono col-span-2">{{ subscriptionPlan.validUntil }}</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Duration</dt>
                        <dd class="font-semibold text-slate-900 col-span-2">{{ subscriptionPlan.duration || '1 Year' }}</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Auto-Renewal</dt>
                        <dd class="font-semibold text-emerald-700 col-span-2">Enabled</dd>
                      </div>
                    </dl>
                  </div>
                  <div>
                    <h5 class="text-sm font-semibold text-slate-900 mb-2">AI Quotas & Limits</h5>
                    <dl class="space-y-3 text-sm">
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Semester Allocation</dt>
                        <dd class="font-semibold text-slate-900 font-mono col-span-2">{{ subscriptionPlan.semesterAllocation }} runs</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Daily Limit / Course</dt>
                        <dd class="font-semibold text-slate-900 font-mono col-span-2">{{ subscriptionPlan.dailyCourseLimit }} generations</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Current Usage (Semester)</dt>
                        <dd class="font-semibold text-slate-900 font-mono col-span-2">{{ aiUsageSummary.thisSemester }} / {{ subscriptionPlan.semesterAllocation }}</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Remaining This Semester</dt>
                        <dd class="font-bold text-emerald-700 font-mono col-span-2">{{ aiUsageSummary.remainingAllocation }} runs</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">Usage Percentage</dt>
                        <dd class="font-semibold text-slate-900 col-span-2">{{ Math.round((aiUsageSummary.thisSemester / subscriptionPlan.semesterAllocation) * 100) }}%</dd>
                      </div>
                      <div class="grid grid-cols-3 gap-2">
                        <dt class="text-slate-500">This Month</dt>
                        <dd class="font-semibold text-slate-900 font-mono col-span-2">{{ aiUsageSummary.thisMonth }} runs</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>

              <!-- Subscription History -->
              <div v-else-if="subscriptionInfoTab === 'history'" class="space-y-4">
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 text-[10px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                      <tr>
                        <th class="px-4 py-3">Plan</th>
                        <th class="px-4 py-3">Billing Cycle</th>
                        <th class="px-4 py-3">Start Date</th>
                        <th class="px-4 py-3">End Date</th>
                        <th class="px-4 py-3">Status</th>
                        <th class="px-4 py-3">Amount</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 text-xs">
                      <tr v-for="hist in subscriptionHistory" :key="hist.id" class="hover:bg-slate-50/70">
                        <td class="px-4 py-3 font-medium text-slate-900">{{ hist.plan }}</td>
                        <td class="px-4 py-3">{{ hist.billingCycle }}</td>
                        <td class="px-4 py-3 font-mono">{{ hist.startDate }}</td>
                        <td class="px-4 py-3 font-mono">{{ hist.endDate }}</td>
                        <td class="px-4 py-3">
                          <span :class="getHistoryStatusClass(hist.status)" class="px-2 py-0.5 rounded-full text-[10px] font-semibold border">
                            {{ hist.status }}
                          </span>
                        </td>
                        <td class="px-4 py-3 font-mono text-slate-600">{{ hist.amount }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Expiry Notifications -->
              <div v-else-if="subscriptionInfoTab === 'notifications'" class="space-y-4">
                <div class="p-4 rounded-lg bg-amber-50 border border-amber-200">
                  <div class="flex items-center gap-3">
                    <div class="p-2 rounded-lg bg-amber-100">
                      <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                    </div>
                    <div>
                      <h5 class="font-semibold text-amber-800">Expiry Notification</h5>
                      <p class="text-sm text-amber-700 mt-1">
                        Your subscription expires on <strong>{{ subscriptionPlan.validUntil }}</strong> ({{ remainingValidityDays }} days remaining).
                        Auto-renewal is enabled. You will receive notifications at 30, 14, 7, and 1 day(s) before expiry.
                      </p>
                    </div>
                  </div>
                </div>

                <h5 class="text-sm font-semibold text-slate-900">Notification Schedule</h5>
                <div class="space-y-2">
                  <div v-for="notif in expiryNotifications" :key="notif.days" class="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <div class="flex items-center gap-3">
                      <span class="px-2 py-1 bg-white rounded text-xs font-bold text-slate-700">{{ notif.days }} days</span>
                      <span class="text-sm text-slate-600">{{ notif.message }}</span>
                    </div>
                    <span :class="notif.sent ? 'text-emerald-600' : 'text-slate-400'" class="text-xs font-semibold">
                      {{ notif.sent ? 'Sent' : 'Scheduled' }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Plan Information -->
              <div v-else-if="subscriptionInfoTab === 'plan'" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h5 class="text-sm font-semibold text-slate-900 mb-3">Current Plan Features</h5>
                    <ul class="space-y-2">
                      <li v-for="feature in currentPlanFeatures" :key="feature" class="flex items-center gap-2 text-sm text-slate-600">
                        <svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                        {{ feature }}
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h5 class="text-sm font-semibold text-slate-900 mb-3">Available Upgrades</h5>
                    <ul class="space-y-2">
                      <li v-for="upgrade in availableUpgrades" :key="upgrade.name" class="p-3 rounded-lg border border-slate-200">
                        <div class="font-semibold text-slate-900">{{ upgrade.name }}</div>
                        <div class="text-xs text-slate-500">{{ upgrade.description }}</div>
                        <div class="text-sm font-bold text-amber-600 mt-1">{{ upgrade.price }}</div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <!-- Support/Contact Info -->
              <div v-else-if="subscriptionInfoTab === 'support'" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <h5 class="text-sm font-semibold text-slate-900 mb-2">Platform Admin Contact</h5>
                    <dl class="space-y-2 text-sm">
                      <div class="flex gap-2">
                        <dt class="text-slate-500 w-24">Email:</dt>
                        <dd class="font-semibold text-slate-900">support@autoquizpro.com</dd>
                      </div>
                      <div class="flex gap-2">
                        <dt class="text-slate-500 w-24">Phone:</dt>
                        <dd class="font-semibold text-slate-900">+1-800-AUTO-QUIZ</dd>
                      </div>
                      <div class="flex gap-2">
                        <dt class="text-slate-500 w-24">Portal:</dt>
                        <dd class="font-semibold text-slate-900">admin.autoquizpro.com</dd>
                      </div>
                    </dl>
                  </div>
                  <div class="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <h5 class="text-sm font-semibold text-slate-900 mb-2">University Admin Contact</h5>
                    <div class="flex items-center justify-between gap-3 mb-3">
                      <h5 class="text-sm font-semibold text-slate-900">University Admin Contact</h5>
                      <div class="flex items-center gap-2">
                        <img v-if="universitySettings.logoUrl" :src="universitySettings.logoUrl" :alt="universitySettings.name" class="w-7 h-7 rounded-md bg-white border border-slate-200 object-contain p-0.5" />
                        <img v-if="adminProfile.avatarUrl" :src="adminProfile.avatarUrl" :alt="adminProfile.full_name" class="w-7 h-7 rounded-full border border-slate-200 object-cover" />
                      </div>
                    </div>
                    <dl class="space-y-2 text-sm">
                      <div class="flex gap-2">
                        <dt class="text-slate-500 w-24">Name:</dt>
                        <dt class="text-slate-500 w-24">University:</dt>
                        <dd class="font-semibold text-slate-900">{{ universitySettings.name }}</dd>
                      </div>
                      <div class="flex gap-2">
                        <dt class="text-slate-500 w-24">Administrator:</dt>
                        <dd class="font-semibold text-slate-900">{{ adminProfile.full_name }} ({{ adminProfile.email }})</dd>
                      </div>
                      <div class="flex gap-2">
                        <dt class="text-slate-500 w-24">Domain:</dt>
                        <dd class="font-semibold text-slate-900 font-mono">{{ universitySettings.domain }}</dd>
                      </div>
                      <div class="flex gap-2">
                        <dt class="text-slate-500 w-24">Academic Term:</dt>
                        <dd class="font-semibold text-slate-900">{{ universitySettings.academicTerm }}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div class="pt-4 border-t border-slate-200">
                  <h5 class="text-sm font-semibold text-slate-900 mb-3">Actions</h5>
                  <div class="flex flex-wrap gap-3">
                    <button
                      type="button"
                      @click="requestRenewal"
                      class="h-[38px] px-4 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors"
                    >
                      Request Renewal
                    </button>
                    <button
                      type="button"
                      @click="contactPlatformAdmin"
                      class="h-[38px] px-4 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded-lg transition-colors"
                    >
                      Contact Platform Admin
                    </button>
                    <button
                      type="button"
                      @click="viewSubscriptionDetails"
                      class="h-[38px] px-4 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded-lg transition-colors"
                    >
                      View Full Details
                    </button>
                  </div>

                  <div class="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200">
                    <p class="text-xs text-amber-800">
                      <strong>Note:</strong> University Admins can view subscription details and request renewals.
                      Only Super Admins can activate, extend, or change subscription plans.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: AUTHORIZED ADMINS -->
        <div v-if="activeTab === 'admins'" class="space-y-6">
          <!-- Admin Summary Cards -->
          <div class="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider">Total Admins</p>
                  <p class="text-3xl font-bold text-[#0F172A] mt-1">{{ authorizedAdmins.length }}</p>
                </div>
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H2v-2a4 4 0 014-4h6a4 4 0 014 4v2M12 11a4 4 0 100-8 4 4 0 000 8zm6-2a3 3 0 100-6 3 3 0 000 6z"/></svg>
                </div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider">University Admins</p>
                  <p class="text-3xl font-bold text-[#0F172A] mt-1">{{ authorizedAdmins.length }}</p>
                </div>
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H2v-2a4 4 0 014-4h6a4 4 0 014 4v2M12 11a4 4 0 100-8 4 4 0 000 8zm6-2a3 3 0 100-6 3 3 0 000 6z"/></svg>
                </div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider">Active Admins</p>
                  <p class="text-3xl font-bold text-[#0F172A] mt-1">{{ authorizedAdmins.filter(a => (a.status || 'Active') === 'Active').length }}</p>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                  <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider">Audit Events (30 days)</p>
                  <p class="text-3xl font-bold text-[#0F172A] mt-1">{{ adminAuditLogs.length }}</p>
                </div>
                <div class="p-3 rounded-lg bg-indigo-50 border border-indigo-200">
                  <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Admin Directory -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                <h4 class="text-[16px] font-semibold text-[#0F172A]">Authorized Administrators</h4>
                <div class="flex items-center gap-2 flex-wrap">
                  <select v-model="adminStatusFilter" class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white text-slate-700 outline-none min-w-[140px]">
                    <option value="ALL">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                  <input
                    type="text"
                    v-model="adminSearchQuery"
                    placeholder="Search by name, email, ID..."
                    class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs outline-none focus:border-amber-500 bg-white w-full sm:w-64"
                  />
                </div>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                  <thead>
                    <tr class="border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      <th class="py-3 px-3">Admin</th>
                      <th class="py-3 px-3 hidden md:table-cell">Role</th>
                      <th class="py-3 px-3 hidden md:table-cell">Department</th>
                      <th class="py-3 px-3 hidden lg:table-cell">Email</th>
                      <th class="py-3 px-3 hidden lg:table-cell">Faculty ID</th>
                      <th class="py-3 px-3">Status</th>
                      <th class="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-xs">
                    <tr v-for="admin in filteredAdmins" :key="admin.facultyId" class="hover:bg-slate-50/70">
                      <td class="py-3 px-3">
                        <div class="flex items-center gap-3">
                          <div class="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
                            <img
                              v-if="admin.avatarUrl || (admin.email && admin.email === adminProfile.email && adminProfile.avatarUrl)"
                              :src="admin.avatarUrl || adminProfile.avatarUrl"
                              :alt="admin.full_name || admin.name"
                              class="w-full h-full object-cover"
                            />
                            <span v-else>{{ (admin.full_name || admin.name || 'A').charAt(0) }}</span>
                          </div>
                          <div class="min-w-0">
                            <div class="font-semibold text-slate-900 truncate">{{ admin.full_name || admin.name }}</div>
                          </div>
                        </div>
                      </td>
                      <td class="py-3 px-3 hidden md:table-cell">
                        <span class="bg-amber-50 text-amber-700 border-amber-200 px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap">
                          {{ admin.role || 'admin' }}
                        </span>
                      </td>
                      <td class="py-3 px-3 text-slate-600 hidden md:table-cell">{{ admin.department || 'University' }}</td>
                      <td class="py-3 px-3 text-slate-500 font-mono hidden lg:table-cell">{{ admin.email }}</td>
                      <td class="py-3 px-3 text-slate-500 font-mono hidden lg:table-cell">{{ admin.facultyId || '—' }}</td>
                      <td class="py-3 px-3">
                        <span :class="(admin.status || 'Active') === 'Active' ? 'bg-emerald-50 text-emerald-700' : (admin.status || 'Active') === 'Inactive' ? 'bg-slate-200 text-slate-600' : 'bg-red-50 text-red-700'"
                          class="px-2.5 py-0.5 rounded-full text-xs font-semibold border">
                          {{ admin.status || 'Active' }}
                        </span>
                      </td>
                      <td class="py-3 px-3 text-right">
                        <button
                          type="button"
                          @click="openAdminDetailModal(admin)"
                          class="px-2.5 py-1.5 text-[10px] font-semibold text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                        >
                          View Profile
                        </button>
                      </td>
                    </tr>
                    <tr v-if="filteredAdmins.length === 0">
                      <td colspan="7" class="py-8 text-center text-slate-500">No administrators match the selected filters.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h4 class="text-[16px] font-semibold text-[#0F172A] mb-3">Admin Summary</h4>
              <div class="space-y-2">
                <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="flex items-center gap-2">
                    <span class="bg-amber-100 text-amber-600 px-2 py-1 rounded text-xs font-bold">admin</span>
                    <span class="text-sm text-slate-600">University-Wide Access</span>
                  </div>
                  <span class="font-bold text-slate-700">{{ authorizedAdmins.length }}</span>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-200">
                <p class="text-xs text-slate-500">All authorized admins can view each other's profiles and audit logs. All admins have full university-wide access.</p>
              </div>
            </div>
          </div>

          <!-- Audit Logs -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
            <div class="flex items-center justify-between pb-3 border-b border-slate-200">
              <h4 class="text-[16px] font-semibold text-[#0F172A]">Administrative Audit Logs</h4>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200">{{ adminAuditLogs.length }} events</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm">
                <thead>
                  <tr class="border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-3">Timestamp</th>
                    <th class="py-3 px-3">Admin</th>
                    <th class="py-3 px-3 hidden md:table-cell">Role</th>
                    <th class="py-3 px-3">Action</th>
                    <th class="py-3 px-3 hidden lg:table-cell">Target</th>
                    <th class="py-3 px-3">Severity</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-xs">
                  <tr v-for="log in adminAuditLogs" :key="log.id" class="hover:bg-slate-50/70">
                    <td class="py-3 px-3 font-mono text-slate-600">{{ log.timestamp }}</td>
                    <td class="py-3 px-3 font-medium text-slate-900">{{ log.admin }}</td>
                    <td class="py-3 px-3 hidden md:table-cell">
                      <span class="bg-amber-50 text-amber-700 border-amber-200 px-2 py-0.5 rounded-full text-[10px] font-semibold border">
                        {{ log.role }}
                      </span>
                    </td>
                    <td class="py-3 px-3 text-slate-700">{{ log.action }}</td>
                    <td class="py-3 px-3 text-slate-500 font-mono hidden lg:table-cell">{{ log.target }}</td>
                    <td class="py-3 px-3">
                      <span :class="log.severity === 'error' ? 'bg-red-50 text-red-700' : log.severity === 'warning' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'" class="px-2 py-0.5 rounded-full text-[10px] font-semibold border">
                        {{ log.severity }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB: SETTINGS -->
        <div v-if="activeTab === 'settings'" class="space-y-6">
          <!-- University Profile -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-6">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">University Profile</h3>
                <p class="text-xs text-slate-500">Institutional identity and contact information</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/60">
                Admin Only
              </span>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <!-- Basic Info -->
              <div class="space-y-4">
                <h4 class="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">Basic Information</h4>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">University Name</label>
                  <input v-model="universitySettings.name" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Official Email</label>
                  <input v-model="universitySettings.officialEmail" type="email" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" placeholder="admin@ptut.edu.pk" />
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Website</label>
                  <input v-model="universitySettings.website" type="url" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" placeholder="https://ptut.edu.pk" />
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Institutional Domain</label>
                  <input v-model="universitySettings.domain" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm font-mono outline-none focus:border-amber-500" />
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Address</label>
                  <textarea v-model="universitySettings.address" rows="3" class="w-full h-[100px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" placeholder="University campus address..."></textarea>
                </div>
              </div>

              <!-- Logo & Additional Info -->
              <div class="space-y-4">
                <h4 class="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">Branding & Information</h4>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-2">University Logo</label>
                  <div
                    @dragover.prevent="logoDragOver = true"
                    @dragleave.prevent="logoDragOver = false"
                    @drop.prevent="onLogoDrop"
                    :class="logoDragOver ? 'border-amber-500 bg-amber-50/50' : 'border-slate-300 bg-slate-50/60 hover:border-amber-400 hover:bg-slate-50'"
                    class="rounded-xl border border-dashed p-4 transition-all"
                  >
                    <input
                      ref="logoFileInput"
                      type="file"
                      @change="onLogoUpload"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      class="hidden"
                    />
                    <div class="flex flex-col sm:flex-row sm:items-center gap-4">
                      <!-- Crisp Preview Frame -->
                      <div class="w-20 h-20 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          v-if="universitySettings.logoUrl"
                          :src="universitySettings.logoUrl"
                          alt="University Logo"
                          class="w-full h-full object-contain p-1.5"
                        />
                        <svg v-else class="w-9 h-9 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 21h18M4 18h16M6 18V9m4 9V9m4 9V9m4 9V9M2 9l10-5 10 5" />
                        </svg>
                      </div>

                      <!-- Upload / Action Controls -->
                      <div class="flex-1 min-w-0 space-y-2">
                        <template v-if="universitySettings.logoUrl">
                          <div class="flex items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
                              Logo Ready
                            </span>
                            <span v-if="universitySettings.logoName" class="text-xs font-medium text-slate-700 truncate">
                              {{ universitySettings.logoName }}
                            </span>
                            <span v-if="universitySettings.logoSize" class="text-[11px] font-mono text-slate-400 shrink-0">
                              ({{ universitySettings.logoSize }})
                            </span>
                          </div>
                          <div class="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              @click="triggerLogoPicker"
                              class="h-[34px] px-3.5 rounded-lg bg-white border border-slate-200 hover:border-amber-400 hover:text-amber-700 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors shadow-2xs"
                            >
                              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                              Change Logo
                            </button>
                            <button
                              type="button"
                              @click="removeLogo"
                              class="h-[34px] px-3.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-semibold text-red-700 inline-flex items-center gap-1.5 transition-colors"
                            >
                              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              Remove
                            </button>
                          </div>
                        </template>
                        <template v-else>
                          <div class="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              @click="triggerLogoPicker"
                              class="h-[34px] px-3.5 rounded-lg bg-white border border-slate-300 hover:border-amber-500 hover:text-amber-700 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 transition-colors shadow-2xs"
                            >
                              <svg class="w-3.5 h-3.5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                              Choose Logo Image
                            </button>
                            <span class="text-xs text-slate-500">or drag &amp; drop here</span>
                          </div>
                          <p class="text-[11px] text-slate-400">
                            PNG, JPG, SVG or WebP • Recommended 256×256px (max 2 MB)
                          </p>
                        </template>
                        <p v-if="logoUploadError" class="text-[11px] font-semibold text-red-600">
                          {{ logoUploadError }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Institute Information / About</label>
                  <textarea v-model="universitySettings.instituteInfo" rows="4" class="w-full h-[120px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" placeholder="Brief description of the university, mission, vision, and key achievements..."></textarea>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Contact Phone</label>
                  <input v-model="universitySettings.phone" type="tel" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" placeholder="+92-XX-XXXXXXX" />
                </div>
              </div>
            </div>

            <div class="flex items-center gap-3 pt-4 border-t border-slate-100">
              <button @click="saveUniversityProfile" class="h-[38px] px-5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors">Save University Profile</button>
              <span v-if="universitySettings.savedMessage" class="text-xs font-semibold text-emerald-700">{{ universitySettings.savedMessage }}</span>
            </div>
          </div>

          <!-- Academic Settings -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-6">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Academic Settings</h3>
                <p class="text-xs text-slate-500">Academic sessions, semesters, and term configuration</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/60">
                Admin Only
              </span>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <!-- Academic Sessions -->
              <div class="space-y-4">
                <h4 class="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">Academic Sessions</h4>

                <div v-for="(session, idx) in academicSessions" :key="idx" class="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <input type="checkbox" v-model="session.isActive" class="w-4 h-4 accent-amber-600" />
                  <div class="flex-1">
                    <input v-model="session.name" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm font-semibold outline-none focus:border-amber-500" placeholder="e.g., 2026-2027" />
                    <div class="grid grid-cols-2 gap-2 mt-2 text-xs">
                      <div>
                        <label class="text-slate-500">Start Date</label>
                        <input v-model="session.startDate" type="date" class="w-full h-[34px] px-2 rounded border border-slate-200 outline-none focus:border-amber-500" />
                      </div>
                      <div>
                        <label class="text-slate-500">End Date</label>
                        <input v-model="session.endDate" type="date" class="w-full h-[34px] px-2 rounded border border-slate-200 outline-none focus:border-amber-500" />
                      </div>
                    </div>
                  </div>
                  <button @click="removeAcademicSession(idx)" type="button" class="px-2 py-1 text-red-600 hover:bg-red-50 rounded-lg text-xs transition-colors">Remove</button>
                </div>

                <button @click="addAcademicSession" type="button" class="w-full h-[38px] px-3 rounded-lg border-2 border-dashed border-slate-300 text-slate-600 hover:border-amber-500 hover:text-amber-600 text-xs font-semibold transition-colors">+ Add Academic Session</button>
              </div>

              <!-- Semester Settings -->
              <div class="space-y-4">
                <h4 class="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">Semester Configuration</h4>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Active Semester</label>
                  <select v-model="academicSettings.activeSemester" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                    <option v-for="s in semesters" :key="s" :value="s">{{ s }}</option>
                  </select>
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Academic Year</label>
                    <input v-model="academicSettings.academicYear" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" placeholder="2026-2027" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Default Academic Term</label>
                    <select v-model="academicSettings.defaultTerm" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                      <option v-for="t in semesters" :key="t" :value="t">{{ t }}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Semester Start Date</label>
                  <input v-model="academicSettings.semesterStartDate" type="date" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Semester End Date</label>
                  <input v-model="academicSettings.semesterEndDate" type="date" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Midterm Week</label>
                    <input v-model.number="academicSettings.midtermWeek" type="number" min="1" max="16" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Final Exam Week</label>
                    <input v-model.number="academicSettings.finalExamWeek" type="number" min="1" max="16" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
                  </div>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-3 pt-4 border-t border-slate-100">
              <button @click="saveAcademicSettings" class="h-[38px] px-5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors">Save Academic Settings</button>
              <span v-if="academicSettings.savedMessage" class="text-xs font-semibold text-emerald-700">{{ academicSettings.savedMessage }}</span>
            </div>
          </div>

          <!-- Admin Profile -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-6">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Administrator Profile</h3>
                <p class="text-xs text-slate-500">Your personal account information</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                Personal
              </span>
            </div>

            <div class="flex flex-col lg:flex-row lg:items-start gap-6">
              <!-- Profile Picture (Upgraded Drag & Drop + Preview Card) -->
              <div class="w-full lg:w-72 shrink-0 space-y-2">
                <label class="block text-xs font-semibold text-slate-600">Profile Picture</label>
                <div
                  @dragover.prevent="avatarDragOver = true"
                  @dragleave.prevent="avatarDragOver = false"
                  @drop.prevent="onAdminAvatarDrop"
                  :class="avatarDragOver ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-300 bg-slate-50/60 hover:border-indigo-400 hover:bg-slate-50'"
                  class="rounded-xl border border-dashed p-4 transition-all"
                >
                  <input
                    ref="adminAvatarInput"
                    type="file"
                    @change="onAdminAvatarUpload"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    class="hidden"
                  />
                  <div class="flex flex-col items-center text-center gap-3.5">
                    <div
                      @click="triggerAdminAvatarPicker"
                      class="w-24 h-24 rounded-full bg-white border-2 border-slate-200 shadow-xs flex items-center justify-center overflow-hidden relative group cursor-pointer"
                    >
                      <img v-if="adminProfile.avatarUrl" :src="adminProfile.avatarUrl" alt="Admin Avatar" class="w-full h-full object-cover" />
                      <span v-else class="text-3xl font-extrabold text-indigo-600">{{ adminInitials }}</span>
                      <div class="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] font-semibold gap-0.5">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        <span>{{ adminProfile.avatarUrl ? 'Update' : 'Upload' }}</span>
                      </div>
                    </div>

                    <template v-if="adminProfile.avatarUrl">
                      <div class="w-full space-y-1">
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
                          Photo Ready
                        </span>
                        <div v-if="adminProfile.avatarName" class="text-[11px] font-medium text-slate-600 truncate px-2">
                          {{ adminProfile.avatarName }}
                          <span v-if="adminProfile.avatarSize" class="font-mono text-slate-400">({{ adminProfile.avatarSize }})</span>
                        </div>
                      </div>
                      <div class="flex flex-wrap items-center justify-center gap-2 w-full">
                        <button
                          type="button"
                          @click="triggerAdminAvatarPicker"
                          class="h-[34px] px-3 rounded-lg bg-white border border-slate-200 hover:border-indigo-400 hover:text-indigo-700 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors shadow-2xs"
                        >
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                          Change Photo
                        </button>
                        <button
                          type="button"
                          @click="removeAdminAvatar"
                          class="h-[34px] px-3 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-semibold text-red-700 inline-flex items-center gap-1.5 transition-colors"
                        >
                          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          Remove
                        </button>
                      </div>
                    </template>
                    <template v-else>
                      <button
                        type="button"
                        @click="triggerAdminAvatarPicker"
                        class="h-[36px] px-4 rounded-lg bg-white border border-slate-300 hover:border-indigo-500 hover:text-indigo-700 text-xs font-semibold text-slate-800 inline-flex items-center gap-2 transition-colors shadow-2xs"
                      >
                        <svg class="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                        Choose Profile Photo
                      </button>
                      <p class="text-[11px] text-slate-500">or drag &amp; drop an image here</p>
                      <p class="text-[10px] text-slate-400">PNG, JPG, WebP or SVG • Max 2 MB</p>
                    </template>

                    <p v-if="avatarUploadError" class="text-[11px] font-semibold text-red-600">
                      {{ avatarUploadError }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Profile Info -->
              <div class="flex-1 space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                    <input v-model="adminProfile.full_name" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                    <input v-model="adminProfile.email" type="email" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Department / Administrative Designation</label>
                    <input v-model="adminProfile.designation" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" placeholder="e.g., Dean of Academic Affairs, Registrar, etc." />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Phone</label>
                    <input v-model="adminProfile.phone" type="tel" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" placeholder="+92-XX-XXXXXXX" />
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Bio / Notes</label>
                  <textarea v-model="adminProfile.bio" rows="3" class="w-full h-[100px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" placeholder="Optional: brief professional bio..."></textarea>
                </div>

                <div class="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <button @click="saveAdminProfile" class="h-[38px] px-5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors">Save Profile</button>
                  <span v-if="adminProfile.savedMessage" class="text-xs font-semibold text-emerald-700">{{ adminProfile.savedMessage }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Account & Preferences -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-6">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Account & Preferences</h3>
                <p class="text-xs text-slate-500">Notification preferences, security settings, and account management</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                Personal
              </span>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <!-- Notification Preferences -->
              <div class="space-y-4">
                <h4 class="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">Notification Preferences</h4>

                <div class="space-y-3">
                  <label v-for="(pref, key) in notificationPreferences" :key="key" class="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 cursor-pointer">
                    <div class="flex items-center gap-3">
                      <input type="checkbox" v-model="pref.enabled" class="w-4 h-4 accent-indigo-600" />
                      <div>
                        <div class="text-sm font-semibold text-slate-900">{{ pref.label }}</div>
                        <div class="text-xs text-slate-500">{{ pref.description }}</div>
                      </div>
                    </div>
                    <select v-model="pref.frequency" class="h-[34px] px-2 rounded border border-slate-200 text-[11px] bg-white outline-none focus:border-indigo-500" disabled="!pref.enabled">
                      <option value="immediate">Immediate</option>
                      <option value="daily">Daily Digest</option>
                      <option value="weekly">Weekly Digest</option>
                    </select>
                  </label>
                </div>
              </div>

              <!-- Profile & Security Settings -->
              <div class="space-y-4">
                <h4 class="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">Profile & Security</h4>

                <div class="space-y-3">
                  <div class="flex items-center justify-between p-3 rounded-lg border border-slate-200">
                    <div>
                      <div class="text-sm font-semibold text-slate-900">Two-Factor Authentication</div>
                      <div class="text-xs text-slate-500">Add an extra layer of security to your account</div>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" v-model="securitySettings.twoFactorEnabled" class="sr-only peer" />
                      <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div class="flex items-center justify-between p-3 rounded-lg border border-slate-200">
                    <div>
                      <div class="text-sm font-semibold text-slate-900">Session Timeout</div>
                      <div class="text-xs text-slate-500">Automatically log out after inactivity</div>
                    </div>
                    <select v-model="securitySettings.sessionTimeout" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500 min-w-[180px]">
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="120">2 hours</option>
                      <option value="480">8 hours</option>
                    </select>
                  </div>

                  <div class="flex items-center justify-between p-3 rounded-lg border border-slate-200">
                    <div>
                      <div class="text-sm font-semibold text-slate-900">Password Expiry</div>
                      <div class="text-xs text-slate-500">Require password change periodically</div>
                    </div>
                    <select v-model="securitySettings.passwordExpiry" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500 min-w-[180px]">
                      <option value="never">Never</option>
                      <option value="90">90 days</option>
                      <option value="180">180 days</option>
                      <option value="365">365 days</option>
                    </select>
                  </div>
                </div>

                <!-- Password Change -->
                <div class="pt-4 border-t border-slate-100 space-y-3">
                  <div class="text-sm font-semibold text-slate-900">Change Password</div>
                  <div class="space-y-2">
                    <input v-model="passwordChange.current" type="password" placeholder="Current Password" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
                    <input v-model="passwordChange.new" type="password" placeholder="New Password" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
                    <input v-model="passwordChange.confirm" type="password" placeholder="Confirm New Password" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
                    <div class="text-xs text-slate-500">Password must be at least 8 characters with uppercase, lowercase, number, and special character.</div>
                  </div>
                  <button @click="changePassword" class="w-full h-[38px] px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors">Update Password</button>
                </div>
              </div>
            </div>

            <!-- Sign Out -->
            <div class="pt-6 border-t border-slate-100">
              <div class="flex items-center justify-between p-4 rounded-lg bg-red-50 border border-red-100">
                <div>
                  <div class="text-sm font-semibold text-red-700">Sign Out of All Sessions</div>
                  <div class="text-xs text-red-600">This will log you out from all devices and require re-authentication.</div>
                </div>
                <button @click="signOutAllSessions" class="px-4 py-2 text-xs font-bold text-red-700 bg-white border border-red-200 rounded-lg hover:bg-red-50 transition-colors">Sign Out Everywhere</button>
              </div>
            </div>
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
              <span v-else-if="activeModal === 'student-detail' && selectedCourseForStudents">Student Profile — {{ selectedCourseForStudents.full_name || selectedCourseForStudents.name }}</span>
              <span v-else-if="activeModal === 'assessment-detail' && selectedAssessment">{{ selectedAssessment.title }}</span>
              <span v-else-if="activeModal === 'subscription'">Manage Institutional Subscription</span>
              <span v-else-if="activeModal === 'import-students'">Import Students from CSV</span>
              <span v-else-if="activeModal === 'import-dept'">Import Departments from CSV</span>
              <span v-else-if="activeModal === 'import-program'">Import Programs from CSV</span>
              <span v-else-if="activeModal === 'import-course'">Import Courses from CSV</span>
              <span v-else-if="activeModal === 'import-teacher'">Import Teachers from CSV</span>
              <span v-else-if="activeModal === 'register'">Register New Student</span>
            </h3>
            <p class="text-xs text-slate-500">AutoQuiz Pro • PTUT University Governance</p>
          </div>
          <button type="button" @click="closeQuickModal" class="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 font-bold">✕</button>
        </div>

        <!-- Register New Student Modal -->
        <div v-if="activeModal === 'register'" class="space-y-3">
          <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Register New Student</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Full Name</label>
              <input v-model="newStudent.full_name" type="text" placeholder="Ahmed Khan" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-emerald-500" />
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Student ID</label>
              <input v-model="newStudent.studentId" type="text" placeholder="CS-2023-001" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm font-mono outline-none focus:border-emerald-500" />
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Email</label>
              <input v-model="newStudent.email" type="email" placeholder="ahmed.khan@ptut.edu.pk" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-emerald-500" />
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Department</label>
              <select v-model="newStudent.department" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option>Computer Science</option>
                <option>Software Engineering</option>
                <option>Electrical Engineering</option>
                <option>Mechanical Technology</option>
                <option>Civil Technology</option>
                <option>Artificial Intelligence</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Program</label>
              <select v-model="newStudent.program" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option>BSCS</option>
                <option>BSSE</option>
                <option>BSAI</option>
                <option>BSEE</option>
                <option>BSET-M</option>
                <option>BSET-C</option>
                <option>MSCS</option>
                <option>MSSE</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Semester</label>
              <select v-model="newStudent.semester" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option v-for="sem in studentSemesters" :key="sem" :value="sem">{{ sem }}</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Academic Session</label>
              <select v-model="newStudent.academicSession" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option v-for="ses in studentSessions" :key="ses" :value="ses">{{ ses }}</option>
              </select>
            </div>
            <div class="space-y-1 sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Enrollment Status</label>
              <select v-model="newStudent.enrollmentStatus" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option>Enrolled</option>
                <option>Graduated</option>
                <option>On Leave</option>
                <option>Suspended</option>
                <option>Withdrawn</option>
              </select>
            </div>
          </div>
          <div class="text-xs text-slate-500 mt-1">
            Student will be able to sign in with their PTUT email. A profile is created automatically on first login.
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="button" @click="registerStudent" class="h-[38px] px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">Register Student</button>
          </div>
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
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2 flex items-center gap-3">
                <img v-if="universitySettings.logoUrl" :src="universitySettings.logoUrl" :alt="universitySettings.name" class="w-9 h-9 rounded-lg bg-white border border-slate-200 object-contain p-0.5 shrink-0" />
                <div class="min-w-0">
                  <div class="text-[11px] text-slate-500">University</div>
                  <div class="text-xs font-bold text-slate-900 mt-0.5 truncate">{{ universitySettings.name }}</div>
                </div>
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

        <!-- Teacher Full Details, Edit, Courses, Assessments, AI Usage, Students Modal -->
        <div v-else-if="activeModal === 'teacher-detail' && selectedCourse" class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <button
                v-for="tab in [
                  { id: 'overview', label: 'Teacher Profile' },
                  { id: 'edit', label: 'Edit Profile' },
                  { id: 'courses', label: 'Assigned Courses (' + (selectedTeacherCourses?.length || 0) + ')' },
                  { id: 'assessments', label: 'Assessment Activity' },
                  { id: 'ai-usage', label: 'AI Usage' },
                  { id: 'students', label: 'Students' }
                ]"
                :key="tab.id"
                type="button"
                @click="courseModalTab = tab.id"
                :class="courseModalTab === tab.id ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
                class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              >
                {{ tab.label }}
              </button>
            </div>
            <button
              type="button"
              @click="toggleTeacherStatus(selectedCourse)"
              :class="(selectedCourse.status || 'Active') === 'Active' ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'"
              class="px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors"
            >
              {{ (selectedCourse.status || 'Active') === 'Active' ? 'Deactivate Teacher' : 'Activate Teacher' }}
            </button>
          </div>

          <!-- Sub-tab: Teacher Overview -->
          <div v-if="courseModalTab === 'overview'" class="space-y-4">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Full Name</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourse.full_name || selectedCourse.name }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Faculty ID</div>
                <div class="text-sm font-bold font-mono text-amber-700 mt-0.5">{{ selectedCourse.facultyId || 'TCH-' + (selectedCourse.email?.split('@')[0] || '000') }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Account Status</div>
                <div class="text-sm font-bold mt-0.5" :class="(selectedCourse.status || 'Active') === 'Active' ? 'text-emerald-700' : 'text-slate-600'">{{ selectedCourse.status || 'Active' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Department</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourse.department || 'Computer Science' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Designation</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourse.role || 'teacher' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Email</div>
                <div class="text-xs font-mono text-slate-700 mt-0.5 truncate">{{ selectedCourse.email }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Total Students</div>
                <div class="text-sm font-bold font-mono text-slate-900 mt-0.5">{{ selectedCourse.totalStudents || 0 }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Assessments Created</div>
                <div class="text-sm font-bold font-mono text-violet-700 mt-0.5">{{ selectedCourse.assessmentsCreated || 0 }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">AI Generations Used</div>
                <div class="text-sm font-bold font-mono text-indigo-700 mt-0.5">{{ selectedCourse.aiGenerationsUsed || 0 }}</div>
              </div>
            </div>

            <!-- Assigned Courses -->
            <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div class="flex items-center justify-between mb-2">
                <div class="text-xs font-semibold text-slate-600">Assigned Courses</div>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">{{ selectedTeacherCourses?.length || 0 }} Courses</span>
              </div>
              <div class="divide-y divide-slate-100 max-h-48 overflow-y-auto">
                <div v-for="c in selectedTeacherCourses" :key="c.code" class="p-2.5 flex items-center justify-between text-xs">
                  <div>
                    <span class="font-mono font-bold text-indigo-700 mr-2">{{ c.code }}</span>
                    <span class="font-semibold text-slate-900">{{ c.name }}</span>
                    <span class="ml-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">{{ c.enrolledStudents ?? 0 }} Students</span>
                  </div>
                  <span class="px-2 py-0.5 rounded-full font-semibold bg-slate-100 text-slate-700">{{ c.status || 'Active' }}</span>
                </div>
                <div v-if="(selectedTeacherCourses || []).length === 0" class="p-4 text-center text-xs text-slate-500">No courses assigned to this teacher yet.</div>
              </div>
            </div>

            <!-- Assessment Activity -->
            <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div class="flex items-center justify-between mb-2">
                <div class="text-xs font-semibold text-slate-600">Recent Assessment Activity</div>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700">{{ selectedCourse.assessmentsCreated || 0 }} Total</span>
              </div>
              <div class="divide-y divide-slate-100 max-h-48 overflow-y-auto">
                <div v-for="(asm, idx) in selectedTeacherAssessmentActivity" :key="idx" class="p-2.5 flex items-center justify-between text-xs">
                  <span class="text-slate-700">{{ asm.title }}</span>
                  <span class="text-[11px] font-mono text-slate-400 shrink-0">{{ asm.time }}</span>
                </div>
                <div v-if="(selectedTeacherAssessmentActivity || []).length === 0" class="p-4 text-center text-xs text-slate-500">No recent assessment activity.</div>
              </div>
            </div>

            <!-- AI Usage -->
            <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div class="flex items-center justify-between mb-2">
                <div class="text-xs font-semibold text-slate-600">AI Generation Usage</div>
                <span class="text-[11px] font-bold text-indigo-700">{{ selectedCourse.aiGenerationsUsed || 0 }} / {{ subscriptionPlan.dailyCourseLimit }} daily per course</span>
              </div>
              <div class="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                <div
                  class="h-full bg-indigo-600 rounded-full transition-all duration-500"
                  :style="{ width: Math.min(100, ((selectedCourse.aiGenerationsUsed || 0) / (subscriptionPlan.dailyCourseLimit * 10)) * 100) + '%' }"
                ></div>
              </div>
              <div class="text-xs text-slate-500 mt-1">Semester: {{ selectedCourse.aiGenerationsUsed || 0 }} runs used</div>
            </div>

            <!-- Recent Activity -->
            <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold text-slate-900">Recent Activity</span>
                <span class="text-[11px] text-slate-400">Latest updates</span>
              </div>
              <div class="divide-y divide-slate-100">
                <div v-for="(act, idx) in selectedTeacherRecentActivity" :key="idx" class="p-2 flex items-center justify-between gap-2 text-xs">
                  <span class="text-slate-700">{{ act.title }}</span>
                  <span class="text-[11px] font-mono text-slate-400 shrink-0">{{ act.time }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Sub-tab: Edit Profile -->
          <form v-else-if="courseModalTab === 'edit'" @submit.prevent="saveTeacherEdit" class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Faculty ID</label>
                <input v-model="teacherEditForm.facultyId" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" readonly />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select v-model="teacherEditForm.status" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="On Leave">On Leave</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
              <input v-model="teacherEditForm.full_name" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                <input v-model="teacherEditForm.email" type="email" required class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1">Role</label>
                <select v-model="teacherEditForm.role" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                  <option value="teacher">Teacher</option>
                  <option value="professor">Professor</option>
                  <option value="associate_professor">Associate Professor</option>
                  <option value="assistant_professor">Assistant Professor</option>
                  <option value="lecturer">Lecturer</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Department</label>
              <select v-model="teacherEditForm.department" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                <option>Computer Science</option>
                <option>Software Engineering</option>
                <option>Electrical Engineering</option>
                <option>Mechanical Technology</option>
                <option>Civil Technology</option>
                <option>Artificial Intelligence</option>
              </select>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="courseModalTab = 'overview'" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
              <button type="submit" class="h-[38px] px-5 rounded-lg bg-[#F59E0B] hover:bg-amber-600 text-white text-xs font-bold">Save Changes</button>
            </div>
          </form>

          <!-- Sub-tab: Assigned Courses -->
          <div v-else-if="courseModalTab === 'courses'" class="space-y-4">
            <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold text-slate-900">All Assigned Courses</span>
                <button type="button" @click="openAssignCoursesModal(selectedCourse)" class="h-[32px] px-3 rounded-lg bg-[#F59E0B] hover:bg-amber-600 text-white text-xs font-bold transition-colors">+ Assign Course</button>
              </div>
              <div class="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                <div v-for="c in selectedTeacherCourses" :key="c.code" class="p-3 flex items-center justify-between text-xs">
                  <div>
                    <span class="font-mono font-bold text-indigo-700 mr-2">{{ c.code }}</span>
                    <span class="font-semibold text-slate-900">{{ c.name }}</span>
                    <span class="ml-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">{{ c.enrolledStudents ?? 0 }} Students</span>
                    <span class="ml-2 px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 font-semibold">{{ c.assessmentCount || 0 }} Assessments</span>
                  </div>
                  <span class="px-2 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-700">{{ c.status || 'Active' }}</span>
                </div>
                <div v-if="(selectedTeacherCourses || []).length === 0" class="p-4 text-center text-xs text-slate-500">No courses assigned. Click "+ Assign Course" to add.</div>
              </div>
            </div>
          </div>

          <!-- Sub-tab: Assessment Activity -->
          <div v-else-if="courseModalTab === 'assessments'" class="space-y-4">
            <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900">Assessment Statistics</span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700">Fall 2026</span>
              </div>
              <div class="grid grid-cols-3 gap-2 text-center">
                <div class="p-2 rounded bg-slate-50">
                  <div class="text-sm font-bold text-slate-900">{{ selectedCourse.assessmentsCreated || 0 }}</div>
                  <div class="text-[10px] text-slate-500">Created</div>
                </div>
                <div class="p-2 rounded bg-slate-50">
                  <div class="text-sm font-bold text-emerald-700">{{ selectedTeacherActiveAssessments }}</div>
                  <div class="text-[10px] text-slate-500">Published</div>
                </div>
                <div class="p-2 rounded bg-slate-50">
                  <div class="text-sm font-bold text-amber-700">{{ selectedTeacherTotalSubmissions }}</div>
                  <div class="text-[10px] text-slate-500">Submissions</div>
                </div>
              </div>
            </div>
            <div class="divide-y divide-slate-100 border border-slate-200 rounded-lg max-h-64 overflow-y-auto">
              <div v-for="asm in selectedTeacherAssessmentActivity" :key="asm.id || asm.title" class="p-3 flex items-center justify-between text-xs">
                <div>
                  <div class="font-semibold text-slate-900">{{ asm.title || 'Assessment' }}</div>
                  <div class="text-[11px] text-slate-500 font-mono">{{ asm.course_code || '—' }} • {{ asm.time }}</div>
                </div>
                <span
                  :class="asm.status === 'Live' ? 'bg-emerald-50 text-emerald-700' : asm.status === 'Published' ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'"
                  class="px-2.5 py-0.5 rounded-full font-semibold"
                >
                  {{ asm.status || 'Live' }}
                </span>
              </div>
              <div v-if="(selectedTeacherAssessmentActivity || []).length === 0" class="p-4 text-center text-xs text-slate-500">No assessment activity recorded yet.</div>
            </div>
          </div>

          <!-- Sub-tab: AI Usage -->
          <div v-else-if="courseModalTab === 'ai-usage'" class="space-y-4">
            <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-3">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-xs font-semibold text-slate-900">AI Generations Used This Semester</div>
                  <div class="text-sm font-bold text-indigo-700 mt-0.5">{{ selectedCourse.aiGenerationsUsed || 0 }}</div>
                </div>
                <div class="text-right">
                  <div class="text-xs text-slate-500">Daily Limit / Course</div>
                  <div class="text-sm font-bold font-mono text-slate-900 mt-0.5">{{ subscriptionPlan.dailyCourseLimit }}</div>
                </div>
              </div>
              <div class="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                <div
                  class="h-full bg-indigo-600 rounded-full transition-all duration-500"
                  :style="{ width: Math.min(100, ((selectedCourse.aiGenerationsUsed || 0) / 50) * 100) + '%' }"
                ></div>
              </div>
              <div class="flex items-center justify-between text-xs text-slate-500">
                <span>0 runs</span>
                <span>50 runs (quota)</span>
              </div>
            </div>
            <div class="p-4 rounded-lg border border-slate-200 bg-white space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900">AI Usage by Course</span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">Current Semester</span>
              </div>
              <div class="divide-y divide-slate-100">
                <div v-for="c in selectedTeacherCourses" :key="c.code" class="p-2.5 flex items-center justify-between text-xs">
                  <span class="font-mono font-bold text-indigo-700">{{ c.code }}</span>
                  <div class="flex items-center gap-2">
                    <div class="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div class="h-full bg-indigo-600 rounded-full" :style="{ width: (Math.random() * 100) + '%' }"></div>
                    </div>
                    <span class="font-mono font-semibold text-indigo-700">{{ Math.floor(Math.random() * 15) }} runs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sub-tab: Students -->
          <div v-else-if="courseModalTab === 'students'" class="space-y-4">
            <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div class="text-xs font-semibold text-slate-600 mb-2">Students in Assigned Courses</div>
              <div class="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                <div v-for="stu in selectedTeacherStudents" :key="stu.email" class="p-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div class="font-semibold text-slate-900">{{ stu.full_name || stu.name }}</div>
                    <div class="text-slate-500 font-mono">{{ stu.email }}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-700">{{ stu.enrollmentStatus || 'Enrolled' }}</span>
                </div>
                <div v-if="(selectedTeacherStudents || []).length === 0" class="p-4 text-center text-xs text-slate-500">No students enrolled in this teacher's courses.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Invite Teacher - Enhanced with Invitation Code System -->
        <div v-else-if="activeModal === 'invite'" class="space-y-3">
          <div class="p-4 rounded-lg bg-amber-50 border border-amber-200">
            <div class="flex items-center gap-2 text-xs text-amber-800 mb-3">
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span class="font-semibold">New Teacher Invitation System</span>
            </div>
            <p class="text-xs text-amber-700">Generate a secure invitation code for the teacher. The code will be valid for the selected duration and can only be used once. Admin can revoke or resend codes at any time.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
              <input type="text" v-model="inviteFullName" placeholder="e.g. Dr. John Smith" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" required />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Email</label>
              <input type="email" v-model="inviteEmail" placeholder="faculty.name@ptut.edu.pk" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" required />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Faculty ID (auto-generated)</label>
              <input type="text" v-model="inviteFacultyId" placeholder="TCH-CS-003" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500 bg-slate-50" readonly />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Department</label>
              <select v-model="inviteDepartment" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                <option>Computer Science</option>
                <option>Software Engineering</option>
                <option>Electrical Engineering</option>
                <option>Mechanical Technology</option>
                <option>Civil Technology</option>
                <option>Artificial Intelligence</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Designation</label>
              <select v-model="inviteDesignation" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                <option value="teacher">Teacher</option>
                <option value="professor">Professor</option>
                <option value="associate_professor">Associate Professor</option>
                <option value="assistant_professor">Assistant Professor</option>
                <option value="lecturer">Lecturer</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold text-slate-600 mb-1">Assign Courses (Optional)</label>
              <div class="flex flex-wrap gap-2">
                <label v-for="c in inviteDepartmentCourses" :key="c.code" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs cursor-pointer hover:border-amber-300 transition-colors">
                  <input type="checkbox" v-model="inviteCourses" :value="c.code" class="w-4 h-4 text-amber-600 border-slate-300 rounded focus:ring-amber-500" />
                  <span>{{ c.code }} - {{ c.name }}</span>
                </label>
              </div>
              <p v-if="inviteDepartment && inviteDepartmentCourses.length === 0" class="mt-2 text-xs text-slate-500">No courses available for {{ inviteDepartment }} department.</p>
            </div>
          </div>

          <div class="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div class="flex items-center justify-between mb-2">
              <label class="text-xs font-semibold text-slate-600">Code Expiry Duration</label>
              <span class="text-xs text-slate-400">Code is single-use and expires after this time</span>
            </div>
            <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                v-for="opt in inviteExpiryOptions"
                :key="opt.value"
                type="button"
                @click="inviteExpiry = opt.value"
                :class="inviteExpiry === opt.value ? 'bg-white text-amber-700 shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'"
                class="px-3 py-1.5 rounded-md text-xs transition-colors"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeQuickModal" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
            <button type="button" @click="generateInviteCode" class="h-[38px] px-5 rounded-lg bg-[#F59E0B] hover:bg-amber-600 text-white text-xs font-bold" :disabled="generatingInvite">
              {{ generatingInvite ? 'Generating...' : 'Generate Invitation Code' }}
            </button>
          </div>

          <!-- Show generated code -->
          <div v-if="generatedInviteCode" class="p-4 rounded-lg bg-emerald-50 border border-emerald-200 animate-slide-in">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-semibold text-emerald-800">Invitation Code Generated</span>
              <span class="text-[10px] text-emerald-600">{{ inviteExpiryHours }} hour{{ inviteExpiryHours > 1 ? 's' : '' }} expiry</span>
            </div>
            <div class="flex items-center gap-2 mb-3">
              <code class="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg font-bold text-lg text-amber-800 tracking-widest letter-spacing-widest font-mono">{{ generatedInviteCode }}</code>
              <button
                type="button"
                @click="copyInviteCode"
                class="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors"
              >
                Copy
              </button>
            </div>
            <div class="text-xs text-emerald-700 space-y-1">
              <p v-if="inviteEmailSent">Email sent to <strong>{{ inviteEmail }}</strong> (check Spam or Promotions if not in Primary Inbox)</p>
              <p v-else class="text-amber-700">Email not delivered ({{ inviteEmailError || 'SMTP error' }}). Share this code with <strong>{{ inviteEmail }}</strong> manually.</p>
              <p>Teacher will enter this code with their email on the Faculty Sign In page</p>
              <p class="text-amber-600">⚠ Code is single-use • Expires in {{ inviteExpiryHours }} hour{{ inviteExpiryHours > 1 ? 's' : '' }} • Admin can revoke anytime</p>
            </div>
            <div class="flex justify-end gap-2 mt-3">
              <button type="button" @click="revokeInviteCode" class="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-colors">
                Revoke Code
              </button>
              <button type="button" @click="resetInviteForm" class="px-3 py-1.5 bg-slate-600 hover:bg-slate-700 text-white text-xs font-bold rounded-lg transition-colors">
                New Invitation
              </button>
            </div>
          </div>
        </div>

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

        <!-- Import Students from CSV -->
        <div v-if="showImportStudentCsv" class="space-y-3">
          <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Import Students from CSV</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">CSV File</label>
              <input type="file" accept=".csv" @change="importStudentCsv" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-emerald-500" />
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Department</label>
              <select v-model="importDepartment" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option value="">Same as CSV data</option>
                <option>Computer Science</option>
                <option>Software Engineering</option>
                <option>Electrical Engineering</option>
                <option>Mechanical Technology</option>
                <option>Civil Technology</option>
                <option>Artificial Intelligence</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Program</label>
              <select v-model="importProgram" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option value="">Same as CSV data</option>
                <option>BSCS</option>
                <option>BSSE</option>
                <option>BSAI</option>
                <option>BSEE</option>
                <option>BSET-M</option>
                <option>BSET-C</option>
                <option>MSCS</option>
                <option>MSSE</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Semester</label>
              <select v-model="importSemester" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option value="">Same as CSV data</option>
                <option v-for="sem in studentSemesters" :key="sem" :value="sem">{{ sem }}</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Academic Session</label>
              <select v-model="importSession" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option value="">Same as CSV data</option>
                <option v-for="ses in studentSessions" :key="ses" :value="ses">{{ ses }}</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Enrollment Status</label>
              <select v-model="importStatus" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                <option value="">Same as CSV data</option>
                <option>Enrolled</option>
                <option>Graduated</option>
                <option>On Leave</option>
                <option>Suspended</option>
                <option>Withdrawn</option>
              </select>
            </div>
          </div>
          <div class="bg-amber-50 p-3 rounded-lg border border-amber-200 text-xs text-amber-800 mb-3">
            <p class="font-semibold mb-1">CSV Format:</p>
            <p class="text-xs text-amber-700">name,student_id,email,department,program,semester,academic_session,enrollment_status</p>
            <p class="text-xs text-amber-700">Example: "Ahmed Khan","CS-2023-001","ahmed@ptut.edu.pk","Computer Science","BSCS","Fall 2026","2026-2027","Enrolled"</p>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="showImportStudentCsv = false" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="button" @click="importStudentCsvFromData" class="h-[38px] px-5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">Import Students</button>
          </div>
        </div>

        <!-- Import Departments from CSV -->
        <div v-if="showImportDeptCsv" class="space-y-3">
          <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Import Departments from CSV</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">CSV File</label>
              <input type="file" accept=".csv" @change="importDeptCsv" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
          </div>
          <div class="bg-indigo-50 p-3 rounded-lg border border-indigo-200 text-xs text-indigo-800 mb-3">
            <p class="font-semibold mb-1">CSV Format:</p>
            <p class="text-xs text-indigo-700">code,name,hod,description,status</p>
            <p class="text-xs text-indigo-700">Example: "CS","Computer Science","Dr. Usman Tariq","Department of Computer Science","Active"</p>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="showImportDeptCsv = false" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="button" @click="importDeptCsvFromData" class="h-[38px] px-5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">Import Departments</button>
          </div>
        </div>

        <!-- Import Programs from CSV -->
        <div v-if="showImportProgramCsv" class="space-y-3">
          <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Import Programs from CSV</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">CSV File</label>
              <input type="file" accept=".csv" @change="importProgramCsv" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-indigo-500" />
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Department</label>
              <select v-model="importProgramDept" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-indigo-500">
                <option value="">Same as CSV data</option>
                <option>Computer Science</option>
                <option>Software Engineering</option>
                <option>Electrical Engineering</option>
                <option>Mechanical Technology</option>
                <option>Civil Technology</option>
                <option>Artificial Intelligence</option>
              </select>
            </div>
          </div>
          <div class="bg-indigo-50 p-3 rounded-lg border border-indigo-200 text-xs text-indigo-800 mb-3">
            <p class="font-semibold mb-1">CSV Format:</p>
            <p class="text-xs text-indigo-700">code,name,degree_level,department,coordinator,duration,students,status</p>
            <p class="text-xs text-indigo-700">Example: "BSCS","BS Computer Science","BS","Computer Science","Dr. Usman Tariq","4 Years (8 Sem)",380,"Active"</p>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="showImportProgramCsv = false" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="button" @click="importProgramCsvFromData" class="h-[38px] px-5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">Import Programs</button>
          </div>
        </div>

        <!-- Import Courses from CSV -->
        <div v-if="showImportCourseCsv" class="space-y-3">
          <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Import Courses from CSV</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">CSV File</label>
              <input type="file" accept=".csv" @change="importCourseCsv" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-sky-500" />
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Department</label>
              <select v-model="importCourseDept" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-sky-500">
                <option value="">Same as CSV data</option>
                <option>Computer Science</option>
                <option>Software Engineering</option>
                <option>Electrical Engineering</option>
                <option>Mechanical Technology</option>
                <option>Civil Technology</option>
                <option>Artificial Intelligence</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Program</label>
              <select v-model="importCourseProgram" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-sky-500">
                <option value="">Same as CSV data</option>
                <option>BSCS</option>
                <option>BSSE</option>
                <option>BSAI</option>
                <option>BSEE</option>
                <option>BSET-M</option>
                <option>BSET-C</option>
                <option>MSCS</option>
                <option>MSSE</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Semester</label>
              <select v-model="importCourseSemester" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-sky-500">
                <option value="">Same as CSV data</option>
                <option v-for="sem in studentSemesters" :key="sem" :value="sem">{{ sem }}</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Academic Session</label>
              <select v-model="importCourseSession" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-sky-500">
                <option value="">Same as CSV data</option>
                <option v-for="ses in studentSessions" :key="ses" :value="ses">{{ ses }}</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Status</label>
              <select v-model="importCourseStatus" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-sky-500">
                <option value="">Same as CSV data</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>Archived</option>
              </select>
            </div>
          </div>
          <div class="bg-sky-50 p-3 rounded-lg border border-sky-200 text-xs text-sky-800 mb-3">
            <p class="font-semibold mb-1">CSV Format:</p>
            <p class="text-xs text-sky-700">code,name,department,program,credit_hours,semester,session,assigned_teacher,status,description</p>
            <p class="text-xs text-sky-700">Example: "CS-401","Machine Learning","Computer Science","BSCS",3,"Fall 2026","2026-2027","Dr. Usman Tariq","Active","Supervised learning..."</p>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="showImportCourseCsv = false" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="button" @click="importCourseCsvFromData" class="h-[38px] px-5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold">Import Courses</button>
          </div>
        </div>

        <!-- Import Teachers from CSV -->
        <div v-if="showImportTeacherCsv" class="space-y-3">
          <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Import Teachers from CSV</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">CSV File</label>
              <input type="file" accept=".csv" @change="importTeacherCsv" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-amber-500" />
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Department</label>
              <select v-model="importTeacherDept" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                <option value="">Same as CSV data</option>
                <option>Computer Science</option>
                <option>Software Engineering</option>
                <option>Electrical Engineering</option>
                <option>Mechanical Technology</option>
                <option>Civil Technology</option>
                <option>Artificial Intelligence</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Designation</label>
              <select v-model="importTeacherDesignation" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                <option value="">Same as CSV data</option>
                <option>teacher</option>
                <option>professor</option>
                <option>associate_professor</option>
                <option>assistant_professor</option>
                <option>lecturer</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="text-[10px] font-semibold text-slate-500 uppercase">Status</label>
              <select v-model="importTeacherStatus" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-amber-500">
                <option value="">Same as CSV data</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>Suspended</option>
              </select>
            </div>
          </div>
          <div class="bg-amber-50 p-3 rounded-lg border border-amber-200 text-xs text-amber-800 mb-3">
            <p class="font-semibold mb-1">CSV Format:</p>
            <p class="text-xs text-amber-700">full_name,email,faculty_id,department,designation,status</p>
            <p class="text-xs text-amber-700">Example: "Dr. John Smith","john@ptut.edu.pk","TCH-CS-001","Computer Science","professor","Active"</p>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="showImportTeacherCsv = false" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
            <button type="button" @click="importTeacherCsvFromData" class="h-[38px] px-5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">Import Teachers</button>
          </div>
        </div>

        <!-- Student Profile Detail Modal -->
        <div v-else-if="activeModal === 'student-detail' && selectedCourseForStudents" class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <button
                v-for="tab in [
                  { id: 'overview', label: 'Full Profile' },
                  { id: 'edit', label: 'Edit Profile' },
                  { id: 'enrollments', label: 'Enrolled Courses' },
                  { id: 'assessments', label: 'View Assessments' },
                  { id: 'results', label: 'View Results' }
                ]"
                :key="tab.id"
                type="button"
                @click="studentDetailTab = tab.id"
                :class="studentDetailTab === tab.id ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
                class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              >
                {{ tab.label }}
              </button>
            </div>
            <button
              type="button"
              @click="toggleStudentStatus(selectedCourseForStudents)"
              :class="(selectedCourseForStudents.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'"
              class="px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors"
            >
              {{ (selectedCourseForStudents.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'Deactivate Student' : 'Activate Student' }}
            </button>
          </div>

          <!-- Student Info Header -->
          <div class="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-900 text-white rounded-2xl p-6 shadow-lg flex flex-wrap items-center justify-between gap-6">
            <div class="flex items-center gap-5">
              <div class="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-extrabold text-2xl shadow-lg border-2 border-emerald-400">
                {{ (selectedCourseForStudents.full_name || selectedCourseForStudents.name || 'S').charAt(0) }}
              </div>
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <h2 class="text-xl font-black text-white">{{ selectedCourseForStudents.full_name || selectedCourseForStudents.name }}</h2>
                  <span class="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold rounded-full">Student</span>
                </div>
                <p class="text-xs font-mono text-emerald-300">ID: {{ selectedCourseForStudents.studentId || selectedCourseForStudents.rollNo || 'N/A' }}</p>
                <p class="text-xs text-slate-300">{{ selectedCourseForStudents.department || 'Computer Science' }} • {{ selectedCourseForStudents.program || 'BSCS' }}</p>
                <p class="text-xs text-slate-400">Semester: {{ selectedCourseForStudents.semester || 'Fall 2026' }} • Session: {{ selectedCourseForStudents.academicSession || '2026-2027' }}</p>
              </div>
            </div>
            <div class="flex flex-col gap-2">
              <span class="px-3 py-1 bg-white/10 rounded-xl text-xs font-bold text-white border border-white/10">
                {{ selectedCourseForStudents.enrollmentStatus || 'Enrolled' }}
              </span>
              <span class="px-3 py-1 bg-white/10 rounded-xl text-xs font-bold text-white border border-white/10">
                CGPA {{ Number(selectedCourseForStudents.cgpa || 0).toFixed(2) }}
              </span>
            </div>
          </div>

          <!-- Sub-tab: Full Profile Overview -->
          <div v-if="studentDetailTab === 'overview'" class="space-y-4">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Full Name</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourseForStudents.full_name || selectedCourseForStudents.name }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Student ID</div>
                <div class="text-sm font-bold font-mono text-emerald-700 mt-0.5">{{ selectedCourseForStudents.studentId || selectedCourseForStudents.rollNo || 'N/A' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Email</div>
                <div class="text-xs font-mono text-slate-700 mt-0.5 truncate">{{ selectedCourseForStudents.email }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Department</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourseForStudents.department || 'Computer Science' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Program</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourseForStudents.program || 'BSCS' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Semester</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourseForStudents.semester || 'Fall 2026' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Academic Session</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">{{ selectedCourseForStudents.academicSession || '2026-2027' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Roll Number</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5 font-mono">{{ selectedCourseForStudents.rollNo || selectedCourseForStudents.studentId || 'N/A' }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                <div class="text-[11px] text-slate-500">Enrollment Status</div>
                <span :class="(selectedCourseForStudents.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : (selectedCourseForStudents.enrollmentStatus || 'Enrolled') === 'Graduated' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-slate-100 text-slate-600 border-slate-200'"
                  class="px-2 py-0.5 rounded-full text-xs font-semibold border inline-block mt-0.5">
                  {{ selectedCourseForStudents.enrollmentStatus || 'Enrolled' }}
                </span>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">CGPA</div>
                <div class="text-sm font-bold text-emerald-700 mt-0.5 font-mono">{{ Number(selectedCourseForStudents.cgpa || 0).toFixed(2) }}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-[11px] text-slate-500">Batch</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5 font-mono">{{ selectedCourseForStudents.batch || selectedCourseForStudents.semester || 'Fall 2026' }}</div>
              </div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
              <div class="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 class="text-sm font-bold text-slate-900">Academic Summary</h4>
                <span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-200">Overview</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                  <div class="text-[10px] text-emerald-600 font-semibold uppercase tracking-wider">Avg Marks</div>
                  <div class="text-lg font-bold text-emerald-700 mt-0.5 font-mono tabular-nums">{{ Number(selectedCourseForStudents.averageMarks || selectedCourseForStudents.cgpa || 0).toFixed(2) }}%</div>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                  <div class="text-[10px] text-emerald-600 font-semibold uppercase tracking-wider">Completion Rate</div>
                  <div class="text-lg font-bold text-emerald-700 mt-0.5 font-mono tabular-nums">{{ Number(selectedCourseForStudents.assessmentCompletion || 0).toFixed(0) }}%</div>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                  <div class="text-[10px] text-emerald-600 font-semibold uppercase tracking-wider">Enrolled Courses</div>
                  <div class="text-lg font-bold text-emerald-700 mt-0.5 font-mono tabular-nums">{{ Array.isArray(selectedCourseForStudents.enrolledCourses) ? selectedCourseForStudents.enrolledCourses.length : 0 }}</div>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                  <div class="text-[10px] text-emerald-600 font-semibold uppercase tracking-wider">Assessments Taken</div>
                  <div class="text-lg font-bold text-emerald-700 mt-0.5 font-mono tabular-nums">{{ Array.isArray(selectedCourseForStudents.assessments) ? selectedCourseForStudents.assessments.length : 0 }}</div>
                </div>
              </div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div class="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 class="text-sm font-bold text-slate-900">Recent Academic Activity</h4>
              </div>
              <div class="space-y-3">
                <div v-for="(activity, idx) in selectedCourseForStudents.recentActivity" :key="idx" class="flex items-start gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs shrink-0">
                    📄
                  </div>
                  <div class="flex-1">
                    <div class="text-sm font-semibold text-slate-900">{{ activity.title }}</div>
                    <div class="text-[10px] text-slate-500 mt-0.5 font-mono">{{ activity.time }}</div>
                  </div>
                </div>
                <div v-if="!selectedCourseForStudents.recentActivity || selectedCourseForStudents.recentActivity.length === 0" class="p-4 text-center text-xs text-slate-400">
                  No recent academic activity recorded.
                </div>
              </div>
            </div>
          </div>

          <!-- Sub-tab: Edit Profile -->
          <div v-else-if="studentDetailTab === 'edit'" class="space-y-4">
            <form class="space-y-4" @submit.prevent="saveStudentEdit">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">Full Name</label>
                  <input v-model="studentEditForm.full_name" type="text" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-emerald-500" />
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">Student ID</label>
                  <input v-model="studentEditForm.studentId" type="text" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm font-mono outline-none focus:border-emerald-500" />
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">Email</label>
                  <input v-model="studentEditForm.email" type="email" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-emerald-500" />
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">Department</label>
                  <select v-model="studentEditForm.department" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                    <option>Computer Science</option>
                    <option>Software Engineering</option>
                    <option>Electrical Engineering</option>
                    <option>Mechanical Technology</option>
                    <option>Civil Technology</option>
                    <option>Artificial Intelligence</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">Program</label>
                  <select v-model="studentEditForm.program" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                    <option>BSCS</option>
                    <option>BSSE</option>
                    <option>BSAI</option>
                    <option>BSEE</option>
                    <option>BSET-M</option>
                    <option>BSET-C</option>
                    <option>MSCS</option>
                    <option>MSSE</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">Semester</label>
                  <select v-model="studentEditForm.semester" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                    <option v-for="sem in studentSemesters" :key="sem" :value="sem">{{ sem }}</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">Academic Session</label>
                  <select v-model="studentEditForm.academicSession" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                    <option v-for="ses in studentSessions" :key="ses" :value="ses">{{ ses }}</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">Enrollment Status</label>
                  <select v-model="studentEditForm.enrollmentStatus" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white outline-none focus:border-emerald-500">
                    <option>Enrolled</option>
                    <option>Graduated</option>
                    <option>On Leave</option>
                    <option>Suspended</option>
                    <option>Withdrawn</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-semibold text-slate-500 uppercase">CGPA</label>
                  <input v-model.number="studentEditForm.cgpa" type="number" step="0.01" min="0" max="4" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm font-mono outline-none focus:border-emerald-500" />
                </div>
              </div>
              <div class="flex justify-end gap-2 pt-2">
                <button type="button" @click="studentDetailTab = 'overview'" class="h-[38px] px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" class="h-[38px] px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">Save Changes</button>
              </div>
            </form>
          </div>

          <!-- Sub-tab: Enrolled Courses -->
          <div v-else-if="studentDetailTab === 'enrollments'" class="space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="text-sm font-bold text-slate-900">Enrolled Courses</h4>
              <span class="text-xs text-slate-400">{{ Array.isArray(selectedCourseForStudents.enrolledCourses) ? selectedCourseForStudents.enrolledCourses.length : 0 }} course(s)</span>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <div v-if="Array.isArray(selectedCourseForStudents.enrolledCourses) && selectedCourseForStudents.enrolledCourses.length > 0" class="space-y-3">
                <div v-for="(course, idx) in selectedCourseForStudents.enrolledCourses" :key="idx" class="p-3 rounded-lg border border-slate-100 bg-slate-50 flex items-center justify-between">
                  <div>
                    <div class="text-sm font-bold text-slate-900 font-mono">{{ course.code || 'CS-401' }}</div>
                    <div class="text-xs text-slate-500">{{ course.name || 'Course Name' }}</div>
                  </div>
                  <div class="text-right">
                    <div class="text-xs font-mono font-bold text-emerald-700">{{ course.progress || 0 }}%</div>
                    <div class="text-[10px] text-slate-500">Completion</div>
                  </div>
                </div>
              </div>
              <div v-else class="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                No enrolled courses found.
              </div>
            </div>
          </div>

          <!-- Sub-tab: View Assessments -->
          <div v-else-if="studentDetailTab === 'assessments'" class="space-y-4">
            <h4 class="text-sm font-bold text-slate-900">Assessments</h4>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm overflow-x-auto">
              <table class="w-full text-left text-sm">
                <thead class="bg-slate-50 text-[10px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                  <tr>
                    <th class="px-4 py-3">Assessment</th>
                    <th class="px-4 py-3">Course</th>
                    <th class="px-4 py-3 text-right">Score</th>
                    <th class="px-4 py-3">Status</th>
                    <th class="px-4 py-3 text-right">Date</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr v-for="(asmt, idx) in selectedCourseForStudents.assessments" :key="idx" class="hover:bg-slate-50/70">
                    <td class="px-4 py-3 font-medium text-slate-900">{{ asmt.title || 'Assessment ' + (idx + 1) }}</td>
                    <td class="px-4 py-3 text-xs font-mono text-slate-600">{{ asmt.courseCode || 'CS-401' }}</td>
                    <td class="px-4 py-3 text-right font-mono font-bold text-slate-900">{{ asmt.score !== null ? asmt.score + '%' : '—' }}</td>
                    <td class="px-4 py-3">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border" :class="asmt.status === 'Graded' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'">
                        {{ asmt.status || 'Pending' }}
                      </span>
                    </td>
                    <td class="px-4 py-3 text-xs text-slate-500 font-mono">{{ asmt.date || 'Recent' }}</td>
                  </tr>
                  <tr v-if="!Array.isArray(selectedCourseForStudents.assessments) || selectedCourseForStudents.assessments.length === 0">
                    <td colspan="5" class="px-4 py-6 text-center text-xs text-slate-400">No assessments found.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Sub-tab: View Results -->
          <div v-else-if="studentDetailTab === 'results'" class="space-y-4">
            <h4 class="text-sm font-bold text-slate-900">Results & Grades</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div v-for="(res, idx) in selectedCourseForStudents.results" :key="idx" class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between space-y-3">
                <div class="space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-mono font-bold text-[10px] rounded-lg">{{ res.courseCode || 'CS-401' }}</span>
                    <span class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center font-mono">{{ res.grade || 'A' }}</span>
                  </div>
                  <h5 class="text-sm font-bold text-slate-900">{{ res.title || 'Assessment ' + (idx + 1) }}</h5>
                  <p class="text-xs text-slate-500">{{ res.courseName || 'Course Assessment' }}</p>
                  <div class="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                    <div class="flex justify-between text-[11px]">
                      <span class="text-slate-500">Marks:</span>
                      <span class="font-bold font-mono text-slate-800">{{ res.obtainedMarks || 0 }} / {{ res.totalMarks || 0 }}</span>
                    </div>
                    <div class="flex justify-between text-[11px]">
                      <span class="text-slate-500">Percentage:</span>
                      <span class="font-bold font-mono text-indigo-600">{{ res.percentage || 0 }}%</span>
                    </div>
                  </div>
                </div>
                <button type="button" class="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] rounded-lg transition-colors text-center">
                  View Breakdown →
                </button>
              </div>
              <div v-if="!Array.isArray(selectedCourseForStudents.results) || selectedCourseForStudents.results.length === 0" class="col-span-full p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                No results published yet.
              </div>
            </div>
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
import NightModeToggle from '../../components/NightModeToggle.vue';
import KpiSparkCard from '../../components/charts/KpiSparkCard.vue';
import BarChart from '../../components/charts/BarChart.vue';
import LineAreaChart from '../../components/charts/LineAreaChart.vue';
import DonutProgressRing from '../../components/charts/DonutProgressRing.vue';
import TopicHeatmap from '../../components/charts/TopicHeatmap.vue';
import { apiFetch } from '../../lib/api.js';
import { setUniversityBranding } from '../../lib/branding.js';

export default {
  name: 'ADashboard',
  components: {
    AQBrandMark,
    NightModeToggle,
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
      studentDeptFilter: 'ALL',
      studentProgramFilter: 'ALL',
      studentSemesterFilter: 'ALL',
      studentSessionFilter: 'ALL',
      studentStatusFilter: 'ALL',
      studentViewMode: 'cards',
      studentActionMenuOpen: null,
      actionMenuStyle: {},
      showRegisterStudent: false,
      showImportStudentCsv: false,
      showImportDeptCsv: false,
      showImportProgramCsv: false,
      showImportCourseCsv: false,
      showImportTeacherCsv: false,
      importProgramDept: '',
      importCourseDept: '',
      importCourseProgram: '',
      importCourseSemester: '',
      importCourseSession: '',
      importCourseStatus: '',
      importTeacherDept: '',
      importTeacherDesignation: '',
      importTeacherStatus: '',
      csvDeptData: null,
      csvProgramData: null,
      csvCourseData: null,
      csvTeacherData: null,
      importDepartment: '',
      importProgram: '',
      importSemester: '',
      importSession: '',
      importStatus: '',
      csvStudentData: null,
      adminSearchQuery: '',
      adminStatusFilter: 'ALL',
      _adminStatusFilter: 'ALL',
      newStudent: {
        full_name: '',
        studentId: '',
        email: '',
        department: 'Computer Science',
        program: 'BSCS',
        semester: 'Fall 2026',
        academicSession: '2026-2027',
        enrollmentStatus: 'Enrolled'
      },
      studentSemesters: ['Fall 2023', 'Fall 2024', 'Fall 2025', 'Fall 2026', 'Spring 2024', 'Spring 2025', 'Spring 2026'],
      studentSessions: ['2023-2024', '2024-2025', '2025-2026', '2026-2027'],
      studentDetailTab: 'overview',
      studentEditForm: {
        full_name: '',
        studentId: '',
        email: '',
        department: 'Computer Science',
        program: 'BSCS',
        semester: 'Fall 2026',
        academicSession: '2026-2027',
        enrollmentStatus: 'Enrolled',
        cgpa: 0
      },
      assessmentDetailTab: 'overview',
      assessmentEditForm: {
        title: '',
        type: 'Quiz',
        total_marks: 0,
        questions_count: 0,
        deadline: '',
        instructions: ''
      },
      selectedAssessment: null,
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
      courseProgramFilter: 'ALL',
      courseSemesterFilter: 'ALL',
      courseSessionFilter: 'ALL',
      courseStatusFilter: 'ALL',
      courseTeacherFilter: 'ALL',
      courseSearchQuery: '',
      courseViewMode: 'cards',
      courseActionMenuOpen: null,
      selectedCourse: null,
      courseModalTab: 'overview',
      courseEditForm: { code: '', name: '', department: 'Computer Science', program: 'BSCS', semester: 'Fall 2026', session: '2026-2027', creditHours: 3, description: '', assignedTeacher: '', enrolledStudents: 0, status: 'Active' },
      teacherEditForm: { facultyId: '', full_name: '', email: '', department: 'Computer Science', role: 'teacher', status: 'Active' },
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
      assessmentDeptFilter: 'ALL',
      assessmentSearchQuery: '',
      assessmentCourseFilter: 'ALL',
      assessmentTeacherFilter: 'ALL',
      assessmentTypeFilter: 'ALL',
      assessmentDateFrom: '',
      assessmentDateTo: '',
      assessmentTableView: 'table',
      reportAcademicSession: 'ALL',
      reportSemester: 'ALL',
      reportDeptFilter: 'ALL',
      reportProgramFilter: 'ALL',
      reportCourseFilter: 'ALL',
      reportAssessmentFilter: 'ALL',
      selectedPerformanceCourse: 'ALL',
      studentTrendGranularity: 'Monthly',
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
        savedMessage: '',
        officialEmail: 'admin@ptut.edu.pk',
        website: 'https://ptut.edu.pk',
        address: 'Main Campus, Lahore, Punjab, Pakistan',
        logoUrl: '',
        logoName: '',
        logoSize: '',
        instituteInfo: 'Punjab Tianjin University of Technology (PTUT) is a leading public sector university in Punjab, Pakistan, offering quality education in engineering, technology, and computer sciences.',
        phone: '+92-42-99230231'
      },
      logoDragOver: false,
      logoUploadError: '',
      academicSessions: [
        { name: '2026-2027', startDate: '2026-08-01', endDate: '2027-07-31', isActive: true },
        { name: '2025-2026', startDate: '2025-08-01', endDate: '2026-07-31', isActive: false },
        { name: '2024-2025', startDate: '2024-08-01', endDate: '2025-07-31', isActive: false }
      ],
      semesters: ['Fall 2026', 'Spring 2026', 'Fall 2025', 'Spring 2025', 'Fall 2024'],
      academicSettings: {
        activeSemester: 'Fall 2026',
        academicYear: '2026-2027',
        defaultTerm: 'Fall 2026',
        semesterStartDate: '2026-08-15',
        semesterEndDate: '2026-12-20',
        midtermWeek: 8,
        finalExamWeek: 16,
        savedMessage: ''
      },
      adminProfile: {
        full_name: 'Administrator',
        email: 'admin@ptut.edu.pk',
        designation: 'University Administrator',
        phone: '+92-42-99230231',
        bio: 'System administrator for AutoQuiz Pro platform at PTUT.',
        avatarUrl: '',
        avatarName: '',
        avatarSize: '',
        savedMessage: ''
      },
      avatarDragOver: false,
      avatarUploadError: '',
      notificationPreferences: {
        newAssessment: { label: 'New Assessment Published', description: 'When teachers publish new assessments', enabled: true, frequency: 'immediate' },
        assessmentDue: { label: 'Assessment Due Soon', description: 'Reminders for upcoming assessment deadlines', enabled: true, frequency: 'daily' },
        gradingComplete: { label: 'Grading Completed', description: 'When AI or teacher grading is finished', enabled: true, frequency: 'immediate' },
        studentEnrollment: { label: 'New Student Enrollment', description: 'When students enroll in your courses', enabled: false, frequency: 'daily' },
        aiQuotaWarning: { label: 'AI Quota Warning', description: 'When daily AI generation quota is running low', enabled: true, frequency: 'immediate' },
        systemAnnouncements: { label: 'System Announcements', description: 'Important platform updates and maintenance notices', enabled: true, frequency: 'immediate' },
        weeklyDigest: { label: 'Weekly Digest', description: 'Summary of weekly activity and analytics', enabled: false, frequency: 'weekly' }
      },
      securitySettings: {
        twoFactorEnabled: false,
        sessionTimeout: 60,
        passwordExpiry: '90'
      },
      passwordChange: {
        current: '',
        new: '',
        confirm: ''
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
        {
          id: 'a1',
          title: 'Machine Learning Fundamentals Quiz',
          course_code: 'CS-401',
          course_name: 'Machine Learning & Neural Networks',
          department: 'Computer Science',
          teacher_name: 'Dr. Usman Tariq',
          type: 'Quiz',
          questions_count: 15,
          total_marks: 30,
          assigned_students: 92,
          submissions: 78,
          deadline: '2026-12-20',
          status: 'Live',
          created_at: '2026-11-20',
          instructions: 'This quiz covers supervised and unsupervised learning, neural network basics, and model evaluation. You have 45 minutes to complete all questions.'
        },
        {
          id: 'a2',
          title: 'Software Architecture Midterm',
          course_code: 'SE-302',
          course_name: 'Software Engineering & Architecture',
          department: 'Software Engineering',
          teacher_name: 'Dr. Sarah Khan',
          type: 'Midterm',
          questions_count: 25,
          total_marks: 50,
          assigned_students: 84,
          submissions: 62,
          deadline: '2026-12-15',
          status: 'Published',
          created_at: '2026-11-22',
          instructions: 'This midterm covers software design patterns, microservices architecture, requirements engineering, and automated QA pipelines. Read each question carefully.'
        },
        {
          id: 'a3',
          title: 'Digital Logic Lab Assessment',
          course_code: 'EE-210',
          course_name: 'Digital Logic & Embedded Systems',
          department: 'Electrical Engineering',
          teacher_name: 'Engr. Bilal Ahmed',
          type: 'Quiz',
          questions_count: 20,
          total_marks: 40,
          assigned_students: 76,
          submissions: 71,
          deadline: '2026-12-25',
          status: 'Scheduled',
          created_at: '2026-11-25',
          instructions: 'Practical assessment on combinational and sequential logic circuits, VHDL/Verilog synthesis, and microcontroller interfacing.'
        },
        {
          id: 'a4',
          title: 'Data Structures Final Exam',
          course_code: 'CS-205',
          course_name: 'Data Structures & Algorithms',
          department: 'Computer Science',
          teacher_name: 'Dr. Usman Tariq',
          type: 'Final',
          questions_count: 30,
          total_marks: 100,
          assigned_students: 110,
          submissions: 95,
          deadline: '2026-12-10',
          status: 'Closed',
          created_at: '2026-11-15',
          instructions: 'Comprehensive final covering linear and non-linear data structures, trees, graphs, sorting, dynamic programming, and asymptotic complexity.'
        },
        {
          id: 'a5',
          title: 'Neural Networks Deep Dive Quiz',
          course_code: 'CS-401',
          course_name: 'Machine Learning & Neural Networks',
          department: 'Computer Science',
          teacher_name: 'Dr. Usman Tariq',
          type: 'Quiz',
          questions_count: 10,
          total_marks: 20,
          assigned_students: 92,
          submissions: 0,
          deadline: '2026-12-28',
          status: 'Draft',
          created_at: '2026-11-28',
          instructions: 'Advanced quiz on CNN, RNN, transformer architectures, and attention mechanisms. Will be published next week.'
        },
        {
          id: 'a6',
          title: 'Microservices Patterns Assignment',
          course_code: 'SE-302',
          course_name: 'Software Engineering & Architecture',
          department: 'Software Engineering',
          teacher_name: 'Dr. Sarah Khan',
          type: 'Assignment',
          questions_count: 5,
          total_marks: 25,
          assigned_students: 84,
          submissions: 0,
          deadline: '2026-12-30',
          status: 'Archived',
          created_at: '2026-10-15',
          instructions: 'Design a microservices architecture for an e-commerce platform. Submit architecture diagrams and API specifications.'
        }
      ],
      studentsDirectory: [
        {
          full_name: 'Ahmed Khan',
          email: 'ahmed.khan@ptut.edu.pk',
          studentId: 'CS-2023-001',
          department: 'Computer Science',
          program: 'BSCS',
          rollNo: 'CS-2023-001',
          batch: 'Fall 2023',
          semester: 'Fall 2023',
          academicSession: '2023-2024',
          cgpa: 3.65,
          enrollmentStatus: 'Enrolled',
          assessmentCompletion: 85,
          averageMarks: 82.5,
          enrolledCourses: [{ code: 'CS-401', name: 'Machine Learning & Neural Networks' }, { code: 'CS-205', name: 'Data Structures & Algorithms' }],
          assessments: [{ title: 'ML Quiz 1', courseCode: 'CS-401', score: 88, status: 'Graded', date: '2026-10-15' }, { title: 'DSA Lab 2', courseCode: 'CS-205', score: 76, status: 'Graded', date: '2026-10-22' }],
          results: [{ courseCode: 'CS-401', title: 'ML Quiz 1', courseName: 'Machine Learning & Neural Networks', grade: 'A', obtainedMarks: 22, totalMarks: 25, percentage: 88 }, { courseCode: 'CS-205', title: 'DSA Lab 2', courseName: 'Data Structures & Algorithms', grade: 'B', obtainedMarks: 19, totalMarks: 25, percentage: 76 }],
          recentActivity: [{ title: 'Submitted ML Quiz 1', time: '2026-10-15 14:30' }, { title: 'Completed DSA Lab 2', time: '2026-10-22 10:15' }, { title: 'Viewed results for CS-401', time: '2026-10-25 09:00' }]
        },
        {
          full_name: 'Fatima Noor',
          email: 'fatima.noor@ptut.edu.pk',
          studentId: 'SE-2023-045',
          department: 'Software Engineering',
          program: 'BSSE',
          rollNo: 'SE-2023-045',
          batch: 'Fall 2023',
          semester: 'Fall 2023',
          academicSession: '2023-2024',
          cgpa: 3.82,
          enrollmentStatus: 'Enrolled',
          assessmentCompletion: 92,
          averageMarks: 89.0,
          enrolledCourses: [{ code: 'SE-302', name: 'Software Engineering & Architecture' }],
          assessments: [{ title: 'SE Architecture Quiz', courseCode: 'SE-302', score: 92, status: 'Graded', date: '2026-10-10' }],
          results: [{ courseCode: 'SE-302', title: 'SE Architecture Quiz', courseName: 'Software Engineering & Architecture', grade: 'A+', obtainedMarks: 23, totalMarks: 25, percentage: 92 }],
          recentActivity: [{ title: 'Submitted SE Architecture Quiz', time: '2026-10-10 11:00' }, { title: 'Viewed results for SE-302', time: '2026-10-12 16:45' }]
        },
        {
          full_name: 'Hamza Raza',
          email: 'hamza.raza@ptut.edu.pk',
          studentId: 'EE-2023-012',
          department: 'Electrical Engineering',
          program: 'BSEE',
          rollNo: 'EE-2023-012',
          batch: 'Fall 2023',
          semester: 'Fall 2023',
          academicSession: '2023-2024',
          cgpa: 3.45,
          enrollmentStatus: 'Enrolled',
          assessmentCompletion: 78,
          averageMarks: 75.5,
          enrolledCourses: [{ code: 'EE-210', name: 'Digital Logic & Embedded Systems' }],
          assessments: [{ title: 'Digital Logic Midterm', courseCode: 'EE-210', score: 72, status: 'Graded', date: '2026-10-18' }],
          results: [{ courseCode: 'EE-210', title: 'Digital Logic Midterm', courseName: 'Digital Logic & Embedded Systems', grade: 'B-', obtainedMarks: 18, totalMarks: 25, percentage: 72 }],
          recentActivity: [{ title: 'Submitted Digital Logic Midterm', time: '2026-10-18 09:30' }]
        },
        {
          full_name: 'Ayesha Malik',
          email: 'ayesha.malik@ptut.edu.pk',
          studentId: 'CS-2023-089',
          department: 'Computer Science',
          program: 'BSCS',
          rollNo: 'CS-2023-089',
          batch: 'Fall 2023',
          semester: 'Fall 2023',
          academicSession: '2023-2024',
          cgpa: 3.91,
          enrollmentStatus: 'Enrolled',
          assessmentCompletion: 95,
          averageMarks: 93.0,
          enrolledCourses: [{ code: 'CS-401', name: 'Machine Learning & Neural Networks' }, { code: 'CS-205', name: 'Data Structures & Algorithms' }],
          assessments: [{ title: 'ML Quiz 1', courseCode: 'CS-401', score: 95, status: 'Graded', date: '2026-10-15' }, { title: 'DSA Lab 2', courseCode: 'CS-205', score: 90, status: 'Graded', date: '2026-10-22' }],
          results: [{ courseCode: 'CS-401', title: 'ML Quiz 1', courseName: 'Machine Learning & Neural Networks', grade: 'A+', obtainedMarks: 24, totalMarks: 25, percentage: 95 }, { courseCode: 'CS-205', title: 'DSA Lab 2', courseName: 'Data Structures & Algorithms', grade: 'A', obtainedMarks: 23, totalMarks: 25, percentage: 90 }],
          recentActivity: [{ title: 'Submitted ML Quiz 1', time: '2026-10-15 14:30' }, { title: 'Completed DSA Lab 2', time: '2026-10-22 10:15' }, { title: 'Viewed results for CS-401', time: '2026-10-25 09:00' }, { title: 'Viewed results for CS-205', time: '2026-10-26 11:20' }]
        },
        {
          full_name: 'Usman Ali',
          email: 'usman.ali@ptut.edu.pk',
          studentId: 'CS-2024-003',
          department: 'Computer Science',
          program: 'MSCS',
          rollNo: 'CS-2024-003',
          batch: 'Fall 2024',
          semester: 'Fall 2024',
          academicSession: '2024-2025',
          cgpa: 3.78,
          enrollmentStatus: 'Enrolled',
          assessmentCompletion: 88,
          averageMarks: 84.5,
          enrolledCourses: [{ code: 'CS-401', name: 'Machine Learning & Neural Networks' }],
          assessments: [{ title: 'ML Quiz 1', courseCode: 'CS-401', score: 85, status: 'Graded', date: '2026-10-15' }],
          results: [{ courseCode: 'CS-401', title: 'ML Quiz 1', courseName: 'Machine Learning & Neural Networks', grade: 'A', obtainedMarks: 21, totalMarks: 25, percentage: 85 }],
          recentActivity: [{ title: 'Submitted ML Quiz 1', time: '2026-10-15 14:30' }, { title: 'Viewed results for CS-401', time: '2026-10-18 10:00' }]
        }
      ],
      inviteEmail: '',
      inviteFullName: '',
      inviteFacultyId: '',
      inviteDepartment: 'Computer Science',
      inviteDesignation: 'teacher',
      inviteCourses: [],
      inviteExpiry: 1,
      inviteExpiryHours: 1,
      inviteExpiryOptions: [
        { value: 1, label: '1 Hour' },
        { value: 5, label: '5 Hours' },
        { value: 24, label: '1 Day' }
      ],
      generatedInviteCode: null,
      inviteEmailSent: false,
      inviteEmailError: '',
      generatingInvite: false,
      summaryMetrics: {
        totalDepartments: 6,
        totalPrograms: 8,
        totalCourses: 4,
        totalTeachers: 18,
        totalStudents: 1240,
        activeAssessments: 24
      },
      facultyDirectory: [
        { full_name: 'Dr. Usman Tariq', email: 'usman.tariq@ptut.edu.pk', department: 'Computer Science', role: 'admin', status: 'Active', courses: ['CS-401', 'CS-205'], totalStudents: 202, assessmentsCreated: 12, aiGenerationsUsed: 34, facultyId: 'ADM-CS-001' },
        { full_name: 'Dr. Sarah Khan', email: 'sarah.khan@ptut.edu.pk', department: 'Software Engineering', role: 'admin', status: 'Active', courses: ['SE-302'], totalStudents: 84, assessmentsCreated: 8, aiGenerationsUsed: 26, facultyId: 'ADM-SE-001' },
        { full_name: 'Engr. Bilal Ahmed', email: 'bilal.ahmed@ptut.edu.pk', department: 'Electrical Engineering', role: 'admin', status: 'Active', courses: ['EE-210'], totalStudents: 76, assessmentsCreated: 5, aiGenerationsUsed: 19, facultyId: 'ADM-EE-001' },
        { full_name: 'Dr. Ayesha Malik', email: 'ayesha.malik@ptut.edu.pk', department: 'Computer Science', role: 'admin', status: 'Active', courses: [], totalStudents: 0, assessmentsCreated: 0, aiGenerationsUsed: 0, facultyId: 'ADM-CS-002' },
        { full_name: 'Prof. Hassan Raza', email: 'hassan.raza@ptut.edu.pk', department: 'Mechanical Technology', role: 'admin', status: 'Active', courses: [], totalStudents: 0, assessmentsCreated: 0, aiGenerationsUsed: 0, facultyId: 'ADM-ME-001' },
        { full_name: 'Admin User', email: 'admin@ptut.edu.pk', department: 'University Admin', role: 'admin', status: 'Active', courses: [], totalStudents: 0, assessmentsCreated: 0, aiGenerationsUsed: 0, facultyId: 'ADM-UNIV-001' }
      ],
      teacherDeptFilter: 'ALL',
      teacherCourseFilter: 'ALL',
      teacherStatusFilter: 'ALL',
      teacherRoleFilter: 'ALL',
      teacherSearchQuery: '',
      teacherViewMode: 'cards',
      teacherActionMenuOpen: null,
      institutionalCourses: [
        { code: 'CS-401', name: 'Machine Learning & Neural Networks', department: 'Computer Science', program: 'BSCS', creditHours: 3, semester: 'Fall 2026', session: '2026-2027', assignedTeacher: 'Dr. Usman Tariq', enrolledStudents: 92, status: 'Active', description: 'Supervised and unsupervised learning, deep neural networks, model evaluation, and applied ML systems.', assessmentCount: 4, avgScore: 88, activityScore: 94 },
        { code: 'SE-302', name: 'Software Engineering & Architecture', department: 'Software Engineering', program: 'BSSE', creditHours: 3, semester: 'Fall 2026', session: '2026-2027', assignedTeacher: 'Dr. Sarah Khan', enrolledStudents: 84, status: 'Active', description: 'Software design patterns, microservices architecture, requirements engineering, and automated QA pipelines.', assessmentCount: 3, avgScore: 84, activityScore: 89 },
        { code: 'CS-205', name: 'Data Structures & Algorithms', department: 'Computer Science', program: 'BSCS', creditHours: 4, semester: 'Fall 2026', session: '2026-2027', assignedTeacher: 'Dr. Usman Tariq', enrolledStudents: 110, status: 'Active', description: 'Linear and non-linear data structures, trees, graphs, sorting, dynamic programming, and asymptotic complexity.', assessmentCount: 5, avgScore: 81, activityScore: 92 },
        { code: 'EE-210', name: 'Digital Logic & Embedded Systems', department: 'Electrical Engineering', program: 'BSEE', creditHours: 3, semester: 'Fall 2026', session: '2026-2027', assignedTeacher: 'Engr. Bilal Ahmed', enrolledStudents: 76, status: 'Active', description: 'Combinational and sequential logic circuits, VHDL/Verilog synthesis, and microcontroller interfacing.', assessmentCount: 2, avgScore: 77, activityScore: 85 }
      ],
      complianceLogs: [
        { id: 1, event: 'Supabase RLS Policy Verified', detail: 'Row-Level Security active across profiles, assessments, and submissions', status: 'Verified', timestamp: 'Today' },
        { id: 2, event: 'Daily AI Course Quota Check', detail: '3 assessments/course/day limit enforced on Gemini generation API', status: 'Enforced', timestamp: 'Today' },
        { id: 3, event: 'Aggregate Privacy Guard', detail: 'Institutional analytics anonymized for University Admin view', status: 'Active', timestamp: 'Today' }
      ],
      auditLogs: [
        { id: 1, admin: 'Dr. Usman Tariq', role: 'admin', action: 'Created new course CS-401', target: 'CS-401', timestamp: '2026-12-10 14:30', severity: 'info' },
        { id: 2, admin: 'Admin User', role: 'admin', action: 'Updated subscription plan to Enterprise', target: 'Subscription', timestamp: '2026-12-10 10:15', severity: 'warning' },
        { id: 3, admin: 'Dr. Sarah Khan', role: 'admin', action: 'Modified department quota for Computer Science', target: 'Comp Sci Dept', timestamp: '2026-12-09 16:45', severity: 'info' },
        { id: 4, admin: 'Engr. Bilal Ahmed', role: 'admin', action: 'Deactivated student account EE-2023-012', target: 'EE-2023-012', timestamp: '2026-12-09 09:20', severity: 'error' },
        { id: 5, admin: 'Dr. Ayesha Malik', role: 'admin', action: 'Published AI assessment for SE-302', target: 'SE-302', timestamp: '2026-12-08 11:00', severity: 'info' },
        { id: 6, admin: 'Prof. Hassan Raza', role: 'admin', action: 'Changed system-wide AI daily limit to 5', target: 'Settings', timestamp: '2026-12-08 08:00', severity: 'warning' },
        { id: 7, admin: 'Dr. Usman Tariq', role: 'admin', action: 'Added new program BSET-C to Mechanical Tech', target: 'Mech Tech', timestamp: '2026-12-07 15:30', severity: 'info' },
        { id: 8, admin: 'Admin User', role: 'admin', action: 'Revoked invitation code INV-2026-045', target: 'Invitations', timestamp: '2026-12-07 12:00', severity: 'error' }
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
    adminInitials() {
      const name = (this.adminProfile?.full_name || 'Administrator').trim();
      const parts = name.split(/\s+/).filter(Boolean);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return name.slice(0, 2).toUpperCase() || 'AD';
    },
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
    authorizedAdmins() {
      return (this.facultyDirectory || []).filter(t => t.role && t.role === 'admin');
    },
    adminAuditLogs() {
      return this.auditLogs || [];
    },
    filteredAdmins() {
      const q = (this.adminSearchQuery || '').trim().toLowerCase();
      const statusFilter = this.adminStatusFilter || 'ALL';
      return (this.authorizedAdmins || []).filter(a => {
        if (statusFilter !== 'ALL' && (a.status || 'Active') !== statusFilter) return false;
        if (!q) return true;
        return (
          String(a.full_name || a.name || '').toLowerCase().includes(q) ||
          String(a.email || '').toLowerCase().includes(q) ||
          String(a.facultyId || '').toLowerCase().includes(q) ||
          String(a.department || '').toLowerCase().includes(q)
        );
      });
    },
    aiUsageSummary() {
      return {
        todayCount: 12,
        thisMonth: 64,
        thisSemester: 142,
        totalAllocation: this.subscriptionPlan.semesterAllocation,
        remainingAllocation: Math.max(0, this.subscriptionPlan.semesterAllocation - 142)
      };
    },
    activeTeachersCount() {
      return this.facultyDirectory.filter(t => t.aiGenerationsUsed > 0).length;
    },
    subscriptionPlanStatus() {
      const status = (this.subscriptionPlan.status || '').toLowerCase();
      if (status.includes('expired')) return 'expired';
      if (status.includes('expiring') || this.remainingValidityDays <= 30) return 'expiring_soon';
      if (status.includes('active')) return 'active';
      return 'unknown';
    },
    subscriptionInfoTabs() {
      const status = this.subscriptionPlanStatus;
      return [
        { id: 'current', label: 'Current Details', disabled: status === 'expired' },
        { id: 'history', label: 'Subscription History', disabled: status === 'expired' },
        { id: 'notifications', label: 'Expiry Notifications', disabled: false },
        { id: 'plan', label: 'Plan Information', disabled: false },
        { id: 'support', label: 'Support / Contact', disabled: false }
      ];
    },
    currentPlanFeatures() {
      const plan = this.subscriptionPlan.name || 'Campus Pro';
      if (plan.includes('Enterprise')) return ['Unlimited AI Generations', 'All Premium Features', 'Priority Support', 'Custom Integrations'];
      if (plan.includes('Campus')) return ['100 AI Generations / Month', 'Standard Templates', 'Email Support', 'Basic Analytics'];
      if (plan.includes('Department')) return ['25 AI Generations / Month', 'Course Templates', 'Email Support', 'Dept Analytics'];
      return ['Standard AI Features', 'Course Templates', 'Email Support', 'Basic Reports'];
    },
    availableUpgrades() {
      return [
        { name: 'Enterprise University', description: 'Unlimited AI generations + priority support + custom integrations', price: 'Enterprise Quote' },
        { name: 'Department Starter', description: '25 AI generations/month + basic templates + email support', price: '$29/month' }
      ];
    },
    topCourseName() {
      const top = this.aiUsageByTeacherBars.reduce((a, b) => a.value > b.value ? a : b, { label: 'CS-401' });
      return top.label;
    },
    deptUsageSummary() {
      const deptMap = {};
      (this.facultyDirectory || []).forEach(t => {
        if (t.aiGenerationsUsed > 0) {
          const dept = t.department;
          if (!deptMap[dept]) {
            deptMap[dept] = { deptName: dept, shortName: dept.split(' ').map(w => w[0]).join('').toUpperCase(), totalGens: 0, teacherCount: 0, activeUsers: 0 };
          }
          deptMap[dept].totalGens += t.aiGenerationsUsed;
          deptMap[dept].teacherCount++;
          deptMap[dept].activeUsers++;
        }
      });
      return Object.values(deptMap).sort((a, b) => b.totalGens - a.totalGens);
    },
    deptUsageTrend() {
      return (this.aiUsageByDeptBars || []).map(d => ({ label: d.label, value: d.value }));
    },
    teacherUsage() {
      return (this.facultyDirectory || []).filter(t => t.aiGenerationsUsed > 0).map(t => ({
        fullName: t.full_name || t.name,
        department: t.department,
        courseName: (t.courses || [])[0] || 'N/A',
        gensToday: Math.floor(t.aiGenerationsUsed / 10) || 1,
        dailyQuota: this.subscriptionPlan.dailyCourseLimit,
        quotaRemaining: Math.max(0, this.subscriptionPlan.dailyCourseLimit - (Math.floor(t.aiGenerationsUsed / 10) || 1)),
        lastGenDate: '2026-12-10',
        facultyId: t.facultyId
      }));
    },
    courseUsage() {
      const courseMap = {};
      (this.facultyDirectory || []).forEach(t => {
        (t.courses || []).forEach(c => {
          if (!courseMap[c]) {
            courseMap[c] = { code: c, name: c, totalGens: 0, uniqueTeachers: 0 };
          }
          courseMap[c].totalGens += t.aiGenerationsUsed / (t.courses?.length || 1);
          courseMap[c].uniqueTeachers++;
        });
      });
      return Object.values(courseMap).sort((a, b) => b.totalGens - a.totalGens).map(c => ({
        ...c,
        totalGens: Math.round(c.totalGens),
        dailyAvg: Math.round(c.totalGens / 30)
      }));
    },
    dailyResetTime() {
      return '12:00 AM UTC';
    },
    semesterResetDate() {
      return 'June 30, 2027';
    },
    activeAiUsersCount() {
      return this.facultyDirectory.filter(t => t.aiGenerationsUsed > 0).length;
    },
    filteredStudentsDirectory() {
      const q = (this.studentSearchQuery || '').trim().toLowerCase();
      const deptFilter = this.studentDeptFilter || 'ALL';
      const programFilter = this.studentProgramFilter || 'ALL';
      const semesterFilter = this.studentSemesterFilter || 'ALL';
      const sessionFilter = this.studentSessionFilter || 'ALL';
      const statusFilter = this.studentStatusFilter || 'ALL';
      const list = this.studentsDirectory || [];
      return list.filter(s => {
        if (deptFilter !== 'ALL' && (s.department || 'Computer Science') !== deptFilter) return false;
        if (programFilter !== 'ALL' && (s.program || 'BSCS') !== programFilter) return false;
        if (semesterFilter !== 'ALL' && (s.semester || 'Fall 2026') !== semesterFilter) return false;
        if (sessionFilter !== 'ALL' && (s.academicSession || '2026-2027') !== sessionFilter) return false;
        if (statusFilter !== 'ALL' && (s.enrollmentStatus || 'Enrolled') !== statusFilter) return false;
        if (!q) return true;
        return (
          String(s.full_name || s.name || '').toLowerCase().includes(q) ||
          String(s.email || '').toLowerCase().includes(q) ||
          String(s.studentId || '').toLowerCase().includes(q) ||
          String(s.department || '').toLowerCase().includes(q) ||
          String(s.rollNo || '').toLowerCase().includes(q)
        );
      });
    },
    filteredCourses() {
      const list = this.institutionalCourses || [];
      let filtered = list;
      if ((this.courseDeptFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(c => c.department === this.courseDeptFilter);
      }
      if ((this.courseProgramFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(c => c.program === this.courseProgramFilter);
      }
      if ((this.courseSemesterFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(c => c.semester === this.courseSemesterFilter);
      }
      if ((this.courseSessionFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(c => c.session === this.courseSessionFilter);
      }
      if ((this.courseStatusFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(c => (c.status || 'Active') === this.courseStatusFilter);
      }
      if ((this.courseTeacherFilter || 'ALL') !== 'ALL') {
        if (this.courseTeacherFilter === 'UNASSIGNED') {
          filtered = filtered.filter(c => !c.assignedTeacher || c.assignedTeacher === 'Unassigned');
        } else if (this.courseTeacherFilter === 'ASSIGNED') {
          filtered = filtered.filter(c => c.assignedTeacher && c.assignedTeacher !== 'Unassigned');
        }
      }
      const q = (this.courseSearchQuery || '').trim().toLowerCase();
      if (q) {
        filtered = filtered.filter(c =>
          String(c.code || '').toLowerCase().includes(q) ||
          String(c.name || '').toLowerCase().includes(q)
        );
      }
      return filtered;
    },
    filteredFaculty() {
      const list = this.facultyDirectory || [];
      let filtered = list;
      if ((this.teacherDeptFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(t => (t.department || '').toLowerCase().includes((this.teacherDeptFilter || '').toLowerCase()));
      }
      if ((this.teacherCourseFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(t => t.courses && t.courses.includes(this.teacherCourseFilter));
      }
      if ((this.teacherStatusFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(t => (t.status || 'Active') === this.teacherStatusFilter);
      }
      if ((this.teacherRoleFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(t => (t.role || 'teacher') === this.teacherRoleFilter);
      }
      const q = (this.teacherSearchQuery || '').trim().toLowerCase();
      if (q) {
        filtered = filtered.filter(t =>
          String(t.full_name || t.name || '').toLowerCase().includes(q) ||
          String(t.email || '').toLowerCase().includes(q)
        );
      }
      return filtered;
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
        admins: {
          title: 'Authorized Admins',
          subtitle: 'View admin profiles, security roles, and audit logs'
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
    filteredAssessments() {
      const list = this.assessmentsList || [];
      let filtered = list;
      const q = (this.assessmentSearchQuery || '').trim().toLowerCase();
      if ((this.assessmentStatusFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(a => (a.status || 'Active') === this.assessmentStatusFilter);
      }
      if ((this.assessmentDeptFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(a => (a.department || 'Computer Science') === this.assessmentDeptFilter);
      }
      if ((this.assessmentCourseFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(a => (a.course_code || '') === this.assessmentCourseFilter);
      }
      if ((this.assessmentTeacherFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(a => (a.teacher_name || '') === this.assessmentTeacherFilter);
      }
      if ((this.assessmentTypeFilter || 'ALL') !== 'ALL') {
        filtered = filtered.filter(a => (a.type || 'Quiz') === this.assessmentTypeFilter);
      }
      if (this.assessmentDateFrom) {
        filtered = filtered.filter(a => (a.deadline || '') >= this.assessmentDateFrom);
      }
      if (this.assessmentDateTo) {
        filtered = filtered.filter(a => (a.deadline || '') <= this.assessmentDateTo);
      }
      if (q) {
        filtered = filtered.filter(a =>
          String(a.title || '').toLowerCase().includes(q) ||
          String(a.course_code || '').toLowerCase().includes(q) ||
          String(a.course_name || '').toLowerCase().includes(q) ||
          String(a.teacher_name || '').toLowerCase().includes(q) ||
          String(a.department || '').toLowerCase().includes(q)
        );
      }
      return filtered;
    },
    filteredCoursesForFilter() {
      const courses = this.institutionalCourses || [];
      if ((this.assessmentDeptFilter || 'ALL') !== 'ALL') {
        return courses.filter(c => c.department === this.assessmentDeptFilter);
      }
      return courses;
    },
    filteredTeachersForFilter() {
      const teachers = this.facultyDirectory || [];
      if ((this.assessmentDeptFilter || 'ALL') !== 'ALL') {
        return teachers.filter(t => (t.department || '').toLowerCase().includes(this.assessmentDeptFilter.toLowerCase()));
      }
      return teachers;
    },
    assessmentStats() {
      const list = this.assessmentsList || [];
      const total = list.length;
      const active = list.filter(a => ['Live', 'Published'].includes(a.status || 'Active')).length;
      const upcoming = list.filter(a => ['Scheduled'].includes(a.status || 'Active')).length;
      const completed = list.filter(a => ['Closed'].includes(a.status || 'Active')).length;
      const draftArchived = list.filter(a => ['Draft', 'Archived'].includes(a.status || 'Active')).length;
      const completionRates = list
        .filter(a => a.assigned_students && a.assigned_students > 0)
        .map(a => ((a.submissions || 0) / a.assigned_students) * 100);
      const avgCompletionRate = completionRates.length > 0
        ? Math.round(completionRates.reduce((a, b) => a + b, 0) / completionRates.length)
        : 0;
      const recentTrend = list.filter(a => ['Live', 'Published', 'Scheduled'].includes(a.status || 'Active')).length - list.filter(a => ['Closed', 'Archived'].includes(a.status || 'Active')).length;
      return {
        total,
        active,
        upcoming,
        completed,
        draftArchived,
        completionRate: avgCompletionRate,
        rateTrend: avgCompletionRate >= 80 ? 'On Track' : avgCompletionRate >= 60 ? 'Needs Attention' : 'Critical',
        trend: recentTrend >= 0 ? '+' + recentTrend : String(recentTrend)
      };
    },
    assessmentsByDeptBars() {
      const list = this.assessmentsList || [];
      const deptCounts = {};
      list.filter(a => ['Live', 'Published', 'Scheduled'].includes(a.status || 'Active')).forEach(a => {
        const dept = a.department || 'Computer Science';
        deptCounts[dept] = (deptCounts[dept] || 0) + 1;
      });
      return Object.entries(deptCounts).map(([label, value]) => ({ label: label.replace('Computer Science', 'Comp Sci').replace('Software Engineering', 'Soft Eng').replace('Electrical Engineering', 'Elect Eng'), value, sub: 'Active' }));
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
    // Invite Faculty: Filter courses by selected department
    inviteDepartmentCourses() {
      if (!this.inviteDepartment) return [];
      return (this.institutionalCourses || []).filter(c => c.department === this.inviteDepartment);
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
    },
    // Teacher Detail Computed Properties
    selectedTeacherCourses() {
      if (!this.selectedCourse || this.activeModal !== 'teacher-detail') return [];
      const teacherName = this.selectedCourse.full_name || this.selectedCourse.name;
      return (this.institutionalCourses || []).filter(c => c.assignedTeacher === teacherName);
    },
    selectedTeacherAssessmentActivity() {
      if (!this.selectedCourse || this.activeModal !== 'teacher-detail') return [];
      const teacherName = this.selectedCourse.full_name || this.selectedCourse.name;
      const teacherCourses = this.selectedTeacherCourses.map(c => c.code);
      const activities = [];
      (this.assessmentsList || []).forEach(a => {
        if (teacherCourses.includes(a.course_code)) {
          activities.push({
            title: `${a.course_code}: Assessment ${a.status} (${a.created_at?.slice(0,10) || 'Recent'})`,
            course_code: a.course_code,
            status: a.status,
            time: a.created_at ? new Date(a.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'Recent'
          });
        }
      });
      // Add mock recent activities if none found
      if (activities.length === 0) {
        activities.push(
          { title: 'Published "Neural Networks Quiz 3" for CS-401', time: 'Today' },
          { title: 'Graded 92 submissions for "Backpropagation Lab" in CS-401', time: '2d ago' },
          { title: 'Created AI assessment for "Data Structures" in CS-205', time: '5d ago' }
        );
      }
      return activities.slice(0, 10);
    },
    selectedTeacherStudents() {
      if (!this.selectedCourse || this.activeModal !== 'teacher-detail') return [];
      const teacherName = this.selectedCourse.full_name || this.selectedCourse.name;
      const teacherCourses = this.selectedTeacherCourses.map(c => c.code);
      const depts = [...new Set(this.selectedTeacherCourses.map(c => c.department).filter(Boolean))];
      return (this.studentsDirectory || []).filter(s =>
        depts.includes(s.department) || (s.enrollments || []).some(e => teacherCourses.includes(e.courseCode))
      );
    },
    selectedTeacherRecentActivity() {
      if (!this.selectedCourse || this.activeModal !== 'teacher-detail') return [];
      const teacherName = this.selectedCourse.full_name || this.selectedCourse.name;
      const teacherCourses = this.selectedTeacherCourses.map(c => c.code);
      return [
        { title: `Published AI quiz for ${teacherCourses[0] || 'CS-401'}`, time: 'Today' },
        { title: `Graded ${Math.floor(Math.random() * 50 + 30)} submissions for ${teacherCourses[1] || 'CS-205'}`, time: '2d ago' },
        { title: `Updated syllabus for ${teacherCourses[0] || 'CS-401'}`, time: '5d ago' },
        { title: `Assigned ${Math.floor(Math.random() * 5 + 1)} new AI generations this week`, time: '1w ago' }
      ];
    },
    selectedTeacherActiveAssessments() {
      if (!this.selectedCourse || this.activeModal !== 'teacher-detail') return 0;
      const teacherCourses = this.selectedTeacherCourses.map(c => c.code);
      return (this.assessmentsList || []).filter(a =>
        teacherCourses.includes(a.course_code) && ['Live', 'Published', 'Scheduled'].includes(a.status)
      ).length;
    },
    selectedTeacherTotalSubmissions() {
      if (!this.selectedCourse || this.activeModal !== 'teacher-detail') return 0;
      const teacherCourses = this.selectedTeacherCourses.map(c => c.code);
      // Mock calculation based on students * assessments
      const totalStudents = this.selectedTeacherCourses.reduce((sum, c) => sum + (c.enrolledStudents || 0), 0);
      const avgAssessments = this.selectedTeacherActiveAssessments || 3;
      return Math.round(totalStudents * avgAssessments * 0.8);
    },
    filteredCoursesForReportFilter() {
      return (this.institutionalCourses || []).filter(c => {
        if ((this.reportDeptFilter || 'ALL') !== 'ALL' && c.department !== this.reportDeptFilter) return false;
        if ((this.reportProgramFilter || 'ALL') !== 'ALL' && c.program !== this.reportProgramFilter) return false;
        if ((this.reportSemester || 'ALL') !== 'ALL' && c.semester !== this.reportSemester) return false;
        if ((this.reportAcademicSession || 'ALL') !== 'ALL' && c.session !== this.reportAcademicSession) return false;
        return true;
      });
    },
    filteredAssessmentsForReport() {
      const courseCodes = new Set((this.filteredCoursesForReportFilter || []).map(c => c.code));
      return (this.assessmentsList || []).filter(a => {
        if ((this.reportDeptFilter || 'ALL') !== 'ALL' && a.department && a.department !== this.reportDeptFilter) return false;
        if ((this.reportCourseFilter || 'ALL') !== 'ALL' && a.course_code !== this.reportCourseFilter) return false;
        if ((this.reportCourseFilter || 'ALL') === 'ALL' && courseCodes.size > 0 && (this.reportProgramFilter !== 'ALL' || this.reportSemester !== 'ALL' || this.reportAcademicSession !== 'ALL')) {
          return courseCodes.has(a.course_code);
        }
        return true;
      });
    },
    coursePerformanceDetails() {
      const baseCourses = (this.filteredCoursesForReportFilter || []);
      const filtered = (this.selectedPerformanceCourse || 'ALL') === 'ALL'
        ? baseCourses
        : baseCourses.filter(c => c.code === this.selectedPerformanceCourse);
      return filtered.map((c, idx) => {
        const barMatch = (this.coursePerformanceBars || []).find(b => b.label === c.code);
        const avgScore = c.avgScore !== undefined ? Number(c.avgScore) : (barMatch ? Number(barMatch.value) : Math.max(68, 86 - idx * 3));
        const highest = Math.min(100, avgScore + 11);
        const lowest = Math.max(32, avgScore - 26);
        const completion = Math.min(98, Math.max(68, (this.assessmentCompletionRate || 81) + (idx % 2 === 0 ? 4 : -3)));
        const passRate = Math.min(98, avgScore + 5);
        return {
          code: c.code,
          name: c.name,
          avgScore,
          highest,
          lowest,
          completion,
          passRate,
          studentCount: c.enrolledStudents ?? 40
        };
      });
    },
    universityPerformance() {
      const courses = this.coursePerformanceDetails || [];
      const assessments = this.filteredAssessmentsForReport || [];
      const avgCourseScore = courses.length > 0
        ? Math.round(courses.reduce((s, c) => s + c.avgScore, 0) / courses.length)
        : 82;
      const completionRate = courses.length > 0
        ? Math.round(courses.reduce((s, c) => s + c.completion, 0) / courses.length)
        : (this.assessmentCompletionRate || 81);
      const completedCount = assessments.filter(a => ['Closed', 'Published', 'Live'].includes(a.status)).length || 24;
      return {
        overallAvgScore: avgCourseScore,
        overallTrend: '+2.4% vs last term',
        scoreTrend: [74, 77, 79, 80, avgCourseScore - 1, avgCourseScore],
        totalCompleted: completedCount,
        completionRate,
        completionTrend: '+4.1% completion',
        avgCourseScore,
        participationRate: Math.min(96, completionRate + 5)
      };
    },
    assessmentScoreDistribution() {
      const avg = this.universityPerformance?.overallAvgScore || 82;
      const shift = avg >= 80 ? 1 : -1;
      return [
        { label: '0-49%', value: Math.max(4, 18 - shift * 3), sub: 'Needs review' },
        { label: '50-59%', value: 32, sub: 'Pass' },
        { label: '60-69%', value: 64, sub: 'Satisfactory' },
        { label: '70-79%', value: 118, sub: 'Good' },
        { label: '80-89%', value: Math.max(80, 146 + shift * 12), sub: 'Very Good' },
        { label: '90-100%', value: Math.max(40, 88 + shift * 10), sub: 'Distinction' }
      ];
    },
    assessmentScoreStats() {
      const courses = this.coursePerformanceDetails || [];
      const highest = courses.length ? Math.max(...courses.map(c => c.highest)) : 98;
      const lowest = courses.length ? Math.min(...courses.map(c => c.lowest)) : 44;
      return {
        highest,
        average: this.universityPerformance?.overallAvgScore || 82,
        lowest,
        completionRate: this.universityPerformance?.completionRate || 81
      };
    },
    questionPerformanceData() {
      const asms = this.filteredAssessmentsForReport || [];
      const fallback = [
        { assessment: asms[0]?.course_code || 'CS-401', question: 'Q1: Gradient Descent & Convergence', type: 'MCQ', difficulty: 0.78, discrimination: 0.42, avgScore: 84, correctPct: 84 },
        { assessment: asms[0]?.course_code || 'CS-401', question: 'Q2: Bias-Variance Tradeoff Analysis', type: 'Short', difficulty: 0.64, discrimination: 0.51, avgScore: 76, correctPct: 72 },
        { assessment: asms[1]?.course_code || 'SE-302', question: 'Q3: Microservices Event Bus Design', type: 'Scenario', difficulty: 0.58, discrimination: 0.48, avgScore: 71, correctPct: 68 },
        { assessment: asms[2]?.course_code || 'CS-205', question: 'Q4: AVL Tree Rotation Complexity', type: 'MCQ', difficulty: 0.82, discrimination: 0.39, avgScore: 88, correctPct: 86 }
      ];
      if ((this.reportCourseFilter || 'ALL') !== 'ALL') {
        const filtered = fallback.filter(q => q.assessment === this.reportCourseFilter);
        return filtered.length > 0 ? filtered : fallback.slice(0, 2).map(q => ({ ...q, assessment: this.reportCourseFilter }));
      }
      return fallback;
    },
    completionOverviewSegments() {
      const completed = Math.min(100, Math.max(0, Number(this.universityPerformance?.completionRate || 81)));
      return [
        { label: 'Completed', value: completed, color: '#10B981' },
        { label: 'Pending', value: Math.max(0, 100 - completed), color: '#E2E8F0' }
      ];
    },
    topPerformingCourses() {
      return [...(this.coursePerformanceDetails || [])]
        .sort((a, b) => b.avgScore - a.avgScore)
        .slice(0, 3);
    },
    lowestPerformingCourses() {
      return [...(this.coursePerformanceDetails || [])]
        .sort((a, b) => a.avgScore - b.avgScore)
        .slice(0, 3);
    },
    studentScoreTrendData() {
      const mode = this.studentTrendGranularity || 'Monthly';
      if (mode === 'Weekly') {
        return [
          { label: 'Wk 1', value: 74, sub: 'Orientation' },
          { label: 'Wk 2', value: 77, sub: 'Quiz 1' },
          { label: 'Wk 3', value: 80, sub: 'Lab 1' },
          { label: 'Wk 4', value: 83, sub: 'Quiz 2' },
          { label: 'Wk 5', value: 85, sub: 'Midterm' }
        ];
      }
      if (mode === 'Semester') {
        return [
          { label: 'Fall 24', value: 75, sub: 'Cohort' },
          { label: 'Spr 25', value: 78, sub: 'Cohort' },
          { label: 'Fall 25', value: 81, sub: 'Cohort' },
          { label: 'Spr 26', value: 83, sub: 'Cohort' },
          { label: 'Fall 26', value: 85, sub: 'Current' }
        ];
      }
      return [
        { label: 'Aug', value: 75, sub: 'Baseline' },
        { label: 'Sep', value: 78, sub: 'Quiz Phase' },
        { label: 'Oct', value: 81, sub: 'Midterms' },
        { label: 'Nov', value: 84, sub: 'Labs & Quizzes' },
        { label: 'Dec', value: 86, sub: 'Finals Prep' }
      ];
    },
    studentBenchmarkData() {
      return (this.studentScoreTrendData || []).map(item => ({ label: item.label, value: 75 }));
    },
    semesterPerformanceData() {
      return [
        { label: 'Fall 25', value: 79, sub: '1,120 students' },
        { label: 'Spr 26', value: 82, sub: '1,180 students' },
        { label: 'Fall 26', value: this.universityPerformance?.overallAvgScore || 84, sub: '1,240 students' }
      ];
    },
    completionTrendData() {
      const mode = this.studentTrendGranularity || 'Monthly';
      if (mode === 'Weekly') {
        return [
          { label: 'Wk 1', value: 70, sub: 'On-time' },
          { label: 'Wk 2', value: 75, sub: 'On-time' },
          { label: 'Wk 3', value: 79, sub: 'On-time' },
          { label: 'Wk 4', value: 82, sub: 'On-time' },
          { label: 'Wk 5', value: 84, sub: 'Current' }
        ];
      }
      if (mode === 'Semester') {
        return [
          { label: 'Fall 24', value: 74, sub: 'Cohort' },
          { label: 'Spr 25', value: 77, sub: 'Cohort' },
          { label: 'Fall 25', value: 80, sub: 'Cohort' },
          { label: 'Spr 26', value: 82, sub: 'Cohort' },
          { label: 'Fall 26', value: 84, sub: 'Current' }
        ];
      }
      return [
        { label: 'Aug', value: 72, sub: 'Start' },
        { label: 'Sep', value: 76, sub: 'Mid' },
        { label: 'Oct', value: 80, sub: 'Active' },
        { label: 'Nov', value: 83, sub: 'Current' }
      ];
    }
  },
  methods: {
    openCourseFromAssessment(assessment) {
      this.selectedCourse = { ...assessment, code: assessment.course_code, name: assessment.course_name, department: assessment.department };
      this.courseModalTab = 'overview';
      this.activeModal = 'course-detail';
    },
    openTeacherFromAssessment(assessment) {
      const teacher = (this.facultyDirectory || []).find(t => t.full_name === assessment.teacher_name);
      if (teacher) {
        this.selectedCourse = teacher;
        this.courseModalTab = 'overview';
        this.activeModal = 'teacher-detail';
      }
    },
    openSubmissionStatsFromAssessment(assessment) {
      this.selectedAssessment = assessment;
      this.assessmentDetailTab = 'students';
      this.activeModal = 'assessment-detail';
    },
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
    closeAllActionMenus() {
      this.courseActionMenuOpen = null;
      this.teacherActionMenuOpen = null;
      this.studentActionMenuOpen = null;
    },
    computeActionMenuPosition(event, estimatedHeight = 290) {
      const target = event?.currentTarget;
      if (!target || typeof target.getBoundingClientRect !== 'function') {
        return { top: '120px', right: '24px' };
      }
      const rect = target.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const right = Math.max(8, Math.round(window.innerWidth - rect.right));
      if (spaceBelow >= estimatedHeight || spaceBelow >= rect.top) {
        return { top: `${Math.round(rect.bottom + 4)}px`, right: `${right}px` };
      }
      return { bottom: `${Math.round(window.innerHeight - rect.top + 4)}px`, right: `${right}px` };
    },
    openCourseActionMenu(course, event) {
      const next = this.courseActionMenuOpen === course.code ? null : course.code;
      this.closeAllActionMenus();
      if (next) {
        this.actionMenuStyle = this.computeActionMenuPosition(event, 300);
        this.courseActionMenuOpen = next;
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
    // Teacher methods
    openTeacherActionMenu(member, event) {
      const next = this.teacherActionMenuOpen === member.email ? null : member.email;
      this.closeAllActionMenus();
      if (next) {
        this.actionMenuStyle = this.computeActionMenuPosition(event, 340);
        this.teacherActionMenuOpen = next;
      }
    },
    openTeacherDetailModal(member, tab = 'overview') {
      this.selectedCourse = member; // reuse selectedCourse for teacher detail
      this.courseModalTab = tab;
      this.teacherEditForm = {
        facultyId: member.facultyId || 'TCH-' + (member.email?.split('@')[0] || '000'),
        full_name: member.full_name || member.name || '',
        email: member.email || '',
        department: member.department || 'Computer Science',
        role: member.role || 'teacher',
        status: member.status || 'Active'
      };
      this.activeModal = 'teacher-detail';
    },
    saveTeacherEdit() {
      if (!this.selectedCourse) return;
      this.selectedCourse.full_name = this.teacherEditForm.full_name;
      this.selectedCourse.name = this.teacherEditForm.full_name;
      this.selectedCourse.email = this.teacherEditForm.email;
      this.selectedCourse.department = this.teacherEditForm.department;
      this.selectedCourse.role = this.teacherEditForm.role;
      this.selectedCourse.status = this.teacherEditForm.status;
      this.courseModalTab = 'overview';
    },
    openAssignCoursesModal(member) {
      this.selectedCourse = member; // reuse
      this.activeModal = 'assign-courses-teacher';
    },
    toggleTeacherStatus(member) {
      member.status = (member.status || 'Active') === 'Active' ? 'Inactive' : 'Active';
    },
    // Student methods
    openStudentActionMenu(stu, event) {
      const next = this.studentActionMenuOpen === stu.email ? null : stu.email;
      this.closeAllActionMenus();
      if (next) {
        this.actionMenuStyle = this.computeActionMenuPosition(event, 260);
        this.studentActionMenuOpen = next;
      }
    },
    openStudentDetailModal(stu, tab = 'overview') {
      this.selectedCourseForStudents = stu; // reuse
      this.studentDetailTab = tab;
      this.studentEditForm = {
        full_name: stu.full_name || stu.name || '',
        studentId: stu.studentId || stu.rollNo || '',
        email: stu.email || '',
        department: stu.department || 'Computer Science',
        program: stu.program || 'BSCS',
        semester: stu.semester || 'Fall 2026',
        academicSession: stu.academicSession || '2026-2027',
        enrollmentStatus: stu.enrollmentStatus || 'Enrolled',
        cgpa: Number(stu.cgpa || 0)
      };
      this.activeModal = 'student-detail';
    },
    toggleStudentStatus(stu) {
      stu.enrollmentStatus = (stu.enrollmentStatus || 'Enrolled') === 'Enrolled' ? 'Inactive' : 'Enrolled';
    },
    registerStudent() {
      if (!this.newStudent.full_name || !this.newStudent.email || !this.newStudent.studentId) {
        alert('Please fill in Full Name, Student ID, and Email.');
        return;
      }
      const exists = this.studentsDirectory.some(s =>
        String(s.email || '').toLowerCase() === String(this.newStudent.email).toLowerCase() ||
        String(s.studentId || '').toLowerCase() === String(this.newStudent.studentId).toLowerCase()
      );
      if (exists) {
        alert('A student with this email or student ID already exists.');
        return;
      }

      // Auto-assign courses based on department, program, semester, and session
      const assignedCourses = (this.institutionalCourses || []).filter(c =>
        (c.department || '').toLowerCase() === (this.newStudent.department || '').toLowerCase() &&
        (c.program || '').toLowerCase() === (this.newStudent.program || '').toLowerCase() &&
        (c.semester || '').toLowerCase() === (this.newStudent.semester || '').toLowerCase() &&
        (c.session || '').toLowerCase() === (this.newStudent.academicSession || '').toLowerCase()
      ).map(c => c.code);

      const newRecord = {
        full_name: this.newStudent.full_name.trim(),
        studentId: this.newStudent.studentId.trim(),
        email: this.newStudent.email.trim(),
        department: this.newStudent.department,
        program: this.newStudent.program,
        semester: this.newStudent.semester,
        academicSession: this.newStudent.academicSession,
        enrollmentStatus: this.newStudent.enrollmentStatus,
        rollNo: this.newStudent.studentId.trim(),
        batch: this.newStudent.semester,
        cgpa: 0,
        assessments: [],
        assessmentCompletion: 0,
        averageMarks: 0,
        enrolledCourses: assignedCourses,
        results: [],
        recentActivity: []
      };
      this.studentsDirectory.unshift(newRecord);
      this.showRegisterStudent = false;
      this.activeModal = null;
      this.newStudent = {
        full_name: '',
        studentId: '',
        email: '',
        department: 'Computer Science',
        program: 'BSCS',
        semester: 'Fall 2026',
        academicSession: '2026-2027',
        enrollmentStatus: 'Enrolled'
      };
      alert(`Student registered successfully. Assigned to ${assignedCourses.length} course(s).`);
    },
    importStudentCsv(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const lines = text.split('\n').filter(l => l.trim());
        if (lines.length < 2) {
          alert('CSV file is empty or missing header row.');
          return;
        }
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        const rows = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
          const obj = {};
          headers.forEach((h, i) => { obj[h] = values[i] || ''; });
          return obj;
        });
        this.csvStudentData = rows;
        this.importDepartment = '';
        this.importProgram = '';
        this.importSemester = '';
        this.importSession = '';
        this.importStatus = '';
        alert(`Parsed ${rows.length} student records from CSV.`);
      };
      reader.readAsText(file);
    },
    importStudentCsvFromData() {
      if (!this.csvStudentData || this.csvStudentData.length === 0) {
        alert('No CSV data to import.');
        return;
      }
      let imported = 0;
      let skipped = 0;
      this.csvStudentData.forEach(row => {
        const name = row.name || row.full_name || '';
        const studentId = row.student_id || row.studentId || row.studentID || '';
        const email = row.email || '';
        const department = this.importDepartment || row.department || 'Computer Science';
        const program = this.importProgram || row.program || 'BSCS';
        const semester = this.importSemester || row.semester || 'Fall 2026';
        const academicSession = this.importSession || row.academic_session || row.session || '2026-2027';
        const enrollmentStatus = this.importStatus || row.enrollment_status || row.status || 'Enrolled';

        if (!name || !studentId || !email) {
          skipped++;
          return;
        }
        const exists = this.studentsDirectory.some(s =>
          String(s.email || '').toLowerCase() === email.toLowerCase() ||
          String(s.studentId || '').toLowerCase() === studentId.toLowerCase()
        );
        if (exists) {
          skipped++;
          return;
        }

        // Auto-assign courses based on department, program, semester, and session
        const assignedCourses = (this.institutionalCourses || []).filter(c =>
          (c.department || '').toLowerCase() === department.toLowerCase() &&
          (c.program || '').toLowerCase() === program.toLowerCase() &&
          (c.semester || '').toLowerCase() === semester.toLowerCase() &&
          (c.session || '').toLowerCase() === academicSession.toLowerCase()
        ).map(c => c.code);

        this.studentsDirectory.unshift({
          full_name: name.trim(),
          studentId: studentId.trim(),
          email: email.trim(),
          department,
          program,
          semester,
          academicSession,
          enrollmentStatus,
          rollNo: studentId.trim(),
          batch: semester,
          cgpa: 0,
          assessments: [],
          assessmentCompletion: 0,
          averageMarks: 0,
          enrolledCourses: assignedCourses,
          results: [],
          recentActivity: []
        });
        imported++;
      });
      this.csvStudentData = null;
      this.showImportStudentCsv = false;
      alert(`Imported ${imported} student(s). Skipped ${skipped} duplicate or invalid record(s).`);
    },
    saveStudentEdit() {
      if (!this.selectedCourseForStudents) return;
      const stu = this.selectedCourseForStudents;
      stu.full_name = this.studentEditForm.full_name;
      stu.studentId = this.studentEditForm.studentId;
      stu.email = this.studentEditForm.email;
      stu.department = this.studentEditForm.department;
      stu.program = this.studentEditForm.program;
      stu.semester = this.studentEditForm.semester;
      stu.academicSession = this.studentEditForm.academicSession;
      stu.enrollmentStatus = this.studentEditForm.enrollmentStatus;
      stu.rollNo = this.studentEditForm.studentId;
      stu.batch = this.studentEditForm.semester;
      stu.cgpa = Number(this.studentEditForm.cgpa) || 0;
      this.studentDetailTab = 'overview';
      alert('Student profile updated successfully.');
    },
    openAssessmentDetailModal(assessment) {
      this.selectedAssessment = assessment;
      this.assessmentDetailTab = 'overview';
      this.assessmentEditForm = {
        title: assessment.title || '',
        type: assessment.type || 'Quiz',
        total_marks: assessment.total_marks || 0,
        questions_count: assessment.questions_count || 0,
        deadline: assessment.deadline || '',
        instructions: assessment.instructions || ''
      };
      this.activeModal = 'assessment-detail';
    },
    toggleAssessmentStatus(assessment) {
      assessment.status = (assessment.status || 'Active') === 'Active' ? 'Inactive' : 'Active';
      if (this.selectedAssessment && this.selectedAssessment.code === assessment.code) {
        this.assessmentEditForm.status = assessment.status;
      }
    },
    saveAssessmentEdit() {
      if (!this.selectedAssessment) return;
      const assessment = this.selectedAssessment;
      assessment.title = this.assessmentEditForm.title;
      assessment.type = this.assessmentEditForm.type;
      assessment.total_marks = this.assessmentEditForm.total_marks;
      assessment.questions_count = this.assessmentEditForm.questions_count;
      assessment.deadline = this.assessmentEditForm.deadline;
      assessment.instructions = this.assessmentEditForm.instructions;
      this.assessmentDetailTab = 'overview';
      alert('Assessment updated successfully.');
    },
    exportStudentsCsv() {
      const csv = [
        ['Name', 'Student ID', 'Email', 'Department', 'Program', 'Semester', 'Academic Session', 'Enrollment Status', 'Roll Number', 'Batch', 'CGPA', 'Avg Marks (%)', 'Completion Rate (%)', 'Enrolled Courses', 'Assessments Taken'],
        ...this.filteredStudentsDirectory.map(s => [
          s.full_name || s.name || '',
          s.studentId || s.rollNo || '',
          s.email || '',
          s.department || 'Computer Science',
          s.program || 'BSCS',
          s.semester || 'Fall 2026',
          s.academicSession || '2026-2027',
          s.enrollmentStatus || 'Enrolled',
          s.rollNo || s.studentId || '',
          s.batch || s.semester || '',
          Number(s.cgpa || 0).toFixed(2),
          Number(s.averageMarks || s.cgpa || 0).toFixed(2),
          Number(s.assessmentCompletion || 0).toFixed(0),
          Array.isArray(s.enrolledCourses) ? s.enrolledCourses.length : 0,
          Array.isArray(s.assessments) ? s.assessments.length : 0
        ].join(','))
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `students-${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    },
    exportDepartmentsCsv() {
      const csv = [
        ['Code', 'Name', 'HOD', 'Description', 'Status', 'Programs', 'Courses', 'Teachers', 'Students', 'Activity'],
        ...(this.filteredDepartments || this.departmentDetails || []).map(d => [
          d.code || '',
          d.name || '',
          d.hod || '',
          d.description || '',
          d.status || 'Active',
          d.programs ?? 0,
          d.courses ?? 0,
          d.teachers ?? 0,
          d.students ?? 0,
          d.activity ?? 0
        ].join(','))
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `departments-${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    },
    exportProgramsCsv() {
      const csv = [
        ['Code', 'Name', 'Degree Level', 'Department', 'Coordinator', 'Duration', 'Students', 'Status'],
        ...(this.filteredPrograms || this.programsList || []).map(p => [
          p.code || '',
          p.name || '',
          p.degree_level || '',
          p.department || '',
          p.coordinator || '',
          p.duration || '',
          p.students ?? 0,
          p.status || 'Active'
        ].join(','))
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `programs-${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    },
    exportCoursesCsv() {
      const csv = [
        ['Code', 'Name', 'Department', 'Program', 'Credit Hours', 'Semester', 'Session', 'Assigned Teacher', 'Enrolled Students', 'Status', 'Description', 'Assessment Count', 'Avg Score', 'Activity Score'],
        ...(this.filteredCourses || this.institutionalCourses || []).map(c => [
          c.code || '',
          c.name || '',
          c.department || 'Computer Science',
          c.program || 'BSCS',
          c.creditHours ?? 3,
          c.semester || 'Fall 2026',
          c.session || '2026-2027',
          c.assignedTeacher || '',
          c.enrolledStudents ?? 0,
          c.status || 'Active',
          c.description || '',
          c.assessmentCount ?? 0,
          c.avgScore ?? 0,
          c.activityScore ?? 0
        ].join(','))
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `courses-${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    },
    exportTeachersCsv() {
      const csv = [
        ['Full Name', 'Email', 'Faculty ID', 'Department', 'Designation', 'Role', 'Status', 'Courses', 'Total Students', 'Assessments Created', 'AI Generations Used'],
        ...(this.filteredFaculty || this.facultyDirectory || []).map(f => [
          f.full_name || f.name || '',
          f.email || '',
          f.facultyId || '',
          f.department || '',
          f.designation || f.role || '',
          f.role || 'teacher',
          f.status || 'Active',
          Array.isArray(f.courses) ? f.courses.length : 0,
          f.totalStudents ?? 0,
          f.assessmentsCreated ?? 0,
          f.aiGenerationsUsed ?? 0
        ].join(','))
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `teachers-${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    },
    importDeptCsv(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const lines = text.split('\n').filter(l => l.trim());
        if (lines.length < 2) {
          alert('CSV file is empty or missing header row.');
          return;
        }
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        const rows = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
          const obj = {};
          headers.forEach((h, i) => { obj[h] = values[i] || ''; });
          return obj;
        });
        this.csvDeptData = rows;
        alert(`Parsed ${rows.length} department records from CSV.`);
      };
      reader.readAsText(file);
    },
    importDeptCsvFromData() {
      if (!this.csvDeptData || this.csvDeptData.length === 0) {
        alert('No CSV data to import.');
        return;
      }
      let imported = 0;
      let skipped = 0;
      this.csvDeptData.forEach(row => {
        const code = (row.code || '').toUpperCase().trim();
        const name = row.name || '';
        const hod = row.hod || '';
        const description = row.description || '';
        const status = row.status || 'Active';
        if (!code || !name) {
          skipped++;
          return;
        }
        const exists = this.departmentDetails.some(d => (d.code || '').toUpperCase() === code);
        if (exists) {
          skipped++;
          return;
        }
        this.departmentDetails.unshift({
          code,
          name,
          hod,
          description,
          status,
          programs: 0,
          courses: 0,
          teachers: 0,
          students: 0,
          activity: 0
        });
        imported++;
      });
      this.csvDeptData = null;
      this.showImportDeptCsv = false;
      alert(`Imported ${imported} department(s). Skipped ${skipped} duplicate or invalid record(s).`);
    },
    importProgramCsv(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const lines = text.split('\n').filter(l => l.trim());
        if (lines.length < 2) {
          alert('CSV file is empty or missing header row.');
          return;
        }
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        const rows = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
          const obj = {};
          headers.forEach((h, i) => { obj[h] = values[i] || ''; });
          return obj;
        });
        this.csvProgramData = rows;
        alert(`Parsed ${rows.length} program records from CSV.`);
      };
      reader.readAsText(file);
    },
    importProgramCsvFromData() {
      if (!this.csvProgramData || this.csvProgramData.length === 0) {
        alert('No CSV data to import.');
        return;
      }
      let imported = 0;
      let skipped = 0;
      this.csvProgramData.forEach(row => {
        const code = (row.code || '').toUpperCase().trim();
        const name = row.name || '';
        const degree_level = row.degree_level || 'BS';
        const department = this.importProgramDept || row.department || 'Computer Science';
        const coordinator = row.coordinator || '';
        const duration = row.duration || (degree_level === 'MS' ? '2 Years (4 Sem)' : degree_level === 'PhD' ? '3 Years (6 Sem)' : '4 Years (8 Sem)');
        const students = Number(row.students) || 0;
        const status = row.status || 'Active';
        if (!code || !name) {
          skipped++;
          return;
        }
        const exists = this.programsList.some(p => (p.code || '').toUpperCase() === code);
        if (exists) {
          skipped++;
          return;
        }
        this.programsList.unshift({
          code,
          name,
          degree_level,
          department,
          coordinator,
          duration,
          students,
          status
        });
        imported++;
      });
      this.csvProgramData = null;
      this.showImportProgramCsv = false;
      this.importProgramDept = '';
      alert(`Imported ${imported} program(s). Skipped ${skipped} duplicate or invalid record(s).`);
    },
    importCourseCsv(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const lines = text.split('\n').filter(l => l.trim());
        if (lines.length < 2) {
          alert('CSV file is empty or missing header row.');
          return;
        }
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        const rows = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
          const obj = {};
          headers.forEach((h, i) => { obj[h] = values[i] || ''; });
          return obj;
        });
        this.csvCourseData = rows;
        alert(`Parsed ${rows.length} course records from CSV.`);
      };
      reader.readAsText(file);
    },
    importCourseCsvFromData() {
      if (!this.csvCourseData || this.csvCourseData.length === 0) {
        alert('No CSV data to import.');
        return;
      }
      let imported = 0;
      let skipped = 0;
      this.csvCourseData.forEach(row => {
        const code = (row.code || '').toUpperCase().trim();
        const name = row.name || '';
        const department = this.importCourseDept || row.department || 'Computer Science';
        const program = this.importCourseProgram || row.program || 'BSCS';
        const creditHours = Number(row.credit_hours) || 3;
        const semester = this.importCourseSemester || row.semester || 'Fall 2026';
        const session = this.importCourseSession || row.session || '2026-2027';
        const assignedTeacher = row.assigned_teacher || '';
        const status = this.importCourseStatus || row.status || 'Active';
        const description = row.description || '';
        if (!code || !name) {
          skipped++;
          return;
        }
        const exists = this.institutionalCourses.some(c => (c.code || '').toUpperCase() === code);
        if (exists) {
          skipped++;
          return;
        }
        this.institutionalCourses.unshift({
          code,
          name,
          department,
          program,
          creditHours,
          semester,
          session,
          assignedTeacher,
          enrolledStudents: 0,
          status,
          description,
          assessmentCount: 0,
          avgScore: 0,
          activityScore: 0
        });
        imported++;
      });
      this.csvCourseData = null;
      this.showImportCourseCsv = false;
      this.importCourseDept = '';
      this.importCourseProgram = '';
      this.importCourseSemester = '';
      this.importCourseSession = '';
      this.importCourseStatus = '';
      alert(`Imported ${imported} course(s). Skipped ${skipped} duplicate or invalid record(s).`);
    },
    importTeacherCsv(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const lines = text.split('\n').filter(l => l.trim());
        if (lines.length < 2) {
          alert('CSV file is empty or missing header row.');
          return;
        }
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        const rows = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
          const obj = {};
          headers.forEach((h, i) => { obj[h] = values[i] || ''; });
          return obj;
        });
        this.csvTeacherData = rows;
        alert(`Parsed ${rows.length} teacher records from CSV.`);
      };
      reader.readAsText(file);
    },
    importTeacherCsvFromData() {
      if (!this.csvTeacherData || this.csvTeacherData.length === 0) {
        alert('No CSV data to import.');
        return;
      }

      // Send to bulk import API
      this.bulkImportTeachersViaApi();
    },
    async bulkImportTeachersViaApi() {
      if (!this.csvTeacherData || this.csvTeacherData.length === 0) return;

      try {
        // Prepare teachers array for API
        const teachers = this.csvTeacherData.map(row => ({
          full_name: row.full_name || '',
          email: row.email || '',
          department: this.importTeacherDept || row.department || 'Computer Science',
          designation: this.importTeacherDesignation || row.designation || 'teacher',
          faculty_id: row.faculty_id || '',
          status: this.importTeacherStatus || row.status || 'Active',
          assignedCourses: row.assignedCourses || []
        }));

        const response = await apiFetch('/auth/bulk-import-teachers', {
          method: 'POST',
          body: JSON.stringify({
            teachers,
            expiryHours: 24,
            adminName: this.adminProfile?.full_name || 'Administrator'
          })
        });

        if (response.success) {
          // Add imported teachers to faculty directory locally
          for (const teacher of response.imported) {
            // Check if already exists
            const exists = this.facultyDirectory.some(f => (f.email || '').toLowerCase() === teacher.email.toLowerCase());
            if (!exists) {
              this.facultyDirectory.unshift({
                full_name: teacher.fullName,
                email: teacher.email,
                facultyId: teacher.facultyId,
                department: teacher.department,
                designation: teacher.designation,
                role: teacher.designation,
                status: 'Active',
                courses: teacher.assignedCourses || [],
                totalStudents: 0,
                assessmentsCreated: 0,
                aiGenerationsUsed: 0
              });
            }
          }

          this.csvTeacherData = null;
          this.showImportTeacherCsv = false;
          this.importTeacherDept = '';
          this.importTeacherDesignation = '';
          this.importTeacherStatus = '';

          let message = `Bulk import completed. ${response.imported.length} teacher(s) imported`;
          if (response.skipped > 0) {
            message += `, ${response.skipped} skipped`;
          }
          if (response.errors && response.errors.length > 0) {
            message += `\n\nErrors:\n${response.errors.map(e => `${e.email}: ${e.error}`).join('\n')}`;
          }
          alert(message);
        } else {
          alert(`Import failed: ${response.error}`);
        }
      } catch (err) {
        console.error('Bulk import error:', err);
        alert(`Import failed: ${err.message}`);
      }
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
        const res = await apiFetch('/programs', { method: 'POST', optionalAuth: true, body: JSON.stringify(created) });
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
        await apiFetch('/departments', { method: 'POST', optionalAuth: true, body: JSON.stringify({ code: this.newDept.code, name: this.newDept.name }) });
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
        const res = await apiFetch('/programs', { method: 'POST', optionalAuth: true, body: JSON.stringify({ code: created.code, name: created.name, degree_level: created.degree_level }) });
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
          optionalAuth: true,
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
    clearAssessmentFilters() {
      this.assessmentSearchQuery = '';
      this.assessmentStatusFilter = 'ALL';
      this.assessmentDeptFilter = 'ALL';
      this.assessmentCourseFilter = 'ALL';
      this.assessmentTeacherFilter = 'ALL';
      this.assessmentTypeFilter = 'ALL';
      this.assessmentDateFrom = '';
      this.assessmentDateTo = '';
    },
    saveSubscriptionSettings() {
      const alloc = Number(this.subscriptionPlan.semesterAllocation) || 500;
      this.aiUsageSummary.totalAllocation = alloc;
      this.aiUsageSummary.remainingAllocation = Math.max(0, alloc - this.aiUsageSummary.thisSemester);
      this.closeQuickModal();
      alert(`Subscription updated: ${this.subscriptionPlan.name} (${alloc} AI runs / semester).`);
    },
    viewSubscriptionDetails() {
      this.activeModal = 'subscription';
    },
    requestRenewal() {
      alert(`Subscription renewal request for ${this.universitySettings.name} (${this.subscriptionPlan.name}) submitted to AutoQuiz Pro Licensing.`);
    },
    contactPlatformAdmin() {
      alert('Support ticket opened with AutoQuiz Pro Platform Administration (support@autoquizpro.com).');
    },
    openAdminDetailModal(admin) {
      if (!admin) return;
      alert(`Administrator: ${admin.full_name || admin.name}\nEmail: ${admin.email}\nDepartment: ${admin.department || 'University'}\nStatus: ${admin.status || 'Active'}`);
    },
    addAcademicSession() {
      const nextYear = 2027 + this.academicSessions.length;
      this.academicSessions.push({
        name: `${nextYear}-${nextYear + 1}`,
        startDate: `${nextYear}-08-01`,
        endDate: `${nextYear + 1}-07-31`,
        isActive: false
      });
    },
    removeAcademicSession(idx) {
      if (this.academicSessions.length > 1) {
        this.academicSessions.splice(idx, 1);
      }
    },
    saveAcademicSettings() {
      this.universitySettings.academicTerm = this.academicSettings.activeSemester;
      this.academicSettings.savedMessage = 'Academic settings saved.';
      setTimeout(() => {
        this.academicSettings.savedMessage = '';
      }, 3000);
    },
    changePassword() {
      if (!this.passwordChange.current || !this.passwordChange.new || !this.passwordChange.confirm) {
        alert('Please fill in all password fields.');
        return;
      }
      if (this.passwordChange.new.length < 8) {
        alert('New password must be at least 8 characters long.');
        return;
      }
      if (this.passwordChange.new !== this.passwordChange.confirm) {
        alert('New password and confirmation do not match.');
        return;
      }
      this.passwordChange = { current: '', new: '', confirm: '' };
      alert('Administrator password updated successfully.');
    },
    signOutAllSessions() {
      if (confirm('Sign out of all active administrator sessions across all devices?')) {
        this.$router.push('/login');
      }
    },
    triggerLogoPicker() {
      this.$refs.logoFileInput?.click();
    },
    processLogoFile(file) {
      if (!file) return;
      this.logoUploadError = '';
      if (!file.type || !file.type.startsWith('image/')) {
        this.logoUploadError = 'Please select a valid image file (PNG, JPG, SVG, or WebP).';
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.logoUploadError = 'Logo image must be 2 MB or smaller.';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        this.universitySettings.logoUrl = String(reader.result || '');
        this.universitySettings.logoName = file.name;
        this.universitySettings.logoSize = file.size >= 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`;
        setUniversityBranding({
          logoUrl: this.universitySettings.logoUrl,
          name: this.universitySettings.name,
          domain: this.universitySettings.domain
        });
        try {
          const settingsToSave = { ...this.universitySettings, savedMessage: undefined };
          localStorage.setItem('autoquiz_university_settings', JSON.stringify(settingsToSave));
          localStorage.setItem('autoquiz_university_profile', JSON.stringify(settingsToSave));
        } catch {
          // Ignore storage errors
        }
      };
      reader.readAsDataURL(file);
    },
    onLogoUpload(event) {
      const file = event?.target?.files?.[0];
      this.processLogoFile(file);
    },
    onLogoDrop(event) {
      this.logoDragOver = false;
      const file = event?.dataTransfer?.files?.[0];
      this.processLogoFile(file);
    },
    removeLogo() {
      this.universitySettings.logoUrl = '';
      this.universitySettings.logoName = '';
      this.universitySettings.logoSize = '';
      this.logoUploadError = '';
      if (this.$refs.logoFileInput) {
        this.$refs.logoFileInput.value = '';
      }
      setUniversityBranding({ logoUrl: '' });
      try {
        const settingsToSave = { ...this.universitySettings, savedMessage: undefined };
        localStorage.setItem('autoquiz_university_settings', JSON.stringify(settingsToSave));
        localStorage.setItem('autoquiz_university_profile', JSON.stringify(settingsToSave));
      } catch {
        // Ignore storage errors
      }
    },
    triggerAdminAvatarPicker() {
      this.$refs.adminAvatarInput?.click();
    },
    processAdminAvatarFile(file) {
      if (!file) return;
      this.avatarUploadError = '';
      if (!file.type || !file.type.startsWith('image/')) {
        this.avatarUploadError = 'Please select a valid image file (PNG, JPG, WebP, or SVG).';
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.avatarUploadError = 'Profile picture must be 2 MB or smaller.';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        this.adminProfile.avatarUrl = String(reader.result || '');
        this.adminProfile.avatarName = file.name;
        this.adminProfile.avatarSize = file.size >= 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`;
        try {
          const toSave = { ...this.adminProfile, savedMessage: undefined };
          localStorage.setItem('autoquiz_admin_profile', JSON.stringify(toSave));
        } catch {
          // Ignore storage errors
        }
      };
      reader.readAsDataURL(file);
    },
    onAdminAvatarUpload(event) {
      const file = event?.target?.files?.[0];
      this.processAdminAvatarFile(file);
    },
    onAdminAvatarDrop(event) {
      this.avatarDragOver = false;
      const file = event?.dataTransfer?.files?.[0];
      this.processAdminAvatarFile(file);
    },
    removeAdminAvatar() {
      this.adminProfile.avatarUrl = '';
      this.adminProfile.avatarName = '';
      this.adminProfile.avatarSize = '';
      this.avatarUploadError = '';
      if (this.$refs.adminAvatarInput) {
        this.$refs.adminAvatarInput.value = '';
      }
      try {
        const toSave = { ...this.adminProfile, savedMessage: undefined };
        localStorage.setItem('autoquiz_admin_profile', JSON.stringify(toSave));
      } catch {
        // Ignore storage errors
      }
    },
    saveAdminProfile() {
      try {
        const toSave = { ...this.adminProfile, savedMessage: undefined };
        localStorage.setItem('autoquiz_admin_profile', JSON.stringify(toSave));
      } catch {
        // Ignore storage errors
      }
      this.adminProfile.savedMessage = 'Administrator profile saved.';
      setTimeout(() => {
        this.adminProfile.savedMessage = '';
      }, 3000);
    },
    saveUniversityProfile() {
      setUniversityBranding({
        logoUrl: this.universitySettings.logoUrl,
        name: this.universitySettings.name,
        domain: this.universitySettings.domain
      });
      try {
        const settingsToSave = {
          ...this.universitySettings,
          savedMessage: undefined
        };
        localStorage.setItem('autoquiz_university_settings', JSON.stringify(settingsToSave));
        localStorage.setItem('autoquiz_university_profile', JSON.stringify(settingsToSave));
      } catch {
        // Ignore storage errors
      }
      this.universitySettings.savedMessage = 'University profile saved.';
      setTimeout(() => {
        this.universitySettings.savedMessage = '';
      }, 3000);
    },
    saveUniversitySettings() {
      this.subscriptionPlan.dailyCourseLimit = Number(this.universitySettings.defaultDailyQuota) || 3;
      this.universitySettings.savedMessage = 'Preferences saved.';
      setTimeout(() => {
        this.universitySettings.savedMessage = '';
      }, 3000);
    },
    exportAcademicReportPdf() {
      window.print();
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
    resetInviteForm() {
      this.generatedInviteCode = null;
      this.inviteEmailSent = false;
      this.inviteEmailError = '';
      this.inviteEmail = '';
      this.inviteFullName = '';
      this.inviteFacultyId = '';
      this.inviteCourses = [];
    },
    async generateInviteCode() {
      if (!this.inviteEmail || !this.inviteFullName || !this.inviteDepartment) {
        alert('Please fill in all required fields: Full Name, Email, and Department.');
        return;
      }
      this.generatingInvite = true;
      this.generatedInviteCode = null;
      this.inviteEmailSent = false;
      this.inviteEmailError = '';
      try {
        const trimmedEmail = this.inviteEmail.trim();
        const trimmedName = this.inviteFullName.trim();
        const response = await apiFetch('/auth/invite-teacher', {
          method: 'POST',
          body: JSON.stringify({
            email: trimmedEmail,
            fullName: trimmedName,
            department: this.inviteDepartment,
            role: this.inviteDesignation,
            expiryHours: this.inviteExpiry,
            assignedCourses: this.inviteCourses
          })
        });

        if (response.success && response.code) {
          this.generatedInviteCode = response.code;
          this.inviteEmailSent = Boolean(response.emailSent);
          this.inviteEmailError = response.emailError || '';
          this.inviteExpiryHours = this.inviteExpiry;

          const deptCode = this.inviteDepartment.substring(0, 2).toUpperCase();
          const nextNum = this.facultyDirectory.filter(f => f.department === this.inviteDepartment).length + 1;
          this.inviteFacultyId = response.facultyId || `TCH-${deptCode}-${String(nextNum).padStart(3, '0')}`;

          const existingIdx = this.facultyDirectory.findIndex(
            f => (f.email || '').toLowerCase() === trimmedEmail.toLowerCase()
          );
          const invitedMember = {
            full_name: trimmedName,
            email: trimmedEmail,
            department: this.inviteDepartment,
            role: this.inviteDesignation,
            status: 'Invited',
            courses: [...this.inviteCourses],
            totalStudents: 0,
            assessmentsCreated: 0,
            aiGenerationsUsed: 0,
            facultyId: this.inviteFacultyId,
            inviteCode: response.code
          };
          if (existingIdx >= 0) {
            this.facultyDirectory.splice(existingIdx, 1, {
              ...this.facultyDirectory[existingIdx],
              ...invitedMember
            });
          } else {
            this.facultyDirectory.unshift(invitedMember);
          }

          this.generatingInvite = false;
          alert(response.message || `Invitation code generated successfully! Share ${response.code} with ${trimmedEmail}.`);
        }
      } catch (err) {
        alert(err.message || 'Failed to generate invitation code.');
      } finally {
        this.generatingInvite = false;
      }
    },
    async copyInviteCode() {
      if (this.generatedInviteCode) {
        await navigator.clipboard.writeText(this.generatedInviteCode);
        alert('Invitation code copied to clipboard!');
      }
    },
    async revokeInviteCode() {
      if (!this.generatedInviteCode) return;
      const codeToRevoke = this.generatedInviteCode;
      try {
        await apiFetch('/auth/revoke-invite', {
          method: 'POST',
          body: JSON.stringify({ code: codeToRevoke })
        });
        this.facultyDirectory = this.facultyDirectory.filter(
          f => !(f.inviteCode === codeToRevoke && f.status === 'Invited')
        );
        alert('Invitation code revoked successfully.');
        this.generatedInviteCode = null;
      } catch (err) {
        alert(err.message || 'Failed to revoke invitation code.');
      }
    }
  },
  watch: {
    // Clear selected courses when department changes in invite faculty form
    inviteDepartment(newDept, oldDept) {
      if (newDept !== oldDept) {
        this.inviteCourses = [];
      }
    }
  },
  async mounted() {
    document.addEventListener('click', this.closeAllActionMenus);
    window.addEventListener('scroll', this.closeAllActionMenus, true);
    try {
      const savedProfile = localStorage.getItem('autoquiz_university_profile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        if (parsed && typeof parsed === 'object') {
          this.universitySettings = { ...this.universitySettings, ...parsed, savedMessage: '' };
          setUniversityBranding({
            logoUrl: this.universitySettings.logoUrl,
            name: this.universitySettings.name,
            domain: this.universitySettings.domain
          });
        }
      }
    } catch {
      // Ignore storage errors
    }
    try {
      const savedAdminProfile = localStorage.getItem('autoquiz_admin_profile');
      if (savedAdminProfile) {
        const parsedAdmin = JSON.parse(savedAdminProfile);
        if (parsedAdmin && typeof parsedAdmin === 'object') {
          this.adminProfile = { ...this.adminProfile, ...parsedAdmin, savedMessage: '' };
        }
      }
    } catch {
      // Ignore storage errors
    }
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
      const res = await apiFetch('/admin/overview', { optionalAuth: true });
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
  },
  beforeUnmount() {
    document.removeEventListener('click', this.closeAllActionMenus);
    window.removeEventListener('scroll', this.closeAllActionMenus, true);
  }
}
</script>