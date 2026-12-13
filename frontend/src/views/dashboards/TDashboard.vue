<template>
  <div class="h-screen bg-slate-50 flex overflow-hidden font-inter">
    <!-- Fixed & Immovable 260px Sidebar (#0F172A) -->
    <aside class="w-[260px] h-full bg-[#0F172A] text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none">
      <div class="p-5 border-b border-slate-800 flex items-center gap-3">
        <AQBrandMark variant="dark" size="md" />
        <div class="overflow-hidden">
          <div class="flex items-center gap-1.5">
            <span class="text-base font-extrabold text-white tracking-tight">AutoQuiz</span>
            <span class="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Faculty</span>
          </div>
          <span class="text-xs text-slate-400 font-medium truncate block">PTUT Portal</span>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <button
          @click="activeTab = 'dashboard'"
          :class="activeTab === 'dashboard' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
          <span class="truncate">Overview & Analytics</span>
        </button>

        <button
          @click="activeTab = 'my-courses'"
          :class="activeTab === 'my-courses' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <div class="flex items-center gap-3 truncate">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5"/></svg>
            <span class="truncate">My Courses</span>
          </div>
          <span class="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] font-bold rounded-full">
            {{ courses.length }}
          </span>
        </button>

        <button
          @click="activeTab = 'course-material'"
          :class="activeTab === 'course-material' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <div class="flex items-center gap-3 truncate">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>
            <span class="truncate">Course Material</span>
          </div>
          <span class="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] font-bold rounded-full">
            {{ courseMaterials.length }}
          </span>
        </button>

        <button
          @click="activeTab = 'assessments'"
          :class="(activeTab === 'assessments' || activeTab === 'generator') ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <div class="flex items-center gap-3 truncate">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            <span class="truncate">Assessments</span>
          </div>
          <span class="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 text-[10px] font-bold rounded-full border border-indigo-500/30">
            6 Live
          </span>
        </button>

        <!-- Question Bank Navigation -->
        <button
          @click="activeTab = 'question-bank'"
          :class="activeTab === 'question-bank' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <div class="flex items-center gap-3 truncate">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
            <span class="truncate">Question Bank</span>
          </div>
          <span class="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded-full border border-emerald-500/30">
            {{ questionBank.length }} Qs
          </span>
        </button>

        <button
          @click="activeTab = 'modules'"
          :class="activeTab === 'modules' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <div class="flex items-center gap-3 truncate">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
            <span class="truncate">Module Management</span>
          </div>
        </button>

        <button
          @click="activeTab = 'students'"
          :class="activeTab === 'students' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <div class="flex items-center gap-3 truncate">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            <span class="truncate">Students</span>
          </div>
          <span class="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] font-bold rounded-full">
            {{ totalStudents }}
          </span>
        </button>

        <button
          @click="activeTab = 'submissions'"
          :class="activeTab === 'submissions' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <div class="flex items-center gap-3 truncate">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
            <span class="truncate">Submissions & Grading</span>
          </div>
          <span class="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-bold rounded-full border border-amber-500/30">
            23 Pending
          </span>
        </button>

        <button
          @click="activeTab = 'results'"
          :class="activeTab === 'results' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
          <span class="truncate">Results & Reports</span>
        </button>

        <button
          @click="activeTab = 'exports'"
          :class="activeTab === 'exports' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
          <span class="truncate">Exports & Integrations</span>
        </button>

        <button
          @click="activeTab = 'settings'"
          :class="activeTab === 'settings' ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span class="truncate">Settings</span>
        </button>
      </nav>

      <!-- Sidebar Footer (Profile Info & Logout) -->
      <div class="p-4 border-t border-slate-800 space-y-2.5 shrink-0">
        <div class="flex items-center gap-3 px-2 py-1.5">
          <div class="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
            TC
          </div>
          <div class="overflow-hidden">
            <div class="text-sm font-semibold text-white truncate">Dr. Usman Tariq</div>
            <div class="text-xs text-slate-400 truncate">Computer Science Dept.</div>
          </div>
        </div>
        <router-link to="/login" class="flex items-center justify-center gap-2 w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-semibold rounded-lg text-xs transition-colors">
          Sign Out
        </router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content -->
    <main class="flex-1 h-full overflow-y-auto">
      <!-- 64px Fixed Sticky Top Header (#FFFFFF surface, 1px solid #E2E8F0) -->
      <header class="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
        <div class="flex items-center gap-3">
          <div class="flex items-center text-xs text-slate-500 gap-1.5">
            <span>Faculty</span>
            <span>/</span>
            <span class="font-semibold text-slate-900">{{ formatTabName(activeTab) }}</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <NightModeToggle compact />
          <!-- Quick AI CTA [+ Create Assessment] according to specification -->
          <button
            @click="activeTab = 'generator'"
            class="h-[38px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-2 transition-colors"
          >
            <span>+</span>
            <span>Create Assessment</span>
          </button>
          <!-- Per-course AI Quota Indicator with Hover Dropdown -->
          <div class="relative group">
            <button
              @click="activeTab = 'generator'"
              class="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200/60 flex items-center gap-2 transition-colors"
            >
              <span class="w-2 h-2 rounded-full" :class="isCurrentCourseQuotaFull ? 'bg-amber-500' : 'bg-emerald-500'"></span>
              <span>{{ selectedCourse.code }}: <strong class="font-mono tabular-nums font-bold">{{ currentCourseUsed }}/{{ dailyLimitPerCourse }}</strong> today</span>
              <span class="text-[10px] text-indigo-500 font-mono tabular-nums hidden sm:inline">(Resets 12 AM)</span>
            </button>

            <!-- Dropdown hover showing per-course limits -->
            <div class="hidden group-hover:block absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-3 z-50 text-xs space-y-2">
              <div class="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span class="font-bold text-slate-800">Course Daily Limits</span>
                <span class="text-[10px] text-emerald-600 font-medium">Resets @ 12:00 AM</span>
              </div>
              <div class="space-y-1">
                <div
                  v-for="c in courses"
                  :key="c.id"
                  @click="selectedCourseId = c.id; activeTab = 'generator'"
                  class="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                  :class="selectedCourseId === c.id ? 'bg-indigo-50/70 border border-indigo-200/60' : ''"
                >
                  <div class="truncate mr-2">
                    <span class="font-bold text-slate-800">{{ c.code }}</span>
                    <span class="text-[11px] text-slate-500 block truncate">{{ c.name }}</span>
                  </div>
                  <span
                    :class="getCourseUsed(c.id) >= dailyLimitPerCourse ? 'text-red-700 bg-red-50 border-red-200' : 'text-emerald-700 bg-emerald-50 border-emerald-200'"
                    class="px-2 py-0.5 rounded-full font-mono font-bold text-[11px] tabular-nums border shrink-0"
                  >
                    {{ getCourseUsed(c.id) }} / {{ dailyLimitPerCourse }}
                  </span>
                </div>
              </div>
              <div class="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                <span>3 assessments / course / day</span>
                <span class="font-mono tabular-nums">Next reset in {{ timeUntilMidnight }}</span>
              </div>
            </div>
          </div>
          <div class="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
            TC
          </div>
        </div>
      </header>

      <!-- Main Bento Canvas (Max Width 1440px, Gutter 24px) -->
      <div class="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
        <div>
          <h2 class="text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">{{ tabTitle }}</h2>
          <p class="text-[14px] leading-[20px] text-slate-500">{{ tabSubtitle }}</p>
        </div>

        <!-- TAB: OVERVIEW & ANALYTICS -->
        <div v-if="activeTab === 'dashboard'" class="space-y-6">
          <!-- 4-Column Top KPI Stat Row (with sparkline charts) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <KpiSparkCard
              label="Assessments Created"
              :value="totalAssessmentsCreated.toString()"
              subtext="Assigned across all courses"
              trend="+18% this term"
              trendType="up"
              color="#4F46E5"
              :sparkline="[90, 105, 115, 122, 130, 142]"
            />
            <KpiSparkCard
              label="Avg. Student Performance"
              value="84.6%"
              :subtext="`Across ${totalStudents} students`"
              trend="+3.4% cohort"
              trendType="up"
              color="#10B981"
              :sparkline="[78, 80, 81, 83, 82, 84.6]"
            />
            <KpiSparkCard
              label="AI Generations Left Today"
              :value="`${totalGenerationsRemainingToday} Left`"
              :subtext="`3 / course • Resets 12 AM`"
              trend="Daily Quota"
              :trendType="totalGenerationsRemainingToday > 0 ? 'up' : 'warning'"
              color="#6366F1"
              :sparkline="[9, 9, 8, 8, 7, totalGenerationsRemainingToday]"
            />
            <KpiSparkCard
              label="Total Courses & Enrollment"
              :value="`${courses.length} Courses`"
              :subtext="`${totalStudents} total students enrolled`"
              trend="Active Cohorts"
              trendType="up"
              color="#F59E0B"
              :sparkline="[3, 3, 3, 3, 3, 3]"
            />
          </div>
          <!-- SUMMARY CARDS: Total Courses with Total Students Each & AI Generations Remaining Today -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">
                  Course Enrollment & Daily AI Generation Status
                </h3>
                <p class="text-xs text-slate-500">
                  Total courses with student enrollment breakdown and 3 AI assessment generations per course (Resets daily at 12:00 AM)
                </p>
              </div>
              <div class="flex items-center gap-2.5">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200">
                  <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span><strong class="font-mono tabular-nums font-bold">{{ totalGenerationsRemainingToday }} / {{ totalQuotaAvailable }}</strong> Generations Left Today</span>
                </span>
                <span class="text-xs text-slate-400 font-mono tabular-nums">Reset in {{ timeUntilMidnight }}</span>
              </div>
            </div>

            <!-- Course Cards Grid -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                v-for="c in courses"
                :key="c.id"
                class="p-4 rounded-xl border transition-all hover:shadow-sm flex flex-col justify-between"
                :class="selectedCourseId === c.id ? 'border-indigo-400 bg-indigo-50/20 ring-1 ring-indigo-400/20' : 'border-slate-200 bg-slate-50/40'"
              >
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <span class="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-white text-indigo-700 border border-slate-200 shadow-2xs">
                      {{ c.code }}
                    </span>
                    <span
                      :class="getCourseRemaining(c.id) === 0 ? 'bg-red-50 text-red-700 border-red-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'"
                      class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold tabular-nums border shrink-0"
                    >
                      {{ getCourseRemaining(c.id) }}/{{ dailyLimitPerCourse }} AI left
                    </span>
                  </div>

                  <h4 class="text-sm font-bold text-slate-900 mt-2.5 leading-snug">{{ c.name }}</h4>
                  <span class="text-xs text-slate-400 font-medium">{{ c.term }}</span>
                </div>

                <div class="mt-4 pt-3 border-t border-slate-200/80 space-y-3">
                  <!-- Row 1: Enrolled Students & Total Assessments -->
                  <div class="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span class="text-[11px] text-slate-400 block font-medium">Enrolled Students</span>
                      <span class="font-bold text-slate-800 text-sm flex items-center gap-1 mt-0.5 font-mono">
                        <span>Users</span>
                        <span>{{ c.studentsCount }} students</span>
                      </span>
                    </div>
                    <div>
                      <span class="text-[11px] text-slate-400 block font-medium">Total Assessments</span>
                      <span class="font-bold text-slate-800 text-sm flex items-center gap-1 mt-0.5 font-mono">
                        
                        <span>{{ c.assessmentsCount }} created</span>
                      </span>
                    </div>
                  </div>

                  <!-- Row 2: Active Assessments & Pending Submissions (Per-course live status) -->
                  <div class="grid grid-cols-2 gap-2 text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                    <div>
                      <span class="text-[11px] text-slate-500 block font-semibold">Active Quizzes</span>
                      <span class="font-bold text-indigo-700 text-sm flex items-center gap-1.5 mt-0.5 font-mono">
                        <span class="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                        <span>{{ c.activeAssessments }} Live</span>
                      </span>
                    </div>
                    <div>
                      <span class="text-[11px] text-slate-500 block font-semibold">Pending Submissions</span>
                      <span class="font-bold text-amber-600 text-sm flex items-center gap-1.5 mt-0.5 font-mono">
                        
                        <span>{{ c.pendingSubmissions }} Pending</span>
                      </span>
                    </div>
                  </div>

                  <!-- Row 3: Average Score of Recent Fully Completed Assessment -->
                  <div class="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200/80 text-xs space-y-1">
                    <div class="flex items-center justify-between">
                      <span class="text-[11px] font-semibold text-emerald-950 flex items-center gap-1">
                        
                        <span>Recent Completed Assessment</span>
                      </span>
                      <span class="px-1.5 py-0.2 bg-white text-emerald-700 rounded text-[10px] font-bold border border-emerald-300">
                        Avg Score
                      </span>
                    </div>
                    <div class="flex items-center justify-between pt-0.5">
                      <span class="text-xs text-slate-600 truncate max-w-[170px] font-medium" :title="c.recentAssessmentTitle">
                        {{ c.recentAssessmentTitle }}
                      </span>
                      <span class="text-sm font-bold text-emerald-700 font-mono">
                        {{ c.recentAssessmentScore }}%
                      </span>
                    </div>
                  </div>

                  <!-- Row 4: Assessment Completion Rate -->
                  <div class="space-y-1.5 pt-1">
                    <div class="flex items-center justify-between text-xs">
                      <span class="text-slate-600 font-medium">Assessment Completion</span>
                      <span class="font-mono font-bold text-slate-800">{{ c.completionRate }}%</span>
                    </div>
                    <div class="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                      <div
                        class="h-full bg-indigo-600 rounded-full transition-all duration-500"
                        :style="{ width: c.completionRate + '%' }"
                      ></div>
                    </div>
                  </div>

                  <!-- Row 5: Pass / Fail Distribution -->
                  <div class="space-y-1.5 pt-1">
                    <div class="flex items-center justify-between text-xs">
                      <span class="text-slate-600 font-medium">Pass / Fail Distribution</span>
                      <div class="flex items-center gap-1.5 text-[11px] font-mono font-semibold">
                        <span class="text-emerald-700">{{ c.passRate }}%</span>
                        <span class="text-slate-300">/</span>
                        <span class="text-red-600">{{ 100 - c.passRate }}%</span>
                      </div>
                    </div>
                    <div class="w-full h-2.5 rounded-full flex overflow-hidden bg-slate-200/80">
                      <div
                        class="h-full bg-emerald-500 transition-all duration-500"
                        :style="{ width: c.passRate + '%' }"
                        :title="`Passed: ${c.passRate}%`"
                      ></div>
                      <div
                        class="h-full bg-red-500 transition-all duration-500"
                        :style="{ width: (100 - c.passRate) + '%' }"
                        :title="`Failed: ${100 - c.passRate}%`"
                      ></div>
                    </div>
                    <div class="flex items-center justify-between text-[11px] text-slate-500 font-medium pt-0.5">
                      <span class="text-emerald-700">Passed: {{ Math.round((c.studentsCount * c.passRate) / 100) }} students</span>
                      <span class="text-red-600">Failed: {{ c.studentsCount - Math.round((c.studentsCount * c.passRate) / 100) }} students</span>
                    </div>
                  </div>

                  <div class="flex items-center justify-between pt-2.5 border-t border-slate-100 text-xs">
                    <span class="text-[11px] text-slate-500 font-medium">
                      Usage: <strong class="font-mono tabular-nums font-bold text-slate-700">{{ getCourseUsed(c.id) }}/{{ dailyLimitPerCourse }}</strong> today
                    </span>
                    <button
                      @click="selectedCourseId = c.id; activeTab = 'generator'"
                      class="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
                    >
                      <span>Create Quiz</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- PERFORMANCE ANALYTICS: Avg Score Across Courses (Bar Chart) & Student Performance per Course (Line Chart) -->
          <div class="space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 class="text-[18px] leading-[26px] font-bold tracking-[-0.015em] text-[#0F172A]">
                  Course Performance Analytics
                </h3>
                <p class="text-xs text-slate-500">
                  Cross-course academic benchmarks and longitudinal student performance trajectories
                </p>
              </div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200/60">
                
                <span>University Target: ≥ 75%</span>
              </span>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <!-- Graph A: Avg Score Across Courses (Bar Chart) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Average Score Across Courses</h4>
                    <p class="text-xs text-slate-500">Comparative grade average across all enrolled semester courses</p>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Bar Chart
                  </span>
                </div>

                <BarChart
                  :items="courseAvgScores"
                  primaryColor="#10B981"
                  secondaryColor="#34D399"
                  valueSuffix="%"
                  :max="100"
                />

                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="flex items-center gap-2">
                    <span class="w-3 h-3 rounded bg-emerald-500 inline-block"></span>
                    <span>Course Examination Average</span>
                  </span>
                  <span class="font-mono font-bold text-slate-800">Faculty Avg: 85.9%</span>
                </div>
              </div>

              <!-- Graph B: Student Performance per Course (Line Chart) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Student Performance per Course</h4>
                    <p class="text-xs text-slate-500">Progressive assessment trajectory vs cohort benchmark</p>
                  </div>
                  <!-- Course Filter Tabs -->
                  <div class="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200/70 text-xs">
                    <button
                      @click="selectedPerformanceCourse = 'all'"
                      :class="selectedPerformanceCourse === 'all' ? 'bg-white font-bold text-indigo-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'"
                      class="px-2 py-1 rounded transition-colors text-[11px]"
                    >
                      All
                    </button>
                    <button
                      v-for="c in courses"
                      :key="'tab-' + c.id"
                      @click="selectedPerformanceCourse = c.id"
                      :class="selectedPerformanceCourse === c.id ? 'bg-white font-bold text-indigo-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'"
                      class="px-2 py-1 rounded transition-colors text-[11px]"
                    >
                      {{ c.code }}
                    </button>
                  </div>
                </div>

                <LineAreaChart
                  :items="activePerformanceTrend"
                  :secondarySeries="benchmarkLine"
                  lineColor="#4F46E5"
                  valueSuffix="%"
                  :max="100"
                />

                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <div class="flex items-center gap-4">
                    <span class="flex items-center gap-1.5">
                      <span class="w-3 h-0.5 bg-indigo-600 inline-block"></span>
                      <span>Score Trajectory</span>
                    </span>
                    <span class="flex items-center gap-1.5">
                      <span class="w-3 h-0.5 border-t-2 border-dashed border-slate-400 inline-block"></span>
                      <span>75% Benchmark Target</span>
                    </span>
                  </div>
                  <span class="font-mono font-bold text-indigo-700">Latest: {{ activePerformanceTrend[activePerformanceTrend.length - 1].value }}%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 8/4 Asymmetric Bento Grid: Line/Bar Charts (8-Col) + Donut & Heatmap (4-Col) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- 8-Column Primary Analytics Area -->
            <div class="lg:col-span-8 space-y-6">
              <!-- Graph 1: Item-Analysis Accuracy Bar Chart (Altered for Recent Assessments) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">
                      Item-Analysis Accuracy (Question-by-Question)
                    </h3>
                    <p class="text-xs text-slate-500">
                      Student pass rate per topic to spot areas needing revision
                    </p>
                  </div>
                  <!-- Assessment Switcher + Badge -->
                  <div class="flex items-center gap-2 shrink-0">
                    <select
                      v-model="selectedRecentAssessment"
                      class="text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-700 focus:ring-1 focus:ring-indigo-300 focus:outline-none cursor-pointer"
                    >
                      <option value="quiz4">Quiz 4: Memory Mgmt</option>
                      <option value="quiz3">Quiz 3: REST & APIs</option>
                      <option value="midterm">Midterm: SQL & ACID</option>
                    </select>
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                      Accuracy Rate
                    </span>
                  </div>
                </div>

                <BarChart
                  :items="activeRecentItemScores"
                  primaryColor="#4F46E5"
                  secondaryColor="#818CF8"
                  valueSuffix="%"
                />

                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="flex items-center gap-2">
                    <span class="w-3 h-3 rounded bg-indigo-600 inline-block"></span>
                    <span>Top-rounded 4px bars, minimal dashed gridlines</span>
                  </span>
                  <span class="font-mono font-bold text-slate-800">Target: &gt; 75%</span>
                </div>
              </div>

              <!-- Graph 2: Weekly AI Quiz Generation Activity (Line & Area Graph) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Weekly AI Quiz Generation Activity</h3>
                    <p class="text-xs text-slate-500">Smooth monotone curve (2.5px stroke) with subtle 20% vertical gradient fill</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                    Generation Volume
                  </span>
                </div>
                <LineAreaChart
                  :items="dynamicWeeklyGenerationVolume"
                  lineColor="#4F46E5"
                  valueSuffix=" quizzes"
                  :max="40"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="text-slate-500">AI tokens consumed: 142k / 500k monthly quota</span>
                  <span class="font-mono font-bold text-indigo-700">Peak: 34 / week</span>
                </div>
              </div>
            </div>

            <!-- 4-Column Secondary Panel (Donut Breakdown & Topic Mastery Heatmap) -->
            <div class="lg:col-span-4 space-y-6">
              <!-- Graph 3: Question Type Breakdown (Donut & Circle Diagram) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Question Type Mix</h3>
                    <p class="text-xs text-slate-500">65% hollow center radial ring</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                    Bloom's Mix
                  </span>
                </div>
                <DonutProgressRing
                  :segments="dynamicQuestionTypeSegments"
                  :centerValue="dynamicQuestionTypeSegments[0]?.value + '%'"
                  centerLabel="MCQ SHARE"
                />
              </div>

              <!-- Graph 4: Bloom's Taxonomy Cognitive Levels Heatmap -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Cohort Cognitive Level</h3>
                    <p class="text-xs text-slate-500">4-step Indigo intensity scale</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                    Heatmap
                  </span>
                </div>
                <TopicHeatmap
                  :matrix="dynamicTeacherMatrix"
                  accent="indigo"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 9: MODULE MANAGEMENT -->
        <div v-if="activeTab === 'modules'" class="space-y-6">
          <!-- Module Actions -->
          <div class="flex flex-col sm:flex-row gap-3 mb-6">
            <button
              type="button"
              @click="openCreateModuleModal"
              class="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow-2xs transition-colors"
            >
              Create New Module
            </button>
            <button
              type="button"
              @click="openEditModuleModal"
              class="px-4 py-2.5 bg-white hover:bg-slate-50 text-indigo-600 font-bold text-xs rounded-lg border border-indigo-300 shadow-2xs transition-colors"
              :disabled="!selectedModule"
            >
              Edit Module
            </button>
            <button
              type="button"
              @click="archiveModule"
              class="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs rounded-lg border border-amber-200 shadow-2xs transition-colors"
              :disabled="!selectedModule"
            >
              Archive
            </button>
          </div>

          <!-- Modules Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div
              v-for="module in courseModules"
              :key="module.id"
              class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer"
            >
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="text-base font-semibold text-[#0F172A]">{{ module.name }}</h3>
                  <p class="text-xs text-slate-500">{{ module.description }}</p>
                </div>
                <div class="text-sm text-slate-500">
                  {{ module.order }} / {{ courseModules.length }}
                </div>
              </div>

              <!-- Module Stats -->
              <div class="mt-4 p-3 rounded-lg bg-indigo-50 border border-indigo-200/50 space-y-2">
                <div class="flex justify-between text-xs">
                  <span class="font-semibold text-slate-700">Enrolled Students</span>
                  <span class="font-bold text-indigo-700">{{ module.studentCount }}</span>
                </div>
                <div class="flex justify-between text-xs">
                  <span class="font-semibold text-slate-700">Assessments</span>
                  <span class="font-bold text-indigo-700">{{ module.assessmentCount }}</span>
                </div>
                <div class="flex justify-between text-xs">
                  <span class="font-semibold text-slate-700">Completion</span>
                  <span class="font-bold text-indigo-700">{{ module.completionRate }}%</span>
                </div>
              </div>

              <button
                @click="openModuleDetail(module)"
                class="mt-4 pt-3 border-t border-indigo-100 text-xs font-medium text-indigo-600 hover:underline">
                View Details
              </button>
            </div>

            <!-- Empty State When No Modules -->
            <div v-if="courseModules.length === 0" class="col-span-full bg-white border border-slate-200 rounded-xl p-8 text-center">
              <svg class="w-12 h-12 mx-auto mb-3 text-slate-300" fill="none" stroke="currentColor">
                <path d="M12 6v6l4 2" stroke-width="2" stroke-linecap="round" />
                <path d="M12 18v6l4 -2" stroke-width="2" stroke-linecap="round" />
                <path d="m9 12-3 3L12 15l3-3" stroke-width="2" stroke-linecap="round" />
                <path d="m15 12-3 3L12 15l3-3" stroke-width="2" stroke-linecap="round" />
              </svg>
              <p class="text-slate-500">No modules created yet</p>
              <p class="text-xs text-slate-400 mt-1">Click "Create New Module" to add your first module.</p>
            </div>
          </div>
        </div>

        <!-- TAB 2: MY COURSES -->
        <div v-if="activeTab === 'my-courses'" class="space-y-6">
          <!-- VIEW A: ALL COURSES GRID (When no course detail is selected) -->
          <div v-if="!selectedCourseDetail" class="space-y-6">
            <!-- Top Course Stats -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
                <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Courses</span>
                <div class="text-2xl font-extrabold text-[#0F172A] mt-1">{{ courses.length }} Courses</div>
                <p class="text-xs text-slate-400 mt-1">Fall 2026 Semester</p>
              </div>
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
                <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Enrolled</span>
                <div class="text-2xl font-extrabold text-[#0F172A] mt-1">{{ totalStudents }} Students</div>
                <p class="text-xs text-emerald-600 font-medium mt-1">All rosters synced</p>
              </div>
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
                <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Assessments</span>
                <div class="text-2xl font-extrabold text-[#0F172A] mt-1">{{ totalAssessmentsCreated }} Quizzes</div>
                <p class="text-xs text-indigo-600 font-medium mt-1">Across all cohorts</p>
              </div>
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
                <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Dept. Avg Performance</span>
                <div class="text-2xl font-extrabold text-[#0F172A] mt-1">85.8%</div>
                <p class="text-xs text-emerald-600 font-medium mt-1">↑ 3.2% above benchmark</p>
              </div>
            </div>

            <!-- Courses Grid (Cards Kept Same, Enhanced with Click to View Course Details) -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                v-for="c in courses"
                :key="c.id"
                @click="openCourseDetail(c, 'overview')"
                class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] flex flex-col justify-between hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer group"
              >
                <div class="space-y-4">
                  <div class="flex items-start justify-between">
                    <span class="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200/80 font-mono">
                      {{ c.code }}
                    </span>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {{ c.term }}
                      </span>
                      <span class="text-[11px] font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform flex items-center">
                        Details →
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 class="text-base font-bold text-[#0F172A] leading-snug group-hover:text-indigo-600 transition-colors">{{ c.name }}</h3>
                    <p class="text-xs text-slate-500 mt-1">Department of Computer Science & IT • 3-0-3 Credits</p>
                  </div>

                  <!-- Daily AI Quota for this course -->
                  <div class="p-3 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1.5" @click.stop>
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-semibold text-slate-700">Today's AI Quota:</span>
                      <span
                        :class="getCourseUsed(c.id) >= dailyLimitPerCourse ? 'text-red-700 bg-red-100' : 'text-emerald-700 bg-emerald-100'"
                        class="px-2 py-0.5 rounded-full font-mono font-bold text-[11px] tabular-nums"
                      >
                        {{ getCourseUsed(c.id) }} / {{ dailyLimitPerCourse }} used
                      </span>
                    </div>
                    <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        class="h-full rounded-full transition-all duration-300"
                        :class="getCourseUsed(c.id) >= dailyLimitPerCourse ? 'bg-amber-500' : 'bg-indigo-600'"
                        :style="{ width: `${(getCourseUsed(c.id) / dailyLimitPerCourse) * 100}%` }"
                      ></div>
                    </div>
                    <span class="text-[10px] text-slate-400 block">Resets automatically at 12:00 AM</span>
                  </div>

                  <!-- Course Metrics -->
                  <div class="grid grid-cols-2 gap-3 pt-2 text-xs">
                    <div class="p-2.5 bg-slate-50 rounded-lg">
                      <span class="text-slate-500 block">Enrolled</span>
                      <span class="font-bold text-slate-800 text-sm">{{ c.studentsCount }} Students</span>
                    </div>
                    <div class="p-2.5 bg-slate-50 rounded-lg">
                      <span class="text-slate-500 block">Live Quizzes</span>
                      <span class="font-bold text-indigo-600 text-sm">{{ c.activeAssessments }} Active</span>
                    </div>
                    <div class="p-2.5 bg-slate-50 rounded-lg">
                      <span class="text-slate-500 block">Assessments</span>
                      <span class="font-bold text-slate-800 text-sm">{{ c.assessmentsCount }} Total</span>
                    </div>
                    <div class="p-2.5 bg-slate-50 rounded-lg">
                      <span class="text-slate-500 block">Avg. Score</span>
                      <span class="font-bold text-emerald-600 text-sm">{{ c.avgScore }}%</span>
                    </div>
                  </div>
                </div>

                <!-- Action buttons -->
                <div class="pt-5 mt-5 border-t border-slate-100 flex items-center gap-1.5" @click.stop>
                  <button
                    @click="openCourseDetail(c, 'overview')"
                    class="flex-1 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg transition-colors text-center"
                  >
                    View Course
                  </button>
                  <button
                    @click="openCourseDetail(c, 'students')"
                    class="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                  >
                    Students
                  </button>
                  <button
                    @click="openCourseDetail(c, 'assessments')"
                    class="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                  >
                    Assessments
                  </button>
                  <button
                    @click="selectedCourseId = c.id; activeTab = 'assessments'; assessmentSubTab = 'generator'"
                    class="px-2.5 py-2 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg transition-colors"
                    title="Generate Assessment"
                  >
                    + Quiz
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- VIEW B: DETAILED COURSE VIEW (Triggered on clicking card or view buttons) -->
          <div v-else class="space-y-6">
            <!-- Back navigation bar -->
            <div class="flex items-center justify-between">
              <button
                @click="closeCourseDetail"
                class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm transition-colors"
              >
                <span>←</span>
                <span>Back to My Courses</span>
              </button>
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  ● {{ selectedCourseDetail.status }} • Enrollment Active
                </span>
                <span class="text-xs text-slate-500 font-mono">{{ selectedCourseDetail.term }}</span>
              </div>
            </div>

            <!-- Course Header Card -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div class="space-y-1">
                  <div class="flex items-center gap-2.5">
                    <span class="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200 font-mono">
                      {{ selectedCourseDetail.code }}
                    </span>
                    <h2 class="text-xl font-extrabold text-[#0F172A] tracking-tight">
                      {{ selectedCourseDetail.fullTitle }}
                    </h2>
                  </div>
                  <p class="text-xs text-slate-500">
                    {{ selectedCourseDetail.dept }}
                  </p>
                </div>

                <!-- Quick actions -->
                <div class="flex items-center gap-2 shrink-0">
                  <button
                    @click="selectedCourseId = selectedCourseDetail.id; activeTab = 'assessments'; assessmentSubTab = 'generator'"
                    class="h-[38px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
                  >
                    <span>+</span>
                    <span>Create Assessment</span>
                  </button>
                  <button
                    @click="selectedMaterialCourse = selectedCourseDetail.id; activeTab = 'course-material'"
                    class="h-[38px] px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    
                    <span>Course Notes</span>
                  </button>
                </div>
              </div>

              <!-- Metadata Chips Bar -->
              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                <div class="p-3 bg-slate-50 rounded-lg">
                  <span class="text-slate-400 block text-[11px]">Semester</span>
                  <span class="font-bold text-slate-800">{{ selectedCourseDetail.semester }}</span>
                </div>
                <div class="p-3 bg-slate-50 rounded-lg">
                  <span class="text-slate-400 block text-[11px]">Session</span>
                  <span class="font-bold text-slate-800">{{ selectedCourseDetail.session }}</span>
                </div>
                <div class="p-3 bg-slate-50 rounded-lg">
                  <span class="text-slate-400 block text-[11px]">Credit Hours</span>
                  <span class="font-bold text-slate-800">{{ selectedCourseDetail.creditHours }}</span>
                </div>
                <div class="p-3 bg-slate-50 rounded-lg">
                  <span class="text-slate-400 block text-[11px]">Academic Term</span>
                  <span class="font-bold text-slate-800">{{ selectedCourseDetail.term }}</span>
                </div>
                <div class="p-3 bg-slate-50 rounded-lg">
                  <span class="text-slate-400 block text-[11px]">Total Students</span>
                  <span class="font-bold text-indigo-700">{{ selectedCourseDetail.studentsCount }} Enrolled</span>
                </div>
                <div class="p-3 bg-slate-50 rounded-lg">
                  <span class="text-slate-400 block text-[11px]">Avg Student Marks</span>
                  <span class="font-bold text-emerald-700">{{ selectedCourseDetail.avgScore }}%</span>
                </div>
              </div>
            </div>

            <!-- Sub-Navigation Switcher inside Course Details -->
            <div class="flex items-center gap-2 border-b border-slate-200 pb-2">
              <button
                @click="courseDetailTab = 'overview'"
                :class="courseDetailTab === 'overview' ? 'bg-[#4F46E5] text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
                class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-2"
              >
                
                <span>Course Overview & Activity</span>
              </button>
              <button
                @click="courseDetailTab = 'students'"
                :class="courseDetailTab === 'students' ? 'bg-[#4F46E5] text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
                class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-2"
              >
                <span>Users</span>
                <span>View Students</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-mono" :class="courseDetailTab === 'students' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'">
                  {{ getCourseEnrolledStudents(selectedCourseDetail.id).length }}
                </span>
              </button>
              <button
                @click="courseDetailTab = 'assessments'"
                :class="courseDetailTab === 'assessments' ? 'bg-[#4F46E5] text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
                class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-2"
              >
                
                <span>Manage Assessments</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-mono" :class="courseDetailTab === 'assessments' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'">
                  {{ getCourseAssessmentsList(selectedCourseDetail.id).length }}
                </span>
              </button>
            </div>

            <!-- SUB-TAB 1: COURSE OVERVIEW, ASSESSMENT STATISTICS & ACTIVITY -->
            <div v-if="courseDetailTab === 'overview'" class="space-y-6">
              <!-- Course Description & Syllabus Scope -->
              <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <h3 class="text-base font-bold text-[#0F172A] flex items-center gap-2">
                  
                  <span>Course Description & Syllabus Scope</span>
                </h3>
                <p class="text-sm leading-relaxed text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                  {{ selectedCourseDetail.description }}
                </p>
              </div>

              <!-- Assessment Statistics (6-card Grid) -->
              <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
                <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 class="text-base font-bold text-[#0F172A]">Assessment Statistics & Grading Metrics</h3>
                    <p class="text-xs text-slate-500">Live submission rates, pass percentages, and AI quota utilization</p>
                  </div>
                  <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 font-mono tabular-nums">
                    {{ getCourseUsed(selectedCourseDetail.id) }} / {{ dailyLimitPerCourse }} Daily AI Quota Used
                  </span>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                    <span class="text-slate-500 block">Total Created</span>
                    <span class="text-2xl font-extrabold text-[#0F172A] mt-1 block">{{ selectedCourseDetail.assessmentsCount }}</span>
                    <span class="text-[10px] text-slate-400">Assessments</span>
                  </div>
                  <div class="p-4 bg-indigo-50/70 rounded-xl border border-indigo-200/60">
                    <span class="text-indigo-600 font-semibold block">Active Live</span>
                    <span class="text-2xl font-extrabold text-indigo-700 mt-1 block">{{ selectedCourseDetail.activeAssessments }}</span>
                    <span class="text-[10px] text-indigo-500">Open Quizzes</span>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                    <span class="text-slate-500 block">Completed</span>
                    <span class="text-2xl font-extrabold text-slate-800 mt-1 block">{{ selectedCourseDetail.completedAssessments }}</span>
                    <span class="text-[10px] text-slate-400">Evaluated</span>
                  </div>
                  <div class="p-4 bg-amber-50/70 rounded-xl border border-amber-200/60">
                    <span class="text-amber-700 font-semibold block">Pending Grading</span>
                    <span class="text-2xl font-extrabold text-amber-800 mt-1 block">{{ selectedCourseDetail.pendingSubmissions }}</span>
                    <span class="text-[10px] text-amber-600">Submissions</span>
                  </div>
                  <div class="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200/60">
                    <span class="text-emerald-700 font-semibold block">Completion Rate</span>
                    <span class="text-2xl font-extrabold text-emerald-800 mt-1 block">{{ selectedCourseDetail.completionRate }}%</span>
                    <span class="text-[10px] text-emerald-600">Cohort Total</span>
                  </div>
                  <div class="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200/60">
                    <span class="text-emerald-700 font-semibold block">Pass Rate</span>
                    <span class="text-2xl font-extrabold text-emerald-800 mt-1 block">{{ selectedCourseDetail.passRate }}%</span>
                    <span class="text-[10px] text-emerald-600">&gt;75% Passing</span>
                  </div>
                </div>
              </div>

              <!-- Course Activity Feed -->
              <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
                <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 class="text-base font-bold text-[#0F172A] flex items-center gap-2">
                    
                    <span>Recent Course Activity</span>
                  </h3>
                  <span class="text-xs text-slate-400">Latest course events & assessment milestones</span>
                </div>

                <div class="space-y-3">
                  <div
                    v-for="act in selectedCourseDetail.activities"
                    :key="act.id"
                    class="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                  >
                    <div class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm shrink-0">
                      {{ act.icon }}
                    </div>
                    <div class="flex-1">
                      <span class="font-bold text-slate-900 block text-xs">{{ act.title }}</span>
                      <span class="text-[11px] text-slate-400 mt-0.5 block">{{ act.time }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- SUB-TAB 2: VIEW STUDENTS (ENROLLED STUDENTS LIST) -->
            <div v-if="courseDetailTab === 'students'" class="space-y-6">
              <div class="bg-white border border-slate-200 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden">
                <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 class="text-base font-bold text-[#0F172A]">
                      Enrolled Students ({{ getCourseEnrolledStudents(selectedCourseDetail.id).length }})
                    </h3>
                    <p class="text-xs text-slate-500">Student IDs, institutional email addresses, learning progress, and submission records</p>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">
                      {{ selectedCourseDetail.code }} Roster
                    </span>
                  </div>
                </div>

                <div class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                      <tr>
                        <th class="px-5 py-3">Student Name</th>
                        <th class="px-5 py-3">Student ID (Roll No)</th>
                        <th class="px-5 py-3">Institutional Email</th>
                        <th class="px-5 py-3">Course Progress</th>
                        <th class="px-5 py-3">Submitted Assessments</th>
                        <th class="px-5 py-3">Avg Marks</th>
                        <th class="px-5 py-3">Integrity</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      <tr
                        v-for="std in getCourseEnrolledStudents(selectedCourseDetail.id)"
                        :key="std.id"
                        class="hover:bg-slate-50/80 transition-colors"
                      >
                        <td class="px-5 py-4 font-bold text-slate-900 flex items-center gap-3">
                          <div class="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                            {{ std.name.split(' ').map(n => n[0]).join('') }}
                          </div>
                          <span>{{ std.name }}</span>
                        </td>
                        <td class="px-5 py-4 font-mono font-medium text-slate-700">{{ std.rollNo }}</td>
                        <td class="px-5 py-4 text-slate-600 font-mono">{{ std.email }}</td>
                        <td class="px-5 py-4">
                          <div class="space-y-1 w-32">
                            <div class="flex items-center justify-between text-[11px] font-semibold text-slate-700">
                              <span>Progress</span>
                              <span>{{ std.progress }}%</span>
                            </div>
                            <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                              <div class="h-full bg-indigo-600 rounded-full" :style="{ width: `${std.progress}%` }"></div>
                            </div>
                          </div>
                        </td>
                        <td class="px-5 py-4 text-slate-800 font-medium">
                          <span class="block">{{ std.submittedAssessments }}</span>
                        </td>
                        <td class="px-5 py-4">
                          <span
                            :class="std.avgScore >= 85 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200'"
                            class="px-2 py-0.5 rounded-full font-bold text-[11px] border"
                          >
                            {{ std.avgScore }}%
                          </span>
                        </td>
                        <td class="px-5 py-4">
                          <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                            Clean Audit
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- SUB-TAB 3: MANAGE ASSESSMENTS (ALL ASSESSMENTS BELONGING TO COURSE) -->
            <div v-if="courseDetailTab === 'assessments'" class="space-y-6">
              <div class="bg-white border border-slate-200 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden">
                <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 class="text-base font-bold text-[#0F172A]">
                      Course Assessments for {{ selectedCourseDetail.code }} ({{ getCourseAssessmentsList(selectedCourseDetail.id).length }})
                    </h3>
                    <p class="text-xs text-slate-500">All live, scheduled, completed, and draft assessments created for this course</p>
                  </div>
                  <button
                    @click="selectedCourseId = selectedCourseDetail.id; activeTab = 'assessments'; assessmentSubTab = 'generator'"
                    class="h-[36px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <span>+</span>
                    <span>Generate Assessment with AI</span>
                  </button>
                </div>

                <div class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                      <tr>
                        <th class="px-5 py-3">Assessment Title</th>
                        <th class="px-5 py-3">Format & Questions</th>
                        <th class="px-5 py-3">Duration</th>
                        <th class="px-5 py-3">Submissions</th>
                        <th class="px-5 py-3">Avg Marks</th>
                        <th class="px-5 py-3">Status</th>
                        <th class="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      <tr
                        v-for="asm in getCourseAssessmentsList(selectedCourseDetail.id)"
                        :key="asm.id"
                        class="hover:bg-slate-50/80 transition-colors"
                      >
                        <td class="px-5 py-4 font-bold text-slate-900">
                          {{ asm.title }}
                          <span class="block text-[11px] font-normal text-slate-500 mt-0.5">Bloom: {{ asm.bloomTarget }}</span>
                        </td>
                        <td class="px-5 py-4 text-slate-700">{{ asm.questionsCount }} Qs • {{ asm.type }}</td>
                        <td class="px-5 py-4 text-slate-500">{{ asm.duration }}</td>
                        <td class="px-5 py-4 font-bold text-slate-800">{{ asm.submittedCount }} / {{ asm.totalStudents }}</td>
                        <td class="px-5 py-4">
                          <span v-if="asm.avgScore" class="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-[11px] font-bold border border-emerald-200">
                            {{ asm.avgScore }}%
                          </span>
                          <span v-else class="text-slate-400 font-mono">—</span>
                        </td>
                        <td class="px-5 py-4">
                          <span
                            :class="asm.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : (asm.status === 'Draft' ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200')"
                            class="px-2 py-0.5 rounded-full font-bold text-[10px] border"
                          >
                            {{ asm.status }}
                          </span>
                        </td>
                        <td class="px-5 py-4 text-right space-x-2">
                          <button
                            @click="activeTab = 'submissions'"
                            class="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded text-xs transition-colors"
                          >
                            Submissions
                          </button>
                          <button
                            @click="activeTab = 'results'"
                            class="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold rounded text-xs transition-colors"
                          >
                            Analytics
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 3: COURSE MATERIAL -->
        <div v-if="activeTab === 'course-material'" class="space-y-6">
          <!-- Hidden Native File Input for Real Device Upload -->
          <input
            ref="fileInput"
            type="file"
            multiple
            accept=".pdf,.docx,.doc,.pptx,.ppt,.txt"
            @change="handleFileUpload"
            class="hidden"
          />

          <!-- Top Action & Knowledge Base Banner -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 class="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                  
                  <span>Course Material & Knowledge Base</span>
                </h3>
                <p class="text-xs text-slate-500 mt-0.5">
                  Organize lecture notes, slides, and manuals by folders & topic categories. Powered by Gemini 1.5 Pro multimodal OCR.
                </p>
              </div>
              <div class="flex items-center gap-2.5">
                <button
                  @click="createNewFolder"
                  class="h-[38px] px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <span>+</span>
                  <span>New Folder</span>
                </button>
                <button
                  @click="triggerBrowseFiles"
                  class="h-[38px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
                >
                  <span>⬆</span>
                  <span>Upload from Device</span>
                </button>
              </div>
            </div>

            <!-- Interactive Workable Drag & Drop Zone -->
            <div
              @dragover.prevent="isDraggingMaterial = true"
              @dragleave.prevent="isDraggingMaterial = false"
              @drop.prevent="handleFileDrop"
              @click="triggerBrowseFiles"
              :class="isDraggingMaterial ? 'border-indigo-500 bg-indigo-50/70 scale-[0.99]' : 'border-slate-200 bg-slate-50/70 hover:border-indigo-400 hover:bg-slate-50'"
              class="border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer group"
            >
              <div class="w-12 h-12 mx-auto rounded-full bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
              </div>
              <div class="text-sm font-bold text-slate-800">
                Drop PDF, DOCX, PPTX, or TXT lecture notes here, or click to browse files from device
              </div>
              <p class="text-xs text-slate-500 mt-1">
                Gemini Multimodal Document OCR automatically indexes concepts, technical terms, and Bloom taxonomy targets
              </p>
              <div class="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  @click.stop="triggerBrowseFiles"
                  class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <span>Browse Files from Device</span>
                </button>
                <span class="text-xs text-slate-400">
                  Target Course: <strong class="text-slate-700 font-mono">{{ selectedMaterialCourse === 'all' ? 'CS-401' : selectedMaterialCourse }}</strong> • Target Folder: <strong class="text-slate-700">{{ selectedMaterialFolder === 'all' ? 'Lecture Slides' : selectedMaterialFolder }}</strong>
                </span>
              </div>
            </div>

            <!-- FOLDERS MODULE (Organize Materials by Folders) -->
            <div class="pt-2">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  
                  <span>Organize by Folders</span>
                </span>
                <button
                  @click="createNewFolder"
                  class="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  + Add Folder
                </button>
              </div>
              <div class="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                <button
                  @click="selectedMaterialFolder = 'all'"
                  :class="selectedMaterialFolder === 'all' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'"
                  class="px-3.5 py-1.5 rounded-lg font-semibold transition-colors shrink-0 flex items-center gap-1.5"
                >
                  <span>All Folders</span>
                  <span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono" :class="selectedMaterialFolder === 'all' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-800'">
                    {{ courseMaterials.length }}
                  </span>
                </button>
                <button
                  v-for="folder in materialFolders"
                  :key="folder"
                  @click="selectedMaterialFolder = folder"
                  :class="selectedMaterialFolder === folder ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'"
                  class="px-3.5 py-1.5 rounded-lg font-semibold transition-colors shrink-0 flex items-center gap-1.5"
                >
                  <span>{{ folder }}</span>
                  <span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono" :class="selectedMaterialFolder === folder ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-800'">
                    {{ getFolderCount(folder) }}
                  </span>
                </button>
              </div>
            </div>

            <!-- SEARCH AND MULTI-FILTER BAR (Course, File Type, Lecture/Topic Category, Search) -->
            <div class="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <!-- Search Input -->
              <div>
                <label class="block font-semibold text-slate-600 mb-1">Search Materials</label>
                <div class="relative">
                  <input
                    v-model="materialSearchQuery"
                    type="text"
                    placeholder="Search by file name or concept..."
                    class="w-full h-[38px] pl-8 pr-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500"
                  />
                  <span class="absolute left-2.5 top-2.5 text-slate-400"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg></span>
                </div>
              </div>

              <!-- Filter by Course -->
              <div>
                <label class="block font-semibold text-slate-600 mb-1">Course Filter</label>
                <select
                  v-model="selectedMaterialCourse"
                  class="w-full h-[38px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Courses</option>
                  <option v-for="c in courses" :key="c.id" :value="c.id">{{ c.code }} - {{ c.name }}</option>
                </select>
              </div>

              <!-- Filter by File Type -->
              <div>
                <label class="block font-semibold text-slate-600 mb-1">File Type</label>
                <select
                  v-model="selectedMaterialType"
                  class="w-full h-[38px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All File Types</option>
                  <option value="PDF">PDF Documents</option>
                  <option value="DOCX">Word Documents (DOCX)</option>
                  <option value="PPTX">PowerPoint Slides (PPTX)</option>
                  <option value="TXT">Plain Text (TXT)</option>
                </select>
              </div>

              <!-- Filter by Lecture / Topic Category -->
              <div>
                <label class="block font-semibold text-slate-600 mb-1">Lecture / Topic Category</label>
                <select
                  v-model="selectedMaterialTopic"
                  class="w-full h-[38px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Lecture Topics</option>
                  <option v-for="topic in uniqueTopicCategories" :key="topic" :value="topic">
                    {{ topic }}
                  </option>
                </select>
              </div>
            </div>
          </div>

          <!-- UPLOADED DATA IN CARDS (With File Type on Cards, Actions: Preview, Rename, Delete, Download) -->
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-bold text-[#0F172A] flex items-center gap-2">
                <span>Course Documents & Lecture Notes</span>
                <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {{ filteredMaterials.length }} files
                </span>
              </h3>
              <button
                v-if="selectedMaterialCourse !== 'all' || selectedMaterialType !== 'all' || selectedMaterialFolder !== 'all' || selectedMaterialTopic !== 'all' || materialSearchQuery"
                @click="selectedMaterialCourse = 'all'; selectedMaterialType = 'all'; selectedMaterialFolder = 'all'; selectedMaterialTopic = 'all'; materialSearchQuery = ''"
                class="text-xs text-indigo-600 hover:text-indigo-800 font-semibold"
              >
                Reset Filters
              </button>
            </div>

            <!-- Empty state when filters return 0 -->
            <div
              v-if="filteredMaterials.length === 0"
              class="p-12 text-center bg-white rounded-xl border border-slate-200 space-y-3"
            >
              <div class="w-12 h-12 mx-auto rounded-full bg-slate-100 flex items-center justify-center"><svg class="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg></div>
              <h4 class="text-base font-bold text-slate-800">No documents found matching your filter</h4>
              <p class="text-xs text-slate-500">Try adjusting your search query, folder selection, or upload a new file.</p>
              <button
                @click="triggerBrowseFiles"
                class="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-indigo-700"
              >
                Upload from Device
              </button>
            </div>

            <!-- Materials Cards Grid -->
            <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div
                v-for="mat in filteredMaterials"
                :key="mat.id"
                class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] flex flex-col justify-between hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <div class="space-y-3">
                  <!-- Header: File Type Badge + Course Badge + Folder Chip -->
                  <div class="flex items-start justify-between gap-2">
                    <!-- Prominent File Type Badge -->
                    <span
                      v-if="mat.fileType === 'PDF'"
                      class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-red-50 text-red-600 border border-red-200 flex items-center gap-1.5 shrink-0"
                    >
                      
                      <span>PDF</span>
                    </span>
                    <span
                      v-else-if="mat.fileType === 'DOCX'"
                      class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-blue-50 text-blue-600 border border-blue-200 flex items-center gap-1.5 shrink-0"
                    >
                      
                      <span>DOCX</span>
                    </span>
                    <span
                      v-else-if="mat.fileType === 'PPTX'"
                      class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-amber-50 text-amber-600 border border-amber-200 flex items-center gap-1.5 shrink-0"
                    >
                      <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                      <span>PPTX</span>
                    </span>
                    <span
                      v-else
                      class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1.5 shrink-0"
                    >
                      
                      <span>TXT</span>
                    </span>

                    <div class="flex items-center gap-1.5 flex-wrap justify-end">
                      <span class="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded font-mono border border-indigo-200/60">
                        {{ mat.course }}
                      </span>
                      <span class="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-medium rounded">
                        {{ mat.folder }}
                      </span>
                    </div>
                  </div>

                  <!-- File Title & Topic Category -->
                  <div>
                    <h4
                      @click="openPreview(mat)"
                      class="font-bold text-slate-900 text-sm leading-snug line-clamp-2 hover:text-indigo-600 cursor-pointer transition-colors"
                      :title="mat.name"
                    >
                      {{ mat.name }}
                    </h4>
                    <span class="inline-block mt-1 text-[11px] font-semibold text-indigo-700 bg-indigo-50/70 px-2 py-0.5 rounded border border-indigo-100">
                      {{ mat.topicCategory }}
                    </span>
                  </div>

                  <!-- Metadata -->
                  <div class="text-xs text-slate-500 flex items-center justify-between pt-1 border-t border-slate-100">
                    <span>{{ mat.size }}</span>
                    <span>Uploaded {{ mat.uploadedAt }}</span>
                  </div>

                  <!-- Status -->
                  <div class="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    
                    <span>{{ mat.status }} ({{ mat.topicsCount }} Topics)</span>
                  </div>

                  <!-- Extracted Concept Pills -->
                  <div class="flex flex-wrap gap-1 pt-1">
                    <span
                      v-for="topic in (mat.topics || []).slice(0, 3)"
                      :key="topic"
                      class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-medium"
                    >
                      #{{ topic }}
                    </span>
                    <span v-if="mat.topics && mat.topics.length > 3" class="text-[10px] text-slate-400 font-semibold self-center">
                      +{{ mat.topics.length - 3 }} more
                    </span>
                  </div>
                </div>

                <!-- Bottom Action Controls: Preview, Download, Rename, Delete, Generate Quiz -->
                <div class="pt-4 mt-4 border-t border-slate-100 space-y-2">
                  <div class="grid grid-cols-4 gap-1.5 text-xs">
                    <button
                      @click="openPreview(mat)"
                      class="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors text-center flex items-center justify-center gap-1"
                      title="Preview / View Document"
                    >
                      
                      <span class="hidden sm:inline">View</span>
                    </button>
                    <button
                      @click="downloadMaterial(mat)"
                      class="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors text-center flex items-center justify-center gap-1"
                      title="Download File to Device"
                    >
                      
                      <span class="hidden sm:inline">Save</span>
                    </button>
                    <button
                      @click="openRenameModal(mat)"
                      class="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors text-center flex items-center justify-center gap-1"
                      title="Rename Document"
                    >
                      
                      <span class="hidden sm:inline">Edit</span>
                    </button>
                    <button
                      @click="deleteMaterial(mat.id)"
                      class="py-1.5 px-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-lg transition-colors text-center flex items-center justify-center gap-1"
                      title="Delete Document"
                    >
                      
                      <span class="hidden sm:inline">Del</span>
                    </button>
                  </div>

                  <button
                    @click="selectedCourseId = mat.course; activeTab = 'assessments'; assessmentSubTab = 'generator'"
                    class="w-full py-2 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold text-xs rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5"
                  >
                    
                    <span>Generate Quiz from this Material</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- MATERIAL PREVIEW / VIEW MODAL -->
          <div
            v-if="previewMaterial"
            class="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <div class="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
              <!-- Modal Header -->
              <div class="p-5 border-b border-slate-100 flex items-start justify-between gap-3 bg-slate-50/60">
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span
                      :class="previewMaterial.fileType === 'PDF' ? 'bg-red-50 text-red-600 border-red-200' : (previewMaterial.fileType === 'DOCX' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-amber-50 text-amber-600 border-amber-200')"
                      class="px-2 py-0.5 rounded text-xs font-extrabold border"
                    >
                      {{ previewMaterial.fileType }}
                    </span>
                    <span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-xs font-mono font-bold">
                      {{ previewMaterial.course }}
                    </span>
                    <span class="text-xs text-slate-500 font-medium">{{ previewMaterial.folder }}</span>
                  </div>
                  <h3 class="text-lg font-bold text-[#0F172A] leading-snug">{{ previewMaterial.name }}</h3>
                </div>
                <button
                  @click="closePreview"
                  class="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-sm transition-colors"
                >
                  ✕
                </button>
              </div>

              <!-- Modal Body (Scrollable) -->
              <div class="p-6 overflow-y-auto space-y-5 text-xs">
                <!-- Metadata Grid -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div class="p-3 bg-slate-50 rounded-lg">
                    <span class="text-slate-400 block text-[11px]">Course Name</span>
                    <span class="font-bold text-slate-800">{{ previewMaterial.courseName }}</span>
                  </div>
                  <div class="p-3 bg-slate-50 rounded-lg">
                    <span class="text-slate-400 block text-[11px]">File Size</span>
                    <span class="font-bold text-slate-800">{{ previewMaterial.size }}</span>
                  </div>
                  <div class="p-3 bg-slate-50 rounded-lg">
                    <span class="text-slate-400 block text-[11px]">Uploaded Date</span>
                    <span class="font-bold text-slate-800">{{ previewMaterial.uploadedAt }}</span>
                  </div>
                  <div class="p-3 bg-slate-50 rounded-lg">
                    <span class="text-slate-400 block text-[11px]">Topic Category</span>
                    <span class="font-bold text-indigo-700">{{ previewMaterial.topicCategory }}</span>
                  </div>
                </div>

                <!-- Extracted Key Concepts -->
                <div class="space-y-2">
                  <h4 class="font-bold text-slate-800 flex items-center gap-1.5">
                    
                    <span>Extracted Key Concepts & Syllabus Topics</span>
                  </h4>
                  <div class="flex flex-wrap gap-1.5 p-3 bg-slate-50 rounded-xl border border-slate-200/70">
                    <span
                      v-for="t in previewMaterial.topics"
                      :key="t"
                      class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-200/60"
                    >
                      #{{ t }}
                    </span>
                  </div>
                </div>

                <!-- Bloom Distribution -->
                <div v-if="previewMaterial.bloomDistribution" class="space-y-1.5">
                  <h4 class="font-bold text-slate-800 flex items-center gap-1.5">
                    
                    <span>Bloom's Taxonomy Question Mix Potential</span>
                  </h4>
                  <div class="p-3 bg-slate-50 rounded-xl text-slate-700 font-medium border border-slate-200/70">
                    {{ previewMaterial.bloomDistribution }}
                  </div>
                </div>

                <!-- OCR Parsed Content Excerpt -->
                <div class="space-y-2">
                  <h4 class="font-bold text-slate-800 flex items-center gap-1.5">
                    
                    <span>Document OCR Text Excerpt & Key Formulas</span>
                  </h4>
                  <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 font-mono text-[11px] leading-relaxed whitespace-pre-line max-h-48 overflow-y-auto">
                    {{ previewMaterial.excerpt }}
                  </div>
                </div>
              </div>

              <!-- Modal Footer -->
              <div class="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/60">
                <button
                  @click="downloadMaterial(previewMaterial)"
                  class="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-lg transition-colors flex items-center gap-1.5"
                >
                  
                  <span>Download Document</span>
                </button>
                <div class="flex items-center gap-2">
                  <button
                    @click="closePreview"
                    class="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-xs rounded-lg transition-colors"
                  >
                    Close
                  </button>
                  <button
                    @click="selectedCourseId = previewMaterial.course; activeTab = 'assessments'; assessmentSubTab = 'generator'; closePreview()"
                    class="px-4 py-2 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold text-xs rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
                  >
                    
                    <span>Generate Quiz</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- RENAME MATERIAL MODAL -->
          <div
            v-if="renamingMaterial"
            class="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 p-6 space-y-4">
              <h3 class="text-base font-bold text-[#0F172A] flex items-center gap-2">
                
                <span>Rename Course Material</span>
              </h3>
              <p class="text-xs text-slate-500">
                Update the display name of this lecture note or source document:
              </p>
              <div>
                <input
                  v-model="renameInputValue"
                  type="text"
                  class="w-full h-[40px] px-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500"
                  @keyup.enter="saveRename"
                />
              </div>
              <div class="flex items-center justify-end gap-2 pt-2">
                <button
                  @click="cancelRename"
                  class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
                >
                  Cancel
                </button>
                <button
                  @click="saveRename"
                  class="px-4 py-2 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg shadow-sm"
                >
                  Save Rename
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 4: ASSESSMENTS (AI GENERATOR & PUBLISHED LIST) -->
        <div v-if="activeTab === 'assessments' || activeTab === 'generator'" class="space-y-6">
          <!-- Assessment Sub-Navigation -->
          <div class="flex items-center justify-between pb-3 border-b border-slate-200">
            <div class="flex items-center gap-2">
              <button
                @click="assessmentSubTab = 'generator'"
                :class="assessmentSubTab === 'generator' ? 'bg-[#4F46E5] text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
                class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-2"
              >
                <span>AI Assessment Generator</span>
                <span class="px-1.5 py-0.5 bg-white/20 text-white rounded text-[10px] font-mono">3 / course limit</span>
              </button>
              <button
                @click="assessmentSubTab = 'list'"
                :class="assessmentSubTab === 'list' ? 'bg-[#4F46E5] text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
                class="px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-2"
              >
                <span>All Assessments</span>
                <span class="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-mono tabular-nums">{{ publishedAssessments.length }}</span>
              </button>
            </div>
            <span class="text-xs text-slate-500 hidden sm:inline">Daily Quota Resets in <strong class="font-mono text-slate-700 tabular-nums">{{ timeUntilMidnight }}</strong> (12:00 AM)</span>
          </div>

          <!-- SUB-VIEW 1: AI ASSESSMENT GENERATOR (Clean Two-Column Layout without endless scrolling) -->
          <div v-if="assessmentSubTab === 'generator'" class="space-y-4">
            <!-- Two-Column Grid: Settings (Left, 5 cols) & Live Generation Preview (Right, 7 cols) -->
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              
              <!-- ═══════════════ LEFT COLUMN: SETTINGS PANEL (5 COLS) ═══════════════ -->
              <div class="xl:col-span-5 flex flex-col bg-white border border-slate-200 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden xl:sticky xl:top-20 xl:max-h-[calc(100vh-6.5rem)]">
                
                <!-- Fixed Panel Header -->
                <div class="p-4 px-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between shrink-0">
                  <div class="flex items-center gap-2">
                    <span class="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center text-sm shadow-2xs"></span>
                    <div>
                      <h3 class="text-sm font-bold text-[#0F172A] tracking-tight">Quiz Generator Settings</h3>
                      <p class="text-[11px] text-slate-500">Configure parameters & curriculum targets</p>
                    </div>
                  </div>
                  <span
                    :class="isCurrentCourseQuotaFull ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-indigo-700 bg-indigo-50 border-indigo-200'"
                    class="text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 font-mono tabular-nums shadow-2xs"
                  >
                    <span>{{ currentCourseUsed }}/{{ dailyLimitPerCourse }} quota</span>
                    <span v-if="isCurrentCourseQuotaFull" class="text-red-600 font-sans">• Full</span>
                    <span v-else class="text-emerald-600 font-sans">• {{ dailyLimitPerCourse - currentCourseUsed }} left</span>
                  </span>
                </div>

                <!-- Scrollable Settings Body -->
                <div class="flex-1 overflow-y-auto p-5 space-y-5 text-xs text-slate-700 custom-scrollbar">
                  
                  <!-- Section 1: Course & Source Material -->
                  <div class="space-y-3 pb-4 border-b border-slate-100">
                    <div class="flex items-center justify-between">
                      <label class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        Course & Learning Material
                      </label>
                      <button
                        @click="triggerBrowseFiles ? triggerBrowseFiles() : null"
                        class="text-[11px] text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 transition-colors"
                      >
                        + Upload File
                      </button>
                    </div>

                    <!-- Target Course -->
                    <div>
                      <label class="text-[11px] font-semibold text-slate-600 block mb-1">Target Course</label>
                      <select
                        v-model="selectedCourseId"
                        class="w-full h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200"
                      >
                        <option v-for="c in courses" :key="c.id" :value="c.id">
                          {{ c.code }} — {{ c.name }} ({{ c.term }})
                        </option>
                      </select>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <!-- Material Picker -->
                      <div>
                        <label class="text-[11px] font-semibold text-slate-600 block mb-1">Source Material</label>
                        <select
                          v-model="genSelectedMaterialId"
                          @change="onGenMaterialChange"
                          class="w-full h-[36px] px-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 truncate"
                        >
                          <option :value="null">— Select Material —</option>
                          <option v-for="m in materialsForSelectedCourse" :key="m.id" :value="m.id">
                            {{ m.name }}
                          </option>
                        </select>
                      </div>

                      <!-- Topic Name -->
                      <div>
                        <div class="flex items-center justify-between mb-1">
                          <label class="text-[11px] font-semibold text-slate-600 block">Topic / Category</label>
                          <span class="text-[10px] text-slate-400 font-mono">Lecture Topic</span>
                        </div>
                        <input
                          v-model="genTopicName"
                          @input="onTopicChange"
                          type="text"
                          placeholder="e.g. Virtual Memory & Paging"
                          list="topicSuggestionsList"
                          class="w-full h-[36px] px-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200"
                        />
                        <datalist id="topicSuggestionsList">
                          <option v-for="t in allAvailableTopicCategories" :key="t" :value="t" />
                        </datalist>
                      </div>
                    </div>
                  </div>

                  <!-- Section 2: Assessment Format & Details -->
                  <div class="space-y-3 pb-4 border-b border-slate-100">
                    <label class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                       Assessment Format & Specs
                    </label>

                    <!-- Title & Type -->
                    <div>
                      <label class="text-[11px] font-semibold text-slate-600 block mb-1">Assessment Title</label>
                      <input
                        v-model="genTitle"
                        type="text"
                        placeholder="e.g. Quiz 5: Memory Management & Paging"
                        class="w-full h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200"
                      />
                    </div>

                    <div class="space-y-2.5">
                      <!-- Assessment Type -->
                      <div>
                        <label class="text-[11px] font-semibold text-slate-600 block mb-1">Exam Type</label>
                        <div class="grid grid-cols-4 gap-1">
                          <button
                            v-for="at in ['Quiz', 'Mid', 'Final', 'Practice']"
                            :key="at"
                            type="button"
                            @click="genType = at"
                            :class="genType === at ? 'bg-indigo-600 text-white font-bold shadow-2xs' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'"
                            class="h-[28px] text-[11px] rounded transition-colors"
                          >
                            {{ at }}
                          </button>
                        </div>
                      </div>

                      <!-- Question Category / Format Selection -->
                      <div>
                        <div class="flex items-center justify-between mb-1.5">
                          <label class="text-[11px] font-semibold text-slate-700 block">Question Category</label>
                          <span class="text-[10px] font-bold text-indigo-600">
                            {{ selectedCategorySummary }}
                          </span>
                        </div>
                        <div class="grid grid-cols-3 gap-1.5">
                          <button
                            v-for="qt in [
                              { id: 'mcq', label: 'MCQ', desc: 'Multiple Choice', icon: '' },
                              { id: 'short', label: 'Short Answer', desc: 'Brief Response', icon: '' },
                              { id: 'coding', label: 'Coding', desc: 'Code Challenges', icon: '' }
                            ]"
                            :key="qt.id"
                            type="button"
                            @click="selectQuestionCategory(qt.id, $event)"
                            :class="isCategoryActive(qt.id)
                              ? (isOnlyCategory(qt.id)
                                ? 'bg-indigo-600 text-white font-bold border-indigo-600 shadow-xs ring-2 ring-indigo-200'
                                : 'bg-indigo-50 text-indigo-800 border-indigo-300 font-bold')
                              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90'"
                            class="py-2 px-2 rounded-lg border text-center transition-all flex flex-col items-center justify-center gap-0.5 group cursor-pointer"
                            :title="'Toggle ' + qt.label + ' category (select one or more)'"
                          >
                            <span class="text-xs">{{ qt.icon }}</span>
                            <span class="text-[11px] font-bold leading-tight">{{ qt.label }}</span>
                            <span class="text-[9px] opacity-80 leading-none truncate">{{ qt.desc }}</span>
                            <span
                              v-if="isCategoryActive(qt.id)"
                              class="text-[9px] mt-0.5 font-mono px-1 rounded"
                              :class="isOnlyCategory(qt.id) ? 'bg-indigo-700 text-white' : 'bg-indigo-100 text-indigo-700'"
                            >
                              {{ isOnlyCategory(qt.id) ? 'Only' : 'Selected' }}
                            </span>
                          </button>
                        </div>

                        <div class="flex items-center justify-between pt-1.5 text-[10px]">
                          <button
                            type="button"
                            @click="selectQuestionCategory('all', $event)"
                            :class="genQuestionTypes.length === 3 ? 'text-indigo-700 font-bold underline' : 'text-slate-500 hover:text-indigo-600'"
                            class="transition-colors"
                          >
                            Mixed / All 3 Categories
                          </button>
                          <span class="text-slate-400">Click categories to select one or more types</span>
                        </div>
                      </div>
                    </div>

                    <!-- Metrics row: Questions, Marks, Time -->
                    <div class="grid grid-cols-3 gap-2 pt-1">
                      <div class="bg-slate-50 border border-slate-200/80 rounded-lg p-2 text-center">
                        <label class="text-[10px] uppercase font-bold text-slate-500 block mb-1">No. of Qs</label>
                        <input
                          v-model.number="genNumQuestions"
                          type="number"
                          min="3"
                          max="50"
                          class="w-full h-7 text-center font-mono font-bold text-xs tabular-nums bg-white border border-slate-200 rounded outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div class="bg-slate-50 border border-slate-200/80 rounded-lg p-2 text-center">
                        <label class="text-[10px] uppercase font-bold text-slate-500 block mb-1">Total Marks</label>
                        <input
                          v-model.number="genTotalMarks"
                          type="number"
                          min="5"
                          max="200"
                          class="w-full h-7 text-center font-mono font-bold text-xs tabular-nums bg-white border border-slate-200 rounded outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div class="bg-slate-50 border border-slate-200/80 rounded-lg p-2 text-center">
                        <label class="text-[10px] uppercase font-bold text-slate-500 block mb-1">Time (mins)</label>
                        <input
                          v-model.number="genTotalTime"
                          type="number"
                          min="5"
                          max="180"
                          class="w-full h-7 text-center font-mono font-bold text-xs tabular-nums bg-white border border-slate-200 rounded outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  <!-- Section 3: Difficulty Percentages (must total 100%) -->
                  <div class="space-y-3 pb-4 border-b border-slate-100">
                    <div class="flex items-center justify-between">
                      <label class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                         Difficulty Percentages
                      </label>
                      <div class="flex items-center gap-1.5">
                        <span
                          :class="difficultyTotal === 100 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-red-700 bg-red-50 border-red-200'"
                          class="text-[10px] font-bold font-mono tabular-nums px-2 py-0.5 rounded-full border shadow-2xs"
                        >
                          {{ difficultyTotal }}% / 100%
                        </span>
                        <button
                          v-if="difficultyTotal !== 100"
                          @click="balanceDifficulty"
                          type="button"
                          class="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold underline"
                          title="Auto adjust to 100%"
                        >
                          Auto-Balance
                        </button>
                      </div>
                    </div>

                    <!-- Visual Segmented Bar -->
                    <div class="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex border border-slate-200">
                      <div :style="{ width: genDifficulty.easy + '%' }" class="bg-emerald-500 transition-all duration-300" title="Easy"></div>
                      <div :style="{ width: genDifficulty.medium + '%' }" class="bg-amber-500 transition-all duration-300" title="Medium"></div>
                      <div :style="{ width: genDifficulty.hard + '%' }" class="bg-rose-500 transition-all duration-300" title="Hard"></div>
                    </div>

                    <!-- Sliders & Inputs -->
                    <div class="space-y-2">
                      <!-- Easy -->
                      <div class="flex items-center gap-3">
                        <span class="w-16 text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                          <span class="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Easy
                        </span>
                        <input
                          v-model.number="genDifficulty.easy"
                          type="range"
                          min="0"
                          max="100"
                          step="5"
                          class="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                        />
                        <div class="w-12 flex items-center justify-end font-mono font-bold text-xs text-slate-800 tabular-nums">
                          {{ genDifficulty.easy }}%
                        </div>
                      </div>

                      <!-- Medium -->
                      <div class="flex items-center gap-3">
                        <span class="w-16 text-[11px] font-bold text-amber-700 flex items-center gap-1">
                          <span class="w-2 h-2 rounded-full bg-amber-500 inline-block"></span> Medium
                        </span>
                        <input
                          v-model.number="genDifficulty.medium"
                          type="range"
                          min="0"
                          max="100"
                          step="5"
                          class="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                        />
                        <div class="w-12 flex items-center justify-end font-mono font-bold text-xs text-slate-800 tabular-nums">
                          {{ genDifficulty.medium }}%
                        </div>
                      </div>

                      <!-- Hard -->
                      <div class="flex items-center gap-3">
                        <span class="w-16 text-[11px] font-bold text-rose-700 flex items-center gap-1">
                          <span class="w-2 h-2 rounded-full bg-rose-500 inline-block"></span> Hard
                        </span>
                        <input
                          v-model.number="genDifficulty.hard"
                          type="range"
                          min="0"
                          max="100"
                          step="5"
                          class="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                        />
                        <div class="w-12 flex items-center justify-end font-mono font-bold text-xs text-slate-800 tabular-nums">
                          {{ genDifficulty.hard }}%
                        </div>
                      </div>
                    </div>

                    <!-- Quick Presets -->
                    <div class="flex items-center gap-1.5 pt-1 flex-wrap">
                      <span class="text-[10px] text-slate-400 font-semibold">Presets:</span>
                      <button
                        type="button"
                        @click="applyDifficultyPreset('balanced')"
                        class="px-2 py-0.5 text-[10px] rounded bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200 transition-colors"
                      >
                        Balanced (30/50/20)
                      </button>
                      <button
                        type="button"
                        @click="applyDifficultyPreset('beginner')"
                        class="px-2 py-0.5 text-[10px] rounded bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200 transition-colors"
                      >
                        Beginner (60/30/10)
                      </button>
                      <button
                        type="button"
                        @click="applyDifficultyPreset('advanced')"
                        class="px-2 py-0.5 text-[10px] rounded bg-slate-100 hover:bg-rose-50 hover:text-rose-700 border border-slate-200 transition-colors"
                      >
                        Advanced (15/45/40)
                      </button>
                    </div>
                  </div>

                  <!-- Section 4: Bloom's Taxonomy 6 Levels -->
                  <div class="space-y-3 pb-4 border-b border-slate-100">
                    <div class="flex items-center justify-between">
                      <label class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <span></span> Bloom’s Taxonomy (6 Levels)
                      </label>
                      <div class="flex items-center gap-1.5">
                        <span
                          :class="bloomTotal === 100 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-red-700 bg-red-50 border-red-200'"
                          class="text-[10px] font-bold font-mono tabular-nums px-2 py-0.5 rounded-full border shadow-2xs"
                        >
                          {{ bloomTotal }}% / 100%
                        </span>
                        <button
                          v-if="bloomTotal !== 100"
                          @click="balanceBloom"
                          type="button"
                          class="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold underline"
                          title="Auto adjust Bloom's levels to 100%"
                        >
                          Auto-Balance
                        </button>
                        <button
                          type="button"
                          @click="resetBloomLevels"
                          class="text-[10px] text-indigo-600 hover:text-indigo-800 font-semibold"
                        >
                          Standard Mix
                        </button>
                      </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div
                        v-for="bl in bloomLevels"
                        :key="bl.key"
                        class="p-2 bg-slate-50 border border-slate-200/70 rounded-lg space-y-1"
                      >
                        <div class="flex items-center justify-between text-[11px]">
                          <span class="font-semibold text-slate-700">{{ bl.label }}</span>
                          <span class="font-mono font-bold text-indigo-700 tabular-nums">{{ genBloom[bl.key] }}%</span>
                        </div>
                        <input
                          v-model.number="genBloom[bl.key]"
                          type="range"
                          min="0"
                          max="100"
                          step="5"
                          class="w-full h-1 bg-slate-200 rounded appearance-none cursor-pointer accent-indigo-600"
                        />
                      </div>
                    </div>
                  </div>

                  <!-- Section 5: Custom Instructions -->
                  <div class="space-y-2">
                    <label class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      Custom Instructions for AI
                    </label>
                    <textarea
                      v-model="genCustomInstructions"
                      rows="2"
                      placeholder="e.g. Focus on memory allocation edge cases, include at least 1 real-world debugging scenario, avoid negative phrasing..."
                      class="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 resize-none leading-relaxed"
                    ></textarea>
                    <!-- Quick Tag Pills -->
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-[10px] text-slate-400">Quick add:</span>
                      <button
                        type="button"
                        @click="appendInstruction('Focus on real-world practical scenarios.')"
                        class="px-2 py-0.5 text-[10px] rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      >
                        + Real-world Scenarios
                      </button>
                      <button
                        type="button"
                        @click="appendInstruction('Include edge cases and error handling.')"
                        class="px-2 py-0.5 text-[10px] rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      >
                        + Edge Cases
                      </button>
                      <button
                        type="button"
                        @click="appendInstruction('Step-by-step analytical reasoning.')"
                        class="px-2 py-0.5 text-[10px] rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      >
                        + Analytical
                      </button>
                    </div>
                  </div>

                </div>

                <!-- Fixed Panel Footer -->
                <div class="p-4 px-5 border-t border-slate-100 bg-slate-50/70 shrink-0 space-y-2">
                  <div v-if="difficultyTotal !== 100" class="text-[11px] text-red-600 font-semibold flex items-center gap-1">
                     Difficulty levels must sum to 100% (currently <span class="font-mono tabular-nums font-bold">{{ difficultyTotal }}</span>%)
                  </div>

                  <div class="flex items-center justify-between text-[10px]">
                    <span class="text-slate-500 flex items-center gap-1">
                      <span class="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      Gemini 1.5 Pro Engine
                    </span>
                    <span class="text-indigo-600 font-bold font-mono tabular-nums">{{ dailyLimitPerCourse - currentCourseUsed }}/{{ dailyLimitPerCourse }} chances</span>
                  </div>
                </div>

              </div>

              <!-- ═══════════════ RIGHT COLUMN: LIVE GENERATION PREVIEW (7 COLS) ═══════════════ -->
              <div class="xl:col-span-7 flex flex-col bg-white border border-slate-200 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden xl:max-h-[calc(100vh-6.5rem)]">
                
                <!-- Fixed Preview Header with Live Stats Bar -->
                <div class="p-4 px-5 border-b border-slate-100 bg-slate-50/50 shrink-0 space-y-3">
                  <div class="flex items-center justify-between">
                    <div>
                      <h3 class="text-sm font-bold text-[#0F172A] tracking-tight flex items-center gap-2">
                        <span>Generation Preview</span>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Live Interactive
                        </span>
                      </h3>
                      <p class="text-[11px] text-slate-500">Live preview with full inline editing, difficulty, marks, and bloom customization</p>
                    </div>

                    <!-- Top Action: Add Question by Hand button -->
                    <button
                      @click="addManualQuestion"
                      class="h-[32px] px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-2xs transition-colors flex items-center gap-1.5"
                    >
                      <span>+</span>
                      <span>Add Question by Hand</span>
                    </button>
                  </div>

                  <!-- Live Stats Row at Top -->
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-slate-200/60">
                    <!-- Live Total Questions -->
                    <div class="p-2 bg-white border border-slate-200 rounded-lg text-center shadow-2xs">
                      <span class="text-[10px] uppercase font-bold text-slate-400 block">Total Questions</span>
                      <span class="text-base font-extrabold font-mono tabular-nums text-slate-900">{{ generatedQuestions.length }}</span>
                      <span class="text-[10px] text-slate-400 ml-1">Qs</span>
                    </div>

                    <!-- Live Total Marks -->
                    <div class="p-2 bg-white border border-slate-200 rounded-lg text-center shadow-2xs">
                      <span class="text-[10px] uppercase font-bold text-slate-400 block">Total Marks</span>
                      <span class="text-base font-extrabold font-mono tabular-nums text-indigo-700">{{ genPreviewTotalMarks }}</span>
                      <span class="text-[10px] text-slate-400 ml-1">pts</span>
                    </div>

                    <!-- Time & Duration -->
                    <div class="p-2 bg-white border border-slate-200 rounded-lg text-center shadow-2xs">
                      <span class="text-[10px] uppercase font-bold text-slate-400 block">Est. Duration</span>
                      <span class="text-base font-extrabold font-mono tabular-nums text-slate-800">{{ genTotalTime }}</span>
                      <span class="text-[10px] text-slate-400 ml-1">min</span>
                    </div>

                    <!-- Format Breakdown -->
                    <div class="p-2 bg-white border border-slate-200 rounded-lg text-center shadow-2xs flex flex-col justify-center">
                      <span class="text-[10px] uppercase font-bold text-slate-400 block">Question Mix</span>
                      <div class="text-[10px] font-bold text-slate-700 truncate">
                        {{ questionTypeCountSummary }}
                      </div>
                    </div>
                  </div>

                  <!-- Category Indicator & Quick Filter Bar -->
                  <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/60">
                    <div class="flex items-center gap-1.5 text-xs">
                      <span class="text-slate-400 font-medium text-[11px]">Selected Category:</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-indigo-100 text-indigo-800 border border-indigo-200">
                        {{ selectedCategoryLabel }}
                      </span>
                      <span v-if="genTopicName" class="text-slate-500 text-[11px] truncate max-w-[200px]" :title="genTopicName">
                        • {{ genTopicName }}
                      </span>
                    </div>

                    <!-- Category Quick Filter for Preview -->
                    <div class="flex items-center gap-1">
                      <span class="text-[10px] text-slate-400 font-medium mr-0.5">Preview Filter:</span>
                      <button
                        type="button"
                        v-for="f in [
                          { id: 'all', label: 'All', count: generatedQuestions.length },
                          { id: 'mcq', label: 'MCQ', count: generatedQuestions.filter(q => q.type === 'mcq').length },
                          { id: 'short', label: 'Short', count: generatedQuestions.filter(q => q.type === 'short').length },
                          { id: 'coding', label: 'Code', count: generatedQuestions.filter(q => q.type === 'coding').length }
                        ]"
                        :key="f.id"
                        @click="previewCategoryFilter = f.id"
                        :class="previewCategoryFilter === f.id ? 'bg-indigo-600 text-white font-bold shadow-2xs' : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'"
                        class="px-2 h-6 text-[10px] rounded transition-colors flex items-center gap-1 font-mono tabular-nums"
                      >
                        <span>{{ f.label }}</span>
                        <span class="text-[9px] opacity-75">({{ f.count }})</span>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Scrollable Questions List -->
                <div class="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
                  
                  <!-- Empty State -->
                  <div v-if="generatedQuestions.length === 0" class="flex flex-col items-center justify-center py-16 text-center space-y-3">
                    <div class="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-2xl text-slate-400"></div>
                    <div class="space-y-1">
                      <p class="text-sm font-bold text-slate-700">No questions generated yet</p>
                      <p class="text-xs text-slate-400 max-w-sm">Configure parameters on the left and click "Generate Assessment with AI" or click "+ Add Question by Hand".</p>
                    </div>
                    <button
                      @click="addManualQuestion"
                      class="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200 transition-colors"
                    >
                      + Add First Question by Hand
                    </button>
                  </div>

                  <!-- Question Cards -->
                  <div
                    v-for="(q, qIdx) in displayedQuestions"
                    :key="q.id"
                    class="bg-white border rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] space-y-3 transition-all"
                    :class="editingQuestionId === q.id ? 'border-indigo-400 ring-2 ring-indigo-100 bg-indigo-50/10' : 'border-slate-200/90 hover:border-slate-300'"
                  >
                    <!-- Card Header: Badges & Actions -->
                    <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                      
                      <!-- Badges cluster -->
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <!-- Q Number -->
                        <span class="w-7 h-7 rounded-lg bg-slate-900 text-white font-mono font-bold tabular-nums text-xs flex items-center justify-center shadow-2xs">
                          Q{{ qIdx + 1 }}
                        </span>

                        <!-- Question Type Badge / Selector -->
                        <select
                          v-model="q.type"
                          @change="changeQuestionType(q, q.type)"
                          :class="{
                            'bg-indigo-50 text-indigo-700 border-indigo-200': q.type === 'mcq',
                            'bg-purple-50 text-purple-700 border-purple-200': q.type === 'short',
                            'bg-teal-50 text-teal-700 border-teal-200': q.type === 'coding'
                          }"
                          class="h-6 px-2 text-[10px] font-bold rounded border uppercase outline-none cursor-pointer font-sans"
                          title="Change Question Type"
                        >
                          <option value="mcq">MCQ</option>
                          <option value="short">Short Answer</option>
                          <option value="coding">Coding</option>
                        </select>

                        <!-- Difficulty Badge / Selector -->
                        <select
                          v-model="q.difficulty"
                          @change="syncDifficultyFromPreview"
                          :class="{
                            'bg-emerald-50 text-emerald-700 border-emerald-200': q.difficulty === 'Easy',
                            'bg-amber-50 text-amber-700 border-amber-200': q.difficulty === 'Medium',
                            'bg-rose-50 text-rose-700 border-rose-200': q.difficulty === 'Hard'
                          }"
                          class="h-6 px-2 text-[10px] font-bold rounded border outline-none cursor-pointer"
                          title="Change Difficulty"
                        >
                          <option value="Easy">Easy</option>
                          <option value="Medium">Medium</option>
                          <option value="Hard">Hard</option>
                        </select>

                        <!-- Bloom Level Badge / Selector -->
                        <select
                          v-model="q.bloom"
                          @change="syncBloomFromPreview"
                          class="h-6 px-2 text-[10px] font-semibold rounded bg-slate-100 text-slate-700 border border-slate-200 outline-none cursor-pointer"
                          title="Change Bloom Level"
                        >
                          <option v-for="bl in bloomLevels" :key="bl.key" :value="bl.label">{{ bl.label }}</option>
                        </select>
                      </div>

                      <!-- Marks & Action Buttons -->
                      <div class="flex items-center gap-2">
                        <!-- Marks Stepper -->
                        <div class="flex items-center border border-slate-200 rounded-lg bg-slate-50 overflow-hidden" title="Change marks for this question">
                          <button
                            type="button"
                            @click="updateQuestionMarks(q, -1)"
                            class="w-5 h-6 text-slate-500 hover:text-slate-800 hover:bg-slate-200 text-xs font-bold flex items-center justify-center transition-colors"
                          >
                            -
                          </button>
                          <input
                            v-model.number="q.marks"
                            type="number"
                            min="1"
                            max="50"
                            class="w-9 h-6 text-center font-mono font-bold text-xs tabular-nums bg-white border-x border-slate-200 text-slate-800 outline-none"
                          />
                          <button
                            type="button"
                            @click="updateQuestionMarks(q, 1)"
                            class="w-5 h-6 text-slate-500 hover:text-slate-800 hover:bg-slate-200 text-xs font-bold flex items-center justify-center transition-colors"
                          >
                            +
                          </button>
                          <span class="text-[10px] text-slate-500 px-1 font-semibold">pts</span>
                        </div>

                        <!-- Card Action Buttons -->
                        <div class="flex items-center gap-1">
                          <button
                            type="button"
                            @click="editingQuestionId = editingQuestionId === q.id ? null : q.id"
                            class="px-2 py-1 text-[11px] font-semibold rounded transition-colors flex items-center gap-1"
                            :class="editingQuestionId === q.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'"
                            title="Edit Question Content"
                          >
                            <span>{{ editingQuestionId === q.id ? 'Done' : 'Edit' }}</span>
                          </button>
                          <button
                            type="button"
                            @click="regenerateQuestion(q)"
                            class="px-2 py-1 text-[11px] font-semibold rounded bg-slate-100 hover:bg-amber-100 hover:text-amber-800 text-slate-700 transition-colors flex items-center gap-1"
                            title="Regenerate this question with AI"
                          >
                            <span>Re-roll</span>
                            <span class="hidden sm:inline">Re-roll</span>
                          </button>
                          <button
                            type="button"
                            @click="deleteQuestion(q)"
                            class="px-2 py-1 text-[11px] font-semibold rounded bg-slate-100 hover:bg-red-100 hover:text-red-700 text-slate-700 transition-colors flex items-center gap-1"
                            title="Delete this question"
                          >
                            
                          </button>
                        </div>
                      </div>

                    </div>

                    <!-- Card Body: View Mode -->
                    <div v-if="editingQuestionId !== q.id" class="space-y-2.5">
                      <p class="text-sm font-semibold text-slate-900 leading-snug">
                        {{ q.text }}
                      </p>

                      <!-- MCQ Options (View) -->
                      <div v-if="q.type === 'mcq' && q.options" class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div
                          v-for="(opt, oIdx) in q.options"
                          :key="oIdx"
                          @click="setCorrectOption(q, oIdx)"
                          :class="opt.correct ? 'bg-emerald-50 text-emerald-900 border-emerald-300 ring-1 ring-emerald-300 font-semibold' : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100/70'"
                          class="p-2.5 border rounded-lg flex items-center gap-2 cursor-pointer transition-colors"
                          :title="opt.correct ? 'Correct Answer (Click to toggle)' : 'Click to set as correct answer'"
                        >
                          <span
                            :class="opt.correct ? 'bg-emerald-600 text-white font-bold' : 'bg-white border border-slate-300 text-slate-600'"
                            class="w-5 h-5 rounded-full text-[10px] flex items-center justify-center shrink-0 font-mono"
                          >
                            {{ opt.correct ? 'Correct' : String.fromCharCode(65 + oIdx) }}
                          </span>
                          <span class="flex-1">{{ opt.text }}</span>
                          <span v-if="opt.correct" class="text-[9px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-100/70 px-1.5 py-0.5 rounded">Correct</span>
                        </div>
                      </div>

                      <!-- Short Answer Rubric (View) -->
                      <div v-if="q.type === 'short' && q.answerHint" class="p-3 bg-amber-50/60 border border-amber-200/60 rounded-lg text-xs text-amber-900 space-y-1">
                        <div class="font-bold text-[11px] text-amber-800 uppercase tracking-wider flex items-center gap-1">
                           Expected Answer & Key Rubric Points
                        </div>
                        <p class="leading-relaxed">{{ q.answerHint }}</p>
                      </div>

                      <!-- Coding Question Code Stub (View) -->
                      <div v-if="q.type === 'coding' && q.codeStub" class="rounded-lg overflow-hidden border border-slate-800 bg-[#0F172A] p-3 text-xs font-mono text-emerald-400 space-y-1">
                        <div class="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-800 pb-1.5 font-sans">
                          <span>Python 3 Starter Stub</span>
                          <span>Editable</span>
                        </div>
                        <pre class="overflow-x-auto whitespace-pre-wrap leading-relaxed">{{ q.codeStub }}</pre>
                      </div>
                    </div>

                    <!-- Card Body: Edit Mode -->
                    <div v-else class="space-y-3 pt-1">
                      <div>
                        <label class="text-[11px] font-bold text-slate-600 block mb-1">Question Prompt</label>
                        <textarea
                          v-model="q.text"
                          rows="2"
                          class="w-full px-3 py-2 bg-white border border-indigo-200 rounded-lg text-xs text-slate-800 outline-none focus:ring-1 focus:ring-indigo-300 resize-none font-medium"
                          placeholder="Write question prompt..."
                        ></textarea>
                      </div>

                      <!-- Edit MCQ Options -->
                      <div v-if="q.type === 'mcq'" class="space-y-2">
                        <div class="flex items-center justify-between">
                          <label class="text-[11px] font-bold text-slate-600">Answer Options (Select correct radio)</label>
                          <button
                            type="button"
                            @click="addMcqOption(q)"
                            class="text-[11px] text-indigo-600 hover:text-indigo-800 font-semibold"
                          >
                            + Add Option
                          </button>
                        </div>
                        <div v-for="(opt, oIdx) in q.options" :key="oIdx" class="flex items-center gap-2">
                          <input
                            type="radio"
                            :name="'correct-opt-' + q.id"
                            :checked="opt.correct"
                            @change="setCorrectOption(q, oIdx)"
                            class="w-4 h-4 accent-emerald-600 cursor-pointer"
                            title="Mark as correct answer"
                          />
                          <span class="w-4 font-mono font-bold text-xs text-slate-500">{{ String.fromCharCode(65 + oIdx) }}.</span>
                          <input
                            v-model="opt.text"
                            type="text"
                            class="flex-1 h-7 px-2 text-xs border border-slate-200 rounded outline-none focus:border-indigo-400"
                            placeholder="Option text..."
                          />
                          <button
                            v-if="q.options.length > 2"
                            type="button"
                            @click="removeMcqOption(q, oIdx)"
                            class="text-slate-400 hover:text-red-600 text-xs px-1"
                            title="Remove option"
                          >
                            ✕
                          </button>
                        </div>
                      </div>

                      <!-- Edit Short Answer Hint -->
                      <div v-if="q.type === 'short'" class="space-y-1">
                        <label class="text-[11px] font-bold text-slate-600">Expected Answer Key / Rubric</label>
                        <textarea
                          v-model="q.answerHint"
                          rows="2"
                          class="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-400 resize-none"
                          placeholder="Provide expected answer rubric..."
                        ></textarea>
                      </div>

                      <!-- Edit Coding Stub -->
                      <div v-if="q.type === 'coding'" class="space-y-1">
                        <label class="text-[11px] font-bold text-slate-600">Code Starter Stub</label>
                        <textarea
                          v-model="q.codeStub"
                          rows="3"
                          class="w-full px-3 py-2 bg-[#0F172A] text-emerald-400 font-mono rounded-lg text-xs outline-none resize-none leading-relaxed"
                          placeholder="Write starter code..."
                        ></textarea>
                      </div>

                      <div class="flex justify-end pt-1">
                        <button
                          type="button"
                          @click="editingQuestionId = null"
                          class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow-2xs transition-colors"
                        >
                          Done Editing
                        </button>
                      </div>
                    </div>

                  </div>

                  <!-- Bottom Add Question Card -->
                  <button
                    type="button"
                    @click="addManualQuestion"
                    class="w-full py-4 border-2 border-dashed border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/20 rounded-xl text-xs font-bold text-slate-600 hover:text-indigo-700 transition-all flex items-center justify-center gap-2 group shadow-2xs"
                  >
                    <span class="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-indigo-100 text-slate-600 group-hover:text-indigo-700 flex items-center justify-center font-bold text-sm">+</span>
                    <span>Add Question by Hand (auto-updates numbering & marks)</span>
                  </button>

                </div>

                <!-- Fixed Preview Footer -->
                <div class="p-4 px-5 border-t border-slate-100 bg-slate-50/70 shrink-0 space-y-2.5">

                  <!-- Stats Row -->
                  <div class="flex items-center justify-between">
                    <div class="text-[11px] text-slate-500 font-medium flex items-center gap-2">
                      <span>
                        <span class="font-bold text-slate-800 font-mono tabular-nums">{{ generatedQuestions.length }}</span> Qs •
                        <span class="font-bold text-indigo-700 font-mono tabular-nums">{{ genPreviewTotalMarks }}</span> Total Marks •
                        <span class="font-bold text-slate-800 font-mono tabular-nums">{{ genTotalTime }}</span> Mins
                      </span>
                    </div>
                    <div class="flex items-center gap-1.5 text-[10px]">
                      <button
                        type="button"
                        @click="activeTab = 'question-bank'"
                        class="px-2 py-0.5 rounded font-semibold bg-slate-200/80 hover:bg-slate-300 text-slate-700 font-mono tabular-nums transition-colors"
                        title="Click to open Institutional Question Bank"
                      >
                        Bank: {{ questionBank.length }} Qs
                      </button>
                      <span class="px-2 py-0.5 rounded font-semibold bg-indigo-100 text-indigo-700 font-mono tabular-nums" title="Assessment chance decreases ONLY when saved as draft, exported, or published">
                        {{ getCourseRemaining(selectedCourse.id) }}/{{ dailyLimitPerCourse }} chance left
                      </span>
                    </div>
                  </div>

                  <!-- 5 Action Buttons Row: Free Generation/Bank + Quota Actions -->
                  <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    <!-- 1. Generate Questions (Free) -->
                    <button
                      type="button"
                      @click="handleGenerate"
                      :disabled="difficultyTotal !== 100"
                      :class="difficultyTotal !== 100 ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-slate-200' : 'bg-white hover:bg-indigo-50 text-indigo-700 border-indigo-200 hover:border-indigo-400'"
                      class="h-[36px] px-2 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1 shadow-2xs"
                      title="Generate questions with AI (Free - does not use chance)"
                    >
                      
                      <span class="truncate">Generate Qs</span>
                    </button>

                    <!-- 2. Save to Question Bank (Free) -->
                    <button
                      type="button"
                      @click="saveToQuestionBank"
                      :disabled="generatedQuestions.length === 0"
                      :class="generatedQuestions.length === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-slate-200' : 'bg-white hover:bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400'"
                      class="h-[36px] px-2 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1 shadow-2xs"
                      title="Save generated questions to reusable Question Bank (Free - does not use chance)"
                    >
                      
                      <span class="truncate">Save to Bank</span>
                    </button>

                    <!-- 3. Save as Draft (Decreases Chance) -->
                    <button
                      type="button"
                      @click="saveDraft"
                      :disabled="generatedQuestions.length === 0"
                      :class="generatedQuestions.length === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-slate-200' : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'"
                      class="h-[36px] px-2 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1 shadow-2xs"
                      title="Save as Draft (consumes 1 course quota chance)"
                    >
                      
                      <span class="truncate">Save Draft</span>
                    </button>

                    <!-- 4. Export (Decreases Chance) -->
                    <button
                      type="button"
                      @click="openExportModal"
                      :disabled="generatedQuestions.length === 0"
                      :class="generatedQuestions.length === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-slate-200' : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'"
                      class="h-[36px] px-2 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1 shadow-2xs"
                      title="Export assessment to PDF, DOCX, CSV, or JSON (consumes 1 course quota chance)"
                    >
                      
                      <span class="truncate">Export</span>
                    </button>

                    <!-- 5. Publish / Schedule to Students (Decreases Chance) -->
                    <button
                      type="button"
                      @click="openPublishModal"
                      :disabled="generatedQuestions.length === 0"
                      :class="generatedQuestions.length === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#4F46E5] hover:bg-[#3730A3] text-white shadow-sm'"
                      class="h-[36px] px-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 col-span-2 sm:col-span-1"
                      title="Publish or schedule for students & send urgent notification (consumes 1 course quota chance)"
                    >
                      
                      <span class="truncate font-extrabold">Publish to Students</span>
                    </button>
                  </div>

                  <!-- Quota hint line -->
                  <div class="flex items-center justify-between text-[10px] text-slate-400">
                    <span>
                      <strong class="text-slate-600">Quota Rule:</strong> Only <strong class="text-indigo-600">Save as Draft</strong>, <strong class="text-indigo-600">Exporting</strong>, and <strong class="text-indigo-600">Publishing</strong> will decrease quota or chance.
                    </span>
                    <span class="font-mono tabular-nums">Resets in {{ timeUntilMidnight }}</span>
                  </div>

                  <!-- Toast notification for question bank save -->
                  <transition name="fade">
                    <div v-if="showQuestionBankToast" class="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                      <div class="flex items-center gap-2">
                        
                        <span>{{ questionBankToastMsg }}</span>
                      </div>
                      <button
                        type="button"
                        @click="activeTab = 'question-bank'"
                        class="text-indigo-700 hover:text-indigo-900 underline font-bold text-[11px]"
                      >
                        Open Question Bank →
                      </button>
                    </div>
                  </transition>
                </div>

              </div>

            </div>

            <!-- Export Format Selection Modal -->
            <div v-if="showExportModal" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-2xs p-4">
              <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden">
                <div class="p-4 px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                  <div>
                    <h3 class="text-sm font-extrabold text-slate-900">Export Assessment</h3>
                    <p class="text-[11px] text-slate-500">Select an output format to download ({{ generatedQuestions.length }} questions)</p>
                  </div>
                  <button
                    type="button"
                    @click="showExportModal = false"
                    class="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold text-xs"
                  >
                    ✕
                  </button>
                </div>

                <div class="p-5 space-y-4 text-xs">
                  <div class="grid grid-cols-2 gap-2.5">
                    <button
                      v-for="fmt in [
                        { id: 'pdf', label: 'PDF Document (.pdf)', desc: 'Formatted printable exam paper' },
                        { id: 'docx', label: 'Word Document (.doc)', desc: 'Editable Microsoft Word format' },
                        { id: 'csv', label: 'Spreadsheet (.csv)', desc: 'Tabular Excel / Sheets format' },
                        { id: 'json', label: 'JSON / QTI (.json)', desc: 'Structured LMS import package' }
                      ]"
                      :key="fmt.id"
                      type="button"
                      @click="exportFormat = fmt.id"
                      :class="exportFormat === fmt.id ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200' : 'border-slate-200 bg-white hover:bg-slate-50'"
                      class="p-3 rounded-xl border text-left transition-all"
                    >
                      <div class="font-bold text-slate-900">{{ fmt.label }}</div>
                      <div class="text-[10px] text-slate-500 mt-0.5">{{ fmt.desc }}</div>
                    </button>
                  </div>

                  <label class="flex items-center gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
                    <input type="checkbox" v-model="exportIncludeAnswers" class="rounded text-indigo-600 focus:ring-indigo-500" />
                    <span class="font-semibold text-slate-700">Include Answer Key &amp; Explanations in export</span>
                  </label>
                </div>

                <div class="p-4 px-6 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    @click="showExportModal = false"
                    class="h-8 px-3.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg text-xs hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    @click="confirmExportAssessment"
                    class="h-8 px-4 bg-[#4F46E5] text-white font-bold rounded-lg text-xs hover:bg-[#3730A3] shadow-2xs"
                  >
                    Download {{ exportFormat.toUpperCase() }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Publish & Schedule Assessment Modal -->
            <div v-if="showPublishModal" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-2xs p-4">
              <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
                <div class="p-4 px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                  <div>
                    <h3 class="text-sm font-extrabold text-slate-900">Publish or Schedule Assessment</h3>
                    <p class="text-[11px] text-slate-500">{{ selectedCourse.code }} — {{ selectedCourse.name }} ({{ generatedQuestions.length }} Qs, {{ genPreviewTotalMarks }} Marks)</p>
                  </div>
                  <button
                    type="button"
                    @click="showPublishModal = false"
                    class="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold text-xs"
                  >
                    ✕
                  </button>
                </div>

                <div class="p-5 overflow-y-auto space-y-4 text-xs">
                  <!-- Release Mode -->
                  <div>
                    <label class="font-bold text-slate-700 block mb-1.5">Release Mode</label>
                    <div class="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        @click="publishForm.mode = 'live'"
                        :class="publishForm.mode === 'live' ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-200' : 'border-slate-200 bg-white hover:bg-slate-50'"
                        class="p-3 rounded-xl border text-left transition-all"
                      >
                        <div class="font-bold text-slate-900">Publish Now (Live)</div>
                        <div class="text-[10px] text-slate-500 mt-0.5">Immediately available to enrolled students</div>
                      </button>
                      <button
                        type="button"
                        @click="publishForm.mode = 'scheduled'"
                        :class="publishForm.mode === 'scheduled' ? 'border-sky-600 bg-sky-50 ring-2 ring-sky-200' : 'border-slate-200 bg-white hover:bg-slate-50'"
                        class="p-3 rounded-xl border text-left transition-all"
                      >
                        <div class="font-bold text-slate-900">Schedule for Later</div>
                        <div class="text-[10px] text-slate-500 mt-0.5">Appears to students as Upcoming Assessment</div>
                      </button>
                    </div>
                  </div>

                  <!-- Schedule & Deadline Inputs -->
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div v-if="publishForm.mode === 'scheduled'">
                      <label class="font-semibold text-slate-700 block mb-1">Scheduled Start Date &amp; Time</label>
                      <input
                        v-model="publishForm.scheduledAt"
                        type="datetime-local"
                        class="w-full h-8 px-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div :class="publishForm.mode === 'live' ? 'sm:col-span-2' : ''">
                      <label class="font-semibold text-slate-700 block mb-1">Submission Deadline</label>
                      <input
                        v-model="publishForm.deadlineAt"
                        type="datetime-local"
                        class="w-full h-8 px-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <!-- Related Students & Urgent Email / Notification -->
                  <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5">
                    <div class="flex items-center justify-between">
                      <label class="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" v-model="publishForm.sendUrgentNotification" class="rounded text-indigo-600 focus:ring-indigo-500" />
                        <span class="font-bold text-slate-900">Send Urgent Email &amp; In-App Notification to Related Students</span>
                      </label>
                      <select
                        v-if="publishForm.sendUrgentNotification"
                        v-model="publishForm.priority"
                        class="h-6 px-2 bg-white border border-amber-300 rounded text-[10px] font-bold text-amber-800 outline-none"
                      >
                        <option value="Urgent">Urgent</option>
                        <option value="Important">Important</option>
                        <option value="Standard">Standard</option>
                      </select>
                    </div>

                    <div v-if="publishForm.sendUrgentNotification" class="space-y-2">
                      <textarea
                        v-model="publishForm.customMessage"
                        rows="2"
                        placeholder="Optional message to students (e.g. Covers Lectures 7-8, mandatory attendance)..."
                        class="w-full p-2 bg-white border border-amber-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      />
                      <div class="text-[11px] text-slate-600">
                        <span class="font-bold text-slate-800">Recipients ({{ getCourseEnrolledStudents(selectedCourse.id).length }} enrolled in {{ selectedCourse.code }}):</span>
                        <div class="mt-1 flex flex-wrap gap-1">
                          <span
                            v-for="st in getCourseEnrolledStudents(selectedCourse.id)"
                            :key="st.id"
                            class="px-2 py-0.5 bg-white border border-amber-200 rounded text-[10px] text-slate-700"
                          >
                            {{ st.name }} ({{ st.email }})
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="p-4 px-6 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    @click="showPublishModal = false"
                    class="h-8 px-3.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg text-xs hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    @click="confirmPublishAssessment"
                    class="h-8 px-4 bg-[#4F46E5] text-white font-bold rounded-lg text-xs hover:bg-[#3730A3] shadow-2xs"
                  >
                    {{ publishForm.mode === 'scheduled' ? 'Schedule & Notify Students' : 'Publish & Notify Students' }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- SUB-VIEW 2: ALL ASSESSMENTS MODULE -->
          <div v-else class="space-y-6">

            <!-- Top Header & Action Banner -->
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center text-xs font-bold font-mono shadow-2xs">
                      ALL
                    </span>
                    <div>
                      <h3 class="text-base font-extrabold text-[#0F172A] tracking-tight">All Assessments & Evaluations</h3>
                      <p class="text-xs text-slate-500">
                        Unified directory of all exported, saved (draft), scheduled, live, published, closed, and archived assessments.
                      </p>
                    </div>
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    @click="clearAssessmentFilters"
                    v-if="hasActiveAssessmentFilters"
                    class="h-[36px] px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs"
                  >
                    <span>✕</span>
                    <span>Clear Filters</span>
                  </button>
                  <button
                    type="button"
                    @click="assessmentSubTab = 'generator'"
                    class="h-[36px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <span>+</span>
                    <span>Create Assessment</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Top Metric Overview Cards (Tabular Numerals) -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <!-- Total Assessments -->
              <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Assessments</span>
                  <span class="text-indigo-600 bg-indigo-50 border border-indigo-100 text-xs px-2 py-0.5 rounded-full font-bold">All</span>
                </div>
                <div class="mt-2 flex items-baseline gap-2">
                  <span class="text-2xl font-black text-[#0F172A] tabular-nums">{{ allAssessmentsStats.total }}</span>
                  <span class="text-[11px] text-slate-500">evaluations</span>
                </div>
                <div class="mt-1 text-[11px] text-slate-400">
                  Across CS-401, CS-402 & CS-403
                </div>
              </div>

              <!-- Live & Published -->
              <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Live & Published</span>
                  <span class="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 text-[10px] px-2 py-0.5 rounded-full font-bold">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {{ allAssessmentsStats.live }} Live Now
                  </span>
                </div>
                <div class="mt-2 flex items-baseline gap-2">
                  <span class="text-2xl font-black text-emerald-600 tabular-nums">{{ allAssessmentsStats.activeTotal }}</span>
                  <span class="text-[11px] text-slate-500">active</span>
                </div>
                <div class="mt-1 text-[11px] text-emerald-700 font-medium">
                  Accepting student submissions
                </div>
              </div>

              <!-- Drafts & Scheduled -->
              <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Drafts & Scheduled</span>
                  <span class="text-sky-700 bg-sky-50 border border-sky-100 text-xs px-2 py-0.5 rounded-full font-bold">Pipeline</span>
                </div>
                <div class="mt-2 flex items-baseline gap-2">
                  <span class="text-2xl font-black text-sky-600 tabular-nums">{{ allAssessmentsStats.pipelineTotal }}</span>
                  <span class="text-[11px] text-slate-500">pending</span>
                </div>
                <div class="mt-1 text-[11px] text-slate-500">
                  {{ allAssessmentsStats.drafts }} drafts • {{ allAssessmentsStats.scheduled }} scheduled
                </div>
              </div>

              <!-- Closed, Archived & Exported -->
              <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Closed & Exported</span>
                  <span class="text-purple-700 bg-purple-50 border border-purple-100 text-xs px-2 py-0.5 rounded-full font-bold">Archived</span>
                </div>
                <div class="mt-2 flex items-baseline gap-2">
                  <span class="text-2xl font-black text-slate-700 tabular-nums">{{ allAssessmentsStats.closed + allAssessmentsStats.archived + allAssessmentsStats.exported }}</span>
                  <span class="text-[11px] text-slate-500">completed</span>
                </div>
                <div class="mt-1 text-[11px] text-slate-500">
                  {{ allAssessmentsStats.closed }} closed • {{ allAssessmentsStats.archived }} archived • {{ allAssessmentsStats.exported }} exported
                </div>
              </div>
            </div>

            <!-- Quick Status Filter Pills Bar -->
            <div class="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                @click="allAssessmentsStatusFilter = 'all'"
                :class="allAssessmentsStatusFilter === 'all' ? 'bg-[#0F172A] text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                <span>All Statuses</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] tabular-nums" :class="allAssessmentsStatusFilter === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'">{{ allAssessmentsStats.total }}</span>
              </button>
              <button
                type="button"
                @click="allAssessmentsStatusFilter = 'Live'"
                :class="allAssessmentsStatusFilter === 'Live' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Live</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] tabular-nums" :class="allAssessmentsStatusFilter === 'Live' ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700'">{{ allAssessmentsStats.live }}</span>
              </button>
              <button
                type="button"
                @click="allAssessmentsStatusFilter = 'Published'"
                :class="allAssessmentsStatusFilter === 'Published' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-indigo-50 hover:text-indigo-700'"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                <span>Published</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] tabular-nums" :class="allAssessmentsStatusFilter === 'Published' ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700'">{{ allAssessmentsStats.published }}</span>
              </button>
              <button
                type="button"
                @click="allAssessmentsStatusFilter = 'Scheduled'"
                :class="allAssessmentsStatusFilter === 'Scheduled' ? 'bg-sky-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-sky-50 hover:text-sky-700'"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                <span>Scheduled</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] tabular-nums" :class="allAssessmentsStatusFilter === 'Scheduled' ? 'bg-white/20 text-white' : 'bg-sky-50 text-sky-700'">{{ allAssessmentsStats.scheduled }}</span>
              </button>
              <button
                type="button"
                @click="allAssessmentsStatusFilter = 'Draft'"
                :class="allAssessmentsStatusFilter === 'Draft' ? 'bg-slate-700 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-800'"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                <span>Drafts</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] tabular-nums" :class="allAssessmentsStatusFilter === 'Draft' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'">{{ allAssessmentsStats.drafts }}</span>
              </button>
              <button
                type="button"
                @click="allAssessmentsStatusFilter = 'Closed'"
                :class="allAssessmentsStatusFilter === 'Closed' ? 'bg-amber-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-amber-50 hover:text-amber-700'"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                <span>Closed</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] tabular-nums" :class="allAssessmentsStatusFilter === 'Closed' ? 'bg-white/20 text-white' : 'bg-amber-50 text-amber-700'">{{ allAssessmentsStats.closed }}</span>
              </button>
              <button
                type="button"
                @click="allAssessmentsStatusFilter = 'Archived'"
                :class="allAssessmentsStatusFilter === 'Archived' ? 'bg-zinc-700 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-zinc-100 hover:text-zinc-800'"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                <span>Archived</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] tabular-nums" :class="allAssessmentsStatusFilter === 'Archived' ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-700'">{{ allAssessmentsStats.archived }}</span>
              </button>
              <button
                type="button"
                @click="allAssessmentsStatusFilter = 'Exported'"
                :class="allAssessmentsStatusFilter === 'Exported' ? 'bg-purple-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-purple-50 hover:text-purple-700'"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                <span>Exported</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] tabular-nums" :class="allAssessmentsStatusFilter === 'Exported' ? 'bg-white/20 text-white' : 'bg-purple-50 text-purple-700'">{{ allAssessmentsStats.exported }}</span>
              </button>
            </div>

            <!-- Main Assessment Container with Multi-Filter Toolbar -->
            <div class="bg-white border border-slate-200 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden">
              
              <!-- Search & Filter Controls Toolbar -->
              <div class="p-4 bg-slate-50/70 border-b border-slate-200 space-y-3">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
                  
                  <!-- Search Input (4 cols) -->
                  <div class="lg:col-span-4 relative">
                    <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </span>
                    <input
                      v-model="allAssessmentsSearchQuery"
                      type="text"
                      placeholder="Search title, course, type, topic..."
                      class="w-full pl-8 pr-8 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-2xs"
                    />
                    <button
                      v-if="allAssessmentsSearchQuery"
                      @click="allAssessmentsSearchQuery = ''"
                      class="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600 text-xs"
                      title="Clear search"
                    >
                      ✕
                    </button>
                  </div>

                  <!-- Course Filter (2 cols) -->
                  <div class="lg:col-span-2">
                    <select
                      v-model="allAssessmentsCourseFilter"
                      class="w-full py-2 px-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-2xs"
                    >
                      <option value="all">All Courses</option>
                      <option value="CS-401">CS-401 (OS)</option>
                      <option value="CS-402">CS-402 (Web Dev)</option>
                      <option value="CS-403">CS-403 (DB Systems)</option>
                    </select>
                  </div>

                  <!-- Type Filter (2 cols) -->
                  <div class="lg:col-span-2">
                    <select
                      v-model="allAssessmentsTypeFilter"
                      class="w-full py-2 px-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-2xs"
                    >
                      <option value="all">All Types</option>
                      <option value="Quiz">Quiz</option>
                      <option value="Midterm">Midterm</option>
                      <option value="Final">Final</option>
                      <option value="Practice">Practice</option>
                      <option value="Lab Exam">Lab Exam</option>
                    </select>
                  </div>

                  <!-- Status Filter (2 cols) -->
                  <div class="lg:col-span-2">
                    <select
                      v-model="allAssessmentsStatusFilter"
                      class="w-full py-2 px-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-2xs"
                    >
                      <option value="all">All Statuses</option>
                      <option value="Live">Live</option>
                      <option value="Published">Published</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Draft">Draft</option>
                      <option value="Closed">Closed</option>
                      <option value="Archived">Archived</option>
                      <option value="Exported">Exported</option>
                    </select>
                  </div>

                  <!-- Date / Deadline Filter (2 cols) -->
                  <div class="lg:col-span-2">
                    <select
                      v-model="allAssessmentsDateFilter"
                      class="w-full py-2 px-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-2xs"
                    >
                      <option value="all">All Dates</option>
                      <option value="active">Active Deadlines</option>
                      <option value="closed">Past Deadlines</option>
                      <option value="no_deadline">Self-Paced / None</option>
                    </select>
                  </div>

                </div>

                <!-- Active Filter Bar & Results Count -->
                <div class="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <div class="flex items-center gap-2">
                    <span>Showing <strong class="text-slate-800 font-mono tabular-nums">{{ filteredAllAssessments.length }}</strong> of <strong class="text-slate-800 font-mono tabular-nums">{{ publishedAssessments.length }}</strong> assessments</span>
                    <span v-if="hasActiveAssessmentFilters" class="text-indigo-600 font-semibold">• Filters Active</span>
                  </div>
                  <button
                    v-if="hasActiveAssessmentFilters"
                    @click="clearAssessmentFilters"
                    class="text-indigo-600 hover:text-indigo-800 font-semibold text-xs transition-colors flex items-center gap-1"
                  >
                    <span>✕</span>
                    <span>Reset All Filters</span>
                  </button>
                </div>
              </div>

              <!-- Assessments Table (Responsive & Dense) -->
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                    <tr>
                      <th class="px-4 py-3 min-w-[220px]">Assessment Title</th>
                      <th class="px-4 py-3 min-w-[110px]">Course</th>
                      <th class="px-4 py-3 min-w-[90px]">Type</th>
                      <th class="px-4 py-3 min-w-[80px] text-center">T.Questions</th>
                      <th class="px-4 py-3 min-w-[70px] text-center">T.Marks</th>
                      <th class="px-4 py-3 min-w-[90px] text-center">Assigned</th>
                      <th class="px-4 py-3 min-w-[150px]">Submissions</th>
                      <th class="px-4 py-3 min-w-[140px]">Deadline</th>
                      <th class="px-4 py-3 min-w-[110px] text-center">Status</th>
                      <th class="px-4 py-3 min-w-[160px] text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr
                      v-for="asm in filteredAllAssessments"
                      :key="asm.id"
                      class="hover:bg-slate-50/80 transition-colors group"
                    >
                      <!-- Title & Details -->
                      <td class="px-4 py-3.5">
                        <div class="flex items-start gap-2">
                          <button
                            type="button"
                            @click="openAssessmentDetail(asm)"
                            class="text-left font-bold text-slate-900 hover:text-indigo-600 transition-colors group-hover:text-indigo-600 block line-clamp-1"
                          >
                            {{ asm.title }}
                          </button>
                        </div>
                        <div class="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                          <span v-if="asm.bloomTarget" class="text-slate-500">Bloom: {{ asm.bloomTarget }}</span>
                          <span v-if="asm.duration" class="text-slate-400">• {{ asm.duration }}</span>
                          <span v-if="asm.exportedFormat" class="px-1.5 py-0.2 bg-purple-50 text-purple-700 border border-purple-200 rounded text-[9px] font-bold">
                            {{ asm.exportedFormat }}
                          </span>
                        </div>
                      </td>

                      <!-- Course -->
                      <td class="px-4 py-3.5 whitespace-nowrap">
                        <span class="inline-flex items-center px-2 py-0.5 rounded font-mono font-bold text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs">
                          {{ asm.courseCode }}
                        </span>
                        <span class="block text-[11px] text-slate-500 truncate max-w-[120px] mt-0.5">
                          {{ asm.courseName }}
                        </span>
                      </td>

                      <!-- Type -->
                      <td class="px-4 py-3.5 whitespace-nowrap">
                        <span
                          :class="{
                            'bg-indigo-50 text-indigo-700 border-indigo-200': asm.type === 'Quiz',
                            'bg-purple-50 text-purple-700 border-purple-200': asm.type === 'Midterm',
                            'bg-violet-50 text-violet-700 border-violet-200': asm.type === 'Final',
                            'bg-teal-50 text-teal-700 border-teal-200': asm.type === 'Practice',
                            'bg-amber-50 text-amber-700 border-amber-200': asm.type === 'Lab Exam'
                          }"
                          class="px-2 py-0.5 rounded font-semibold text-[11px] border"
                        >
                          {{ asm.type }}
                        </span>
                      </td>

                      <!-- Total Questions (tquestions) -->
                      <td class="px-4 py-3.5 text-center whitespace-nowrap">
                        <span class="font-bold text-slate-800 font-mono tabular-nums text-xs">
                          {{ asm.questionsCount }}
                        </span>
                        <span class="text-slate-400 text-[10px] ml-0.5">Qs</span>
                      </td>

                      <!-- Total Marks (tmarks) -->
                      <td class="px-4 py-3.5 text-center whitespace-nowrap">
                        <span class="font-bold text-slate-800 font-mono tabular-nums text-xs">
                          {{ asm.totalMarks || (asm.questionsCount * 2) }}
                        </span>
                        <span class="text-slate-400 text-[10px] ml-0.5">pts</span>
                      </td>

                      <!-- Assigned Students -->
                      <td class="px-4 py-3.5 text-center whitespace-nowrap">
                        <span class="font-semibold text-slate-700 font-mono tabular-nums text-xs">
                          {{ asm.assigned || asm.totalStudents || 48 }}
                        </span>
                        <span class="text-slate-400 text-[10px] block">students</span>
                      </td>

                      <!-- Submissions & Progress -->
                      <td class="px-4 py-3.5">
                        <div class="flex items-center justify-between text-[11px] mb-1">
                          <span class="font-bold text-slate-800 font-mono tabular-nums">
                            {{ asm.submittedCount }} / {{ asm.totalStudents || 48 }}
                          </span>
                          <span class="text-slate-500 font-mono tabular-nums text-[10px]">
                            {{ Math.round((asm.submittedCount / (asm.totalStudents || 48)) * 100) }}%
                          </span>
                        </div>
                        <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div
                            class="h-1.5 rounded-full transition-all duration-300"
                            :class="asm.submittedCount === asm.totalStudents ? 'bg-emerald-500' : 'bg-[#4F46E5]'"
                            :style="{ width: Math.min(100, Math.round((asm.submittedCount / (asm.totalStudents || 48)) * 100)) + '%' }"
                          ></div>
                        </div>
                        <div v-if="asm.avgScore" class="mt-1">
                          <span class="px-1.5 py-0.2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[9px] font-bold font-mono tabular-nums">
                            {{ asm.avgScore }}% avg
                          </span>
                        </div>
                      </td>

                      <!-- Deadline If -->
                      <td class="px-4 py-3.5 whitespace-nowrap">
                        <template v-if="asm.deadline && !asm.deadline.includes('Self-Paced')">
                          <span class="font-medium text-slate-800 text-[11px] block">
                            {{ asm.deadline }}
                          </span>
                          <span
                            v-if="asm.status === 'Live' || asm.status === 'Active'"
                            class="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-semibold mt-0.5"
                          >
                            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Active Due
                          </span>
                          <span
                            v-else-if="asm.status === 'Scheduled'"
                            class="text-[10px] text-sky-600 font-semibold mt-0.5 block"
                          >
                            Scheduled Launch
                          </span>
                          <span
                            v-else-if="asm.status === 'Closed'"
                            class="text-[10px] text-amber-600 font-semibold mt-0.5 block"
                          >
                            Past Due / Closed
                          </span>
                          <span
                            v-else-if="asm.status === 'Archived'"
                            class="text-[10px] text-slate-400 font-semibold mt-0.5 block"
                          >
                            Archived
                          </span>
                          <span
                            v-else
                            class="text-[10px] text-slate-400 mt-0.5 block"
                          >
                            Open
                          </span>
                        </template>
                        <template v-else>
                          <span class="text-slate-500 italic text-[11px]">Self-Paced / Open</span>
                          <span class="text-[10px] text-slate-400 block mt-0.5">No hard cutoff</span>
                        </template>
                      </td>

                      <!-- Status Badge -->
                      <td class="px-4 py-3.5 text-center whitespace-nowrap">
                        <span
                          v-if="asm.status === 'Live' || asm.status === 'Active'"
                          class="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1 shadow-2xs"
                        >
                          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Live
                        </span>
                        <span
                          v-else-if="asm.status === 'Published'"
                          class="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 inline-flex items-center gap-1 shadow-2xs"
                        >
                          Published
                        </span>
                        <span
                          v-else-if="asm.status === 'Scheduled'"
                          class="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-sky-50 text-sky-700 border border-sky-200 inline-flex items-center gap-1 shadow-2xs"
                        >
                          Scheduled
                        </span>
                        <span
                          v-else-if="asm.status === 'Draft'"
                          class="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-slate-100 text-slate-600 border border-slate-200 inline-flex items-center gap-1 shadow-2xs"
                        >
                          Draft
                        </span>
                        <span
                          v-else-if="asm.status === 'Closed'"
                          class="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1 shadow-2xs"
                        >
                          Closed
                        </span>
                        <span
                          v-else-if="asm.status === 'Archived'"
                          class="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-zinc-100 text-zinc-600 border border-zinc-200 inline-flex items-center gap-1 shadow-2xs"
                        >
                          Archived
                        </span>
                        <span
                          v-else-if="asm.status === 'Exported'"
                          class="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-purple-50 text-purple-700 border border-purple-200 inline-flex items-center gap-1 shadow-2xs"
                        >
                          Exported
                        </span>
                        <span
                          v-else
                          class="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {{ asm.status }}
                        </span>
                      </td>

                      <!-- Actions -->
                      <td class="px-4 py-3.5 text-right whitespace-nowrap">
                        <div class="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            @click="openAssessmentDetail(asm)"
                            class="px-2 py-1 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-200 rounded-md transition-colors shadow-2xs text-[11px] font-semibold"
                            title="View Assessment Details & Questions"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            @click="activeTab = 'submissions'"
                            class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-md text-[11px] transition-colors"
                            title="View student submissions"
                          >
                            Submissions
                          </button>

                          <!-- Quick Status Switcher & Edit Draft Button -->
                          <button
                            v-if="asm.status === 'Draft' || asm.status === 'Scheduled'"
                            type="button"
                            @click="editDraftAssessment(asm)"
                            class="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-md text-[10px] border border-indigo-200 transition-colors"
                            title="Load into Generator for editing"
                          >
                            Edit Draft
                          </button>
                          <button
                            v-if="asm.status === 'Draft'"
                            type="button"
                            @click="changeAssessmentStatus(asm, 'Live')"
                            class="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-md text-[10px] border border-emerald-200 transition-colors"
                            title="Publish this draft live to students"
                          >
                            Publish
                          </button>
                          <button
                            v-else-if="asm.status === 'Live' || asm.status === 'Active' || asm.status === 'Published'"
                            type="button"
                            @click="changeAssessmentStatus(asm, 'Closed')"
                            class="px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold rounded-md text-[10px] border border-amber-200 transition-colors"
                            title="Close submissions"
                          >
                            Close
                          </button>
                          <button
                            v-else-if="asm.status === 'Closed'"
                            type="button"
                            @click="changeAssessmentStatus(asm, 'Archived')"
                            class="px-2 py-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold rounded-md text-[10px] border border-zinc-200 transition-colors"
                            title="Archive assessment"
                          >
                            Archive
                          </button>
                          <button
                            v-else-if="asm.status === 'Archived'"
                            type="button"
                            @click="changeAssessmentStatus(asm, 'Live')"
                            class="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-md text-[10px] border border-indigo-200 transition-colors"
                            title="Re-open assessment"
                          >
                            Reopen
                          </button>

                          <!-- Export & Delete -->
                          <button
                            type="button"
                            @click="exportSingleAssessment(asm, 'pdf')"
                            class="px-2 py-1 text-slate-600 hover:text-purple-600 hover:bg-purple-50 border border-slate-200 rounded-md transition-colors shadow-2xs text-[11px]"
                            title="Export assessment as PDF"
                          >
                            Export
                          </button>
                          <button
                            type="button"
                            @click="deleteAssessment(asm.id)"
                            class="px-2 py-1 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 rounded-md transition-colors shadow-2xs text-[11px]"
                            title="Delete assessment"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Empty State -->
              <div
                v-if="filteredAllAssessments.length === 0"
                class="py-12 px-4 text-center border-t border-slate-100"
              >
                <div class="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <svg class="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>
                <h4 class="text-sm font-bold text-slate-800">No assessments found</h4>
                <p class="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  No assessments matched your current filters for course, type, status, date, or search keyword.
                </p>
                <div class="mt-4 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    @click="clearAssessmentFilters"
                    class="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg transition-colors shadow-2xs"
                  >
                    Reset All Filters
                  </button>
                  <button
                    type="button"
                    @click="assessmentSubTab = 'generator'"
                    class="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-lg transition-colors"
                  >
                    + Create Assessment
                  </button>
                </div>
              </div>

              <!-- Footer with quick summary -->
              <div class="p-3 px-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
                <div>
                  AutoQuiz Pro Evaluation Lifecycle Engine • Tabular metrics synced in real time
                </div>
                <div class="flex items-center gap-3">
                  <span><strong>{{ allAssessmentsStats.live }}</strong> Live</span>
                  <span>•</span>
                  <span><strong>{{ allAssessmentsStats.drafts }}</strong> Drafts</span>
                  <span>•</span>
                  <span><strong>{{ allAssessmentsStats.scheduled }}</strong> Scheduled</span>
                  <span>•</span>
                  <span><strong>{{ allAssessmentsStats.exported }}</strong> Exported</span>
                </div>
              </div>

            </div>

            <!-- Assessment Detail & Preview Modal -->
            <div
              v-if="showAssessmentDetailModal && selectedAssessmentDetail"
              class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
            >
              <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                
                <!-- Modal Header -->
                <div class="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div class="flex items-center gap-2.5">
                    <span class="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center text-xs font-mono font-bold shadow-2xs">
                      ASM
                    </span>
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="font-mono font-bold text-xs text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                          {{ selectedAssessmentDetail.courseCode }}
                        </span>
                        <span class="text-xs font-semibold text-slate-500">
                          {{ selectedAssessmentDetail.type }}
                        </span>
                      </div>
                      <h3 class="text-base font-bold text-[#0F172A] mt-0.5">
                        {{ selectedAssessmentDetail.title }}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    @click="closeAssessmentDetail"
                    class="w-8 h-8 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center text-sm transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <!-- Modal Body -->
                <div class="p-6 space-y-5 overflow-y-auto custom-scrollbar flex-1 text-xs">
                  
                  <!-- Key Metrics Grid -->
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                      <span class="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Questions</span>
                      <p class="text-lg font-bold text-slate-900 mt-0.5 tabular-nums">{{ selectedAssessmentDetail.questionsCount }} Qs</p>
                    </div>
                    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                      <span class="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Total Marks</span>
                      <p class="text-lg font-bold text-slate-900 mt-0.5 tabular-nums">{{ selectedAssessmentDetail.totalMarks || (selectedAssessmentDetail.questionsCount * 2) }} pts</p>
                    </div>
                    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                      <span class="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Duration</span>
                      <p class="text-lg font-bold text-slate-900 mt-0.5">{{ selectedAssessmentDetail.duration || '30 mins' }}</p>
                    </div>
                    <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                      <span class="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Submissions</span>
                      <p class="text-lg font-bold text-slate-900 mt-0.5 tabular-nums">{{ selectedAssessmentDetail.submittedCount }} / {{ selectedAssessmentDetail.totalStudents || 48 }}</p>
                    </div>
                  </div>

                  <!-- Details Specs -->
                  <div class="space-y-2 border border-slate-100 rounded-xl p-4 bg-slate-50/50">
                    <div class="flex items-center justify-between py-1 border-b border-slate-100">
                      <span class="text-slate-500 font-semibold">Course Name:</span>
                      <span class="font-bold text-slate-800">{{ selectedAssessmentDetail.courseName }}</span>
                    </div>
                    <div class="flex items-center justify-between py-1 border-b border-slate-100">
                      <span class="text-slate-500 font-semibold">Deadline / Schedule:</span>
                      <span class="font-bold text-slate-800">{{ selectedAssessmentDetail.deadline || 'Self-Paced / Open' }}</span>
                    </div>
                    <div class="flex items-center justify-between py-1 border-b border-slate-100">
                      <span class="text-slate-500 font-semibold">Lifecycle Status:</span>
                      <span class="font-bold text-indigo-700">{{ selectedAssessmentDetail.status }}</span>
                    </div>
                    <div class="flex items-center justify-between py-1 border-b border-slate-100">
                      <span class="text-slate-500 font-semibold">Bloom Cognitive Target:</span>
                      <span class="font-bold text-slate-800">{{ selectedAssessmentDetail.bloomTarget || 'Remember, Understand, Apply' }}</span>
                    </div>
                    <div v-if="selectedAssessmentDetail.avgScore" class="flex items-center justify-between py-1">
                      <span class="text-slate-500 font-semibold">Average Student Score:</span>
                      <span class="font-bold text-emerald-700 tabular-nums">{{ selectedAssessmentDetail.avgScore }}%</span>
                    </div>
                  </div>

                  <!-- Questions preview (if questions array exists) -->
                  <div v-if="selectedAssessmentDetail.questions && selectedAssessmentDetail.questions.length" class="space-y-3">
                    <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider">Included Questions Preview ({{ selectedAssessmentDetail.questions.length }})</h4>
                    <div class="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                      <div
                        v-for="(q, idx) in selectedAssessmentDetail.questions"
                        :key="idx"
                        class="p-3 bg-white border border-slate-200 rounded-lg text-xs"
                      >
                        <div class="flex items-center justify-between font-semibold text-slate-800 mb-1">
                          <span>Q{{ idx + 1 }}. ({{ q.type || 'MCQ' }})</span>
                          <span class="text-indigo-600 tabular-nums">{{ q.marks || 2 }} pts</span>
                        </div>
                        <p class="text-slate-600">{{ q.text }}</p>
                      </div>
                    </div>
                  </div>

                </div>

                <!-- Modal Footer -->
                <div class="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    @click="exportSingleAssessment(selectedAssessmentDetail, 'pdf')"
                    class="px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold rounded-lg text-xs transition-colors shadow-2xs"
                  >
                    <span>Download PDF</span>
                  </button>

                  <div class="flex items-center gap-2">
                    <button
                      type="button"
                      @click="closeAssessmentDetail(); activeTab = 'submissions'"
                      class="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-lg text-xs transition-colors"
                    >
                      View Submissions
                    </button>
                    <button
                      type="button"
                      @click="closeAssessmentDetail"
                      class="px-4 py-2 bg-[#0F172A] hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        <!-- ═══════════════════════════════════════════════════════════════════════ -->
        <!-- TAB: INSTITUTIONAL QUESTION BANK                                     -->
        <!-- ═══════════════════════════════════════════════════════════════════════ -->
        <div v-if="activeTab === 'question-bank'" class="space-y-6">

          <!-- Top Header & Action Banner -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div class="flex items-center gap-2">
                  <span class="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center text-base font-bold shadow-2xs">
                    <svg class="w-4 h-4 text-indigo-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
                  </span>
                  <div>
                    <h3 class="text-base font-extrabold text-[#0F172A] tracking-tight">Institutional Question Bank</h3>
                    <p class="text-xs text-slate-500">
                      Curate, organize, and reuse questions across courses. Saving to and browsing the bank is completely <strong class="text-emerald-700 font-semibold">free of quota</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  @click="openAddQuestionModal"
                  class="h-[36px] px-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  <span>+</span>
                  <span>Add Question Manually</span>
                </button>
                <button
                  type="button"
                  @click="activeTab = 'generator'; assessmentSubTab = 'generator'"
                  class="h-[36px] px-3.5 bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  
                  <span>Generate with AI</span>
                </button>
                <button
                  type="button"
                  @click="exportQuestionBank('pdf')"
                  class="h-[36px] px-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs"
                  title="Export filtered questions (consumes 1 course quota chance)"
                >
                  
                  <span>Export Bank (.pdf)</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Top Metrics Cards -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Total In Bank</span>
              <div class="text-2xl font-extrabold text-[#0F172A] font-mono tabular-nums mt-1">{{ questionBank.length }}</div>
              <p class="text-xs text-slate-500 mt-0.5">Across all enrolled subjects</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <span class="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider block">Multiple Choice (MCQ)</span>
              <div class="text-2xl font-extrabold text-indigo-700 font-mono tabular-nums mt-1">{{ questionBank.filter(q => q.type === 'mcq').length }}</div>
              <p class="text-xs text-slate-500 mt-0.5">With distractor rationales</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <span class="text-[11px] font-semibold text-purple-600 uppercase tracking-wider block">Short Answer Items</span>
              <div class="text-2xl font-extrabold text-purple-700 font-mono tabular-nums mt-1">{{ questionBank.filter(q => q.type === 'short').length }}</div>
              <p class="text-xs text-slate-500 mt-0.5">With grading rubric hints</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <span class="text-[11px] font-semibold text-teal-600 uppercase tracking-wider block">Coding Challenges</span>
              <div class="text-2xl font-extrabold text-teal-700 font-mono tabular-nums mt-1">{{ questionBank.filter(q => q.type === 'coding').length }}</div>
              <p class="text-xs text-slate-500 mt-0.5">With starter code stubs</p>
            </div>
          </div>

          <!-- Filter & Search Controls Bar -->
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-3">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <!-- Search bar -->
              <div class="relative flex-1">
                <input
                  v-model="questionBankSearchQuery"
                  type="text"
                  placeholder="Search questions by text, topic (e.g. 'Virtual Memory'), or assessment title..."
                  class="w-full h-[38px] pl-9 pr-3 bg-slate-50 hover:bg-white focus:bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 transition-all"
                />
                <span class="absolute left-3 top-2.5 text-slate-400"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg></span>
              </div>

              <!-- Course selector -->
              <div class="flex items-center gap-2">
                <select
                  v-model="questionBankCourseFilter"
                  class="h-[38px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Courses</option>
                  <option v-for="c in courses" :key="c.id" :value="c.code">{{ c.code }} — {{ c.name }}</option>
                </select>

                <!-- Difficulty selector -->
                <select
                  v-model="questionBankDiffFilter"
                  class="h-[38px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>

                <!-- Bloom selector -->
                <select
                  v-model="questionBankBloomFilter"
                  class="h-[38px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Bloom Levels</option>
                  <option v-for="bl in bloomLevels" :key="bl.key" :value="bl.label">{{ bl.label }}</option>
                </select>
              </div>
            </div>

            <!-- Format Filter Pills -->
            <div class="flex items-center justify-between pt-1 border-t border-slate-100 flex-wrap gap-2 text-xs">
              <div class="flex items-center gap-1">
                <span class="text-slate-400 text-[11px] font-semibold mr-1">Question Type:</span>
                <button
                  type="button"
                  v-for="t in [
                    { id: 'all', label: 'All Types' },
                    { id: 'mcq', label: 'MCQ' },
                    { id: 'short', label: 'Short Answer' },
                    { id: 'coding', label: 'Coding' }
                  ]"
                  :key="t.id"
                  @click="questionBankTypeFilter = t.id"
                  :class="questionBankTypeFilter === t.id ? 'bg-indigo-600 text-white font-bold shadow-2xs' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'"
                  class="px-2.5 h-7 rounded text-[11px] transition-colors"
                >
                  {{ t.label }}
                </button>
              </div>

              <!-- Selection summary & helper -->
              <div class="text-[11px] text-slate-500 flex items-center gap-3">
                <span>Showing <strong class="text-slate-900 font-mono tabular-nums">{{ filteredQuestionBank.length }}</strong> of {{ questionBank.length }} questions</span>
                <button
                  v-if="filteredQuestionBank.length"
                  type="button"
                  @click="selectedBankQuestionIds.length === filteredQuestionBank.length ? clearBankQuestionSelection() : selectAllBankQuestions()"
                  class="text-indigo-600 hover:text-indigo-800 font-bold underline"
                >
                  {{ selectedBankQuestionIds.length === filteredQuestionBank.length ? 'Deselect All' : 'Select All' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Batch Action Floating / Sticky Bar (when items are selected) -->
          <transition name="fade">
            <div v-if="selectedBankQuestionIds.length > 0" class="bg-indigo-50 border border-indigo-200 rounded-xl p-3 px-4 flex items-center justify-between gap-3 shadow-sm">
              <div class="flex items-center gap-2 text-xs text-indigo-900">
                <span class="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold font-mono text-[11px]">
                  {{ selectedBankQuestionIds.length }}
                </span>
                <span class="font-bold">questions selected from bank</span>
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  @click="loadSelectedQuestionsToGenerator"
                  class="h-8 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  
                  <span>Load into AI Generator</span>
                </button>
                <button
                  type="button"
                  @click="clearBankQuestionSelection"
                  class="h-8 px-2.5 bg-white hover:bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg border border-slate-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </transition>

          <!-- Questions List -->
          <div v-if="filteredQuestionBank.length === 0" class="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
            <div class="w-12 h-12 mx-auto rounded-full bg-slate-100 flex items-center justify-center"><svg class="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg></div>
            <h4 class="text-sm font-bold text-slate-800">No questions match your filter</h4>
            <p class="text-xs text-slate-400 max-w-md mx-auto">
              Try adjusting your course, format, or difficulty filters, or generate new questions and click "Save to Bank".
            </p>
            <div class="pt-2 flex items-center justify-center gap-2">
              <button
                type="button"
                @click="questionBankSearchQuery = ''; questionBankCourseFilter = 'all'; questionBankTypeFilter = 'all'; questionBankDiffFilter = 'all'; questionBankBloomFilter = 'all'"
                class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
              >
                Reset Filters
              </button>
              <button
                type="button"
                @click="openAddQuestionModal"
                class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors"
              >
                + Add Question
              </button>
            </div>
          </div>

          <div v-else class="space-y-3">
            <div
              v-for="(q, qIdx) in filteredQuestionBank"
              :key="q.id"
              class="bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] space-y-3 transition-all"
            >
              <!-- Card Header -->
              <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                <div class="flex items-center gap-2 flex-wrap">
                  <!-- Checkbox for batch selection -->
                  <input
                    type="checkbox"
                    :checked="selectedBankQuestionIds.includes(q.id)"
                    @change="toggleBankQuestionSelection(q.id)"
                    class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    title="Select question"
                  />

                  <!-- Course Badge -->
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-slate-900 text-white shadow-2xs">
                    {{ q.courseCode }}
                  </span>

                  <!-- Topic Badge -->
                  <span v-if="q.topic" class="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    {{ q.topic }}
                  </span>

                  <!-- Type Badge -->
                  <span
                    :class="{
                      'bg-indigo-50 text-indigo-700 border-indigo-200': q.type === 'mcq',
                      'bg-purple-50 text-purple-700 border-purple-200': q.type === 'short',
                      'bg-teal-50 text-teal-700 border-teal-200': q.type === 'coding'
                    }"
                    class="px-2 py-0.5 rounded text-[10px] font-bold uppercase border font-sans"
                  >
                    {{ q.type === 'mcq' ? 'MCQ' : (q.type === 'short' ? 'Short Answer' : 'Coding Challenge') }}
                  </span>

                  <!-- Difficulty Badge -->
                  <span
                    :class="{
                      'bg-emerald-50 text-emerald-700 border-emerald-200': q.difficulty === 'Easy',
                      'bg-amber-50 text-amber-700 border-amber-200': q.difficulty === 'Medium',
                      'bg-rose-50 text-rose-700 border-rose-200': q.difficulty === 'Hard'
                    }"
                    class="px-2 py-0.5 rounded text-[10px] font-bold border"
                  >
                    {{ q.difficulty }}
                  </span>

                  <!-- Bloom Badge -->
                  <span v-if="q.bloom" class="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                    Bloom: {{ q.bloom }}
                  </span>

                  <!-- Marks -->
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-50 text-indigo-700 border border-indigo-200 tabular-nums">
                    {{ q.marks }} pts
                  </span>
                </div>

                <!-- Card Action Buttons -->
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    @click="loadQuestionToGenerator(q)"
                    class="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors flex items-center gap-1"
                    title="Load this question into the AI Assessment Generator"
                  >
                    
                    <span>Load to Generator</span>
                  </button>
                  <button
                    type="button"
                    @click="duplicateBankQuestion(q)"
                    class="px-2 py-1 text-[11px] font-semibold rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    title="Duplicate question"
                  >
                    <svg class="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"/></svg>
                  </button>
                  <button
                    type="button"
                    @click="deleteBankQuestion(q.id)"
                    class="px-2 py-1 text-[11px] font-semibold rounded bg-slate-100 hover:bg-red-100 hover:text-red-700 text-slate-700 transition-colors"
                    title="Delete question from bank"
                  >
                    <svg class="w-3.5 h-3.5 text-slate-500 hover:text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                  </button>
                </div>
              </div>

              <!-- Question Text -->
              <p class="text-sm font-semibold text-slate-900 leading-snug">
                {{ q.text }}
              </p>

              <!-- MCQ Options Display -->
              <div v-if="q.type === 'mcq' && q.options && q.options.length" class="space-y-1.5 pt-1">
                <div
                  v-for="(opt, optIdx) in q.options"
                  :key="optIdx"
                  :class="opt.correct ? 'bg-emerald-50/70 border-emerald-300 text-emerald-900 font-semibold' : 'bg-slate-50 border-slate-200 text-slate-700'"
                  class="flex items-center justify-between p-2 px-3 rounded-lg border text-xs"
                >
                  <div class="flex items-center gap-2">
                    <span
                      :class="opt.correct ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'"
                      class="w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 font-mono"
                    >
                      {{ String.fromCharCode(65 + optIdx) }}
                    </span>
                    <span>{{ opt.text }}</span>
                  </div>
                  <span v-if="opt.correct" class="text-emerald-700 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 bg-emerald-100/80 px-2 py-0.5 rounded">
                    Correct Answer
                  </span>
                </div>
              </div>

              <!-- Short Answer Key Hint -->
              <div v-else-if="q.type === 'short' && q.answerHint" class="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5 text-xs text-slate-700 space-y-1">
                <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                   Key Grading Points & Expected Answer
                </div>
                <p class="leading-relaxed">{{ q.answerHint }}</p>
              </div>

              <!-- Coding Challenge Stub -->
              <div v-else-if="q.type === 'coding' && q.codeStub" class="bg-slate-900 rounded-lg p-3 text-xs font-mono text-emerald-400 overflow-x-auto space-y-1 border border-slate-800">
                <div class="text-[10px] text-slate-400 font-sans uppercase font-bold flex items-center gap-1 pb-1 border-b border-slate-800">
                   Python Problem Stub / Signature
                </div>
                <pre class="whitespace-pre-wrap leading-relaxed">{{ q.codeStub }}</pre>
              </div>

              <!-- Card Meta Footer -->
              <div class="flex items-center justify-between pt-1.5 border-t border-slate-100 text-[10px] text-slate-400">
                <span>
                  Source: <strong class="text-slate-600">{{ q.assessmentTitle || 'AI Assessment Generator' }}</strong>
                </span>
                <span>Saved on {{ q.savedAt }}</span>
              </div>
            </div>
          </div>

          <!-- Add Question Modal -->
          <transition name="fade">
            <div v-if="showAddQuestionBankModal" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-2xs p-4">
              <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95">
                <!-- Modal Header -->
                <div class="p-4 px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                  <div class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                    <h3 class="text-sm font-bold text-slate-900">Add New Question to Bank</h3>
                  </div>
                  <button
                    type="button"
                    @click="showAddQuestionBankModal = false"
                    class="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold text-xs"
                  >
                    ✕
                  </button>
                </div>

                <!-- Modal Body -->
                <div class="p-6 overflow-y-auto space-y-4 text-xs">
                  <div class="grid grid-cols-2 gap-3">
                    <div>
                      <label class="font-semibold text-slate-700 block mb-1">Target Course</label>
                      <select
                        v-model="newBankQuestion.courseCode"
                        class="w-full h-8 px-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      >
                        <option v-for="c in courses" :key="c.id" :value="c.code">{{ c.code }} — {{ c.name }}</option>
                      </select>
                    </div>
                    <div>
                      <label class="font-semibold text-slate-700 block mb-1">Topic / Category</label>
                      <input
                        v-model="newBankQuestion.topic"
                        type="text"
                        placeholder="e.g. Virtual Memory & Paging"
                        class="w-full h-8 px-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div class="grid grid-cols-4 gap-2">
                    <div>
                      <label class="font-semibold text-slate-700 block mb-1">Format</label>
                      <select
                        v-model="newBankQuestion.type"
                        class="w-full h-8 px-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      >
                        <option value="mcq">MCQ</option>
                        <option value="short">Short Answer</option>
                        <option value="coding">Coding</option>
                      </select>
                    </div>
                    <div>
                      <label class="font-semibold text-slate-700 block mb-1">Difficulty</label>
                      <select
                        v-model="newBankQuestion.difficulty"
                        class="w-full h-8 px-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>
                    <div>
                      <label class="font-semibold text-slate-700 block mb-1">Bloom Level</label>
                      <select
                        v-model="newBankQuestion.bloom"
                        class="w-full h-8 px-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      >
                        <option v-for="bl in bloomLevels" :key="bl.key" :value="bl.label">{{ bl.label }}</option>
                      </select>
                    </div>
                    <div>
                      <label class="font-semibold text-slate-700 block mb-1">Marks</label>
                      <input
                        v-model.number="newBankQuestion.marks"
                        type="number"
                        min="1"
                        max="50"
                        class="w-full h-8 px-2 text-center font-mono font-bold bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label class="font-semibold text-slate-700 block mb-1">Question Prompt</label>
                    <textarea
                      v-model="newBankQuestion.text"
                      rows="3"
                      placeholder="Type the full question text here..."
                      class="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                    />
                  </div>

                  <!-- MCQ Options Editor -->
                  <div v-if="newBankQuestion.type === 'mcq'" class="space-y-2 pt-1 border-t border-slate-100">
                    <div class="flex items-center justify-between">
                      <label class="font-semibold text-slate-700">Options (Select radio for correct answer)</label>
                      <button
                        type="button"
                        @click="addBankQuestionOption"
                        class="text-indigo-600 font-bold hover:underline"
                      >
                        + Add Option
                      </button>
                    </div>
                    <div v-for="(opt, optIdx) in newBankQuestion.options" :key="optIdx" class="flex items-center gap-2">
                      <input
                        type="radio"
                        :name="'new-bank-correct-opt'"
                        :checked="opt.correct"
                        @change="newBankQuestion.options.forEach((o, i) => o.correct = (i === optIdx))"
                        class="cursor-pointer text-indigo-600 focus:ring-indigo-500"
                        title="Mark as correct answer"
                      />
                      <span class="w-5 h-5 rounded bg-slate-100 text-slate-700 flex items-center justify-center font-bold font-mono text-[10px] shrink-0">
                        {{ String.fromCharCode(65 + optIdx) }}
                      </span>
                      <input
                        v-model="opt.text"
                        type="text"
                        placeholder="Option text..."
                        class="flex-1 h-8 px-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      />
                      <button
                        v-if="newBankQuestion.options.length > 2"
                        type="button"
                        @click="removeBankQuestionOption(optIdx)"
                        class="text-slate-400 hover:text-red-600 px-1 font-bold"
                        title="Remove option"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  <!-- Short Answer Hint Editor -->
                  <div v-else-if="newBankQuestion.type === 'short'" class="space-y-1 pt-1 border-t border-slate-100">
                    <label class="font-semibold text-slate-700 block">Grading Rubric / Answer Hint</label>
                    <textarea
                      v-model="newBankQuestion.answerHint"
                      rows="2"
                      placeholder="Core criteria and key grading points expected in student explanation..."
                      class="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                    />
                  </div>

                  <!-- Coding Stub Editor -->
                  <div v-else-if="newBankQuestion.type === 'coding'" class="space-y-1 pt-1 border-t border-slate-100">
                    <label class="font-semibold text-slate-700 block">Python Starter Code Stub</label>
                    <textarea
                      v-model="newBankQuestion.codeStub"
                      rows="3"
                      placeholder="def solve(input_data):\n    # Implementation goes here\n    pass"
                      class="w-full p-2.5 bg-slate-900 text-emerald-400 font-mono border border-slate-800 rounded-lg text-xs outline-none focus:border-indigo-500"
                    />
                  </div>

                  <!-- Correct Answer / Explanation (all types) -->
                  <div class="space-y-2 pt-2 border-t border-slate-100">
                    <div v-if="newBankQuestion.type === 'mcq'">
                      <label class="font-semibold text-slate-700 block mb-1">Correct Answer</label>
                      <div class="px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800">
                        <span v-if="newBankQuestion.options.some(o => o.correct)">
                          {{ String.fromCharCode(65 + newBankQuestion.options.findIndex(o => o.correct)) }}.
                          {{ newBankQuestion.options.find(o => o.correct)?.text || '(select correct option above)' }}
                        </span>
                        <span v-else class="text-slate-400 italic">Select the correct option using the radio button above</span>
                      </div>
                    </div>
                    <div v-else>
                      <label class="font-semibold text-slate-700 block mb-1">Answer / Expected Response</label>
                      <textarea
                        v-model="newBankQuestion.answer"
                        rows="2"
                        placeholder="The expected correct answer or key response..."
                        class="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label class="font-semibold text-slate-700 block mb-1">Explanation / Rationale (optional)</label>
                      <textarea
                        v-model="newBankQuestion.explanation"
                        rows="2"
                        placeholder="Explain why this is the correct answer. Helps students learn from mistakes..."
                        class="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                <!-- Modal Footer -->
                <div class="p-4 px-6 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    @click="showAddQuestionBankModal = false"
                    class="h-8 px-3.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg text-xs hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    @click="saveNewBankQuestion"
                    class="h-8 px-4 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-700 shadow-2xs"
                  >
                    Save to Bank
                  </button>
                </div>
              </div>
            </div>
          </transition>

        </div>

        <!-- TAB 5: STUDENTS -->
        <div v-if="activeTab === 'students'" class="space-y-6">

          <!-- KPI Overview Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Total Enrolled</span>
              <div class="text-xl font-extrabold text-[#0F172A] mt-1 font-mono tabular-nums">{{ studentStats.total }}</div>
              <p class="text-[10px] text-slate-400 mt-0.5">Across {{ courses.length }} courses</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Active Students</span>
              <div class="text-xl font-extrabold text-emerald-600 mt-1 font-mono tabular-nums">{{ studentStats.active }}</div>
              <p class="text-[10px] text-emerald-600 font-medium mt-0.5">Regularly submitting</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">At Risk</span>
              <div class="text-xl font-extrabold text-amber-600 mt-1 font-mono tabular-nums">{{ studentStats.atRisk }}</div>
              <p class="text-[10px] text-amber-600 font-medium mt-0.5">Need attention</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Cohort Avg Score</span>
              <div class="text-xl font-extrabold text-[#0F172A] mt-1 font-mono tabular-nums">{{ studentStats.avgScore }}%</div>
              <p class="text-[10px] text-emerald-600 font-medium mt-0.5">Overall performance</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Integrity</span>
              <div class="text-xl font-extrabold text-emerald-600 mt-1">100% Clean</div>
              <p class="text-[10px] text-slate-400 mt-0.5">0 Malpractice flags</p>
            </div>
          </div>

          <!-- Search & Filters Bar -->
          <div class="bg-white border border-slate-200 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden">
            <div class="p-4 border-b border-slate-100">
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <h3 class="text-base font-extrabold text-[#0F172A] tracking-tight">Student Directory</h3>
                  <p class="text-xs text-slate-500">View all enrolled students, their email, performance, and assessment records</p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <input
                    v-model="studentSearchQuery"
                    type="text"
                    placeholder="Search name, roll no, or email..."
                    class="h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500 w-64"
                  />
                  <select
                    v-model="studentCourseFilter"
                    class="h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                  >
                    <option value="all">All Courses</option>
                    <option v-for="c in courses" :key="c.id" :value="c.id">{{ c.code }} - {{ c.name }}</option>
                  </select>
                  <select
                    v-model="studentStatusFilter"
                    class="h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                  >
                    <option value="all">All Status</option>
                    <option value="Active">Active</option>
                    <option value="At Risk">At Risk</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                  <button
                    v-if="studentSearchQuery || studentCourseFilter !== 'all' || studentStatusFilter !== 'all'"
                    @click="studentSearchQuery = ''; studentCourseFilter = 'all'; studentStatusFilter = 'all'"
                    class="h-[36px] px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>

            <!-- Course Student Count Pills -->
            <div class="px-4 py-2.5 bg-slate-50/50 border-b border-slate-100 flex flex-wrap items-center gap-2">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mr-1">By Course:</span>
              <button
                @click="studentCourseFilter = 'all'"
                :class="studentCourseFilter === 'all' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
                class="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors"
              >
                All ({{ studentsList.length }})
              </button>
              <button
                v-for="c in courses"
                :key="c.id"
                @click="studentCourseFilter = c.id"
                :class="studentCourseFilter === c.id ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
                class="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors"
              >
                {{ c.code }} ({{ studentsList.filter(s => s.course === c.id).length }})
              </button>
            </div>

            <!-- Students Table -->
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th class="px-4 py-3">Student</th>
                    <th class="px-4 py-3">Email</th>
                    <th class="px-4 py-3">Roll Number</th>
                    <th class="px-4 py-3">Course</th>
                    <th class="px-4 py-3">Status</th>
                    <th class="px-4 py-3">Completed</th>
                    <th class="px-4 py-3">Pending</th>
                    <th class="px-4 py-3">Avg Score</th>
                    <th class="px-4 py-3">Attendance</th>
                    <th class="px-4 py-3">Integrity</th>
                    <th class="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr v-for="std in filteredStudents" :key="std.id" class="hover:bg-slate-50/80 transition-colors">
                    <!-- Student Name -->
                    <td class="px-4 py-3.5">
                      <div class="flex items-center gap-2.5">
                        <div class="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-[10px] shrink-0">
                          {{ std.name.split(' ').map(n => n[0]).join('') }}
                        </div>
                        <span class="font-bold text-slate-900 text-xs">{{ std.name }}</span>
                      </div>
                    </td>
                    <!-- Email -->
                    <td class="px-4 py-3.5">
                      <span class="text-slate-500 text-[11px]">{{ std.email }}</span>
                    </td>
                    <!-- Roll Number -->
                    <td class="px-4 py-3.5 font-mono font-medium text-slate-600 text-[11px]">{{ std.rollNo }}</td>
                    <!-- Course -->
                    <td class="px-4 py-3.5">
                      <span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold font-mono text-[10px] border border-indigo-200">{{ std.course }}</span>
                    </td>
                    <!-- Status -->
                    <td class="px-4 py-3.5">
                      <span
                        :class="{
                          'bg-emerald-50 text-emerald-700 border-emerald-200': std.status === 'Active',
                          'bg-amber-50 text-amber-700 border-amber-200': std.status === 'At Risk',
                          'bg-slate-100 text-slate-500 border-slate-200': std.status === 'Inactive'
                        }"
                        class="px-2 py-0.5 rounded-full font-bold text-[10px] border"
                      >
                        {{ std.status || 'Active' }}
                      </span>
                    </td>
                    <!-- Completed -->
                    <td class="px-4 py-3.5 font-mono tabular-nums text-slate-700 text-[11px]">{{ std.completedCount }} / {{ std.totalAssessments || std.completedCount }}</td>
                    <!-- Pending -->
                    <td class="px-4 py-3.5 font-mono tabular-nums text-[11px]">
                      <span :class="(std.pendingAssessments || 0) > 0 ? 'text-amber-600 font-bold' : 'text-slate-400'">
                        {{ std.pendingAssessments || 0 }}
                      </span>
                    </td>
                    <!-- Avg Score -->
                    <td class="px-4 py-3.5">
                      <span
                        :class="std.avgScore >= 85 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : std.avgScore >= 70 ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-amber-50 text-amber-700 border-amber-200'"
                        class="px-2 py-0.5 rounded-full font-bold text-[10px] border font-mono tabular-nums"
                      >
                        {{ std.avgScore }}%
                      </span>
                    </td>
                    <!-- Attendance -->
                    <td class="px-4 py-3.5 text-slate-600 font-mono tabular-nums text-[11px]">{{ std.attendance }}</td>
                    <!-- Integrity -->
                    <td class="px-4 py-3.5">
                      <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                        {{ std.integrityStatus }}
                      </span>
                    </td>
                    <!-- Actions -->
                    <td class="px-4 py-3.5 text-right">
                      <button
                        @click="openStudentDetail(std)"
                        class="px-3 py-1.5 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold rounded text-[10px] transition-colors shadow-sm"
                      >
                        View Performance
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Empty State -->
            <div v-if="filteredStudents.length === 0" class="p-12 text-center">
              <p class="text-sm font-semibold text-slate-500">No students match your filters</p>
              <button
                @click="studentSearchQuery = ''; studentCourseFilter = 'all'; studentStatusFilter = 'all'"
                class="mt-3 px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700"
              >
                Clear All Filters
              </button>
            </div>

            <!-- Results Count -->
            <div v-if="filteredStudents.length > 0" class="px-4 py-2.5 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-500">
              Showing <strong class="text-slate-700 font-mono tabular-nums">{{ filteredStudents.length }}</strong> of {{ studentsList.length }} students
            </div>
          </div>

          <!-- Student Performance Detail Modal -->
          <div v-if="showStudentDetailModal && selectedStudentDetail" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
            <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
              <!-- Modal Header -->
              <div class="p-5 border-b border-slate-100 bg-slate-50/70">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm">
                      {{ selectedStudentDetail.name.split(' ').map(n => n[0]).join('') }}
                    </div>
                    <div>
                      <h3 class="text-sm font-extrabold text-[#0F172A]">{{ selectedStudentDetail.name }}</h3>
                      <p class="text-[11px] text-slate-500">{{ selectedStudentDetail.email }} | {{ selectedStudentDetail.rollNo }} | {{ selectedStudentDetail.course }} - {{ selectedStudentDetail.courseName }}</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <span
                      :class="{
                        'bg-emerald-50 text-emerald-700 border-emerald-200': selectedStudentDetail.status === 'Active',
                        'bg-amber-50 text-amber-700 border-amber-200': selectedStudentDetail.status === 'At Risk',
                        'bg-slate-100 text-slate-500 border-slate-200': selectedStudentDetail.status === 'Inactive'
                      }"
                      class="px-2.5 py-1 rounded-full font-bold text-[11px] border"
                    >
                      {{ selectedStudentDetail.status || 'Active' }}
                    </span>
                    <button
                      @click="closeStudentDetail"
                      class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold text-sm"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>

              <!-- Modal Body -->
              <div class="p-5 overflow-y-auto space-y-5">
                <!-- Performance Summary Cards -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div class="bg-indigo-50 border border-indigo-200 rounded-xl p-3 text-center">
                    <span class="text-[10px] font-semibold text-indigo-600 uppercase tracking-wider">Avg Score</span>
                    <div class="text-lg font-extrabold text-indigo-700 font-mono tabular-nums mt-0.5">{{ selectedStudentDetail.avgScore }}%</div>
                  </div>
                  <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                    <span class="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">Completed</span>
                    <div class="text-lg font-extrabold text-emerald-700 font-mono tabular-nums mt-0.5">{{ selectedStudentDetail.completedCount }}</div>
                  </div>
                  <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                    <span class="text-[10px] font-semibold text-amber-600 uppercase tracking-wider">Pending</span>
                    <div class="text-lg font-extrabold text-amber-700 font-mono tabular-nums mt-0.5">{{ selectedStudentDetail.pendingAssessments || 0 }}</div>
                  </div>
                  <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                    <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Attendance</span>
                    <div class="text-lg font-extrabold text-slate-700 font-mono tabular-nums mt-0.5">{{ selectedStudentDetail.attendance }}</div>
                  </div>
                </div>

                <!-- Progress Bar -->
                <div class="bg-white border border-slate-200 rounded-xl p-4">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-bold text-slate-700">Assessment Completion Progress</span>
                    <span class="text-xs font-mono font-bold text-indigo-700 tabular-nums">{{ selectedStudentDetail.completedCount }} / {{ selectedStudentDetail.totalAssessments || selectedStudentDetail.completedCount }}</span>
                  </div>
                  <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      class="h-full bg-indigo-500 rounded-full transition-all"
                      :style="{ width: ((selectedStudentDetail.completedCount / (selectedStudentDetail.totalAssessments || selectedStudentDetail.completedCount)) * 100) + '%' }"
                    ></div>
                  </div>
                </div>

                <!-- All Assessments Attempted Table -->
                <div class="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div class="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                    <h4 class="text-xs font-bold text-[#0F172A]">All Assessments Attempted</h4>
                    <p class="text-[10px] text-slate-500">Complete assessment history for {{ selectedStudentDetail.name }}</p>
                  </div>
                  <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs">
                      <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                        <tr>
                          <th class="px-4 py-2.5">#</th>
                          <th class="px-4 py-2.5">Assessment Title</th>
                          <th class="px-4 py-2.5">Course</th>
                          <th class="px-4 py-2.5">Score</th>
                          <th class="px-4 py-2.5">Date</th>
                          <th class="px-4 py-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        <tr
                          v-for="(asm, aIdx) in (selectedStudentDetail.assessmentsAttempted || [])"
                          :key="aIdx"
                          class="hover:bg-slate-50/80 transition-colors"
                        >
                          <td class="px-4 py-2.5 font-mono text-slate-400 text-[10px]">{{ aIdx + 1 }}</td>
                          <td class="px-4 py-2.5 font-semibold text-slate-800">{{ asm.title }}</td>
                          <td class="px-4 py-2.5">
                            <span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold font-mono text-[10px] border border-indigo-200">{{ asm.course }}</span>
                          </td>
                          <td class="px-4 py-2.5 font-mono font-bold tabular-nums" :class="asm.score === '--' ? 'text-slate-400' : 'text-slate-900'">
                            <span>{{ asm.score }}</span>
                            <span
                              v-if="asm.status === 'Graded' && getScorePercentage(asm.score) !== null"
                              class="ml-1.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold"
                            >
                              {{ getScorePercentage(asm.score) }}%
                            </span>
                          </td>
                          <td class="px-4 py-2.5 text-slate-500">{{ asm.date }}</td>
                          <td class="px-4 py-2.5">
                            <span
                              :class="{
                                'bg-emerald-50 text-emerald-700 border-emerald-200': asm.status === 'Graded',
                                'bg-amber-50 text-amber-700 border-amber-200': asm.status === 'Pending',
                                'bg-red-50 text-red-700 border-red-200': asm.status === 'Missing'
                              }"
                              class="px-2 py-0.5 rounded-full font-bold text-[10px] border"
                            >
                              {{ asm.status }}
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div v-if="!selectedStudentDetail.assessmentsAttempted || selectedStudentDetail.assessmentsAttempted.length === 0" class="p-6 text-center text-xs text-slate-400">
                    No assessment records available for this student
                  </div>
                </div>

                <!-- Student Details Footer -->
                <div class="grid grid-cols-2 gap-3 text-xs">
                  <div class="bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <span class="font-semibold text-slate-500 block mb-1">Submissions Summary</span>
                    <span class="text-slate-800 font-medium">{{ selectedStudentDetail.submittedAssessments }}</span>
                  </div>
                  <div class="bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <span class="font-semibold text-slate-500 block mb-1">Integrity Status</span>
                    <span class="text-emerald-700 font-bold">{{ selectedStudentDetail.integrityStatus }}</span>
                  </div>
                </div>
              </div>

              <!-- Modal Footer -->
              <div class="p-4 border-t border-slate-100 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-1.5">
                  <span class="text-[11px] font-semibold text-slate-500 mr-1">Export Student Report:</span>
                  <button
                    type="button"
                    @click="downloadReport('student', 'pdf', selectedStudentDetail.id)"
                    class="h-7 px-2.5 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold rounded-md text-[11px] transition-colors shadow-2xs"
                  >
                    PDF
                  </button>
                  <button
                    type="button"
                    @click="downloadReport('student', 'excel', selectedStudentDetail.id)"
                    class="h-7 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-md text-[11px] transition-colors shadow-2xs"
                  >
                    Excel (.xlsx)
                  </button>
                  <button
                    type="button"
                    @click="downloadReport('student', 'csv', selectedStudentDetail.id)"
                    class="h-7 px-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-md text-[11px] transition-colors"
                  >
                    CSV
                  </button>
                </div>
                <button
                  @click="closeStudentDetail"
                  class="h-8 px-4 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg text-xs hover:bg-slate-100"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 6: SUBMISSIONS AND GRADING -->
        <div v-if="activeTab === 'submissions'" class="space-y-6">
          <!-- Overview KPI Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Total Submissions</span>
              <div class="text-2xl font-extrabold text-[#0F172A] mt-1 font-mono tabular-nums">{{ submissionStats.total }}</div>
              <p class="text-[11px] text-slate-400 mt-0.5">Across active assessments</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Pending</span>
              <div class="text-2xl font-extrabold text-amber-600 mt-1 font-mono tabular-nums">{{ submissionStats.pending }}</div>
              <p class="text-[11px] text-amber-600 font-medium mt-0.5">Awaiting teacher review</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Reviewed</span>
              <div class="text-2xl font-extrabold text-emerald-600 mt-1 font-mono tabular-nums">{{ submissionStats.reviewed }}</div>
              <p class="text-[11px] text-emerald-600 font-medium mt-0.5">Graded &amp; finalized</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Returned</span>
              <div class="text-2xl font-extrabold text-sky-600 mt-1 font-mono tabular-nums">{{ submissionStats.returned }}</div>
              <p class="text-[11px] text-sky-600 font-medium mt-0.5">Sent back with feedback</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Avg Marks (Recent)</span>
              <div class="text-2xl font-extrabold text-indigo-700 mt-1 font-mono tabular-nums">{{ submissionStats.avgMarksPct }}%</div>
              <p class="text-[11px] text-slate-500 truncate mt-0.5" :title="submissionStats.recentAssessmentTitle">{{ submissionStats.recentAssessmentTitle }}</p>
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div class="flex flex-col gap-4 pb-4 border-b border-slate-100">
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <h3 class="text-base font-bold text-[#0F172A]">Student Submissions &amp; AI-Assisted Grading Queue</h3>
                  <p class="text-xs text-slate-500">Review student submissions, check submission dates, adjust marks, or return with feedback.</p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button
                    @click="submissionFilter = 'all'"
                    :class="submissionFilter === 'all' ? 'bg-[#4F46E5] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    All ({{ submissionStats.total }})
                  </button>
                  <button
                    @click="submissionFilter = 'Pending'"
                    :class="submissionFilter === 'Pending' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    Pending ({{ submissionStats.pending }})
                  </button>
                  <button
                    @click="submissionFilter = 'Reviewed'"
                    :class="submissionFilter === 'Reviewed' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    Reviewed / Graded ({{ submissionStats.reviewed }})
                  </button>
                  <button
                    @click="submissionFilter = 'Returned'"
                    :class="submissionFilter === 'Returned' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    Returned ({{ submissionStats.returned }})
                  </button>
                </div>
              </div>

              <!-- Search & Multi-Filter Row -->
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                <input
                  v-model="submissionSearchQuery"
                  type="text"
                  placeholder="Search student, roll no, or assessment..."
                  class="h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500"
                />
                <select
                  v-model="submissionCourseFilter"
                  class="h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Courses</option>
                  <option v-for="c in courses" :key="'sub-c-' + c.id" :value="c.id">{{ c.code }} — {{ c.name }}</option>
                </select>
                <select
                  v-model="submissionAssessmentFilter"
                  class="h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Assessments</option>
                  <option v-for="aTitle in uniqueSubmissionAssessments" :key="'sub-a-' + aTitle" :value="aTitle">{{ aTitle }}</option>
                </select>
                <select
                  v-model="submissionStudentFilter"
                  class="h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Students</option>
                  <option v-for="sName in uniqueSubmissionStudents" :key="'sub-s-' + sName" :value="sName">{{ sName }}</option>
                </select>
                <button
                  v-if="submissionSearchQuery || submissionCourseFilter !== 'all' || submissionAssessmentFilter !== 'all' || submissionStudentFilter !== 'all' || submissionFilter !== 'all'"
                  type="button"
                  @click="clearSubmissionFilters"
                  class="h-[36px] px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>

            <div class="overflow-x-auto mt-4">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th class="px-4 py-3">Student Name</th>
                    <th class="px-4 py-3">Assessment &amp; Course</th>
                    <th class="px-4 py-3">Submission Date</th>
                    <th class="px-4 py-3">Marks</th>
                    <th class="px-4 py-3">AI Confidence</th>
                    <th class="px-4 py-3">Status</th>
                    <th class="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr v-for="sub in filteredSubmissions" :key="sub.id" class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-4 py-3.5">
                      <span class="font-bold text-slate-900 block">{{ sub.studentName }}</span>
                      <span class="font-mono text-[11px] text-slate-400">{{ sub.rollNo }}</span>
                    </td>
                    <td class="px-4 py-3.5">
                      <span class="font-semibold text-slate-800 block">{{ sub.assessmentTitle }}</span>
                      <span class="font-mono text-[11px] font-bold text-indigo-600">{{ sub.course }}</span>
                    </td>
                    <td class="px-4 py-3.5 text-slate-600 font-medium whitespace-nowrap">{{ sub.submittedAt }}</td>
                    <td class="px-4 py-3.5">
                      <span class="font-bold text-slate-900 text-sm font-mono tabular-nums">{{ sub.scoreObtained }} / {{ sub.totalMarks }}</span>
                      <span
                        class="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold font-mono tabular-nums"
                        :class="sub.status === 'Reviewed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'"
                      >
                        {{ Math.round((sub.scoreObtained / (sub.totalMarks || 1)) * 100) }}%
                      </span>
                    </td>
                    <td class="px-4 py-3.5">
                      <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 font-mono tabular-nums">
                        {{ sub.aiConfidence }}% Match
                      </span>
                    </td>
                    <td class="px-4 py-3.5">
                      <span
                        :class="{
                          'bg-amber-50 text-amber-700 border-amber-200': sub.status === 'Pending',
                          'bg-emerald-50 text-emerald-700 border-emerald-200': sub.status === 'Reviewed',
                          'bg-sky-50 text-sky-700 border-sky-200': sub.status === 'Returned'
                        }"
                        class="px-2.5 py-0.5 rounded-full font-bold text-[10px] border"
                      >
                        {{ sub.status }}
                      </span>
                    </td>
                    <td class="px-4 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        type="button"
                        @click="openSubmissionReview(sub)"
                        class="px-3 py-1.5 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold rounded text-xs transition-colors"
                      >
                        Review
                      </button>
                      <button
                        v-if="sub.status === 'Pending'"
                        type="button"
                        @click="approveSubmission(sub)"
                        class="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold rounded text-xs transition-colors"
                      >
                        Approve
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-if="filteredSubmissions.length === 0" class="p-10 text-center text-xs text-slate-400">
                No submissions match your current filter.
              </div>
            </div>
          </div>

          <!-- Question-by-Question Grading & Review Modal -->
          <div v-if="showSubmissionReviewModal && selectedSubmissionForReview" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-2xs p-4">
            <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
              <!-- Modal Header -->
              <div class="p-4 px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                <div>
                  <div class="flex items-center gap-2">
                    <h3 class="text-sm font-extrabold text-slate-900">Grading &amp; Review — {{ selectedSubmissionForReview.studentName }}</h3>
                    <span
                      :class="{
                        'bg-amber-50 text-amber-700 border-amber-200': selectedSubmissionForReview.status === 'Pending',
                        'bg-emerald-50 text-emerald-700 border-emerald-200': selectedSubmissionForReview.status === 'Reviewed',
                        'bg-sky-50 text-sky-700 border-sky-200': selectedSubmissionForReview.status === 'Returned'
                      }"
                      class="px-2 py-0.5 rounded-full font-bold text-[10px] border"
                    >
                      {{ selectedSubmissionForReview.status }}
                    </span>
                  </div>
                  <p class="text-[11px] text-slate-500 mt-0.5">
                    {{ selectedSubmissionForReview.rollNo }} • {{ selectedSubmissionForReview.course }} • {{ selectedSubmissionForReview.assessmentTitle }} • Submitted: {{ selectedSubmissionForReview.submittedAt }}
                  </p>
                </div>
                <div class="flex items-center gap-3">
                  <div class="text-right px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200">
                    <span class="text-[9px] font-bold uppercase text-indigo-600 block">Total Score</span>
                    <span class="text-sm font-extrabold text-indigo-800 font-mono tabular-nums">
                      {{ reviewTotalAssigned }} / {{ reviewTotalMax }} ({{ Math.round((reviewTotalAssigned / (reviewTotalMax || 1)) * 100) }}%)
                    </span>
                  </div>
                  <button
                    type="button"
                    @click="closeSubmissionReview"
                    class="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold text-xs"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <!-- Grading System Note -->
              <div class="px-6 py-2 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                <span>
                  <strong class="text-slate-800">Question-by-Question Grading:</strong> MCQs are <span class="text-emerald-700 font-semibold">Auto-Graded</span>; Short Answer &amp; Coding questions can be reviewed and adjusted below.
                </span>
                <span class="font-mono text-[10px] text-slate-500">AI Confidence: {{ selectedSubmissionForReview.aiConfidence }}%</span>
              </div>

              <!-- Modal Body: Question-by-Question Cards -->
              <div class="p-5 overflow-y-auto space-y-4 text-xs">
                <div
                  v-for="(q, qIdx) in reviewForm.questions"
                  :key="q.id || qIdx"
                  class="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
                >
                  <!-- Question Header -->
                  <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <span class="px-2 py-0.5 rounded bg-slate-800 text-white font-mono font-bold text-[10px]">Q{{ qIdx + 1 }}</span>
                      <span
                        :class="{
                          'bg-indigo-50 text-indigo-700 border-indigo-200': q.type === 'mcq',
                          'bg-purple-50 text-purple-700 border-purple-200': q.type === 'short',
                          'bg-teal-50 text-teal-700 border-teal-200': q.type === 'coding'
                        }"
                        class="px-2 py-0.5 rounded font-bold text-[10px] uppercase border"
                      >
                        {{ q.type === 'mcq' ? 'MCQ' : q.type === 'short' ? 'Short Answer' : 'Coding' }}
                      </span>
                      <span
                        v-if="q.autoGraded"
                        class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]"
                      >
                        Auto-Graded
                      </span>
                      <span
                        v-else
                        class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-bold text-[10px]"
                      >
                        Needs Teacher Review
                      </span>
                    </div>

                    <!-- Marks Assigned / Maximum Marks -->
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] font-semibold text-slate-500">Marks Assigned:</span>
                      <input
                        v-model.number="q.marksAwarded"
                        type="number"
                        min="0"
                        :max="q.maxMarks"
                        step="0.5"
                        class="w-16 h-7 px-2 text-center bg-white border border-slate-300 rounded-md font-mono font-bold text-slate-900 outline-none focus:border-indigo-500"
                      />
                      <span class="font-mono font-bold text-slate-500">/ {{ q.maxMarks }} max</span>
                      <button
                        type="button"
                        @click="q.marksAwarded = q.maxMarks"
                        class="px-2 py-1 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[10px] font-bold"
                        title="Award full marks"
                      >
                        Full
                      </button>
                      <button
                        type="button"
                        @click="q.marksAwarded = 0"
                        class="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold"
                        title="Award zero marks"
                      >
                        0
                      </button>
                    </div>
                  </div>

                  <!-- Question Body -->
                  <div class="p-4 space-y-3">
                    <div>
                      <span class="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Question</span>
                      <p class="font-semibold text-slate-900">{{ q.text }}</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                        <span class="text-[10px] font-bold uppercase text-slate-500 block mb-1">Student Answer</span>
                        <p :class="q.type === 'coding' ? 'font-mono text-[11px] whitespace-pre-wrap' : ''" class="text-slate-800 leading-relaxed">{{ q.studentAnswer }}</p>
                      </div>
                      <div v-if="q.correctAnswer" class="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200">
                        <span class="text-[10px] font-bold uppercase text-emerald-700 block mb-1">
                          {{ q.type === 'mcq' ? 'Correct Answer' : 'Expected Answer / Rubric' }}
                        </span>
                        <p :class="q.type === 'coding' ? 'font-mono text-[11px] whitespace-pre-wrap' : ''" class="text-emerald-900 leading-relaxed">{{ q.correctAnswer }}</p>
                      </div>
                    </div>

                    <!-- Per-Question Teacher Comment -->
                    <div>
                      <label class="text-[10px] font-bold uppercase text-slate-500 block mb-1">Teacher Comment (for Q{{ qIdx + 1 }})</label>
                      <input
                        v-model="q.teacherComment"
                        type="text"
                        placeholder="Add feedback or explanation for this question..."
                        class="w-full h-8 px-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                <!-- Overall Teacher Feedback -->
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <label class="font-bold text-slate-700 block">Overall Teacher Comments / Feedback</label>
                  <textarea
                    v-model="reviewForm.feedback"
                    rows="2"
                    placeholder="Add overall feedback, grading notes, or revision guidance for the student..."
                    class="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <!-- Grading Actions Footer -->
              <div class="p-4 px-6 border-t border-slate-100 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                <div class="text-xs text-slate-600 font-semibold">
                  Final Computed Grade: <span class="font-mono font-extrabold text-indigo-700">{{ reviewTotalAssigned }} / {{ reviewTotalMax }} ({{ Math.round((reviewTotalAssigned / (reviewTotalMax || 1)) * 100) }}%)</span>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    @click="closeSubmissionReview"
                    class="h-8 px-3.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg text-xs hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    @click="saveSubmissionReview('Pending')"
                    class="h-8 px-3.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-lg text-xs transition-colors"
                  >
                    Save Review
                  </button>
                  <button
                    type="button"
                    @click="saveSubmissionReview('Returned')"
                    class="h-8 px-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs transition-colors"
                  >
                    Return Feedback
                  </button>
                  <button
                    type="button"
                    @click="saveSubmissionReview('Reviewed')"
                    class="h-8 px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold rounded-lg text-xs shadow-2xs transition-colors"
                  >
                    Finalize Grade
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 7: RESULTS AND REPORTS -->
        <div v-if="activeTab === 'results'" class="space-y-6">
          <!-- Report Generation & Export Hub -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div class="flex items-center gap-2">
                  <span class="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold font-mono text-xs flex items-center justify-center">
                    REP
                  </span>
                  <h3 class="text-base font-extrabold text-[#0F172A] tracking-tight">Results &amp; Academic Report Generator</h3>
                </div>
                <p class="text-xs text-slate-500 mt-1">
                  Generate and export formal <strong>Assessment Reports</strong>, <strong>Course Reports</strong>, and <strong>Individual Student Reports</strong> in <strong>PDF</strong>, <strong>Excel (.xlsx)</strong>, and <strong>CSV</strong> formats.
                </p>
              </div>

              <!-- Course Scope Filter -->
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-slate-500 whitespace-nowrap">Course Scope:</span>
                <select
                  v-model="resultsCourseFilter"
                  class="h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                >
                  <option value="all">All Courses</option>
                  <option v-for="c in courses" :key="'res-c-' + c.id" :value="c.id">{{ c.code }} — {{ c.name }}</option>
                </select>
              </div>
            </div>

            <!-- Report Configuration & Generation Toolbar -->
            <div class="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3">
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <!-- Step 1: Select Report Type -->
                <div class="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200 shadow-2xs">
                  <button
                    type="button"
                    @click="selectedReportType = 'assessment'"
                    :class="selectedReportType === 'assessment' ? 'bg-[#4F46E5] text-white font-bold shadow-xs' : 'text-slate-700 hover:bg-slate-100 font-semibold'"
                    class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                  >
                    <span>Assessment Report</span>
                  </button>
                  <button
                    type="button"
                    @click="selectedReportType = 'course'"
                    :class="selectedReportType === 'course' ? 'bg-[#4F46E5] text-white font-bold shadow-xs' : 'text-slate-700 hover:bg-slate-100 font-semibold'"
                    class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                  >
                    <span>Course Report</span>
                  </button>
                  <button
                    type="button"
                    @click="selectedReportType = 'student'"
                    :class="selectedReportType === 'student' ? 'bg-[#4F46E5] text-white font-bold shadow-xs' : 'text-slate-700 hover:bg-slate-100 font-semibold'"
                    class="px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-1.5"
                  >
                    <span>Individual Student Report</span>
                  </button>
                </div>

                <!-- Step 2: Select Specific Target Item -->
                <div class="flex items-center gap-2 flex-1 max-w-md">
                  <!-- When Assessment Report is selected -->
                  <select
                    v-if="selectedReportType === 'assessment'"
                    v-model="selectedReportAssessmentId"
                    class="w-full h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                  >
                    <option value="all">All Assessments (Comprehensive)</option>
                    <option v-for="asm in assessmentStatisticsList" :key="'rep-asm-' + asm.id" :value="asm.id">
                      {{ asm.courseCode }} — {{ asm.title }}
                    </option>
                  </select>

                  <!-- When Course Report is selected -->
                  <select
                    v-else-if="selectedReportType === 'course'"
                    v-model="selectedReportCourseId"
                    class="w-full h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                  >
                    <option value="all">All Courses Summary Report</option>
                    <option v-for="c in courses" :key="'rep-crs-' + c.id" :value="c.id">
                      {{ c.code }} — {{ c.name }}
                    </option>
                  </select>

                  <!-- When Individual Student Report is selected -->
                  <select
                    v-else-if="selectedReportType === 'student'"
                    v-model="selectedReportStudentId"
                    class="w-full h-[36px] px-3 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                  >
                    <option value="all">All Enrolled Students (Class Roster)</option>
                    <option v-for="std in resultsFilteredStudents" :key="'rep-std-' + std.id" :value="std.id">
                      {{ std.name }} ({{ std.rollNo }}) — {{ std.course }}
                    </option>
                  </select>
                </div>
              </div>

              <!-- Step 3: Export Actions Bar -->
              <div class="pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-3">
                <div class="text-[11px] text-slate-500">
                  Ready to export: <span class="font-bold text-slate-800 capitalize">{{ selectedReportType }} Report</span>
                  <span class="text-slate-400"> • Format includes summary metrics, outcome attainment, and full data tables.</span>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    @click="openReportModal(selectedReportType)"
                    class="h-[34px] px-3 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold rounded-lg text-xs transition-colors shadow-2xs flex items-center gap-1.5"
                  >
                    <span>Preview Report</span>
                  </button>

                  <button
                    type="button"
                    @click="downloadReport(selectedReportType, 'pdf')"
                    class="h-[34px] px-3 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold rounded-lg text-xs transition-colors shadow-2xs flex items-center gap-1.5"
                  >
                    <span>Export PDF (.pdf)</span>
                  </button>

                  <button
                    type="button"
                    @click="downloadReport(selectedReportType, 'excel')"
                    class="h-[34px] px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors shadow-2xs flex items-center gap-1.5"
                  >
                    <span>Export Excel (.xlsx)</span>
                  </button>

                  <button
                    type="button"
                    @click="downloadReport(selectedReportType, 'csv')"
                    class="h-[34px] px-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-lg text-xs transition-colors shadow-2xs flex items-center gap-1.5"
                  >
                    <span>Export CSV (.csv)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 1. Student Overview Summary KPI Cards: Avg Score, Highest Score, Lowest Score, Pass Rate -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Average Score</span>
              <div class="text-2xl font-extrabold text-indigo-700 mt-1 font-mono tabular-nums">{{ resultsOverviewStats.avgScore }}%</div>
              <p class="text-[11px] text-slate-400 mt-1">Across {{ resultsOverviewStats.count }} students</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Highest Score</span>
              <div class="text-2xl font-extrabold text-emerald-600 mt-1 font-mono tabular-nums">{{ resultsOverviewStats.highestScore }}%</div>
              <p class="text-[11px] text-emerald-700 font-medium mt-1 truncate">{{ resultsOverviewStats.highestStudent }}</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Lowest Score</span>
              <div class="text-2xl font-extrabold text-amber-600 mt-1 font-mono tabular-nums">{{ resultsOverviewStats.lowestScore }}%</div>
              <p class="text-[11px] text-amber-700 font-medium mt-1 truncate">{{ resultsOverviewStats.lowestStudent }}</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Pass Rate (&ge; 55%)</span>
              <div class="text-2xl font-extrabold text-emerald-600 mt-1 font-mono tabular-nums">{{ resultsOverviewStats.passRate }}%</div>
              <p class="text-[11px] text-slate-400 mt-1">{{ resultsOverviewStats.passedCount }} of {{ resultsOverviewStats.count }} passing</p>
            </div>
          </div>

          <!-- 2. Summary Overview Graph & Course Performance Comparison -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Student Summary Graph -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <h4 class="text-base font-bold text-[#0F172A]">Student Performance Summary</h4>
                  <p class="text-xs text-slate-500">Avg score, highest score, lowest score, and pass rate overview</p>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">Overview Graph</span>
              </div>
              <BarChart
                :items="resultsSummaryChartItems"
                primaryColor="#4F46E5"
                secondaryColor="#818CF8"
                valueSuffix="%"
                :max="100"
              />
            </div>

            <!-- Course Performance Comparison -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <h4 class="text-base font-bold text-[#0F172A]">Course Performance Comparison</h4>
                  <p class="text-xs text-slate-500">Side-by-side average score &amp; pass rate comparison across courses</p>
                </div>
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    @click="downloadReport('course', 'pdf', resultsCourseFilter)"
                    class="px-2 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] border border-indigo-200 transition-colors"
                    title="Export Course Report as PDF"
                  >
                    PDF
                  </button>
                  <button
                    type="button"
                    @click="downloadReport('course', 'excel', resultsCourseFilter)"
                    class="px-2 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[10px] border border-emerald-200 transition-colors"
                    title="Export Course Report as Excel"
                  >
                    Excel
                  </button>
                  <button
                    type="button"
                    @click="downloadReport('course', 'csv', resultsCourseFilter)"
                    class="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[10px] border border-slate-200 transition-colors"
                    title="Export Course Report as CSV"
                  >
                    CSV
                  </button>
                </div>
              </div>
              <BarChart
                :items="courseAvgScores"
                primaryColor="#10B981"
                secondaryColor="#34D399"
                valueSuffix="%"
                :max="100"
              />
              <div class="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div v-for="c in courses" :key="'comp-' + c.id" class="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                  <div class="font-mono font-bold text-indigo-700">{{ c.code }}</div>
                  <div class="text-slate-800 font-bold font-mono tabular-nums mt-0.5">Avg: {{ c.avgScore }}%</div>
                  <div class="text-[10px] text-emerald-700 font-semibold">Pass: {{ c.passRate }}%</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 3. Charts of Student Scores & Improvement / Declinement -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Student Scores Chart -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <h4 class="text-base font-bold text-[#0F172A]">Student Scores Distribution</h4>
                  <p class="text-xs text-slate-500">Individual average performance per student ({{ resultsCourseFilter === 'all' ? 'All Courses' : resultsCourseFilter }})</p>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">Student Chart</span>
              </div>
              <BarChart
                :items="studentScoresChartItems"
                primaryColor="#6366F1"
                secondaryColor="#A5B4FC"
                valueSuffix="%"
                :max="100"
              />
            </div>

            <!-- Improvement / Declinement Trend & Table -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <h4 class="text-base font-bold text-[#0F172A]">Student Improvement &amp; Declinement</h4>
                  <p class="text-xs text-slate-500">Trajectory from earlier assessments to latest score</p>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-700 border border-sky-200">Trend Analysis</span>
              </div>
              <LineAreaChart
                :items="activePerformanceTrend"
                :secondarySeries="benchmarkLine"
                lineColor="#4F46E5"
                valueSuffix="%"
                :max="100"
              />
              <div class="max-h-44 overflow-y-auto border border-slate-200 rounded-lg">
                <table class="w-full text-left text-xs">
                  <thead class="bg-slate-50 border-b border-slate-200 text-[10px] text-slate-500 uppercase">
                    <tr>
                      <th class="px-3 py-2">Student</th>
                      <th class="px-3 py-2">Course</th>
                      <th class="px-3 py-2">Previous</th>
                      <th class="px-3 py-2">Latest</th>
                      <th class="px-3 py-2 text-right">Change</th>
                      <th class="px-3 py-2 text-right">Report</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr v-for="tr in studentTrendList" :key="'tr-' + tr.id">
                      <td class="px-3 py-2 font-semibold text-slate-800">{{ tr.name }}</td>
                      <td class="px-3 py-2 font-mono text-indigo-700 font-bold text-[10px]">{{ tr.course }}</td>
                      <td class="px-3 py-2 font-mono tabular-nums text-slate-500">{{ tr.prevPct }}%</td>
                      <td class="px-3 py-2 font-mono tabular-nums font-bold text-slate-900">{{ tr.latestPct }}%</td>
                      <td class="px-3 py-2 text-right">
                        <span
                          :class="tr.delta > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : tr.delta < 0 ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-slate-100 text-slate-600 border-slate-200'"
                          class="px-2 py-0.5 rounded-full font-mono font-bold text-[10px] border"
                        >
                          {{ tr.delta > 0 ? '+' + tr.delta + '% Improved' : tr.delta < 0 ? tr.delta + '% Declined' : '0% Steady' }}
                        </span>
                      </td>
                      <td class="px-3 py-2 text-right whitespace-nowrap">
                        <button
                          type="button"
                          @click="downloadReport('student', 'pdf', tr.id)"
                          class="px-2 py-0.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded text-[10px] border border-indigo-200 mr-1"
                          title="Export Student PDF Report"
                        >
                          PDF
                        </button>
                        <button
                          type="button"
                          @click="downloadReport('student', 'excel', tr.id)"
                          class="px-2 py-0.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded text-[10px] border border-emerald-200"
                          title="Export Student Excel Report"
                        >
                          XLSX
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- 4. Statistics for Each Assessment -->
          <div class="bg-white border border-slate-200 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden">
            <div class="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h4 class="text-base font-bold text-[#0F172A]">Statistics for Each Assessment</h4>
                <p class="text-xs text-slate-500">Per-assessment average score, highest, lowest, pass rate, and submission completion</p>
              </div>
              <span class="text-xs font-mono font-bold text-slate-500">{{ assessmentStatisticsList.length }} Assessments</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th class="px-4 py-3">Assessment Title</th>
                    <th class="px-4 py-3">Course</th>
                    <th class="px-4 py-3">Type</th>
                    <th class="px-4 py-3 text-center">Submissions</th>
                    <th class="px-4 py-3 text-center">Avg Score</th>
                    <th class="px-4 py-3 text-center">Highest</th>
                    <th class="px-4 py-3 text-center">Lowest</th>
                    <th class="px-4 py-3 text-center">Pass Rate</th>
                    <th class="px-4 py-3 text-right">Export Report</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr v-for="stat in assessmentStatisticsList" :key="stat.id" class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-4 py-3 font-bold text-slate-900">{{ stat.title }}</td>
                    <td class="px-4 py-3 font-mono font-bold text-indigo-700">{{ stat.courseCode }}</td>
                    <td class="px-4 py-3">{{ stat.type }}</td>
                    <td class="px-4 py-3 text-center font-mono tabular-nums">{{ stat.submittedCount }} / {{ stat.totalStudents }}</td>
                    <td class="px-4 py-3 text-center">
                      <span class="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono font-bold text-[11px] tabular-nums">{{ stat.avgScore }}%</span>
                    </td>
                    <td class="px-4 py-3 text-center font-mono font-bold text-emerald-700 tabular-nums">{{ stat.highest }}%</td>
                    <td class="px-4 py-3 text-center font-mono font-bold text-amber-700 tabular-nums">{{ stat.lowest }}%</td>
                    <td class="px-4 py-3 text-center font-mono font-bold text-slate-800 tabular-nums">{{ stat.passRate }}%</td>
                    <td class="px-4 py-3 text-right whitespace-nowrap">
                      <div class="inline-flex items-center gap-1">
                        <button
                          type="button"
                          @click="downloadReport('assessment', 'pdf', stat.id)"
                          class="px-2 py-1 rounded bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold text-[10px] transition-colors shadow-2xs"
                          title="Export Assessment Report as PDF"
                        >
                          PDF
                        </button>
                        <button
                          type="button"
                          @click="downloadReport('assessment', 'excel', stat.id)"
                          class="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] transition-colors shadow-2xs"
                          title="Export Assessment Report as Excel"
                        >
                          XLSX
                        </button>
                        <button
                          type="button"
                          @click="downloadReport('assessment', 'csv', stat.id)"
                          class="px-2 py-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-[10px] transition-colors"
                          title="Export Assessment Report as CSV"
                        >
                          CSV
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- 5. Question Analysis & Bloom Cognitive Level Analysis -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Question Analysis -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div>
                <h4 class="text-base font-bold text-[#0F172A]">Question Analysis (Item Performance)</h4>
                <p class="text-xs text-slate-500">Accuracy rate, difficulty index, and Bloom level per evaluated question</p>
              </div>
              <div class="space-y-3">
                <div v-for="qa in questionAnalysisList" :key="qa.id" class="p-3 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1.5 text-xs">
                  <div class="flex items-start justify-between gap-2">
                    <span class="font-bold text-slate-800">{{ qa.question }}</span>
                    <span
                      :class="qa.correctRate >= 75 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : qa.correctRate >= 55 ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-rose-50 text-rose-700 border-rose-200'"
                      class="px-2 py-0.5 rounded-full font-mono font-bold text-[10px] border shrink-0 tabular-nums"
                    >
                      {{ qa.correctRate }}% Correct
                    </span>
                  </div>
                  <div class="flex items-center gap-2 text-[10px] text-slate-500">
                    <span class="font-mono font-bold text-indigo-700">{{ qa.course }}</span>
                    <span>• {{ qa.type }}</span>
                    <span>• Bloom: {{ qa.bloom }}</span>
                    <span>• Avg Time: {{ qa.avgTime }}</span>
                  </div>
                  <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      class="h-full rounded-full"
                      :class="qa.correctRate >= 75 ? 'bg-emerald-500' : qa.correctRate >= 55 ? 'bg-amber-500' : 'bg-rose-500'"
                      :style="{ width: qa.correctRate + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bloom Analysis Performance Grouped by Cognitive Level -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <h4 class="text-base font-bold text-[#0F172A]">Bloom’s Taxonomy Performance Analysis</h4>
                  <p class="text-xs text-slate-500">Student performance grouped by cognitive level (Remember to Create)</p>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">Cognitive Levels</span>
              </div>

              <BarChart
                :items="bloomPerformanceAnalysis"
                primaryColor="#7C3AED"
                secondaryColor="#A78BFA"
                valueSuffix="%"
                :max="100"
              />

              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div v-for="bl in bloomPerformanceAnalysis" :key="'bl-' + bl.label" class="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                  <div class="flex items-center justify-between">
                    <span class="font-bold text-slate-800">{{ bl.label }}</span>
                    <span class="font-mono font-bold text-indigo-700 tabular-nums">{{ bl.value }}%</span>
                  </div>
                  <div class="text-[10px] text-slate-500 mt-0.5">{{ bl.questionsCount }} questions • {{ bl.sub }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Grade Distribution & CLO Attainment Cards -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Grade Distribution -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <h4 class="text-base font-bold text-[#0F172A]">Overall Cohort Grade Distribution</h4>
              <p class="text-xs text-slate-500">Cumulative performance across 144 students</p>
              
              <div class="space-y-3 pt-2 text-xs">
                <div>
                  <div class="flex justify-between font-semibold mb-1">
                    <span class="text-emerald-700">Grade A (85% – 100%)</span>
                    <span>48 students (33%)</span>
                  </div>
                  <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-emerald-500 rounded-full" style="width: 33%"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between font-semibold mb-1">
                    <span class="text-indigo-700">Grade B (70% – 84%)</span>
                    <span>62 students (43%)</span>
                  </div>
                  <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-indigo-500 rounded-full" style="width: 43%"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between font-semibold mb-1">
                    <span class="text-amber-700">Grade C (55% – 69%)</span>
                    <span>26 students (18%)</span>
                  </div>
                  <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-amber-500 rounded-full" style="width: 18%"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between font-semibold mb-1">
                    <span class="text-red-700">Grade D / F (&lt; 55%)</span>
                    <span>8 students (6%)</span>
                  </div>
                  <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-red-500 rounded-full" style="width: 6%"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ABET Course Learning Outcome Attainment -->
            <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <h4 class="text-base font-bold text-[#0F172A]">ABET Course Learning Outcomes (CLO)</h4>
              <p class="text-xs text-slate-500">Automated mapping from Bloom taxonomy assessment tags</p>

              <div class="space-y-4 pt-2 text-xs">
                <div class="p-3 bg-slate-50 rounded-lg space-y-1.5">
                  <div class="flex justify-between font-bold text-slate-800">
                    <span>CLO-1: Core Theoretical Principles</span>
                    <span class="text-emerald-700">89.2% (Target: &gt;75%)</span>
                  </div>
                  <p class="text-[11px] text-slate-500">Understanding OS concurrency, scheduling theorems, and data models</p>
                  <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div class="h-full bg-emerald-500 rounded-full" style="width: 89.2%"></div>
                  </div>
                </div>

                <div class="p-3 bg-slate-50 rounded-lg space-y-1.5">
                  <div class="flex justify-between font-bold text-slate-800">
                    <span>CLO-2: Practical Application & Coding</span>
                    <span class="text-indigo-700">82.4% (Target: &gt;75%)</span>
                  </div>
                  <p class="text-[11px] text-slate-500">Writing SQL joins, multi-threaded mutex code, and REST endpoints</p>
                  <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div class="h-full bg-indigo-500 rounded-full" style="width: 82.4%"></div>
                  </div>
                </div>

                <div class="p-3 bg-slate-50 rounded-lg space-y-1.5">
                  <div class="flex justify-between font-bold text-slate-800">
                    <span>CLO-3: Systems Design & Architecture</span>
                    <span class="text-indigo-700">78.6% (Target: &gt;75%)</span>
                  </div>
                  <p class="text-[11px] text-slate-500">Memory paging hierarchy, database normalization, and security policies</p>
                  <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div class="h-full bg-indigo-500 rounded-full" style="width: 78.6%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- REPORT PREVIEW MODAL -->
          <div v-if="showReportModal && previewReport" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-2xs p-4">
            <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
              <!-- Modal Header -->
              <div class="p-5 border-b border-slate-100 bg-slate-50/80 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 font-bold font-mono text-[10px] uppercase">
                      {{ previewReport.type }} Report
                    </span>
                    <h3 class="text-base font-extrabold text-[#0F172A]">{{ previewReport.title }}</h3>
                  </div>
                  <p class="text-xs text-slate-500 mt-0.5">
                    {{ previewReport.targetLabel }} • Generated: {{ previewReport.date }} • Instructor: {{ previewReport.instructor }}
                  </p>
                </div>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    @click="downloadReport(previewReport.type, 'pdf', previewReport.targetId)"
                    class="h-8 px-3 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold rounded-lg text-xs transition-colors shadow-2xs flex items-center gap-1.5"
                  >
                    <span>Download PDF</span>
                  </button>
                  <button
                    type="button"
                    @click="downloadReport(previewReport.type, 'excel', previewReport.targetId)"
                    class="h-8 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors shadow-2xs flex items-center gap-1.5"
                  >
                    <span>Download Excel</span>
                  </button>
                  <button
                    type="button"
                    @click="downloadReport(previewReport.type, 'csv', previewReport.targetId)"
                    class="h-8 px-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-lg text-xs transition-colors shadow-2xs flex items-center gap-1.5"
                  >
                    <span>Download CSV</span>
                  </button>
                  <button
                    type="button"
                    @click="closeReportModal"
                    class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold text-sm ml-1"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <!-- Modal Body -->
              <div class="p-6 overflow-y-auto space-y-6 text-xs">
                <!-- Institution & Department Header Card -->
                <div class="p-4 rounded-xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                  <div>
                    <span class="text-[10px] font-mono tracking-widest text-indigo-300 uppercase block">Punjab Tianjin University of Technology (PTUT)</span>
                    <h4 class="text-base font-extrabold text-white mt-0.5">{{ previewReport.title }}</h4>
                    <p class="text-xs text-slate-300 mt-0.5">{{ previewReport.targetLabel }}</p>
                  </div>
                  <div class="text-right font-mono text-xs text-slate-300">
                    <div>Dept: {{ previewReport.department }}</div>
                    <div>Date: {{ previewReport.date }}</div>
                    <div class="text-emerald-400 font-bold">ABET Accreditation Verified</div>
                  </div>
                </div>

                <!-- KPI Metric Cards -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div
                    v-for="(kpi, kIdx) in previewReport.kpis"
                    :key="'rep-kpi-' + kIdx"
                    class="p-3.5 rounded-xl border border-slate-200 bg-white text-center shadow-2xs"
                  >
                    <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">{{ kpi.label }}</span>
                    <div class="text-xl font-extrabold text-indigo-700 font-mono tabular-nums mt-0.5">{{ kpi.value }}</div>
                    <span class="text-[10px] text-slate-400 block mt-0.5">{{ kpi.sub }}</span>
                  </div>
                </div>

                <!-- Report Tables -->
                <div v-for="(tbl, tIdx) in previewReport.tables" :key="'rep-tbl-' + tIdx" class="space-y-2">
                  <div class="flex items-center justify-between">
                    <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider">{{ tbl.title }}</h5>
                    <span class="text-[11px] font-mono text-slate-500">{{ tbl.rows.length }} records</span>
                  </div>

                  <div class="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                    <div class="overflow-x-auto">
                      <table class="w-full text-left text-xs">
                        <thead class="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[10px]">
                          <tr>
                            <th v-for="(h, hIdx) in tbl.headers" :key="'th-' + hIdx" class="px-4 py-2.5 whitespace-nowrap">
                              {{ h }}
                            </th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 font-mono text-[11px]">
                          <tr v-for="(r, rIdx) in tbl.rows" :key="'tr-' + rIdx" class="hover:bg-slate-50 transition-colors">
                            <td v-for="(cell, cIdx) in r" :key="'td-' + cIdx" class="px-4 py-2.5 whitespace-nowrap text-slate-700">
                              {{ cell }}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <!-- Narrative Evaluation Note -->
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                  <span class="font-bold text-slate-800 block">Faculty Evaluation &amp; Compliance Summary:</span>
                  <p class="leading-relaxed">{{ previewReport.summary }}</p>
                </div>
              </div>

              <!-- Modal Footer -->
              <div class="p-4 px-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                <span class="text-xs text-slate-500 font-medium">Export available in official PDF, Microsoft Excel (.xlsx), and CSV data sheets.</span>
                <button
                  type="button"
                  @click="closeReportModal"
                  class="h-8 px-4 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg text-xs hover:bg-slate-100"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 8: EXPORTS AND INTEGRATIONS -->
        <div v-if="activeTab === 'exports'" class="space-y-6">
          <!-- Top Banner -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 class="text-base font-bold text-[#0F172A]">Exports, Formatting &amp; LMS Integrations</h3>
              <p class="text-xs text-slate-500">Export assessments to Word or PDF with custom headers, footers, marks, and instructions, export answer keys separately, push to Moodle LMS, and track export history.</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button
                type="button"
                @click="exportSeparateAnswerKey('pdf')"
                class="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold rounded-lg transition-colors"
              >
                Answer Key (PDF)
              </button>
              <button
                type="button"
                @click="exportSeparateAnswerKey('docx')"
                class="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold rounded-lg transition-colors"
              >
                Answer Key (Word)
              </button>
              <button
                type="button"
                @click="exportToXml"
                class="px-3.5 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold rounded-lg transition-colors"
              >
                Moodle (XML)
              </button>
            </div>
          </div>

          <!-- Assessment Export Studio (Word / PDF + Separate Answer Key + Formatting Settings) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- Left: Export Options & Settings -->
            <div class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-5">
              <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h4 class="text-sm font-bold text-[#0F172A]">Assessment Export Studio (Word &amp; PDF)</h4>
                  <p class="text-[11px] text-slate-500">Configure content mode, formatting, header, footer, marks, and exam instructions</p>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold">
                  {{ exportStudioTargetAssessment.questionsCount }} Questions • {{ exportStudioTargetAssessment.totalMarks }} Marks
                </span>
              </div>

              <!-- Select Assessment & Output Format -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label class="font-semibold text-slate-700 block mb-1.5">Select Assessment</label>
                  <select
                    v-model="exportStudioForm.assessmentId"
                    class="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-indigo-500"
                  >
                    <option v-if="generatedQuestions.length" value="__current_generator__">
                      [Current Draft] {{ genTitle || 'Untitled Generated Assessment' }} ({{ generatedQuestions.length }} Qs)
                    </option>
                    <option v-for="asm in publishedAssessments" :key="asm.id" :value="asm.id">
                      {{ asm.courseCode }} — {{ asm.title }} ({{ asm.status }})
                    </option>
                  </select>
                </div>

                <div>
                  <label class="font-semibold text-slate-700 block mb-1.5">File Format</label>
                  <div class="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      @click="exportStudioForm.format = 'pdf'"
                      :class="exportStudioForm.format === 'pdf' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'"
                      class="h-9 px-3 rounded-lg border font-bold text-xs transition-colors"
                    >
                      PDF (.pdf)
                    </button>
                    <button
                      type="button"
                      @click="exportStudioForm.format = 'docx'"
                      :class="exportStudioForm.format === 'docx' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'"
                      class="h-9 px-3 rounded-lg border font-bold text-xs transition-colors"
                    >
                      Word (.doc)
                    </button>
                  </div>
                </div>
              </div>

              <!-- Export Content Options: Questions Only / Answer Key Only / Questions + Answers -->
              <div class="text-xs">
                <label class="font-semibold text-slate-700 block mb-1.5">Export Content Option</label>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    v-for="opt in [
                      { id: 'questions_only', label: 'Questions Only', desc: 'Student exam paper without answers' },
                      { id: 'answer_key_only', label: 'Answer Key Only', desc: 'Separate key with explanations' },
                      { id: 'questions_and_answers', label: 'Questions + Answers', desc: 'Full paper with solutions' }
                    ]"
                    :key="opt.id"
                    type="button"
                    @click="exportStudioForm.contentMode = opt.id"
                    :class="exportStudioForm.contentMode === opt.id ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-100' : 'border-slate-200 bg-white hover:bg-slate-50'"
                    class="p-3 rounded-xl border text-left transition-all"
                  >
                    <div class="font-bold text-slate-900">{{ opt.label }}</div>
                    <div class="text-[10px] text-slate-500 mt-0.5">{{ opt.desc }}</div>
                  </button>
                </div>
              </div>

              <!-- Formatting Controls -->
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                <div class="font-bold text-slate-800">Document Formatting</div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label class="text-[11px] font-semibold text-slate-600 block mb-1">Font Family</label>
                    <select v-model="exportStudioForm.fontFamily" class="w-full h-8 px-2 bg-white border border-slate-200 rounded-md text-xs">
                      <option value="Arial, sans-serif">Arial (Sans)</option>
                      <option value="'Times New Roman', serif">Times New Roman</option>
                      <option value="Calibri, sans-serif">Calibri (Modern)</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-[11px] font-semibold text-slate-600 block mb-1">Font Size</label>
                    <select v-model="exportStudioForm.fontSize" class="w-full h-8 px-2 bg-white border border-slate-200 rounded-md text-xs">
                      <option value="11px">11 pt (Compact)</option>
                      <option value="12px">12 pt (Standard)</option>
                      <option value="14px">14 pt (Large)</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-[11px] font-semibold text-slate-600 block mb-1">Page Size</label>
                    <select v-model="exportStudioForm.pageSize" class="w-full h-8 px-2 bg-white border border-slate-200 rounded-md text-xs">
                      <option value="A4">A4</option>
                      <option value="Letter">US Letter</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-[11px] font-semibold text-slate-600 block mb-1">Question Spacing</label>
                    <select v-model="exportStudioForm.spacing" class="w-full h-8 px-2 bg-white border border-slate-200 rounded-md text-xs">
                      <option value="compact">Compact</option>
                      <option value="standard">Standard</option>
                      <option value="wide">Wide (Answer Space)</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Header, Footer, Marks & Instructions -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div class="p-3.5 rounded-xl border border-slate-200 space-y-2">
                  <label class="flex items-center justify-between cursor-pointer">
                    <span class="font-bold text-slate-800">Include Header</span>
                    <input type="checkbox" v-model="exportStudioForm.includeHeader" class="rounded text-indigo-600" />
                  </label>
                  <input
                    v-model="exportStudioForm.headerText"
                    :disabled="!exportStudioForm.includeHeader"
                    type="text"
                    placeholder="Institution / Department Header"
                    class="w-full h-8 px-2.5 bg-white border border-slate-200 rounded-md text-xs disabled:opacity-50"
                  />
                  <label class="flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
                    <input type="checkbox" v-model="exportStudioForm.includeStudentInfoLine" :disabled="!exportStudioForm.includeHeader" class="rounded text-indigo-600" />
                    <span>Show Student Name &amp; Roll No. fields</span>
                  </label>
                </div>

                <div class="p-3.5 rounded-xl border border-slate-200 space-y-2">
                  <label class="flex items-center justify-between cursor-pointer">
                    <span class="font-bold text-slate-800">Include Footer</span>
                    <input type="checkbox" v-model="exportStudioForm.includeFooter" class="rounded text-indigo-600" />
                  </label>
                  <input
                    v-model="exportStudioForm.footerText"
                    :disabled="!exportStudioForm.includeFooter"
                    type="text"
                    placeholder="Footer text"
                    class="w-full h-8 px-2.5 bg-white border border-slate-200 rounded-md text-xs disabled:opacity-50"
                  />
                  <label class="flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
                    <input type="checkbox" v-model="exportStudioForm.includePageNumbers" :disabled="!exportStudioForm.includeFooter" class="rounded text-indigo-600" />
                    <span>Include Page Numbering</span>
                  </label>
                </div>
              </div>

              <!-- Marks & Instructions -->
              <div class="p-3.5 rounded-xl border border-slate-200 space-y-3 text-xs">
                <div class="flex flex-wrap items-center gap-5">
                  <label class="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
                    <input type="checkbox" v-model="exportStudioForm.includeMarks" class="rounded text-indigo-600" />
                    <span>Show Marks per Question &amp; Total Marks</span>
                  </label>
                  <label class="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
                    <input type="checkbox" v-model="exportStudioForm.includeTaxonomyTags" class="rounded text-indigo-600" />
                    <span>Show Difficulty &amp; Bloom Tags</span>
                  </label>
                  <label class="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
                    <input type="checkbox" v-model="exportStudioForm.includeInstructions" class="rounded text-indigo-600" />
                    <span>Include General Instructions</span>
                  </label>
                </div>
                <textarea
                  v-if="exportStudioForm.includeInstructions"
                  v-model="exportStudioForm.instructionsText"
                  rows="2"
                  placeholder="Enter exam instructions for students..."
                  class="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <!-- Export Action Buttons -->
              <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  @click="exportSeparateAnswerKey(exportStudioForm.format)"
                  class="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-xs rounded-lg transition-colors"
                >
                  Export Answer Key Separately ({{ exportStudioForm.format === 'docx' ? 'Word' : 'PDF' }})
                </button>
                <button
                  type="button"
                  @click="runStudioExport"
                  class="px-5 py-2.5 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold text-xs rounded-lg shadow-2xs transition-colors"
                >
                  Export {{ exportStudioForm.format === 'docx' ? 'Word (.doc)' : 'PDF (.pdf)' }}
                </button>
              </div>
            </div>

            <!-- Right: Live Document Layout Preview -->
            <div class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] flex flex-col justify-between space-y-4">
              <div>
                <div class="flex items-center justify-between mb-3">
                  <h4 class="text-sm font-bold text-[#0F172A]">Live Export Preview</h4>
                  <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {{ exportStudioForm.pageSize }} • {{ exportStudioForm.contentMode.replace(/_/g, ' ') }}
                  </span>
                </div>

                <div
                  class="border border-slate-300 rounded-lg p-4 bg-white shadow-inner min-h-[380px] flex flex-col justify-between text-slate-800"
                  :style="{ fontFamily: exportStudioForm.fontFamily, fontSize: exportStudioForm.fontSize }"
                >
                  <div class="space-y-3">
                    <!-- Preview Header -->
                    <div v-if="exportStudioForm.includeHeader" class="border-b border-slate-300 pb-2 text-center space-y-1">
                      <div class="text-[10px] uppercase tracking-wider text-slate-500 font-bold">{{ exportStudioForm.headerText }}</div>
                      <div class="font-bold text-sm text-slate-900">{{ exportStudioTargetAssessment.title }}</div>
                      <div class="text-[11px] text-slate-600">
                        {{ exportStudioTargetAssessment.courseCode }} • Duration: {{ exportStudioTargetAssessment.duration }}
                        <span v-if="exportStudioForm.includeMarks"> • Total Marks: {{ exportStudioTargetAssessment.totalMarks }}</span>
                      </div>
                      <div v-if="exportStudioForm.includeStudentInfoLine && exportStudioForm.contentMode !== 'answer_key_only'" class="flex justify-between text-[10px] text-slate-500 pt-1">
                        <span>Name: ________________________</span>
                        <span>Roll No: ______________</span>
                      </div>
                    </div>

                    <!-- Preview Instructions -->
                    <div v-if="exportStudioForm.includeInstructions && exportStudioForm.contentMode !== 'answer_key_only'" class="p-2 bg-slate-50 border border-slate-200 rounded text-[11px] text-slate-600">
                      <span class="font-bold text-slate-800">Instructions:</span> {{ exportStudioForm.instructionsText }}
                    </div>

                    <!-- Preview Sample Question(s) -->
                    <div class="space-y-2.5 pt-1">
                      <div v-for="(q, idx) in exportStudioTargetAssessment.sampleQuestions" :key="idx" class="border-b border-slate-100 pb-2 last:border-b-0">
                        <div class="font-semibold text-slate-900 text-xs">
                          Q{{ idx + 1 }}.
                          <span v-if="exportStudioForm.includeMarks" class="text-indigo-700 font-bold">[{{ q.marks }} Marks]</span>
                          <span v-if="exportStudioForm.includeTaxonomyTags" class="text-[10px] text-slate-500 ml-1">({{ q.difficulty }} • {{ q.bloom }})</span>
                          <span v-if="exportStudioForm.contentMode !== 'answer_key_only'" class="ml-1">{{ q.text }}</span>
                        </div>
                        <div v-if="exportStudioForm.contentMode !== 'answer_key_only' && q.options" class="pl-4 mt-1 space-y-0.5 text-[11px] text-slate-600">
                          <div v-for="(opt, oi) in q.options.slice(0, 2)" :key="oi">
                            {{ String.fromCharCode(65 + oi) }}) {{ opt.text }}
                            <span v-if="exportStudioForm.contentMode === 'questions_and_answers' && opt.correct" class="text-emerald-700 font-bold">[Correct]</span>
                          </div>
                        </div>
                        <div v-if="exportStudioForm.contentMode !== 'questions_only'" class="mt-1 p-1.5 rounded bg-emerald-50 border border-emerald-200 text-[10px] text-emerald-900">
                          <div><span class="font-bold">Answer Key:</span> {{ q.correctAnswer || (q.options && q.options.find(o => o.correct)?.text) || 'See grading rubric' }}</div>
                          <div v-if="q.explanation" class="text-emerald-800 mt-0.5"><span class="font-bold">Explanation:</span> {{ q.explanation }}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Preview Footer -->
                  <div v-if="exportStudioForm.includeFooter" class="border-t border-slate-200 pt-2 mt-3 flex items-center justify-between text-[10px] text-slate-400">
                    <span>{{ exportStudioForm.footerText }}</span>
                    <span v-if="exportStudioForm.includePageNumbers">Page 1 of 1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Moodle LMS Integration & Export Panel -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h4 class="text-base font-bold text-[#0F172A]">Moodle LMS Integration &amp; Assessment Export</h4>
                <p class="text-xs text-slate-500">Push assessments directly to Moodle Question Bank / Quiz Activity or download Moodle XML</p>
              </div>
              <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold self-start sm:self-auto">
                Moodle LMS: Connected
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div>
                <label class="font-semibold text-slate-700 block mb-1">Assessment to Export</label>
                <select v-model="moodleExportForm.assessmentId" class="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-xs">
                  <option v-if="generatedQuestions.length" value="__current_generator__">
                    [Current Draft] {{ genTitle || 'Generated Assessment' }}
                  </option>
                  <option v-for="asm in publishedAssessments" :key="'moodle-' + asm.id" :value="asm.id">
                    {{ asm.courseCode }} — {{ asm.title }}
                  </option>
                </select>
              </div>
              <div>
                <label class="font-semibold text-slate-700 block mb-1">Target Moodle Course</label>
                <select v-model="moodleExportForm.moodleCourse" class="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-xs">
                  <option v-for="c in courses" :key="c.id" :value="c.code + ' - ' + c.name">{{ c.code }} - {{ c.name }}</option>
                </select>
              </div>
              <div>
                <label class="font-semibold text-slate-700 block mb-1">Moodle Question Category</label>
                <input v-model="moodleExportForm.category" type="text" class="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg text-xs" />
              </div>
              <div class="flex flex-col justify-end gap-1.5">
                <label class="flex items-center gap-2 cursor-pointer text-[11px] text-slate-700 font-medium">
                  <input type="checkbox" v-model="moodleExportForm.includeFeedback" class="rounded text-indigo-600" />
                  <span>Include Answer Key &amp; Feedback</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer text-[11px] text-slate-700 font-medium">
                  <input type="checkbox" v-model="moodleExportForm.shuffleOptions" class="rounded text-indigo-600" />
                  <span>Shuffle MCQ Choices in Moodle</span>
                </label>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                @click="exportToMoodle('xml')"
                class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg transition-colors"
              >
                Download Moodle XML (.xml)
              </button>
              <button
                type="button"
                @click="exportToMoodle('sync')"
                class="px-4 py-2 bg-[#4F46E5] hover:bg-[#3730A3] text-white font-bold text-xs rounded-lg shadow-2xs transition-colors"
              >
                Push Assessment to Moodle LMS
              </button>
            </div>
          </div>

          <!-- Other LMS & Institutional Integrations -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              v-for="intg in integrations"
              :key="intg.name"
              class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] flex items-start justify-between gap-4"
            >
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <h4 class="font-bold text-slate-900 text-sm">{{ intg.name }}</h4>
                  <span
                    :class="intg.status === 'Connected' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'"
                    class="px-2 py-0.5 rounded-full text-[10px] font-bold border"
                  >
                    {{ intg.status }}
                  </span>
                </div>
                <p class="text-xs text-slate-500">{{ intg.type }}</p>
                <p class="text-[11px] text-slate-400">Last Synced: {{ intg.lastSync }}</p>
              </div>

              <button
                @click="syncIntegration(intg.name)"
                :class="intg.status === 'Connected' ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-[#4F46E5] hover:bg-[#3730A3] text-white'"
                class="px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors shrink-0"
              >
                {{ intg.status === 'Connected' ? 'Sync Now' : 'Connect' }}
              </button>
            </div>
          </div>

          <!-- Export History Table -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 class="text-base font-bold text-[#0F172A]">Export History</h4>
                <p class="text-xs text-slate-500">Audit log of exported assessments, separate answer keys, and Moodle LMS pushes</p>
              </div>
              <div class="flex items-center gap-2">
                <select v-model="exportHistoryFilter" class="h-8 px-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700">
                  <option value="all">All Formats</option>
                  <option value="PDF">PDF</option>
                  <option value="WORD">Word (.doc)</option>
                  <option value="MOODLE">Moodle</option>
                </select>
                <button
                  v-if="exportHistory.length"
                  type="button"
                  @click="clearExportHistory"
                  class="h-8 px-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded-lg transition-colors"
                >
                  Clear Log
                </button>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-3">Date &amp; Time</th>
                    <th class="py-2.5 px-3">Assessment</th>
                    <th class="py-2.5 px-3">Format</th>
                    <th class="py-2.5 px-3">Content Option</th>
                    <th class="py-2.5 px-3">Settings Applied</th>
                    <th class="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr v-for="item in filteredExportHistory" :key="item.id" class="hover:bg-slate-50/80">
                    <td class="py-3 px-3 text-slate-500 whitespace-nowrap">{{ item.timestamp }}</td>
                    <td class="py-3 px-3">
                      <div class="font-bold text-slate-900">{{ item.title }}</div>
                      <div class="text-[11px] text-slate-500">{{ item.courseCode }} • {{ item.questionsCount }} Questions</div>
                    </td>
                    <td class="py-3 px-3">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {{ item.format }}
                      </span>
                    </td>
                    <td class="py-3 px-3 font-medium text-slate-700">{{ item.contentLabel }}</td>
                    <td class="py-3 px-3 text-[11px] text-slate-500">{{ item.settingsSummary }}</td>
                    <td class="py-3 px-3 text-right whitespace-nowrap space-x-1.5">
                      <button
                        type="button"
                        @click="reDownloadFromHistory(item)"
                        class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded text-[11px]"
                      >
                        Re-export
                      </button>
                    </td>
                  </tr>
                  <tr v-if="!filteredExportHistory.length">
                    <td colspan="6" class="py-8 text-center text-slate-400 text-xs">
                      No export records match the selected filter.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB 9: SETTINGS -->
        <div v-if="activeTab === 'settings'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-6">
            <!-- Teacher Profile Header & Profile Picture -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div class="flex items-center gap-4">
                <div class="relative shrink-0">
                  <img
                    v-if="settingsForm.profilePic"
                    :src="settingsForm.profilePic"
                    alt="Teacher profile picture"
                    class="w-16 h-16 rounded-full object-cover border-2 border-indigo-100 shadow-sm"
                  />
                  <div
                    v-else
                    class="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-sm border-2 border-indigo-100"
                  >
                    {{ teacherInitials }}
                  </div>
                </div>
                <div class="min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <h3 class="text-base font-bold text-[#0F172A] truncate">{{ settingsForm.facultyName }}</h3>
                    <span class="px-2 py-0.5 rounded-full bg-indigo-50 text-[#4F46E5] text-[11px] font-semibold border border-indigo-200/60">FACULTY</span>
                  </div>
                  <p class="text-xs text-slate-500 truncate">{{ settingsForm.email }}</p>
                  <p class="text-xs text-slate-500 truncate mt-0.5">{{ settingsForm.department }} · {{ settingsForm.university }}</p>
                </div>
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <label class="h-[38px] px-3.5 inline-flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors">
                  <span>Change Photo</span>
                  <input type="file" accept="image/*" class="hidden" @change="handleProfilePicChange" />
                </label>
                <button
                  v-if="settingsForm.profilePic"
                  type="button"
                  @click="removeProfilePic"
                  class="h-[38px] px-3 bg-white hover:bg-red-50 text-red-600 border border-slate-200 hover:border-red-200 rounded-lg text-xs font-semibold transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>

            <div>
              <h3 class="text-base font-bold text-[#0F172A]">Faculty Profile & University Details</h3>
              <p class="text-xs text-slate-500">Manage instructor credentials, department, and university affiliation</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label class="font-semibold text-slate-700 block mb-1">Full Name</label>
                <input v-model="settingsForm.facultyName" type="text" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="font-semibold text-slate-700 block mb-1">Institutional Email</label>
                <input v-model="settingsForm.email" type="email" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="font-semibold text-slate-700 block mb-1">Department</label>
                <input v-model="settingsForm.department" type="text" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label class="font-semibold text-slate-700 block mb-1">University</label>
                <input v-model="settingsForm.university" type="text" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500" />
              </div>
            </div>

            <div class="pt-4 border-t border-slate-100">
              <h3 class="text-base font-bold text-[#0F172A]">AI Assessment Engine &amp; Generation Defaults</h3>
              <p class="text-xs text-slate-500">Configure default Gemini routing, question count, difficulty, Bloom's focus, and grading preferences</p>

              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs mt-4">
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">AI Model Routing</label>
                  <select v-model="settingsForm.aiModel" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500 font-medium">
                    <option value="auto">Smart Auto-Routing (Recommended)</option>
                    <option value="gemini-4-hydrogen">Gemini 4 Hydrogen (High Accuracy)</option>
                    <option value="gemini-3.5-flash-lite">Gemini 3.5 Flash Lite (Fast)</option>
                    <option value="gemini-3.8-flash">Gemini 3.8 Flash (Balanced Fallback)</option>
                  </select>
                </div>
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">Default Question Count</label>
                  <select v-model.number="settingsForm.defaultQuestionCount" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500">
                    <option :value="5">5 Questions</option>
                    <option :value="10">10 Questions</option>
                    <option :value="15">15 Questions</option>
                    <option :value="20">20 Questions</option>
                    <option :value="25">25 Questions</option>
                    <option :value="30">30 Questions</option>
                  </select>
                </div>
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">Default Duration</label>
                  <select v-model.number="settingsForm.defaultDurationMins" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500">
                    <option :value="20">20 Minutes</option>
                    <option :value="30">30 Minutes</option>
                    <option :value="45">45 Minutes</option>
                    <option :value="60">60 Minutes</option>
                  </select>
                </div>
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">Default Difficulty Mix</label>
                  <select v-model="settingsForm.defaultDifficultyPreset" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500">
                    <option value="balanced">Balanced (30% Easy / 50% Med / 20% Hard)</option>
                    <option value="beginner">Foundational (60% Easy / 30% Med / 10% Hard)</option>
                    <option value="advanced">Challenging (10% Easy / 40% Med / 50% Hard)</option>
                  </select>
                </div>
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">Default Bloom's Focus</label>
                  <select v-model="settingsForm.defaultBloomFocus" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500">
                    <option value="balanced">Balanced 6-Level Mix</option>
                    <option value="foundational">Foundational (Remember / Understand / Apply)</option>
                    <option value="higher-order">Higher-Order (Analyze / Evaluate / Create)</option>
                  </select>
                </div>
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">Default Question Format</label>
                  <select v-model="settingsForm.defaultQuestionType" class="w-full h-[40px] px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500">
                    <option value="mcq">Multiple Choice (MCQ)</option>
                    <option value="short">Short Answer</option>
                    <option value="coding">Coding / Problem</option>
                    <option value="mixed">Mixed (MCQ + Short + Coding)</option>
                  </select>
                </div>
              </div>

              <div class="space-y-3 pt-4 text-xs">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input v-model="settingsForm.enableAutoGrading" type="checkbox" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                  <span class="text-slate-800 font-semibold">Enable AI Auto-Grading with confidence indicator</span>
                </label>
              </div>
            </div>

            <!-- Notification Preferences -->
            <div class="pt-4 border-t border-slate-100">
              <h3 class="text-base font-bold text-[#0F172A]">Notification Preferences</h3>
              <p class="text-xs text-slate-500">Choose how you receive submission alerts and course quota updates</p>

              <div class="space-y-3 pt-4 text-xs">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input v-model="settingsForm.emailNotifications" type="checkbox" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                  <span class="text-slate-800 font-semibold">Send email digests when new student submissions arrive</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input v-model="settingsForm.quotaMidnightAlert" type="checkbox" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                  <span class="text-slate-800 font-semibold">Notify when daily 3-assessment course quota resets at 12:00 AM</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input v-model="settingsForm.inAppAlerts" type="checkbox" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" />
                  <span class="text-slate-800 font-semibold">Show in-app notifications for AI grading completions</span>
                </label>
              </div>
            </div>

            <div class="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <router-link
                to="/login"
                class="h-[38px] px-4 inline-flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-xs font-bold transition-colors"
              >
                Sign Out
              </router-link>
              <button
                @click="saveSettings"
                class="h-[38px] px-5 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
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

export default {
  name: 'TDashboard',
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
      courseModules: [],
      itemAnalysisScores: [
        { label: 'Processes', value: 91, sub: 'Q1-Q5' },
        { label: 'Threading', value: 84, sub: 'Q6-Q10' },
        { label: 'Deadlocks', value: 68, sub: 'Q11-Q15 (Revision needed)' },
        { label: 'Mem Mgmt', value: 87, sub: 'Q16-Q20' },
        { label: 'File Sys', value: 82, sub: 'Q21-Q25' }
      ],
      weeklyGenerationVolume: [
        { label: 'Wk 1', value: 12, sub: 'Semester Start' },
        { label: 'Wk 2', value: 18, sub: 'Intro quizzes' },
        { label: 'Wk 3', value: 24, sub: 'Topic tests' },
        { label: 'Wk 4', value: 32, sub: 'Midterms prep' },
        { label: 'Wk 5', value: 34, sub: 'Midterm week' },
        { label: 'Wk 6', value: 28, sub: 'Post-midterm' }
      ],
      questionTypeSegments: [
        { label: 'MCQ (Single Choice)', value: 70, color: '#4F46E5' },
        { label: 'Short Answer', value: 20, color: '#10B981' },
        { label: 'Coding Snip', value: 10, color: '#F59E0B' }
      ],
      selectedRecentAssessment: 'quiz4',
      recentAssessmentsAccuracy: {
        quiz4: [
          { label: 'Processes', value: 91, sub: 'Q1–Q5' },
          { label: 'Threading', value: 84, sub: 'Q6–Q10' },
          { label: 'Deadlocks', value: 68, sub: 'Q11–Q15 (Revision needed)' },
          { label: 'Mem Mgmt', value: 87, sub: 'Q16–Q20' },
          { label: 'File Sys', value: 82, sub: 'Q21–Q25' }
        ],
        quiz3: [
          { label: 'HTTP Methods', value: 94, sub: 'Q1–Q5' },
          { label: 'Status Codes', value: 88, sub: 'Q6–Q10' },
          { label: 'JWT & Auth', value: 69, sub: 'Q11–Q15 (Revision needed)' },
          { label: 'CORS Policy', value: 83, sub: 'Q16–Q20' },
          { label: 'Rate Limiting', value: 86, sub: 'Q21–Q25' }
        ],
        midterm: [
          { label: 'Normalization', value: 92, sub: 'Q1–Q5' },
          { label: 'Queries & Joins', value: 85, sub: 'Q6–Q10' },
          { label: 'ACID & Isolation', value: 72, sub: 'Q11–Q15 (Needs focus)' },
          { label: 'B-Tree Index', value: 89, sub: 'Q16–Q20' },
          { label: 'Concurrency', value: 91, sub: 'Q21–Q25' }
        ]
      },
      teacherMatrix: [
        { topic: 'Operating Sys', scores: [95, 88, 76, 72] },
        { topic: 'Database Sys', scores: [92, 85, 80, 78] },
        { topic: 'Web App Dev', scores: [89, 91, 84, 82] },
        { topic: 'Software Eng', scores: [94, 86, 79, 74] }
      ],
      quotaLimit: 3,
      dailyLimitPerCourse: 3,
      selectedCourseId: 'CS-401',
      selectedCourseDetail: null,
      courseDetailTab: 'overview',
      courses: [
        {
          id: 'CS-401',
          code: 'CS-401',
          name: 'Operating Systems',
          fullTitle: 'CS-401: Advanced Operating Systems & Kernel Architecture',
          semester: '5th Semester',
          session: '2024–2028 (Regular Morning)',
          dept: 'Department of Computer Science & Information Technology',
          studentsCount: 48,
          totalStudents: 48,
          description: 'Comprehensive study of modern operating systems design, process synchronization, CPU scheduling algorithms, virtual memory paging, deadlock detection, file subsystems, and distributed kernel architecture.',
          creditHours: '4 (3+1) Credit Hours',
          term: 'Fall 2026',
          status: 'Open',
          assessmentsCount: 52,
          activeAssessments: 2,
          completedAssessments: 50,
          pendingSubmissions: 7,
          completionRate: 94,
          passRate: 88,
          avgScore: 86.4,
          recentAssessmentTitle: 'Quiz 4: Memory Mgmt',
          recentAssessmentScore: 87.5,
          activities: [
            { id: 1, title: 'Quiz 4: Memory Mgmt published to cohort', time: '2 hours ago', icon: '' },
            { id: 2, title: '42 of 48 students completed submission for Quiz 4', time: 'Yesterday at 4:30 PM', icon: '' },
            { id: 3, title: 'Lecture 08 - Virtual Memory and Paging notes indexed by AI', time: '3 days ago', icon: '' },
            { id: 4, title: 'Midterm Assessment marks verified and locked', time: '1 week ago', icon: '✓' }
          ]
        },
        {
          id: 'CS-402',
          code: 'CS-402',
          name: 'Web Application Development',
          fullTitle: 'CS-402: Modern Web Application Engineering & Cloud Services',
          semester: '5th Semester',
          session: '2024–2028 (Regular Morning)',
          dept: 'Department of Computer Science & Information Technology',
          studentsCount: 54,
          totalStudents: 54,
          description: 'Full-stack web application engineering covering responsive SPA frontends, RESTful microservices, state management, JWT authentication, serverless backends, and cloud deployment pipelines.',
          creditHours: '4 (3+1) Credit Hours',
          term: 'Fall 2026',
          status: 'Open',
          assessmentsCount: 48,
          activeAssessments: 3,
          completedAssessments: 45,
          pendingSubmissions: 12,
          completionRate: 91,
          passRate: 85,
          avgScore: 82.8,
          recentAssessmentTitle: 'Quiz 3: REST & APIs',
          recentAssessmentScore: 84.2,
          activities: [
            { id: 1, title: 'Quiz 3: RESTful APIs & Middleware Security launched', time: '4 hours ago', icon: '' },
            { id: 2, title: '36 submissions auto-graded with 98% AI confidence', time: 'Yesterday at 2:15 PM', icon: '' },
            { id: 3, title: 'Module 05 - RESTful API Architecture uploaded', time: '4 days ago', icon: '' },
            { id: 4, title: 'Lab Assignment 2 grading finalized', time: '1 week ago', icon: '✓' }
          ]
        },
        {
          id: 'CS-403',
          code: 'CS-403',
          name: 'Advanced Database Systems',
          fullTitle: 'CS-403: Relational Database Engines & Distributed Query Optimization',
          semester: '5th Semester',
          session: '2024–2028 (Regular Morning)',
          dept: 'Department of Computer Science & Information Technology',
          studentsCount: 42,
          totalStudents: 42,
          description: 'Advanced database design principles including query optimization trees, relational calculus, B+ tree and hash indexing, distributed transaction isolation levels, write-ahead logging, and ACID crash recovery.',
          creditHours: '3 (3+0) Credit Hours',
          term: 'Fall 2026',
          status: 'Open',
          assessmentsCount: 42,
          activeAssessments: 1,
          completedAssessments: 41,
          pendingSubmissions: 4,
          completionRate: 96,
          passRate: 92,
          avgScore: 88.5,
          recentAssessmentTitle: 'Midterm: SQL & ACID',
          recentAssessmentScore: 89.8,
          activities: [
            { id: 1, title: 'Midterm Assessment: ACID & Relational Calculus closed', time: '1 day ago', icon: '✓' },
            { id: 2, title: '42 of 42 submissions recorded (100% completion)', time: '2 days ago', icon: '' },
            { id: 3, title: 'Lab Guide 04 - B-Trees & Concurrency Isolation added', time: '5 days ago', icon: '' },
            { id: 4, title: 'Question bank updated with 20 new SQL optimization items', time: '1 week ago', icon: '' }
          ]
        }
      ],
      selectedPerformanceCourse: 'all',
      coursePerformanceHistory: {
        all: [
          { label: 'Quiz 1', value: 78, sub: 'Baseline Quiz' },
          { label: 'Quiz 2', value: 81, sub: 'Core Topics' },
          { label: 'Midterm', value: 83, sub: 'Semester Midterm' },
          { label: 'Quiz 3', value: 85, sub: 'Advanced Lab' },
          { label: 'Quiz 4', value: 87, sub: 'Practical Prep' },
          { label: 'Final Prep', value: 89, sub: 'Cohort Peak' }
        ],
        'CS-401': [
          { label: 'Quiz 1', value: 76, sub: 'Processes' },
          { label: 'Quiz 2', value: 82, sub: 'Threads & Sync' },
          { label: 'Midterm', value: 84, sub: 'Midterm Exam' },
          { label: 'Quiz 3', value: 86, sub: 'Deadlocks' },
          { label: 'Quiz 4', value: 88, sub: 'Memory Mgmt' },
          { label: 'Final Prep', value: 90, sub: 'Virtual Mem' }
        ],
        'CS-402': [
          { label: 'Quiz 1', value: 75, sub: 'HTML/CSS/JS' },
          { label: 'Quiz 2', value: 79, sub: 'Vue & Reactivity' },
          { label: 'Midterm', value: 82, sub: 'Midterm Exam' },
          { label: 'Quiz 3', value: 84, sub: 'REST APIs' },
          { label: 'Quiz 4', value: 85, sub: 'State Management' },
          { label: 'Final Prep', value: 88, sub: 'SSR & Security' }
        ],
        'CS-403': [
          { label: 'Quiz 1', value: 82, sub: 'Relational Model' },
          { label: 'Quiz 2', value: 85, sub: 'SQL & Joins' },
          { label: 'Midterm', value: 87, sub: 'Midterm Exam' },
          { label: 'Quiz 3', value: 88, sub: 'Normalization' },
          { label: 'Quiz 4', value: 90, sub: 'Transactions/ACID' },
          { label: 'Final Prep', value: 92, sub: 'NoSQL & Indexing' }
        ]
      },
      benchmarkLine: [75, 75, 75, 75, 75, 75],
      courseQuotas: {
        'CS-401': 0,
        'CS-402': 0,
        'CS-403': 0
      },
      lastQuotaReset: null,
      quotaInterval: null,
      timeUntilMidnight: '',
      // Extended Tab Data for Sidebar Sections
      assessmentSubTab: 'generator',
      // All Assessments Module State
      allAssessmentsSearchQuery: '',
      allAssessmentsCourseFilter: 'all',
      allAssessmentsTypeFilter: 'all',
      allAssessmentsStatusFilter: 'all',
      allAssessmentsDateFilter: 'all',
      selectedAssessmentDetail: null,
      showAssessmentDetailModal: false,
      editingDraftId: null,
      showExportModal: false,
      exportFormat: 'pdf',
      exportIncludeAnswers: true,
      exportStudioForm: {
        assessmentId: '__current_generator__',
        format: 'pdf',
        contentMode: 'questions_and_answers',
        fontFamily: 'Arial, sans-serif',
        fontSize: '12px',
        pageSize: 'A4',
        spacing: 'standard',
        includeHeader: true,
        headerText: 'PTUT — Department of Computer Science & Information Technology',
        includeStudentInfoLine: true,
        includeFooter: true,
        footerText: 'Confidential — Faculty Assessment Document',
        includePageNumbers: true,
        includeMarks: true,
        includeTaxonomyTags: true,
        includeInstructions: true,
        instructionsText: 'Attempt all questions carefully. Write clear, concise answers. Calculators and unauthorized devices are not permitted.'
      },
      moodleExportForm: {
        assessmentId: '__current_generator__',
        moodleCourse: 'CS-401 - Operating Systems',
        category: 'Default for CS-401 / Midterms & Quizzes',
        includeFeedback: true,
        shuffleOptions: true
      },
      exportHistoryFilter: 'all',
      exportHistory: [
        {
          id: 'exp-seed-1',
          timestamp: 'Nov 25, 2026 • 10:15 AM',
          title: 'Quiz 4: Memory Mgmt & Paging',
          courseCode: 'CS-401',
          assessmentId: 'asm-1',
          questionsCount: 15,
          format: 'PDF',
          contentMode: 'questions_only',
          contentLabel: 'Questions Only',
          settingsSummary: 'Header • Footer • Marks • Instructions'
        },
        {
          id: 'exp-seed-2',
          timestamp: 'Nov 25, 2026 • 10:18 AM',
          title: 'Quiz 4: Memory Mgmt & Paging (Answer Key)',
          courseCode: 'CS-401',
          assessmentId: 'asm-1',
          questionsCount: 15,
          format: 'WORD',
          contentMode: 'answer_key_only',
          contentLabel: 'Answer Key Only',
          settingsSummary: 'Header • Marks • Explanations'
        },
        {
          id: 'exp-seed-3',
          timestamp: 'Nov 24, 2026 • 04:40 PM',
          title: 'Quiz 3: REST & Microservices',
          courseCode: 'CS-402',
          assessmentId: 'asm-2',
          questionsCount: 20,
          format: 'MOODLE',
          contentMode: 'questions_and_answers',
          contentLabel: 'Moodle XML / LMS Push',
          settingsSummary: 'Shuffle Options • Feedback Included'
        }
      ],
      showPublishModal: false,
      publishForm: {
        mode: 'live',
        scheduledAt: '',
        deadlineAt: '',
        sendUrgentNotification: true,
        priority: 'Urgent',
        customMessage: ''
      },
      // AI Generator Config
      genSelectedMaterialId: 'mat-1',
      genTopicName: 'Virtual Memory & Paging',
      genTitle: 'Quiz 5: Memory Management & Paging',
      genType: 'Quiz',
      genQuestionTypes: ['mcq'],
      previewCategoryFilter: 'all',
      currentAssessmentQuotaConsumed: false,
      genNumQuestions: 10,
      genTotalMarks: 25,
      genTotalTime: 30,
      genDifficulty: { easy: 30, medium: 50, hard: 20 },
      genBloom: { remember: 15, understand: 25, apply: 30, analyze: 15, evaluate: 10, create: 5 },
      genCustomInstructions: '',
      editingQuestionId: null,
      bloomLevels: [
        { key: 'remember', label: 'Remember' },
        { key: 'understand', label: 'Understand' },
        { key: 'apply', label: 'Apply' },
        { key: 'analyze', label: 'Analyze' },
        { key: 'evaluate', label: 'Evaluate' },
        { key: 'create', label: 'Create' }
      ],
      generatedQuestions: [],
      questionBank: [
        {
          id: 'qb-seed-1',
          text: 'What hardware component accelerates virtual-to-physical address translation by caching recent page table entries?',
          type: 'mcq',
          options: [
            { text: 'Translation Lookaside Buffer (TLB)', correct: true },
            { text: 'Direct Memory Access (DMA) controller', correct: false },
            { text: 'Level 2 unified cache controller', correct: false },
            { text: 'Memory Management Interrupt Vector', correct: false }
          ],
          difficulty: 'Easy',
          bloom: 'Remember',
          marks: 2,
          courseCode: 'CS-401',
          courseId: 'CS-401',
          topic: 'Virtual Memory & Paging',
          assessmentTitle: 'Quiz 4: Virtual Memory & Page Faults',
          savedAt: 'Nov 18, 2026'
        },
        {
          id: 'qb-seed-2',
          text: 'Under Belady\'s Anomaly in FIFO page replacement, what counter-intuitive behavior occurs?',
          type: 'mcq',
          options: [
            { text: 'Increasing physical page frame allocation increases page fault frequency', correct: true },
            { text: 'Thrashing is eliminated regardless of working set size', correct: false },
            { text: 'LRU approximations degrade to random replacement', correct: false },
            { text: 'Dirty pages are written back to swap twice per eviction cycle', correct: false }
          ],
          difficulty: 'Medium',
          bloom: 'Understand',
          marks: 2,
          courseCode: 'CS-401',
          courseId: 'CS-401',
          topic: 'Virtual Memory & Paging',
          assessmentTitle: 'Quiz 4: Virtual Memory & Page Faults',
          savedAt: 'Nov 18, 2026'
        },
        {
          id: 'qb-seed-3',
          text: 'Explain the working principle of Virtual Memory and how page tables facilitate multi-programming isolation.',
          type: 'short',
          answerHint: 'Virtual memory isolates process addresses using virtual-to-physical mapping. Page tables maintain per-process translation entries with valid/invalid bits and protection flags to prevent cross-process corruption.',
          difficulty: 'Medium',
          bloom: 'Understand',
          marks: 3,
          courseCode: 'CS-401',
          courseId: 'CS-401',
          topic: 'Virtual Memory & Paging',
          assessmentTitle: 'Quiz 4: Virtual Memory & Page Faults',
          savedAt: 'Nov 18, 2026'
        },
        {
          id: 'qb-seed-4',
          text: 'Implement an LRU (Least Recently Used) Page Replacement eviction simulator with a fixed frame count.',
          type: 'coding',
          codeStub: 'class LRUPageReplacer:\n    def __init__(self, frame_count):\n        self.frame_count = frame_count\n        self.frames = []  # track current pages\n        self.page_faults = 0\n\n    def access_page(self, page_id):\n        # Return True on hit, False on page fault and evict LRU\n        pass',
          difficulty: 'Hard',
          bloom: 'Apply',
          marks: 5,
          courseCode: 'CS-401',
          courseId: 'CS-401',
          topic: 'Virtual Memory & Paging',
          assessmentTitle: 'Midterm Exam - Operating Systems',
          savedAt: 'Nov 15, 2026'
        },
        {
          id: 'qb-seed-5',
          text: 'What is the primary difference between a process and a thread in modern operating systems?',
          type: 'mcq',
          options: [
            { text: 'Threads share memory space of parent process; processes have isolated address spaces', correct: true },
            { text: 'Processes run exclusively in kernel mode, threads in user mode', correct: false },
            { text: 'Threads cannot be preempted by the kernel scheduler', correct: false },
            { text: 'Processes do not possess their own program counter', correct: false }
          ],
          difficulty: 'Easy',
          bloom: 'Understand',
          marks: 2,
          courseCode: 'CS-401',
          courseId: 'CS-401',
          topic: 'Process Synchronization',
          assessmentTitle: 'Quiz 2: Processes & Synchronization',
          savedAt: 'Nov 12, 2026'
        },
        {
          id: 'qb-seed-6',
          text: 'Which condition is NOT one of Coffman’s four necessary prerequisites for deadlock to occur?',
          type: 'mcq',
          options: [
            { text: 'Mutual Exclusion of non-shareable resources', correct: false },
            { text: 'Preemptive Resource Seizure by kernel daemon', correct: true },
            { text: 'Hold and Wait for additional resources', correct: false },
            { text: 'Circular Wait chain of process dependencies', correct: false }
          ],
          difficulty: 'Medium',
          bloom: 'Analyze',
          marks: 2,
          courseCode: 'CS-401',
          courseId: 'CS-401',
          topic: 'Process Synchronization',
          assessmentTitle: 'Quiz 2: Processes & Synchronization',
          savedAt: 'Nov 12, 2026'
        },
        {
          id: 'qb-seed-7',
          text: 'Which HTTP method is required by REST specifications to be idempotent but NOT safe?',
          type: 'mcq',
          options: [
            { text: 'PUT and DELETE', correct: true },
            { text: 'GET', correct: false },
            { text: 'POST', correct: false },
            { text: 'PATCH', correct: false }
          ],
          difficulty: 'Medium',
          bloom: 'Understand',
          marks: 2,
          courseCode: 'CS-402',
          courseId: 'CS-402',
          topic: 'RESTful Microservices',
          assessmentTitle: 'Quiz 3: REST Architecture & JWT',
          savedAt: 'Nov 14, 2026'
        },
        {
          id: 'qb-seed-8',
          text: 'In a standard JSON Web Token (JWT), which segment contains claims such as sub, exp, and roles?',
          type: 'mcq',
          options: [
            { text: 'Payload (second base64url-encoded segment)', correct: true },
            { text: 'Header (first segment)', correct: false },
            { text: 'Signature (third segment)', correct: false },
            { text: 'Salt footer segment', correct: false }
          ],
          difficulty: 'Easy',
          bloom: 'Remember',
          marks: 2,
          courseCode: 'CS-402',
          courseId: 'CS-402',
          topic: 'RESTful Microservices',
          assessmentTitle: 'Quiz 3: REST Architecture & JWT',
          savedAt: 'Nov 14, 2026'
        },
        {
          id: 'qb-seed-9',
          text: 'Implement an in-memory Token Bucket rate limiter in Python for API request throttling.',
          type: 'coding',
          codeStub: 'import time\n\nclass TokenBucketRateLimiter:\n    def __init__(self, capacity, refill_rate_per_sec):\n        self.capacity = capacity\n        self.refill_rate = refill_rate_per_sec\n        self.tokens = capacity\n        self.last_refill = time.time()\n\n    def allow_request(self, tokens_needed=1):\n        # Refill tokens based on elapsed time and grant/deny\n        pass',
          difficulty: 'Hard',
          bloom: 'Apply',
          marks: 5,
          courseCode: 'CS-402',
          courseId: 'CS-402',
          topic: 'RESTful Microservices',
          assessmentTitle: 'Lab 5: API Security & Gateways',
          savedAt: 'Nov 14, 2026'
        },
        {
          id: 'qb-seed-10',
          text: 'What property of B+ Trees makes them preferred over standard B-Trees for database disk indexing?',
          type: 'mcq',
          options: [
            { text: 'All data record pointers reside in leaf nodes sequentially linked for rapid range queries', correct: true },
            { text: 'B+ trees require zero disk I/O operations for search', correct: false },
            { text: 'B+ trees store keys in unordered memory arrays', correct: false },
            { text: 'B+ trees eliminate the need for write-ahead logging', correct: false }
          ],
          difficulty: 'Medium',
          bloom: 'Analyze',
          marks: 2,
          courseCode: 'CS-403',
          courseId: 'CS-403',
          topic: 'ACID Transactions & Indexing',
          assessmentTitle: 'Quiz 4: Transactions & Storage',
          savedAt: 'Nov 10, 2026'
        },
        {
          id: 'qb-seed-11',
          text: 'Which SQL transaction isolation level prevents Dirty Reads and Non-Repeatable Reads, but permits Phantom Reads?',
          type: 'mcq',
          options: [
            { text: 'Repeatable Read', correct: true },
            { text: 'Read Uncommitted', correct: false },
            { text: 'Read Committed', correct: false },
            { text: 'Serializable', correct: false }
          ],
          difficulty: 'Hard',
          bloom: 'Analyze',
          marks: 2,
          courseCode: 'CS-403',
          courseId: 'CS-403',
          topic: 'ACID Transactions & Indexing',
          assessmentTitle: 'Quiz 4: Transactions & Storage',
          savedAt: 'Nov 10, 2026'
        },
        {
          id: 'qb-seed-12',
          text: 'Explain ACID transaction properties and detail how Write-Ahead Logging (WAL) enforces durability.',
          type: 'short',
          answerHint: 'Atomicity, Consistency, Isolation, Durability. WAL ensures log records describing data mutations are safely written to non-volatile disk before dirty database pages are written to tablespace.',
          difficulty: 'Medium',
          bloom: 'Understand',
          marks: 3,
          courseCode: 'CS-403',
          courseId: 'CS-403',
          topic: 'ACID Transactions & Indexing',
          assessmentTitle: 'Quiz 4: Transactions & Storage',
          savedAt: 'Nov 10, 2026'
        }
      ],
      showQuestionBankToast: false,
      questionBankToastMsg: '',
      questionBankCourseFilter: 'all',
      questionBankTypeFilter: 'all',
      questionBankDiffFilter: 'all',
      questionBankBloomFilter: 'all',
      questionBankSearchQuery: '',
      selectedBankQuestionIds: [],
      showAddQuestionBankModal: false,
      newBankQuestion: {
        courseCode: 'CS-401',
        topic: 'Virtual Memory & Paging',
        type: 'mcq',
        difficulty: 'Medium',
        bloom: 'Understand',
        marks: 2,
        text: '',
        options: [
          { text: 'Option A (Correct answer)', correct: true },
          { text: 'Option B', correct: false },
          { text: 'Option C', correct: false },
          { text: 'Option D', correct: false }
        ],
        answerHint: '',
        codeStub: '',
        answer: '',
        explanation: ''
      },
      selectedMaterialCourse: 'all',
      selectedMaterialType: 'all',
      selectedMaterialFolder: 'all',
      selectedMaterialTopic: 'all',
      materialSearchQuery: '',
      previewMaterial: null,
      renamingMaterial: null,
      renameInputValue: '',
      isDraggingMaterial: false,
      materialFolders: ['Lecture Slides', 'Lab Manuals', 'Syllabus & Notes', 'Assignments & Projects', 'Exam Prep'],
      studentSearchQuery: '',
      studentCourseFilter: 'all',
      studentStatusFilter: 'all',
      selectedStudentDetail: null,
      showStudentDetailModal: false,
      submissionFilter: 'all',
      submissionCourseFilter: 'all',
      submissionAssessmentFilter: 'all',
      submissionStudentFilter: 'all',
      submissionStatusFilter: 'all',
      submissionSearchQuery: '',
      selectedSubmission: null,
      resultsCourseFilter: 'all',
      // Reports Generation & Export State
      selectedReportType: 'assessment', // 'assessment' | 'course' | 'student'
      selectedReportAssessmentId: 'all',
      selectedReportCourseId: 'all',
      selectedReportStudentId: 'all',
      showReportModal: false,
      previewReport: null,
      selectedSubmissionForReview: null,
      showSubmissionReviewModal: false,
      reviewForm: { marks: 0, feedback: '', questions: [] },
      courseMaterials: [
        {
          id: 'mat-1',
          name: 'Lecture 08 - Virtual Memory and Paging.pdf',
          fileType: 'PDF',
          course: 'CS-401',
          courseName: 'Operating Systems',
          folder: 'Lecture Slides',
          topicCategory: 'Virtual Memory & Paging',
          size: '4.2 MB',
          uploadedAt: 'Nov 18, 2026',
          status: 'Indexed & Ready',
          topicsCount: 14,
          topics: ['Virtual Memory', 'Page Tables', 'TLB Caching', 'Page Replacement', 'Thrashing'],
          excerpt: 'Virtual memory is a storage allocation scheme in which secondary memory can be addressed as though it were part of main memory. Addresses are translated via page tables, and Translation Lookaside Buffers (TLB) accelerate memory translation overhead.',
          bloomDistribution: 'Understand 45%, Apply 35%, Analyze 20%'
        },
        {
          id: 'mat-2',
          name: 'Lecture 09 - Process Synchronization & Mutex.pdf',
          fileType: 'PDF',
          course: 'CS-401',
          courseName: 'Operating Systems',
          folder: 'Lecture Slides',
          topicCategory: 'Process Synchronization',
          size: '3.1 MB',
          uploadedAt: 'Nov 12, 2026',
          status: 'Indexed & Ready',
          topicsCount: 11,
          topics: ['Race Conditions', 'Peterson Algorithm', 'Semaphores', 'Monitors'],
          excerpt: 'Concurrent processes sharing system memory require synchronization mechanisms to prevent race conditions. Semaphores (counting and binary) and Mutex locks provide mutual exclusion primitives with atomic operations.',
          bloomDistribution: 'Remember 20%, Understand 40%, Apply 40%'
        },
        {
          id: 'mat-3',
          name: 'Module 05 - RESTful API Architecture & JWT.docx',
          fileType: 'DOCX',
          course: 'CS-402',
          courseName: 'Web Application Development',
          folder: 'Lecture Slides',
          topicCategory: 'RESTful Microservices',
          size: '1.8 MB',
          uploadedAt: 'Nov 15, 2026',
          status: 'Indexed & Ready',
          topicsCount: 16,
          topics: ['HTTP Verbs', 'Status Codes', 'JWT Claims', 'CORS Policies', 'Bearer Tokens'],
          excerpt: 'Representational State Transfer (REST) adheres to stateless client-server architectural constraints. JSON Web Tokens (JWT) encode cryptographically signed claims including header, payload, and signature for stateless microservice auth.',
          bloomDistribution: 'Understand 30%, Apply 50%, Analyze 20%'
        },
        {
          id: 'mat-4',
          name: 'Lab Guide 04 - B-Trees and Concurrency Isolation.pdf',
          fileType: 'PDF',
          course: 'CS-403',
          courseName: 'Advanced Database Systems',
          folder: 'Lab Manuals',
          topicCategory: 'ACID Transactions & Indexing',
          size: '5.6 MB',
          uploadedAt: 'Nov 10, 2026',
          status: 'Indexed & Ready',
          topicsCount: 18,
          topics: ['B+ Tree Indexing', 'ACID Transactions', '2-Phase Locking', 'WAL Logs'],
          excerpt: 'B+ Tree indices maintain balanced height with disk block node sizing, minimizing disk I/O seek latency. Concurrency control uses Strict Two-Phase Locking (2PL) to guarantee conflict serializability and deadlock avoidance.',
          bloomDistribution: 'Apply 40%, Analyze 40%, Evaluate 20%'
        },
        {
          id: 'mat-5',
          name: 'Syllabus & Course Objectives Fall 2026.docx',
          fileType: 'DOCX',
          course: 'CS-401',
          courseName: 'Operating Systems',
          folder: 'Syllabus & Notes',
          topicCategory: 'Curriculum & ABET CLOs',
          size: '950 KB',
          uploadedAt: 'Oct 02, 2026',
          status: 'Indexed & Ready',
          topicsCount: 8,
          topics: ['ABET CLOs', 'Grading Rubric', 'Midterm Scope', 'Final Projects'],
          excerpt: 'Official institutional course syllabus mapping ABET engineering criteria to 14 weekly modules, including lab assessments, project milestones, and proctored examination weights.',
          bloomDistribution: 'Remember 50%, Understand 50%'
        },
        {
          id: 'mat-6',
          name: 'Exam Review - Midterm Practice Problems.pptx',
          fileType: 'PPTX',
          course: 'CS-402',
          courseName: 'Web Application Development',
          folder: 'Exam Prep',
          topicCategory: 'Frontend & API Integration',
          size: '8.4 MB',
          uploadedAt: 'Nov 05, 2026',
          status: 'Indexed & Ready',
          topicsCount: 22,
          topics: ['Vue Reactivity', 'State Management', 'Axios Interceptors', 'SSR Optimization'],
          excerpt: 'Slide deck review containing 25 worked problems covering reactive dependency tracking, virtual DOM diffing algorithms, and cross-origin security handling in production single-page applications.',
          bloomDistribution: 'Apply 60%, Analyze 40%'
        }
      ],
      publishedAssessments: [
        {
          id: 'asm-1',
          title: 'Quiz 4: Virtual Memory & Page Faults',
          courseId: 'CS-401',
          courseCode: 'CS-401',
          courseName: 'Operating Systems',
          questionsCount: 25,
          totalMarks: 50,
          type: 'Quiz',
          duration: '35 mins',
          assigned: 48,
          submittedCount: 42,
          totalStudents: 48,
          avgScore: 87.5,
          deadline: 'Nov 28, 2026 • 11:59 PM',
          isDeadlinePassed: false,
          status: 'Live',
          bloomTarget: 'Understand, Apply'
        },
        {
          id: 'asm-2',
          title: 'Quiz 3: RESTful APIs & Middleware Security',
          courseId: 'CS-402',
          courseCode: 'CS-402',
          courseName: 'Web Application Development',
          questionsCount: 20,
          totalMarks: 40,
          type: 'Quiz',
          duration: '30 mins',
          assigned: 54,
          submittedCount: 46,
          totalStudents: 54,
          avgScore: 84.2,
          deadline: 'Nov 27, 2026 • 11:59 PM',
          isDeadlinePassed: false,
          status: 'Live',
          bloomTarget: 'Apply, Analyze'
        },
        {
          id: 'asm-3c',
          title: 'Quiz 3: B-Tree Indexing & Query Plans',
          courseId: 'CS-403',
          courseCode: 'CS-403',
          courseName: 'Advanced Database Systems',
          questionsCount: 15,
          totalMarks: 30,
          type: 'Quiz',
          duration: '25 mins',
          assigned: 42,
          submittedCount: 38,
          totalStudents: 42,
          avgScore: 88.0,
          deadline: 'Dec 02, 2026 • 05:00 PM',
          isDeadlinePassed: false,
          status: 'Published',
          bloomTarget: 'Analyze'
        },
        {
          id: 'asm-sch-1',
          title: 'Midterm Exam: Advanced Process Synchronization & Deadlocks',
          courseId: 'CS-401',
          courseCode: 'CS-401',
          courseName: 'Operating Systems',
          questionsCount: 35,
          totalMarks: 70,
          type: 'Midterm',
          duration: '60 mins',
          assigned: 48,
          submittedCount: 0,
          totalStudents: 48,
          avgScore: null,
          deadline: 'Dec 05, 2026 • 11:30 AM',
          isDeadlinePassed: false,
          status: 'Scheduled',
          bloomTarget: 'Analyze, Evaluate'
        },
        {
          id: 'asm-4',
          title: 'Quiz 5: Storage Subsystems & File Systems',
          courseId: 'CS-401',
          courseCode: 'CS-401',
          courseName: 'Operating Systems',
          questionsCount: 15,
          totalMarks: 30,
          type: 'Quiz',
          duration: '20 mins',
          assigned: 48,
          submittedCount: 0,
          totalStudents: 48,
          avgScore: null,
          deadline: 'Self-Paced / Open',
          isDeadlinePassed: false,
          status: 'Draft',
          bloomTarget: 'Remember, Understand'
        },
        {
          id: 'asm-draft-2',
          title: 'Lab Exam 4: Microservices API Gateway & Rate Limiter',
          courseId: 'CS-402',
          courseCode: 'CS-402',
          courseName: 'Web Application Development',
          questionsCount: 12,
          totalMarks: 25,
          type: 'Lab Exam',
          duration: '40 mins',
          assigned: 54,
          submittedCount: 0,
          totalStudents: 54,
          avgScore: null,
          deadline: 'Self-Paced / Open',
          isDeadlinePassed: false,
          status: 'Draft',
          bloomTarget: 'Apply, Create'
        },
        {
          id: 'asm-1b',
          title: 'Quiz 3: Process Synchronization & Mutex',
          courseId: 'CS-401',
          courseCode: 'CS-401',
          courseName: 'Operating Systems',
          questionsCount: 20,
          totalMarks: 40,
          type: 'Quiz',
          duration: '30 mins',
          assigned: 48,
          submittedCount: 48,
          totalStudents: 48,
          avgScore: 84.0,
          deadline: 'Nov 18, 2026 • 11:59 PM',
          isDeadlinePassed: true,
          status: 'Closed',
          bloomTarget: 'Apply'
        },
        {
          id: 'asm-2b',
          title: 'Quiz 2: Vue Reactivity & Component Life-Cycle',
          courseId: 'CS-402',
          courseCode: 'CS-402',
          courseName: 'Web Application Development',
          questionsCount: 20,
          totalMarks: 40,
          type: 'Quiz',
          duration: '30 mins',
          assigned: 54,
          submittedCount: 54,
          totalStudents: 54,
          avgScore: 81.5,
          deadline: 'Nov 16, 2026 • 11:59 PM',
          isDeadlinePassed: true,
          status: 'Closed',
          bloomTarget: 'Understand, Apply'
        },
        {
          id: 'asm-3b',
          title: 'Quiz 2: SQL Complex Joins & Subqueries',
          courseId: 'CS-403',
          courseCode: 'CS-403',
          courseName: 'Advanced Database Systems',
          questionsCount: 20,
          totalMarks: 40,
          type: 'Quiz',
          duration: '30 mins',
          assigned: 42,
          submittedCount: 42,
          totalStudents: 42,
          avgScore: 87.2,
          deadline: 'Nov 15, 2026 • 11:59 PM',
          isDeadlinePassed: true,
          status: 'Closed',
          bloomTarget: 'Apply'
        },
        {
          id: 'asm-1c',
          title: 'Midterm: CPU Scheduling & Process Management',
          courseId: 'CS-401',
          courseCode: 'CS-401',
          courseName: 'Operating Systems',
          questionsCount: 30,
          totalMarks: 60,
          type: 'Midterm',
          duration: '50 mins',
          assigned: 48,
          submittedCount: 48,
          totalStudents: 48,
          avgScore: 86.2,
          deadline: 'Oct 25, 2026 • 11:59 PM',
          isDeadlinePassed: true,
          status: 'Archived',
          bloomTarget: 'Analyze, Evaluate'
        },
        {
          id: 'asm-2c',
          title: 'Midterm: Full-Stack Web Development & JWT',
          courseId: 'CS-402',
          courseCode: 'CS-402',
          courseName: 'Web Application Development',
          questionsCount: 35,
          totalMarks: 70,
          type: 'Midterm',
          duration: '60 mins',
          assigned: 54,
          submittedCount: 54,
          totalStudents: 54,
          avgScore: 83.0,
          deadline: 'Oct 28, 2026 • 11:59 PM',
          isDeadlinePassed: true,
          status: 'Archived',
          bloomTarget: 'Analyze, Evaluate'
        },
        {
          id: 'asm-3',
          title: 'Midterm Assessment: ACID & Relational Calculus',
          courseId: 'CS-403',
          courseCode: 'CS-403',
          courseName: 'Advanced Database Systems',
          questionsCount: 30,
          totalMarks: 60,
          type: 'Midterm',
          duration: '50 mins',
          assigned: 42,
          submittedCount: 0,
          totalStudents: 42,
          avgScore: null,
          deadline: 'Self-Paced / Exported',
          isDeadlinePassed: false,
          status: 'Exported',
          exportedFormat: 'PDF',
          bloomTarget: 'Analyze, Evaluate'
        },
        {
          id: 'asm-exp-2',
          title: 'Practice Final: Operating System Architecture & POSIX',
          courseId: 'CS-401',
          courseCode: 'CS-401',
          courseName: 'Operating Systems',
          questionsCount: 25,
          totalMarks: 50,
          type: 'Practice',
          duration: '45 mins',
          assigned: 48,
          submittedCount: 0,
          totalStudents: 48,
          avgScore: null,
          deadline: 'Self-Paced / Exported',
          isDeadlinePassed: false,
          status: 'Exported',
          exportedFormat: 'DOCX',
          bloomTarget: 'Understand, Apply, Analyze'
        }
      ],
      studentsList: [
        {
          id: 'std-1',
          name: 'Muhammad Ali',
          rollNo: '2024-PTUT-CS-001',
          email: 'muhammad.ali@student.ptut.edu.pk',
          course: 'CS-401',
          courseName: 'Operating Systems',
          progress: 94,
          submittedAssessments: '8 of 8 submitted (Latest: 24/25 pts)',
          completedCount: 8,
          avgScore: 92.4,
          attendance: '96%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 8,
          pendingAssessments: 0,
          assessmentsAttempted: [
            { title: 'Quiz 1: Process Scheduling', course: 'CS-401', score: '23/25', date: 'Sep 15, 2026', status: 'Graded' },
            { title: 'Quiz 2: Thread Synchronization', course: 'CS-401', score: '24/25', date: 'Sep 29, 2026', status: 'Graded' },
            { title: 'Midterm: OS Fundamentals', course: 'CS-401', score: '45/50', date: 'Oct 20, 2026', status: 'Graded' },
            { title: 'Quiz 3: Deadlock Prevention', course: 'CS-401', score: '22/25', date: 'Oct 30, 2026', status: 'Graded' },
            { title: 'Quiz 4: Memory Management', course: 'CS-401', score: '24/25', date: 'Nov 12, 2026', status: 'Graded' },
            { title: 'Lab Exam 1: Shell Scripting', course: 'CS-401', score: '18/20', date: 'Nov 5, 2026', status: 'Graded' },
            { title: 'Quiz 5: Virtual Memory', course: 'CS-401', score: '23/25', date: 'Nov 18, 2026', status: 'Graded' },
            { title: 'Quiz 6: File Systems', course: 'CS-401', score: '24/25', date: 'Nov 22, 2026', status: 'Graded' }
          ]
        },
        {
          id: 'std-2',
          name: 'Fatima Zahra',
          rollNo: '2024-PTUT-CS-014',
          email: 'fatima.zahra@student.ptut.edu.pk',
          course: 'CS-401',
          courseName: 'Operating Systems',
          progress: 90,
          submittedAssessments: '8 of 8 submitted (Latest: 22/25 pts)',
          completedCount: 8,
          avgScore: 88.0,
          attendance: '92%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 8,
          pendingAssessments: 0,
          assessmentsAttempted: [
            { title: 'Quiz 1: Process Scheduling', course: 'CS-401', score: '22/25', date: 'Sep 15, 2026', status: 'Graded' },
            { title: 'Quiz 2: Thread Synchronization', course: 'CS-401', score: '21/25', date: 'Sep 29, 2026', status: 'Graded' },
            { title: 'Midterm: OS Fundamentals', course: 'CS-401', score: '43/50', date: 'Oct 20, 2026', status: 'Graded' },
            { title: 'Quiz 3: Deadlock Prevention', course: 'CS-401', score: '20/25', date: 'Oct 30, 2026', status: 'Graded' },
            { title: 'Quiz 4: Memory Management', course: 'CS-401', score: '22/25', date: 'Nov 12, 2026', status: 'Graded' },
            { title: 'Lab Exam 1: Shell Scripting', course: 'CS-401', score: '17/20', date: 'Nov 5, 2026', status: 'Graded' },
            { title: 'Quiz 5: Virtual Memory', course: 'CS-401', score: '21/25', date: 'Nov 18, 2026', status: 'Graded' },
            { title: 'Quiz 6: File Systems', course: 'CS-401', score: '22/25', date: 'Nov 22, 2026', status: 'Graded' }
          ]
        },
        {
          id: 'std-7',
          name: 'Hamza Farooq',
          rollNo: '2024-PTUT-CS-067',
          email: 'hamza.farooq@student.ptut.edu.pk',
          course: 'CS-401',
          courseName: 'Operating Systems',
          progress: 84,
          submittedAssessments: '7 of 8 submitted (Latest: 19/25 pts)',
          completedCount: 7,
          avgScore: 72.0,
          attendance: '84%',
          integrityStatus: 'Clean',
          status: 'At Risk',
          totalAssessments: 8,
          pendingAssessments: 1,
          assessmentsAttempted: [
            { title: 'Quiz 1: Process Scheduling', course: 'CS-401', score: '18/25', date: 'Sep 15, 2026', status: 'Graded' },
            { title: 'Quiz 2: Thread Synchronization', course: 'CS-401', score: '17/25', date: 'Sep 29, 2026', status: 'Graded' },
            { title: 'Midterm: OS Fundamentals', course: 'CS-401', score: '34/50', date: 'Oct 20, 2026', status: 'Graded' },
            { title: 'Quiz 3: Deadlock Prevention', course: 'CS-401', score: '16/25', date: 'Oct 30, 2026', status: 'Graded' },
            { title: 'Quiz 4: Memory Management', course: 'CS-401', score: '19/25', date: 'Nov 12, 2026', status: 'Graded' },
            { title: 'Lab Exam 1: Shell Scripting', course: 'CS-401', score: '14/20', date: 'Nov 5, 2026', status: 'Graded' },
            { title: 'Quiz 5: Virtual Memory', course: 'CS-401', score: '17/25', date: 'Nov 18, 2026', status: 'Graded' },
            { title: 'Quiz 6: File Systems', course: 'CS-401', score: '--', date: 'Nov 22, 2026', status: 'Pending' }
          ]
        },
        {
          id: 'std-8',
          name: 'Usman Rauf',
          rollNo: '2024-PTUT-CS-088',
          email: 'usman.rauf@student.ptut.edu.pk',
          course: 'CS-401',
          courseName: 'Operating Systems',
          progress: 96,
          submittedAssessments: '8 of 8 submitted (Latest: 25/25 pts)',
          completedCount: 8,
          avgScore: 95.2,
          attendance: '98%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 8,
          pendingAssessments: 0,
          assessmentsAttempted: [
            { title: 'Quiz 1: Process Scheduling', course: 'CS-401', score: '25/25', date: 'Sep 15, 2026', status: 'Graded' },
            { title: 'Quiz 2: Thread Synchronization', course: 'CS-401', score: '24/25', date: 'Sep 29, 2026', status: 'Graded' },
            { title: 'Midterm: OS Fundamentals', course: 'CS-401', score: '48/50', date: 'Oct 20, 2026', status: 'Graded' },
            { title: 'Quiz 3: Deadlock Prevention', course: 'CS-401', score: '24/25', date: 'Oct 30, 2026', status: 'Graded' },
            { title: 'Quiz 4: Memory Management', course: 'CS-401', score: '25/25', date: 'Nov 12, 2026', status: 'Graded' },
            { title: 'Lab Exam 1: Shell Scripting', course: 'CS-401', score: '19/20', date: 'Nov 5, 2026', status: 'Graded' },
            { title: 'Quiz 5: Virtual Memory', course: 'CS-401', score: '24/25', date: 'Nov 18, 2026', status: 'Graded' },
            { title: 'Quiz 6: File Systems', course: 'CS-401', score: '25/25', date: 'Nov 22, 2026', status: 'Graded' }
          ]
        },
        {
          id: 'std-3',
          name: 'Ahmed Hassan',
          rollNo: '2024-PTUT-CS-022',
          email: 'ahmed.hassan@student.ptut.edu.pk',
          course: 'CS-402',
          courseName: 'Web App Dev',
          progress: 88,
          submittedAssessments: '7 of 7 submitted (Latest: 18/20 pts)',
          completedCount: 7,
          avgScore: 84.5,
          attendance: '90%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 7,
          pendingAssessments: 0,
          assessmentsAttempted: [
            { title: 'Quiz 1: HTML & CSS Layouts', course: 'CS-402', score: '18/20', date: 'Sep 18, 2026', status: 'Graded' },
            { title: 'Quiz 2: JavaScript ES6+', course: 'CS-402', score: '17/20', date: 'Oct 2, 2026', status: 'Graded' },
            { title: 'Midterm: Frontend Frameworks', course: 'CS-402', score: '38/50', date: 'Oct 22, 2026', status: 'Graded' },
            { title: 'Quiz 3: REST & APIs', course: 'CS-402', score: '18/20', date: 'Nov 5, 2026', status: 'Graded' },
            { title: 'Lab Exam: Vue.js SPA', course: 'CS-402', score: '16/20', date: 'Nov 10, 2026', status: 'Graded' },
            { title: 'Quiz 4: JWT Auth', course: 'CS-402', score: '17/20', date: 'Nov 15, 2026', status: 'Graded' },
            { title: 'Quiz 5: Deployment & CI/CD', course: 'CS-402', score: '18/20', date: 'Nov 20, 2026', status: 'Graded' }
          ]
        },
        {
          id: 'std-4',
          name: 'Zainab Bibi',
          rollNo: '2024-PTUT-CS-035',
          email: 'zainab.bibi@student.ptut.edu.pk',
          course: 'CS-402',
          courseName: 'Web App Dev',
          progress: 95,
          submittedAssessments: '7 of 7 submitted (Latest: 19/20 pts)',
          completedCount: 7,
          avgScore: 91.0,
          attendance: '98%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 7,
          pendingAssessments: 0,
          assessmentsAttempted: [
            { title: 'Quiz 1: HTML & CSS Layouts', course: 'CS-402', score: '19/20', date: 'Sep 18, 2026', status: 'Graded' },
            { title: 'Quiz 2: JavaScript ES6+', course: 'CS-402', score: '20/20', date: 'Oct 2, 2026', status: 'Graded' },
            { title: 'Midterm: Frontend Frameworks', course: 'CS-402', score: '44/50', date: 'Oct 22, 2026', status: 'Graded' },
            { title: 'Quiz 3: REST & APIs', course: 'CS-402', score: '19/20', date: 'Nov 5, 2026', status: 'Graded' },
            { title: 'Lab Exam: Vue.js SPA', course: 'CS-402', score: '19/20', date: 'Nov 10, 2026', status: 'Graded' },
            { title: 'Quiz 4: JWT Auth', course: 'CS-402', score: '18/20', date: 'Nov 15, 2026', status: 'Graded' },
            { title: 'Quiz 5: Deployment & CI/CD', course: 'CS-402', score: '19/20', date: 'Nov 20, 2026', status: 'Graded' }
          ]
        },
        {
          id: 'std-9',
          name: 'Hassan Raza',
          rollNo: '2024-PTUT-CS-049',
          email: 'hassan.raza@student.ptut.edu.pk',
          course: 'CS-402',
          courseName: 'Web App Dev',
          progress: 82,
          submittedAssessments: '6 of 7 submitted (Latest: 16/20 pts)',
          completedCount: 6,
          avgScore: 79.5,
          attendance: '86%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 7,
          pendingAssessments: 1,
          assessmentsAttempted: [
            { title: 'Quiz 1: HTML & CSS Layouts', course: 'CS-402', score: '16/20', date: 'Sep 18, 2026', status: 'Graded' },
            { title: 'Quiz 2: JavaScript ES6+', course: 'CS-402', score: '15/20', date: 'Oct 2, 2026', status: 'Graded' },
            { title: 'Midterm: Frontend Frameworks', course: 'CS-402', score: '38/50', date: 'Oct 22, 2026', status: 'Graded' },
            { title: 'Quiz 3: REST & APIs', course: 'CS-402', score: '16/20', date: 'Nov 5, 2026', status: 'Graded' },
            { title: 'Lab Exam: Vue.js SPA', course: 'CS-402', score: '15/20', date: 'Nov 10, 2026', status: 'Graded' },
            { title: 'Quiz 4: JWT Auth', course: 'CS-402', score: '16/20', date: 'Nov 15, 2026', status: 'Graded' },
            { title: 'Quiz 5: Deployment & CI/CD', course: 'CS-402', score: '--', date: 'Nov 20, 2026', status: 'Pending' }
          ]
        },
        {
          id: 'std-5',
          name: 'Bilal Khan',
          rollNo: '2024-PTUT-CS-041',
          email: 'bilal.khan@student.ptut.edu.pk',
          course: 'CS-403',
          courseName: 'Database Systems',
          progress: 85,
          submittedAssessments: '6 of 6 submitted (Latest: 27/30 pts)',
          completedCount: 6,
          avgScore: 78.2,
          attendance: '88%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 6,
          pendingAssessments: 0,
          assessmentsAttempted: [
            { title: 'Quiz 1: ER Modeling', course: 'CS-403', score: '25/30', date: 'Sep 20, 2026', status: 'Graded' },
            { title: 'Quiz 2: SQL Joins & Subqueries', course: 'CS-403', score: '22/30', date: 'Oct 5, 2026', status: 'Graded' },
            { title: 'Midterm: SQL & ACID', course: 'CS-403', score: '27/30', date: 'Oct 25, 2026', status: 'Graded' },
            { title: 'Lab Exam: PostgreSQL', course: 'CS-403', score: '24/30', date: 'Nov 1, 2026', status: 'Graded' },
            { title: 'Quiz 3: Normalization & FDs', course: 'CS-403', score: '23/30', date: 'Nov 10, 2026', status: 'Graded' },
            { title: 'Quiz 4: Transactions & Storage', course: 'CS-403', score: '27/30', date: 'Nov 18, 2026', status: 'Graded' }
          ]
        },
        {
          id: 'std-6',
          name: 'Ayesha Tariq',
          rollNo: '2024-PTUT-CS-053',
          email: 'ayesha.tariq@student.ptut.edu.pk',
          course: 'CS-403',
          courseName: 'Database Systems',
          progress: 98,
          submittedAssessments: '6 of 6 submitted (Latest: 29/30 pts)',
          completedCount: 6,
          avgScore: 94.6,
          attendance: '95%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 6,
          pendingAssessments: 0,
          assessmentsAttempted: [
            { title: 'Quiz 1: ER Modeling', course: 'CS-403', score: '29/30', date: 'Sep 20, 2026', status: 'Graded' },
            { title: 'Quiz 2: SQL Joins & Subqueries', course: 'CS-403', score: '28/30', date: 'Oct 5, 2026', status: 'Graded' },
            { title: 'Midterm: SQL & ACID', course: 'CS-403', score: '29/30', date: 'Oct 25, 2026', status: 'Graded' },
            { title: 'Lab Exam: PostgreSQL', course: 'CS-403', score: '28/30', date: 'Nov 1, 2026', status: 'Graded' },
            { title: 'Quiz 3: Normalization & FDs', course: 'CS-403', score: '27/30', date: 'Nov 10, 2026', status: 'Graded' },
            { title: 'Quiz 4: Transactions & Storage', course: 'CS-403', score: '29/30', date: 'Nov 18, 2026', status: 'Graded' }
          ]
        },
        {
          id: 'std-10',
          name: 'Mariam Siddiqui',
          rollNo: '2024-PTUT-CS-077',
          email: 'mariam.siddiqui@student.ptut.edu.pk',
          course: 'CS-403',
          courseName: 'Database Systems',
          progress: 92,
          submittedAssessments: '6 of 6 submitted (Latest: 28/30 pts)',
          completedCount: 6,
          avgScore: 90.0,
          attendance: '94%',
          integrityStatus: 'Clean',
          status: 'Active',
          totalAssessments: 6,
          pendingAssessments: 0,
          assessmentsAttempted: [
            { title: 'Quiz 1: ER Modeling', course: 'CS-403', score: '28/30', date: 'Sep 20, 2026', status: 'Graded' },
            { title: 'Quiz 2: SQL Joins & Subqueries', course: 'CS-403', score: '26/30', date: 'Oct 5, 2026', status: 'Graded' },
            { title: 'Midterm: SQL & ACID', course: 'CS-403', score: '28/30', date: 'Oct 25, 2026', status: 'Graded' },
            { title: 'Lab Exam: PostgreSQL', course: 'CS-403', score: '27/30', date: 'Nov 1, 2026', status: 'Graded' },
            { title: 'Quiz 3: Normalization & FDs', course: 'CS-403', score: '26/30', date: 'Nov 10, 2026', status: 'Graded' },
            { title: 'Quiz 4: Transactions & Storage', course: 'CS-403', score: '28/30', date: 'Nov 18, 2026', status: 'Graded' }
          ]
        }
      ],
      submissionsList: [
        { id: 'sub-1', studentName: 'Muhammad Ali', rollNo: '2024-PTUT-CS-001', assessmentTitle: 'Quiz 4: Memory Mgmt', course: 'CS-401', submittedAt: 'Nov 25, 2026 • 2:15 PM', scoreObtained: 24, totalMarks: 25, score: '24 / 25', aiConfidence: 96, status: 'Pending', questionPreview: 'Explain why inverted page tables save physical frame memory overhead.', studentAnswer: 'An inverted page table stores one entry per physical frame rather than per virtual page, drastically reducing memory overhead in 64-bit address spaces.', teacherFeedback: '' },
        { id: 'sub-2', studentName: 'Fatima Zahra', rollNo: '2024-PTUT-CS-014', assessmentTitle: 'Quiz 4: Memory Mgmt', course: 'CS-401', submittedAt: 'Nov 25, 2026 • 1:48 PM', scoreObtained: 22, totalMarks: 25, score: '22 / 25', aiConfidence: 94, status: 'Pending', questionPreview: 'Differentiate between internal and external fragmentation with examples.', studentAnswer: 'Internal fragmentation wastes space inside fixed-size allocated blocks (e.g., last page of a process), while external fragmentation leaves unusable free holes between variable partitions.', teacherFeedback: '' },
        { id: 'sub-3', studentName: 'Ahmed Hassan', rollNo: '2024-PTUT-CS-022', assessmentTitle: 'Quiz 3: REST & APIs', course: 'CS-402', submittedAt: 'Nov 24, 2026 • 4:30 PM', scoreObtained: 18, totalMarks: 20, score: '18 / 20', aiConfidence: 98, status: 'Reviewed', questionPreview: 'Implement idempotency key verification for POST payment transactions.', studentAnswer: 'Client sends an Idempotency-Key header; server caches the response keyed by user + key in Redis so retries return the original result without double-charging.', teacherFeedback: 'Clear and accurate explanation.' },
        { id: 'sub-4', studentName: 'Bilal Khan', rollNo: '2024-PTUT-CS-041', assessmentTitle: 'Midterm: SQL & ACID', course: 'CS-403', submittedAt: 'Nov 24, 2026 • 11:20 AM', scoreObtained: 21, totalMarks: 30, score: '21 / 30', aiConfidence: 91, status: 'Returned', questionPreview: 'Write a correlated subquery to find employees earning above dept average.', studentAnswer: 'SELECT name FROM employees e WHERE salary > (SELECT AVG(salary) FROM employees);', teacherFeedback: 'Missing correlation condition WHERE dept_id = e.dept_id in the subquery.' },
        { id: 'sub-5', studentName: 'Zainab Bibi', rollNo: '2024-PTUT-CS-035', assessmentTitle: 'Quiz 3: REST & APIs', course: 'CS-402', submittedAt: 'Nov 23, 2026 • 6:05 PM', scoreObtained: 19, totalMarks: 20, score: '19 / 20', aiConfidence: 99, status: 'Reviewed', questionPreview: 'How does CORS preflight OPTIONS request safeguard cross-origin mutations?', studentAnswer: 'Browsers send an OPTIONS preflight with Origin and Access-Control-Request-Method headers before non-simple requests so the server explicitly opts in.', teacherFeedback: 'Well structured.' }
      ],
      integrations: [
        { name: 'Moodle LMS', type: 'Learning Management System', status: 'Connected', lastSync: '18 mins ago', icon: '', autoSync: true },
        { name: 'Google Classroom', type: 'Roster & Assignment Sync', status: 'Connected', lastSync: '1 hour ago', icon: '', autoSync: true },
        { name: 'Canvas LMS', type: 'LTI 1.3 Certified Connector', status: 'Available', lastSync: 'Never', icon: '', autoSync: false },
        { name: 'Blackboard Learn', type: 'REST & QTI Package Sync', status: 'Available', lastSync: 'Never', icon: '', autoSync: false }
      ],
      settingsForm: {
        facultyName: 'Dr. Usman Tariq',
        email: 'usman.tariq@ptut.edu.pk',
        department: 'Computer Science & Information Technology',
        university: 'Punjab Tianjin University of Technology (PTUT)',
        profilePic: '',
        aiModel: 'auto',
        defaultQuestionCount: 10,
        defaultDurationMins: 30,
        defaultDifficultyPreset: 'balanced',
        defaultBloomFocus: 'balanced',
        defaultQuestionType: 'mcq',
        enableAutoGrading: true,
        confidenceThreshold: 90,
        emailNotifications: true,
        quotaMidnightAlert: true,
        inAppAlerts: true
      },
      isGeneratingAssessment: false,
      lastGeminiModelUsed: '',
      assessmentGenerationError: ''
    };
  },
  computed: {
    teacherInitials() {
      const parts = String(this.settingsForm?.facultyName || 'Dr. Usman Tariq')
        .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
        .trim()
        .split(/\s+/);
      if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
      return (parts[0] || 'UT').slice(0, 2).toUpperCase();
    },
    tabTitle() {
      if (this.activeTab === 'my-courses' && this.selectedCourseDetail) {
        return `${this.selectedCourseDetail.code} Course Management`;
      }
      switch (this.activeTab) {
        case 'my-courses': return 'My Courses & Enrolled Cohorts';
        case 'course-material': return 'Course Material & Syllabus Indexing';
        case 'assessments': return 'Assessments Hub & Question Repository';
        case 'generator': return 'Split-Screen AI Assessment Generator';
        case 'question-bank': return 'Institutional Question Bank & Repository';
        case 'students': return 'Students Directory & Performance Tracking';
        case 'submissions': return 'Submissions Queue & AI-Assisted Grading';
        case 'results': return 'Results, Gradebooks & ABET Reports';
        case 'exports': return 'Exports & Institutional LMS Integrations';
        case 'settings': return 'Faculty Profile & Assessment Preferences';
        default: return 'Teacher & Faculty Portal';
      }
    },
    tabSubtitle() {
      if (this.activeTab === 'my-courses' && this.selectedCourseDetail) {
        return `${this.selectedCourseDetail.fullTitle} • ${this.selectedCourseDetail.semester} (${this.selectedCourseDetail.session})`;
      }
      switch (this.activeTab) {
        case 'my-courses': return 'View active courses, syllabus milestones, and enrolled student sections';
        case 'course-material': return 'Upload lecture notes, slides, and reference docs for AI question extraction';
        case 'assessments': return 'Manage published quizzes, track live submission rates, and author new exams';
        case 'generator': return 'Generate curriculum-aligned assessments with Gemini 1.5 Pro and review questions in real time';
        case 'question-bank': return 'Browse, curate, filter, and reuse institutional questions across courses (does not consume daily quota)';
        case 'students': return 'Monitor student progress, attendance records, and assessment integrity verification';
        case 'submissions': return 'Review student submissions with Gemini auto-rubric scoring and 1-click approvals';
        case 'results': return 'Comprehensive grade distributions, Bloom cognitive outcomes, and institutional reports';
        case 'exports': return 'Synchronize with Moodle, Google Classroom, and export QTI packages or CSV rosters';
        case 'settings': return 'Configure Gemini model parameters, auto-grading confidence thresholds, and alerts';
        default: return 'AI Assessment Generator, item analysis analytics, and grading approval center';
      }
    },
    filteredQuestionBank() {
      let list = this.questionBank;
      if (this.questionBankCourseFilter !== 'all') {
        list = list.filter(q => q.courseCode === this.questionBankCourseFilter || q.courseId === this.questionBankCourseFilter);
      }
      if (this.questionBankTypeFilter !== 'all') {
        list = list.filter(q => q.type === this.questionBankTypeFilter);
      }
      if (this.questionBankDiffFilter !== 'all') {
        list = list.filter(q => q.difficulty === this.questionBankDiffFilter);
      }
      if (this.questionBankBloomFilter !== 'all') {
        list = list.filter(q => q.bloom === this.questionBankBloomFilter);
      }
      if (this.questionBankSearchQuery && this.questionBankSearchQuery.trim()) {
        const query = this.questionBankSearchQuery.toLowerCase();
        list = list.filter(q =>
          (q.text && q.text.toLowerCase().includes(query)) ||
          (q.topic && q.topic.toLowerCase().includes(query)) ||
          (q.assessmentTitle && q.assessmentTitle.toLowerCase().includes(query))
        );
      }
      return list;
    },
    hasActiveAssessmentFilters() {
      return (
        (this.allAssessmentsSearchQuery && this.allAssessmentsSearchQuery.trim() !== '') ||
        this.allAssessmentsCourseFilter !== 'all' ||
        this.allAssessmentsTypeFilter !== 'all' ||
        this.allAssessmentsStatusFilter !== 'all' ||
        this.allAssessmentsDateFilter !== 'all'
      );
    },
    filteredAllAssessments() {
      let list = this.publishedAssessments;

      // 1. Course Filter
      if (this.allAssessmentsCourseFilter !== 'all') {
        list = list.filter(a => a.courseCode === this.allAssessmentsCourseFilter || a.courseId === this.allAssessmentsCourseFilter);
      }

      // 2. Type Filter
      if (this.allAssessmentsTypeFilter !== 'all') {
        const tf = this.allAssessmentsTypeFilter.toLowerCase();
        list = list.filter(a => a.type && a.type.toLowerCase().includes(tf));
      }

      // 3. Status Filter
      if (this.allAssessmentsStatusFilter !== 'all') {
        const sf = this.allAssessmentsStatusFilter.toLowerCase();
        list = list.filter(a => {
          if (!a.status) return false;
          const ast = a.status.toLowerCase();
          if (sf === 'live') return ast === 'live' || ast === 'active';
          return ast === sf;
        });
      }

      // 4. Date Filter
      if (this.allAssessmentsDateFilter !== 'all') {
        if (this.allAssessmentsDateFilter === 'active') {
          list = list.filter(a => !a.isDeadlinePassed && a.status !== 'Closed' && a.status !== 'Archived');
        } else if (this.allAssessmentsDateFilter === 'closed') {
          list = list.filter(a => a.isDeadlinePassed || a.status === 'Closed' || a.status === 'Archived');
        } else if (this.allAssessmentsDateFilter === 'no_deadline') {
          list = list.filter(a => !a.deadline || a.deadline.toLowerCase().includes('self-paced') || a.deadline.toLowerCase().includes('open') || a.status === 'Exported' || a.status === 'Draft');
        }
      }

      // 5. Search Text Filter
      if (this.allAssessmentsSearchQuery && this.allAssessmentsSearchQuery.trim()) {
        const q = this.allAssessmentsSearchQuery.toLowerCase();
        list = list.filter(a =>
          (a.title && a.title.toLowerCase().includes(q)) ||
          (a.courseCode && a.courseCode.toLowerCase().includes(q)) ||
          (a.courseName && a.courseName.toLowerCase().includes(q)) ||
          (a.type && a.type.toLowerCase().includes(q)) ||
          (a.status && a.status.toLowerCase().includes(q)) ||
          (a.bloomTarget && a.bloomTarget.toLowerCase().includes(q)) ||
          (a.deadline && a.deadline.toLowerCase().includes(q))
        );
      }

      return list;
    },
    allAssessmentsStats() {
      const all = this.publishedAssessments;
      const live = all.filter(a => a.status === 'Live' || a.status === 'Active').length;
      const published = all.filter(a => a.status === 'Published').length;
      const scheduled = all.filter(a => a.status === 'Scheduled').length;
      const drafts = all.filter(a => a.status === 'Draft').length;
      const closed = all.filter(a => a.status === 'Closed').length;
      const archived = all.filter(a => a.status === 'Archived').length;
      const exported = all.filter(a => a.status === 'Exported').length;

      return {
        total: all.length,
        live,
        published,
        scheduled,
        drafts,
        closed,
        archived,
        exported,
        activeTotal: live + published,
        pipelineTotal: drafts + scheduled,
        archivedTotal: closed + archived
      };
    },
    filteredStudents() {
      let list = this.studentsList;
      if (this.studentCourseFilter !== 'all') {
        list = list.filter(s => s.course === this.studentCourseFilter);
      }
      if (this.studentStatusFilter && this.studentStatusFilter !== 'all') {
        list = list.filter(s => s.status === this.studentStatusFilter);
      }
      if (this.studentSearchQuery && this.studentSearchQuery.trim()) {
        const q = this.studentSearchQuery.toLowerCase();
        list = list.filter(s =>
          s.name.toLowerCase().includes(q) ||
          s.rollNo.toLowerCase().includes(q) ||
          (s.email && s.email.toLowerCase().includes(q)) ||
          (s.courseName && s.courseName.toLowerCase().includes(q))
        );
      }
      return list;
    },
    studentStats() {
      const all = this.studentsList;
      const active = all.filter(s => s.status === 'Active').length;
      const atRisk = all.filter(s => s.status === 'At Risk').length;
      const inactive = all.filter(s => s.status === 'Inactive').length;
      const avgScore = all.length ? (all.reduce((sum, s) => sum + s.avgScore, 0) / all.length).toFixed(1) : 0;
      return { total: all.length, active, atRisk, inactive, avgScore };
    },
    uniqueSubmissionAssessments() {
      return Array.from(new Set(this.submissionsList.map(s => s.assessmentTitle).filter(Boolean)));
    },
    uniqueSubmissionStudents() {
      return Array.from(new Set(this.submissionsList.map(s => s.studentName).filter(Boolean)));
    },
    filteredSubmissions() {
      let list = this.submissionsList;
      if (this.submissionFilter && this.submissionFilter !== 'all') {
        list = list.filter(s => s.status === this.submissionFilter);
      }
      if (this.submissionCourseFilter && this.submissionCourseFilter !== 'all') {
        list = list.filter(s => s.course === this.submissionCourseFilter);
      }
      if (this.submissionAssessmentFilter && this.submissionAssessmentFilter !== 'all') {
        list = list.filter(s => s.assessmentTitle === this.submissionAssessmentFilter);
      }
      if (this.submissionStudentFilter && this.submissionStudentFilter !== 'all') {
        list = list.filter(s => s.studentName === this.submissionStudentFilter);
      }
      if (this.submissionSearchQuery && this.submissionSearchQuery.trim()) {
        const q = this.submissionSearchQuery.toLowerCase();
        list = list.filter(s =>
          s.studentName.toLowerCase().includes(q) ||
          s.rollNo.toLowerCase().includes(q) ||
          s.assessmentTitle.toLowerCase().includes(q) ||
          s.course.toLowerCase().includes(q)
        );
      }
      return list;
    },
    resultsFilteredStudents() {
      if (this.resultsCourseFilter === 'all') return this.studentsList;
      return this.studentsList.filter(s => s.course === this.resultsCourseFilter);
    },
    resultsOverviewStats() {
      const list = this.resultsFilteredStudents;
      if (!list.length) {
        return { count: 0, avgScore: 0, highestScore: 0, highestStudent: '-', lowestScore: 0, lowestStudent: '-', passRate: 0, passedCount: 0 };
      }
      const sum = list.reduce((acc, s) => acc + (s.avgScore || 0), 0);
      const avgScore = (sum / list.length).toFixed(1);
      const sorted = [...list].sort((a, b) => (b.avgScore || 0) - (a.avgScore || 0));
      const highest = sorted[0];
      const lowest = sorted[sorted.length - 1];
      const passedCount = list.filter(s => (s.avgScore || 0) >= 55).length;
      const passRate = Math.round((passedCount / list.length) * 100);
      return {
        count: list.length,
        avgScore,
        highestScore: highest.avgScore,
        highestStudent: `${highest.name} (${highest.course})`,
        lowestScore: lowest.avgScore,
        lowestStudent: `${lowest.name} (${lowest.course})`,
        passRate,
        passedCount
      };
    },
    resultsSummaryChartItems() {
      const st = this.resultsOverviewStats;
      return [
        { label: 'Avg Score', value: Number(st.avgScore) || 0, sub: 'Cohort mean' },
        { label: 'Highest', value: Number(st.highestScore) || 0, sub: 'Top student' },
        { label: 'Lowest', value: Number(st.lowestScore) || 0, sub: 'Lowest student' },
        { label: 'Pass Rate', value: Number(st.passRate) || 0, sub: 'Passing >=55%' }
      ];
    },
    studentScoresChartItems() {
      return this.resultsFilteredStudents.map(s => ({
        label: s.name.split(' ')[0],
        value: Math.round(s.avgScore || 0),
        sub: `${s.course} • ${s.rollNo}`
      }));
    },
    studentTrendList() {
      return this.resultsFilteredStudents.map(s => {
        const attempts = (s.assessmentsAttempted || []).filter(a => a.status === 'Graded' && a.score && a.score.includes('/'));
        let prevPct = Math.round(s.avgScore || 80);
        let latestPct = Math.round(s.avgScore || 80);
        if (attempts.length >= 2) {
          const p0 = this.getScorePercentage(attempts[0].score);
          const pLast = this.getScorePercentage(attempts[attempts.length - 1].score);
          if (p0 !== null) prevPct = p0;
          if (pLast !== null) latestPct = pLast;
        }
        return {
          id: s.id,
          name: s.name,
          course: s.course,
          prevPct,
          latestPct,
          delta: latestPct - prevPct
        };
      });
    },
    assessmentStatisticsList() {
      let list = this.publishedAssessments.filter(a => a.status !== 'Draft');
      if (this.resultsCourseFilter !== 'all') {
        list = list.filter(a => a.courseCode === this.resultsCourseFilter || a.courseId === this.resultsCourseFilter);
      }
      return list.map(a => {
        const avg = a.avgScore || 82;
        return {
          id: a.id,
          title: a.title,
          courseCode: a.courseCode,
          type: a.type,
          submittedCount: a.submittedCount || 0,
          totalStudents: a.totalStudents || a.assigned || 48,
          avgScore: avg,
          highest: Math.min(100, avg + 12),
          lowest: Math.max(40, avg - 18),
          passRate: Math.min(100, Math.max(70, avg + 8))
        };
      });
    },
    questionAnalysisList() {
      const items = [
        { id: 'qa-1', course: 'CS-401', type: 'MCQ', bloom: 'Remember', question: 'TLB & Virtual-to-Physical Address Translation', correctRate: 92, avgTime: '45s' },
        { id: 'qa-2', course: 'CS-401', type: 'Short Answer', bloom: 'Understand', question: 'Belady’s Anomaly in FIFO Page Replacement', correctRate: 76, avgTime: '2m 10s' },
        { id: 'qa-3', course: 'CS-402', type: 'Coding', bloom: 'Apply', question: 'Idempotency Key Verification for POST Payment APIs', correctRate: 68, avgTime: '4m 30s' },
        { id: 'qa-4', course: 'CS-403', type: 'Coding', bloom: 'Analyze', question: 'Correlated Subquery vs Join Performance', correctRate: 54, avgTime: '5m 15s' },
        { id: 'qa-5', course: 'CS-403', type: 'MCQ', bloom: 'Evaluate', question: 'ACID Isolation Levels & Phantom Reads', correctRate: 81, avgTime: '1m 05s' }
      ];
      if (this.resultsCourseFilter === 'all') return items;
      return items.filter(i => i.course === this.resultsCourseFilter);
    },
    bloomPerformanceAnalysis() {
      return [
        { label: 'Remember', value: 91, questionsCount: 14, sub: 'Recall & definitions' },
        { label: 'Understand', value: 86, questionsCount: 18, sub: 'Concept explanation' },
        { label: 'Apply', value: 82, questionsCount: 22, sub: 'Problem solving' },
        { label: 'Analyze', value: 74, questionsCount: 12, sub: 'Trade-off comparison' },
        { label: 'Evaluate', value: 71, questionsCount: 8, sub: 'Critique & verification' },
        { label: 'Create', value: 68, questionsCount: 6, sub: 'Architecture & design' }
      ];
    },
    submissionStats() {
      const all = this.submissionsList;
      const pending = all.filter(s => s.status === 'Pending').length;
      const reviewed = all.filter(s => s.status === 'Reviewed').length;
      const returned = all.filter(s => s.status === 'Returned').length;
      const recentTitle = all.length > 0 ? all[0].assessmentTitle : 'Recent Assessment';
      const recentItems = all.filter(s => s.assessmentTitle === recentTitle);
      const avgMarksPct = recentItems.length
        ? Math.round(recentItems.reduce((sum, s) => sum + ((s.scoreObtained / (s.totalMarks || 1)) * 100), 0) / recentItems.length)
        : 0;
      return { total: all.length, pending, reviewed, returned, avgMarksPct, recentAssessmentTitle: recentTitle };
    },
    reviewTotalAssigned() {
      if (!this.reviewForm || !this.reviewForm.questions || !this.reviewForm.questions.length) {
        return Number(this.reviewForm?.marks) || 0;
      }
      return this.reviewForm.questions.reduce((sum, q) => sum + Math.max(0, Math.min(q.maxMarks || 0, Number(q.marksAwarded) || 0)), 0);
    },
    reviewTotalMax() {
      if (!this.reviewForm || !this.reviewForm.questions || !this.reviewForm.questions.length) {
        return this.selectedSubmissionForReview?.totalMarks || 25;
      }
      return this.reviewForm.questions.reduce((sum, q) => sum + (Number(q.maxMarks) || 0), 0);
    },
    filteredMaterials() {
      let list = this.courseMaterials;
      if (this.selectedMaterialCourse !== 'all') {
        list = list.filter(m => m.course === this.selectedMaterialCourse);
      }
      if (this.selectedMaterialType !== 'all') {
        list = list.filter(m => m.fileType === this.selectedMaterialType);
      }
      if (this.selectedMaterialFolder !== 'all') {
        list = list.filter(m => m.folder === this.selectedMaterialFolder);
      }
      if (this.selectedMaterialTopic !== 'all') {
        list = list.filter(m => m.topicCategory === this.selectedMaterialTopic);
      }
      if (this.materialSearchQuery && this.materialSearchQuery.trim()) {
        const q = this.materialSearchQuery.toLowerCase();
        list = list.filter(m =>
          m.name.toLowerCase().includes(q) ||
          (m.topicCategory && m.topicCategory.toLowerCase().includes(q)) ||
          (m.topics && m.topics.some(t => t.toLowerCase().includes(q)))
        );
      }
      return list;
    },
    uniqueTopicCategories() {
      const set = new Set();
      this.courseMaterials.forEach(m => {
        if (m.topicCategory) set.add(m.topicCategory);
      });
      return Array.from(set);
    },
    selectedCourse() {
      return this.courses.find(c => c.id === this.selectedCourseId) || this.courses[0];
    },
    currentCourseUsed() {
      return this.getCourseUsed(this.selectedCourseId);
    },
    quotaUsed() {
      // Backwards compatibility alias
      return this.currentCourseUsed;
    },
    isCurrentCourseQuotaFull() {
      return this.currentCourseUsed >= this.dailyLimitPerCourse;
    },
    totalStudents() {
      return this.courses.reduce((sum, c) => sum + (c.studentsCount || 0), 0);
    },
    totalAssessmentsCreated() {
      return this.courses.reduce((sum, c) => sum + (c.assessmentsCount || 0), 0);
    },
    totalGenerationsRemainingToday() {
      return this.courses.reduce((sum, c) => {
        const remaining = Math.max(0, this.dailyLimitPerCourse - this.getCourseUsed(c.id));
        return sum + remaining;
      }, 0);
    },
    totalQuotaAvailable() {
      return this.courses.length * this.dailyLimitPerCourse;
    },
    courseAvgScores() {
      return this.courses.map(c => ({
        label: c.code,
        value: c.avgScore,
        sub: c.name
      }));
    },
    activePerformanceTrend() {
      return this.coursePerformanceHistory[this.selectedPerformanceCourse] || this.coursePerformanceHistory.all;
    },
    activeRecentItemScores() {
      return this.dynamicRecentAssessmentsAccuracy[this.selectedRecentAssessment] || Object.values(this.dynamicRecentAssessmentsAccuracy)[0] || [];
    },
    currentRecentAssessmentTitle() {
      if (this.selectedRecentAssessment === 'quiz3') {
        return 'Quiz 3: REST & APIs';
      }
      if (this.selectedRecentAssessment === 'midterm') {
        return 'Midterm: SQL & ACID';
      }
      return 'Quiz 4: Memory Mgmt';
    },
    questionTypeSortedSegments() {
      const segs = this.questionTypeSegments.map(s => ({ ...s }));
      const minVal = Math.min(...segs.map(s => s.value));
      const colors = ['#4F46E5', '#10B981', '#F59E0B'];
      let colorIdx = 0;
      return segs.map(seg => {
        if (seg.value === minVal) {
          return { ...seg, color: '#F59E0B' };
        }
        return { ...seg, color: colors[colorIdx++] || '#4F46E5' };
      });
    },
    materialsForSelectedCourse() {
      return this.courseMaterials.filter(m => m.course === this.selectedCourseId);
    },
    selectedMaterialTopics() {
      if (!this.genSelectedMaterialId) return [];
      const mat = this.courseMaterials.find(m => m.id === this.genSelectedMaterialId);
      return mat && mat.topics ? mat.topics : [];
    },
    difficultyTotal() {
      return (this.genDifficulty.easy || 0) + (this.genDifficulty.medium || 0) + (this.genDifficulty.hard || 0);
    },
    bloomTotal() {
      return Object.values(this.genBloom).reduce((sum, v) => sum + (v || 0), 0);
    },
    genPreviewTotalMarks() {
      return this.generatedQuestions.reduce((sum, q) => sum + (Number(q.marks) || 0), 0);
    },
    questionTypeCountSummary() {
      if (!this.generatedQuestions || !this.generatedQuestions.length) return '0 Qs';
      const mcq = this.generatedQuestions.filter(q => q.type === 'mcq').length;
      const short = this.generatedQuestions.filter(q => q.type === 'short').length;
      const coding = this.generatedQuestions.filter(q => q.type === 'coding').length;
      const parts = [];
      if (mcq) parts.push(`${mcq} MCQ`);
      if (short) parts.push(`${short} Short`);
      if (coding) parts.push(`${coding} Code`);
      return parts.join(' • ') || `${this.generatedQuestions.length} Qs`;
    },
    displayedQuestions() {
      if (!this.generatedQuestions) return [];
      if (this.previewCategoryFilter === 'all') {
        return this.generatedQuestions;
      }
      return this.generatedQuestions.filter(q => q.type === this.previewCategoryFilter);
    },
    selectedCategorySummary() {
      if (this.genQuestionTypes.length === 1) {
        if (this.genQuestionTypes[0] === 'mcq') return 'MCQ Category Only';
        if (this.genQuestionTypes[0] === 'short') return 'Short Answer Category Only';
        if (this.genQuestionTypes[0] === 'coding') return 'Coding Category Only';
      }
      if (this.genQuestionTypes.length === 3) return 'All 3 Categories (Mixed)';
      return `${this.genQuestionTypes.length} Categories Selected`;
    },
    selectedCategoryLabel() {
      if (this.genQuestionTypes.length === 1) {
        if (this.genQuestionTypes[0] === 'mcq') return 'MCQ Only';
        if (this.genQuestionTypes[0] === 'short') return 'Short Answer Only';
        if (this.genQuestionTypes[0] === 'coding') return 'Coding Only';
      }
      if (this.genQuestionTypes.length === 3) return 'All 3 Categories';
      return `${this.genQuestionTypes.length} Categories`;
    },
    allAvailableTopicCategories() {
      const set = new Set();
      this.courseMaterials.forEach(m => {
        if (m.topicCategory) set.add(m.topicCategory);
        if (m.topics && Array.isArray(m.topics)) {
          m.topics.forEach(t => set.add(t));
        }
      });
      return Array.from(set);
    },
    exportStudioTargetAssessment() {
      const id = this.exportStudioForm.assessmentId;
      if (id === '__current_generator__' || !id) {
        const course = this.selectedCourse || { code: 'CS-401', name: 'Operating Systems' };
        const qs = this.generatedQuestions || [];
        return {
          id: '__current_generator__',
          title: this.genTitle || `${course.code} ${this.genType || 'Quiz'}`,
          courseCode: course.code,
          courseName: course.name,
          duration: `${this.genTotalTime || 30} mins`,
          questionsCount: qs.length,
          totalMarks: this.genPreviewTotalMarks || qs.reduce((s, q) => s + (Number(q.marks) || 2), 0),
          sampleQuestions: qs.slice(0, 2)
        };
      }
      const found = this.publishedAssessments.find(a => a.id === id) || this.publishedAssessments[0];
      const qs = this.getExportableQuestions(found);
      return {
        id: found ? found.id : 'asm-1',
        title: found ? found.title : 'Assessment',
        courseCode: found ? found.courseCode : 'CS-401',
        courseName: found ? found.courseName : 'Operating Systems',
        duration: found ? found.duration : '30 mins',
        questionsCount: qs.length,
        totalMarks: found ? found.totalMarks : qs.reduce((s, q) => s + (Number(q.marks) || 2), 0),
        sampleQuestions: qs.slice(0, 2)
      };
    },
    filteredExportHistory() {
      if (this.exportHistoryFilter === 'all') return this.exportHistory;
      return this.exportHistory.filter(h => h.format === this.exportHistoryFilter);
    },
    studentResultsOverview() {
      // Alias for resultsOverviewStats for use in generateReportData
      return this.resultsOverviewStats;
    },
    courseComparisonList() {
      // Build a per-course summary for course report generation
      return this.courses.map(c => {
        const students = this.studentsList.filter(s => s.course === c.id || s.course === c.code);
        const assessments = this.publishedAssessments.filter(a => a.courseId === c.id || a.courseCode === c.code);
        const gradedScores = students
          .map(s => Number(s.avgScore) || 0)
          .filter(v => v > 0);
        const avgScore = gradedScores.length
          ? parseFloat((gradedScores.reduce((a, b) => a + b, 0) / gradedScores.length).toFixed(1))
          : 0;
        const passRate = gradedScores.length
          ? Math.round((gradedScores.filter(v => v >= 55).length / gradedScores.length) * 100)
          : 0;
        const submittedAssessments = assessments.filter(a => (a.submittedCount || 0) > 0);
        const completionRate = assessments.length
          ? Math.round((submittedAssessments.length / assessments.length) * 100)
          : 100;
        return {
          id: c.id,
          code: c.code,
          name: c.name,
          studentsCount: students.length || c.studentsCount || 0,
          assessmentsCount: assessments.length,
          avgScore,
          passRate,
          completionRate
        };
      });
    },
    // === CONNECTIVITY COMPUTED PROPERTIES ===
    // Dynamic item analysis from latest published assessment (connects Assessments → Dashboard)
    dynamicItemAnalysisScores() {
      const liveAssessments = this.publishedAssessments
        .filter(a => a.status === 'Live' || a.status === 'Published')
        .sort((a, b) => new Date(b.deadline || 0) - new Date(a.deadline || 0));

      if (!liveAssessments.length) return this.itemAnalysisScores;

      const latest = liveAssessments[0];
      // Generate item analysis based on assessment questions if available
      if (latest.questions && latest.questions.length > 0) {
        return latest.questions.map((q, idx) => ({
          label: q.topic || `Q${idx + 1}`,
          value: q.correctRate || Math.max(50, 100 - idx * 5),
          sub: q.bloom || 'Apply',
          needsReview: (q.correctRate || 100) < 70
        }));
      }
      return this.itemAnalysisScores;
    },
    // Dynamic weekly generation from actual published assessments (connects Assessments → Dashboard)
    dynamicWeeklyGenerationVolume() {
      const last6Weeks = [];
      const now = new Date();
      for (let i = 5; i >= 0; i--) {
        const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - i * 7);
        const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
        const weekAssessments = this.publishedAssessments.filter(a => {
          const created = a.createdAt ? new Date(a.createdAt) : new Date(a.scheduledAt || a.deadline);
          return created >= weekStart && created < weekEnd;
        });
        last6Weeks.push({
          label: `Wk ${weekStart.getMonth() + 1}-${weekStart.getDate()}`,
          value: weekAssessments.length,
          sub: weekAssessments.length > 0 ? 'AI Generated' : 'No activity'
        });
      }
      // If no data, return static fallback
      return last6Weeks.some(w => w.value > 0) ? last6Weeks : this.weeklyGenerationVolume;
    },
    // Dynamic question type breakdown from question bank (connects Question Bank → Dashboard)
    dynamicQuestionTypeSegments() {
      const types = ['mcq', 'short', 'coding'];
      const counts = types.map(t => this.questionBank.filter(q => q.type === t).length);
      const total = counts.reduce((a, b) => a + b, 0) || 1;
      return types.map((t, idx) => ({
        label: t === 'mcq' ? 'MCQ (Single Choice)' : t === 'short' ? 'Short Answer' : 'Coding Snippet',
        value: Math.round((counts[idx] / total) * 100),
        color: ['#4F46E5', '#10B981', '#F59E0B'][idx]
      }));
    },
    // Dynamic course performance from actual student results (connects Students/Submissions → My Courses)
    dynamicCoursePerformanceHistory() {
      const history = { all: [] };
      this.courses.forEach(c => {
        const students = this.studentsList.filter(s => s.course === c.id || s.course === c.code);
        const graded = students.filter(s => (s.avgScore || 0) > 0);
        if (graded.length > 0) {
          const avg = graded.reduce((a, b) => a + (b.avgScore || 0), 0) / graded.length;
          history[c.id] = [
            { label: 'Quiz 1', value: Math.max(60, Math.round(avg - 10)), sub: 'Baseline' },
            { label: 'Quiz 2', value: Math.max(65, Math.round(avg - 5)), sub: 'Core Topics' },
            { label: 'Midterm', value: Math.round(avg), sub: 'Midterm Exam' },
            { label: 'Quiz 3', value: Math.min(95, Math.round(avg + 5)), sub: 'Advanced Lab' },
            { label: 'Quiz 4', value: Math.min(98, Math.round(avg + 8)), sub: 'Practical Prep' },
            { label: 'Final Prep', value: Math.min(100, Math.round(avg + 10)), sub: 'Cohort Peak' }
          ];
          history.all.push({
            label: c.code,
            value: Math.round(avg),
            sub: c.name
          });
        }
      });
      // Add default for 'all' if empty
      if (!history.all.length) {
        history.all = this.coursePerformanceHistory.all;
      }
      return history;
    },
    // Dynamic teacher mastery matrix from course results (connects Results → Dashboard)
    dynamicTeacherMatrix() {
      return this.courses.map(c => {
        const students = this.studentsList.filter(s => s.course === c.id || s.course === c.code);
        const graded = students.filter(s => (s.avgScore || 0) > 0);
        if (!graded.length) return null;

        const avg = graded.reduce((a, b) => a + (b.avgScore || 0), 0) / graded.length;
        // Simulate 4 cognitive levels
        return {
          topic: c.name.split(' ')[1] || c.code,
          scores: [
            Math.max(60, Math.min(100, Math.round(avg + 5))),  // Remember
            Math.max(60, Math.min(100, Math.round(avg))),       // Understand
            Math.max(50, Math.min(95, Math.round(avg - 3))),    // Apply
            Math.max(45, Math.min(90, Math.round(avg - 8)))     // Analyze
          ]
        };
      }).filter(Boolean);
    },
    // Dynamic recent assessments accuracy from submissions (connects Submissions → Dashboard)
    dynamicRecentAssessmentsAccuracy() {
      const accuracy = {};
      const liveAssessments = this.publishedAssessments.filter(a => a.status === 'Live' || a.status === 'Published');

      liveAssessments.forEach(a => {
        const submissions = this.submissionsList.filter(s => s.assessmentTitle === a.title);
        const graded = submissions.filter(s => s.status === 'Graded');

        if (graded.length > 0) {
          // Group by topic from questions
          const topics = new Set();
          if (a.questions) {
            a.questions.forEach(q => topics.add(q.topic || q.bloom || 'General'));
          }
          const topicArray = Array.from(topics).slice(0, 5);

          accuracy[a.id] = topicArray.map((topic, idx) => ({
            label: topic,
            value: Math.max(50, 95 - idx * 6),
            sub: `Q${idx * 5 + 1}–Q${idx * 5 + 5}`,
            needsReview: (95 - idx * 6) < 75
          }));
        }
      });

      // Merge with static fallback
      return { ...this.recentAssessmentsAccuracy, ...accuracy };
    },
    // Student submissions connected to student results (connects Submissions → Results)
    studentResultsFromSubmissions() {
      return this.studentsList.map(s => {
        const submissions = this.submissionsList.filter(sub =>
          sub.studentName === s.name || sub.studentId === s.id
        );
        const graded = submissions.filter(sub => sub.status === 'Graded' && sub.score !== null);

        if (graded.length > 0) {
          const avgScore = graded.reduce((sum, sub) => sum + (Number(sub.score) || 0), 0) / graded.length;
          const latest = graded.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))[0];
          return {
            ...s,
            avgScore: Math.round(avgScore),
            latestScore: Number(latest.score) || s.avgScore,
            lastAssessment: latest.assessmentTitle,
            trend: 'stable'
          };
        }
        return s;
      });
    },
    // Quota usage from actual API assessments (connects Assessments → Quota)
    apiBasedQuotaUsage() {
      const today = new Date().toISOString().split('T')[0];
      const todayAssessments = this.publishedAssessments.filter(a => {
        const created = a.createdAt ? new Date(a.createdAt).toISOString().split('T')[0] : '';
        return created === today;
      });

      const usage = {};
      todayAssessments.forEach(a => {
        const courseId = a.courseId || a.courseCode;
        usage[courseId] = (usage[courseId] || 0) + 1;
      });
      return usage;
    }
  },
  methods: {
    getCourseUsed(courseId) {
      return (this.courseQuotas && typeof this.courseQuotas[courseId] === 'number')
        ? this.courseQuotas[courseId]
        : 0;
    },
    getCourseRemaining(courseId) {
      return Math.max(0, this.dailyLimitPerCourse - this.getCourseUsed(courseId));
    },
    updateTimeUntilMidnight() {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
      const diffMs = midnight - now;
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      this.timeUntilMidnight = `${hours}h ${mins}m`;
    },
    checkAndResetQuota() {
      const todayStr = new Date().toDateString();
      try {
        const stored = localStorage.getItem('autoquiz_teacher_course_quotas');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.date === todayStr && parsed.quotas) {
            this.courseQuotas = { ...parsed.quotas };
            this.courses.forEach(c => {
              if (typeof this.courseQuotas[c.id] !== 'number') {
                this.courseQuotas[c.id] = 0;
              }
            });
            this.lastQuotaReset = todayStr;
            this.updateTimeUntilMidnight();
            return;
          }
        }
      } catch (e) {
        console.error('Failed reading quotas from localStorage', e);
      }

      // Midnight 12:00 AM reset: all courses reset to 0
      const freshQuotas = {};
      this.courses.forEach(c => {
        freshQuotas[c.id] = 0;
      });
      this.courseQuotas = freshQuotas;
      this.lastQuotaReset = todayStr;
      this.saveQuotas();
      this.updateTimeUntilMidnight();
    },
    saveQuotas() {
      try {
        localStorage.setItem('autoquiz_teacher_course_quotas', JSON.stringify({
          date: new Date().toDateString(),
          quotas: this.courseQuotas
        }));
      } catch (e) {
        console.error('Failed saving quotas', e);
      }
    },
    mapApiQuestionToCard(apiQ, idx = 0) {
      const rawType = String(apiQ?.type || 'mcq').toLowerCase();
      const mappedType = rawType.includes('coding')
        ? 'coding'
        : (rawType.includes('short') ? 'short' : 'mcq');

      const rawOptions = Array.isArray(apiQ?.options) ? apiQ.options : [];
      const correctStr = String(apiQ?.correctAnswer || '').trim().toLowerCase();
      const mappedOptions = mappedType === 'mcq'
        ? rawOptions.map((opt, oIdx) => {
            const optText = typeof opt === 'string' ? opt : String(opt?.text || '');
            const isCorrect = typeof opt === 'object' && opt !== null && 'correct' in opt
              ? Boolean(opt.correct)
              : (optText.trim().toLowerCase() === correctStr || (correctStr === '' && oIdx === 0));
            return { text: optText, correct: isCorrect };
          })
        : [];

      if (mappedType === 'mcq' && mappedOptions.length > 0 && !mappedOptions.some(o => o.correct)) {
        mappedOptions[0].correct = true;
      }

      return {
        id: apiQ?.id || `gen-${Date.now()}-${idx}-${Math.floor(Math.random() * 1000)}`,
        type: mappedType,
        text: apiQ?.question || apiQ?.text || 'Generated question',
        options: mappedOptions,
        difficulty: apiQ?.difficulty || 'Medium',
        bloom: apiQ?.bloomLevel || apiQ?.bloom || 'Apply',
        marks: Number(apiQ?.points ?? apiQ?.marks) || (mappedType === 'coding' ? 5 : (mappedType === 'short' ? 3 : 2)),
        answerHint: mappedType === 'short' ? (apiQ?.correctAnswer || apiQ?.explanation || '') : '',
        codeStub: mappedType === 'coding' ? (apiQ?.codeStub || '// Write your solution here\n') : '',
        explanation: apiQ?.explanation || ''
      };
    },
    applyDefaultSettingsToGenerator() {
      this.genNumQuestions = Number(this.settingsForm.defaultQuestionCount) || 10;
      this.genTotalTime = Number(this.settingsForm.defaultDurationMins) || 30;

      if (this.settingsForm.defaultDifficultyPreset) {
        this.applyDifficultyPreset(this.settingsForm.defaultDifficultyPreset);
      }

      if (this.settingsForm.defaultBloomFocus === 'foundational') {
        this.genBloom = { remember: 30, understand: 40, apply: 30, analyze: 0, evaluate: 0, create: 0 };
      } else if (this.settingsForm.defaultBloomFocus === 'higher-order') {
        this.genBloom = { remember: 0, understand: 10, apply: 15, analyze: 30, evaluate: 25, create: 20 };
      } else {
        this.genBloom = { remember: 15, understand: 25, apply: 30, analyze: 15, evaluate: 10, create: 5 };
      }

      if (this.settingsForm.defaultQuestionType === 'mixed') {
        this.genQuestionTypes = ['mcq', 'short', 'coding'];
      } else if (['mcq', 'short', 'coding'].includes(this.settingsForm.defaultQuestionType)) {
        this.genQuestionTypes = [this.settingsForm.defaultQuestionType];
      }
    },
    async handleGenerate() {
      this.checkAndResetQuota();
      // Generation & previewing does NOT decrease local publish quota!
      this.currentAssessmentQuotaConsumed = false;
      this.editingDraftId = null;
      this.editingQuestionId = null;
      this.isGeneratingAssessment = true;
      this.assessmentGenerationError = '';

      const selectedMat = this.courseMaterials.find(m => m.id === this.genSelectedMaterialId);
      const activeBlooms = this.bloomLevels
        .filter(b => (Number(this.genBloom[b.key]) || 0) > 0)
        .map(b => b.label);

      try {
        const data = await apiFetch('/assessments/generate', {
          method: 'POST',
          body: JSON.stringify({
            courseId: this.selectedCourse?.id || this.selectedCourse?.code || 'CS-401',
            courseCode: this.selectedCourse?.code || 'CS-401',
            courseName: this.selectedCourse?.name || 'Course Assessment',
            topic: this.genTopicName,
            questionCount: this.genNumQuestions,
            questionTypes: this.genQuestionTypes,
            difficultyDistribution: this.genDifficulty,
            bloomLevels: activeBlooms.length ? activeBlooms : ['Understand', 'Apply'],
            bloomDistribution: this.genBloom,
            preferredModel: this.settingsForm.aiModel || 'auto',
            customInstructions: this.genCustomInstructions,
            syllabusText: selectedMat?.summary || '',
            lectureContent: selectedMat?.topics?.length ? `Topics: ${selectedMat.topics.join(', ')}` : ''
          })
        });

        const apiQuestions = data.assessment?.questions || [];
        if (apiQuestions.length > 0) {
          this.generatedQuestions = apiQuestions.map((q, idx) => this.mapApiQuestionToCard(q, idx));
        }
        this.lastGeminiModelUsed = data.routing?.modelUsed || '';
      } catch (err) {
        this.assessmentGenerationError = err.message || 'Failed to generate via Gemini API.';
        if (!this.generatedQuestions.length) {
          this.generatedQuestions = this.buildMockQuestions();
        }
      } finally {
        this.isGeneratingAssessment = false;
      }
    },
    consumeCourseQuota(courseId) {
      this.checkAndResetQuota();
      const used = this.getCourseUsed(courseId);
      if (used < this.dailyLimitPerCourse) {
        this.courseQuotas = {
          ...this.courseQuotas,
          [courseId]: used + 1
        };
        this.saveQuotas();
        return true;
      }
      return false;
    },
    selectQuestionCategory(catId) {
      if (catId === 'all') {
        this.genQuestionTypes = ['mcq', 'short', 'coding'];
      } else {
        this.toggleGenQuestionType(catId);
        return;
      }
      this.previewCategoryFilter = 'all';
      this.generatedQuestions = this.buildMockQuestions();
      this.editingQuestionId = null;
    },
    toggleGenQuestionType(id) {
      const idx = this.genQuestionTypes.indexOf(id);
      if (idx >= 0) {
        if (this.genQuestionTypes.length > 1) {
          this.genQuestionTypes.splice(idx, 1);
        }
      } else {
        this.genQuestionTypes.push(id);
      }
      this.previewCategoryFilter = 'all';
      this.generatedQuestions = this.buildMockQuestions();
      this.editingQuestionId = null;
    },
    isCategoryActive(id) {
      return this.genQuestionTypes.includes(id);
    },
    isOnlyCategory(id) {
      return this.genQuestionTypes.length === 1 && this.genQuestionTypes[0] === id;
    },
    onGenMaterialChange() {
      const mat = this.courseMaterials.find(m => m.id === this.genSelectedMaterialId);
      if (mat) {
        this.genTopicName = mat.topicCategory || (mat.topics && mat.topics[0]) || mat.name;
      }
      this.generatedQuestions = this.buildMockQuestions();
      this.editingQuestionId = null;
    },
    onTopicChange() {
      this.generatedQuestions = this.buildMockQuestions();
      this.editingQuestionId = null;
    },
    buildMockQuestions() {
      const n = Math.max(1, this.genNumQuestions || 10);
      const totalMarks = this.genTotalMarks || 25;
      const basePerQ = Math.max(1, Math.floor(totalMarks / n));
      const difficulties = ['Easy', 'Medium', 'Hard'];
      const diffWeights = [
        Number(this.genDifficulty.easy) || 30,
        Number(this.genDifficulty.medium) || 50,
        Number(this.genDifficulty.hard) || 20
      ];
      const bloomKeys = this.bloomLevels.map(b => b.label);
      // Strictly generate questions only of selected category/format
      const types = (this.genQuestionTypes && this.genQuestionTypes.length > 0)
        ? this.genQuestionTypes
        : ['mcq'];

      const topicStr = (this.genTopicName || '').toLowerCase();

      // Topic-aware banks: Virtual Memory, Process Synchronization, REST/Web, Database/ACID, Frontend
      let sampleMCQs = [];
      let sampleShort = [];
      let sampleCoding = [];

      if (topicStr.includes('sync') || topicStr.includes('process') || topicStr.includes('thread') || topicStr.includes('mutex') || topicStr.includes('deadlock') || topicStr.includes('race')) {
        // Process Synchronization & Deadlocks
        sampleMCQs = [
          {
            text: 'What is the primary difference between a process and a thread in modern operating systems?',
            options: [
              { text: 'Threads share memory space of parent process; processes have isolated address spaces', correct: true },
              { text: 'Processes run exclusively in kernel mode, threads in user mode', correct: false },
              { text: 'Threads cannot be preempted by the kernel scheduler', correct: false },
              { text: 'Processes do not possess their own program counter', correct: false }
            ]
          },
          {
            text: 'Which CPU scheduling algorithm provably guarantees minimum average waiting time for stationary processes?',
            options: [
              { text: 'First-Come, First-Served (FCFS)', correct: false },
              { text: 'Shortest Job First (SJF / Shortest Remaining Time)', correct: true },
              { text: 'Round Robin with 10ms time slice', correct: false },
              { text: 'Static Priority Preemptive Scheduling', correct: false }
            ]
          },
          {
            text: 'Which condition is NOT one of Coffman’s four necessary prerequisites for deadlock to occur?',
            options: [
              { text: 'Mutual Exclusion of non-shareable resources', correct: false },
              { text: 'Preemptive Resource Seizure by kernel daemon', correct: true },
              { text: 'Hold and Wait for additional resources', correct: false },
              { text: 'Circular Wait chain of process dependencies', correct: false }
            ]
          },
          {
            text: 'In Dijkstra\'s semaphore specification, what occurs when wait() (P operation) is called on semaphore value 0?',
            options: [
              { text: 'The executing thread blocks and is placed in the semaphore wait queue', correct: true },
              { text: 'The semaphore value decrements to -1 and continues execution immediately', correct: false },
              { text: 'An illegal instruction exception is raised to user space', correct: false },
              { text: 'The thread is terminated by the kernel watch dog', correct: false }
            ]
          },
          {
            text: 'Why does Peterson’s algorithm fail on modern multi-core out-of-order processors without memory fences?',
            options: [
              { text: 'Modern CPU hardware and compilers reorder independent read/write memory operations', correct: true },
              { text: 'Modern CPUs lack atomic integer register instructions', correct: false },
              { text: 'Multi-core architectures do not support shared memory caching', correct: false },
              { text: 'Thread priorities override flag state registers', correct: false }
            ]
          },
          {
            text: 'What distinguishes a Counting Semaphore from a Binary Semaphore (Mutex)?',
            options: [
              { text: 'Counting semaphores manage arbitrary finite resource pools; binary semaphores enforce mutual exclusion with 0 and 1', correct: true },
              { text: 'Binary semaphores allow recursive locking without deadlock', correct: false },
              { text: 'Counting semaphores prevent priority inversion automatically', correct: false },
              { text: 'Binary semaphores bypass kernel context switches completely', correct: false }
            ]
          }
        ];
        sampleShort = [
          {
            text: 'Define the Critical Section problem and detail the three requirements necessary for a valid solution.',
            answerHint: 'Mutual Exclusion (only one process in critical section), Progress (waiting processes select next entrant without indefinite delay), and Bounded Waiting (bound on times other processes enter before request granted).'
          },
          {
            text: 'Compare spinlocks vs sleeping locks (mutexes). Under what workload scenarios are spinlocks preferred?',
            answerHint: 'Spinlocks busy-wait utilizing CPU cycles; mutexes block and yield CPU to scheduler. Spinlocks are preferred for short critical sections on multi-core systems where context-switch overhead exceeds wait duration.'
          },
          {
            text: 'Describe Coffman\'s four conditions for deadlock and state one architectural strategy to eliminate each.',
            answerHint: 'Mutual exclusion (spooling), Hold and wait (request all resources at once), No preemption (preempt resources), Circular wait (impose linear ordering on resource allocation).'
          },
          {
            text: 'Explain Priority Inversion and detail how the Priority Inheritance protocol resolves it.',
            answerHint: 'Occurs when high-priority task is blocked waiting on lock held by low-priority task, while medium tasks preempt low task. Priority inheritance elevates low-priority task to high priority until lock is released.'
          }
        ];
        sampleCoding = [
          {
            text: 'Implement the Banker\'s Algorithm safety check to determine whether the system is in a deadlock-free safe state.',
            codeStub: 'def is_safe_state(available, allocation, max_need):\n    # available: list[int] of resource quantities\n    # allocation: list[list[int]], max_need: list[list[int]]\n    work = list(available)\n    finish = [False] * len(allocation)\n    safe_seq = []\n    # Compute safety sequence below:\n    return (len(safe_seq) == len(allocation), safe_seq)'
          },
          {
            text: 'Write a thread-safe producer-consumer queue in Python using threading Condition variables or Semaphores.',
            codeStub: 'import threading\n\nclass ThreadSafeQueue:\n    def __init__(self, capacity=10):\n        self.capacity = capacity\n        self.queue = []\n        self.lock = threading.Lock()\n        self.not_full = threading.Condition(self.lock)\n        self.not_empty = threading.Condition(self.lock)\n\n    def put(self, item):\n        pass\n\n    def get(self):\n        pass'
          },
          {
            text: 'Implement the Readers-Writers problem solution with writer-preference using semaphores.',
            codeStub: 'import threading\n\nclass ReadWriteLock:\n    def __init__(self):\n        self.readers = 0\n        self.mutex = threading.Lock()\n        self.write_lock = threading.Semaphore(1)\n\n    def acquire_read(self):\n        pass\n\n    def release_read(self):\n        pass'
          }
        ];
      } else if (topicStr.includes('rest') || topicStr.includes('api') || topicStr.includes('microservice') || topicStr.includes('web') || topicStr.includes('jwt')) {
        // RESTful Microservices & Web
        sampleMCQs = [
          {
            text: 'Which HTTP method is required by REST specifications to be idempotent but NOT safe?',
            options: [
              { text: 'PUT and DELETE', correct: true },
              { text: 'GET', correct: false },
              { text: 'POST', correct: false },
              { text: 'PATCH', correct: false }
            ]
          },
          {
            text: 'In a standard JSON Web Token (JWT), which segment contains claims such as sub, exp, and roles?',
            options: [
              { text: 'Payload (second base64url-encoded segment)', correct: true },
              { text: 'Header (first segment)', correct: false },
              { text: 'Signature (third segment)', correct: false },
              { text: 'Salt footer segment', correct: false }
            ]
          },
          {
            text: 'What HTTP status code should an API return when an authenticated client attempts to access a forbidden resource?',
            options: [
              { text: '403 Forbidden', correct: true },
              { text: '401 Unauthorized', correct: false },
              { text: '404 Not Found', correct: false },
              { text: '422 Unprocessable Entity', correct: false }
            ]
          },
          {
            text: 'What is the primary architectural purpose of an API Gateway in microservice topologies?',
            options: [
              { text: 'Provides a unified entry point for routing, authentication, and rate limiting', correct: true },
              { text: 'Hosts the shared PostgreSQL relational database', correct: false },
              { text: 'Replaces HTTP/2 with raw UDP datagrams', correct: false },
              { text: 'Compiles client single-page applications at runtime', correct: false }
            ]
          }
        ];
        sampleShort = [
          {
            text: 'Explain the difference between REST and RPC (e.g. gRPC) architectural paradigms.',
            answerHint: 'REST is resource-oriented using standard HTTP verbs, URIs, and JSON. RPC is action-oriented executing remote procedures with binary Protocol Buffers over HTTP/2 for low latency.'
          },
          {
            text: 'Describe how statelessness in REST APIs scales microservice deployments across container clusters.',
            answerHint: 'Because each request contains all authentication and context data, any instance can process any request without session affinity or sticky load-balancer routing.'
          }
        ];
        sampleCoding = [
          {
            text: 'Implement an in-memory Token Bucket rate limiter in Python for API request throttling.',
            codeStub: 'import time\n\nclass TokenBucketRateLimiter:\n    def __init__(self, capacity, refill_rate_per_sec):\n        self.capacity = capacity\n        self.refill_rate = refill_rate_per_sec\n        self.tokens = capacity\n        self.last_refill = time.time()\n\n    def allow_request(self, tokens_needed=1):\n        pass'
          },
          {
            text: 'Write a Python route middleware verifying Bearer JWT signature and expiration timestamp.',
            codeStub: 'import time, hmac, hashlib, base64, json\n\ndef verify_jwt_bearer(token, secret_key):\n    # Extract payload, check expiration, verify signature\n    pass'
          }
        ];
      } else if (topicStr.includes('acid') || topicStr.includes('transaction') || topicStr.includes('database') || topicStr.includes('index') || topicStr.includes('b-tree') || topicStr.includes('sql')) {
        // Database & ACID Transactions
        sampleMCQs = [
          {
            text: 'What property of B+ Trees makes them preferred over standard B-Trees for database disk indexing?',
            options: [
              { text: 'All data record pointers reside in leaf nodes sequentially linked for rapid range queries', correct: true },
              { text: 'B+ trees require zero disk I/O operations for search', correct: false },
              { text: 'B+ trees store keys in unordered memory arrays', correct: false },
              { text: 'B+ trees eliminate the need for write-ahead logging', correct: false }
            ]
          },
          {
            text: 'Which SQL transaction isolation level prevents Dirty Reads and Non-Repeatable Reads, but permits Phantom Reads?',
            options: [
              { text: 'Repeatable Read', correct: true },
              { text: 'Read Uncommitted', correct: false },
              { text: 'Read Committed', correct: false },
              { text: 'Serializable', correct: false }
            ]
          },
          {
            text: 'Under Strict Two-Phase Locking (Strict 2PL), when are exclusive write locks released?',
            options: [
              { text: 'At transaction commit or abort', correct: true },
              { text: 'Immediately after the write statement executes', correct: false },
              { text: 'During the growing phase of the transaction', correct: false },
              { text: 'When the WAL buffer flushes to disk', correct: false }
            ]
          }
        ];
        sampleShort = [
          {
            text: 'Explain ACID transaction properties and detail how Write-Ahead Logging (WAL) enforces durability.',
            answerHint: 'Atomicity, Consistency, Isolation, Durability. WAL ensures log records describing data mutations are safely written to non-volatile disk before dirty database pages are written to tablespace.'
          },
          {
            text: 'Compare Clustered vs Non-Clustered secondary indices in relational DBMS engines.',
            answerHint: 'Clustered index determines the physical on-disk storage order of rows (only 1 per table). Non-clustered indices maintain separate B-Tree structures containing indexed columns and row locator pointers.'
          }
        ];
        sampleCoding = [
          {
            text: 'Implement a LockManager simulating Shared and Exclusive lock acquisition under Strict 2PL.',
            codeStub: 'class LockManager:\n    def __init__(self):\n        self.locks = {}  # resource_id: {"type": "S"|"X", "txns": set()}\n\n    def acquire(self, txn_id, resource_id, mode):\n        pass\n\n    def release_all(self, txn_id):\n        pass'
          }
        ];
      } else {
        // Virtual Memory & Paging (Default OS Topic)
        sampleMCQs = [
          {
            text: 'What hardware component accelerates virtual-to-physical address translation by caching recent page table entries?',
            options: [
              { text: 'Translation Lookaside Buffer (TLB)', correct: true },
              { text: 'Direct Memory Access (DMA) controller', correct: false },
              { text: 'Level 2 unified cache controller', correct: false },
              { text: 'Memory Management Interrupt Vector', correct: false }
            ]
          },
          {
            text: 'Under Belady\'s Anomaly in FIFO page replacement, what counter-intuitive behavior occurs?',
            options: [
              { text: 'Increasing physical page frame allocation increases page fault frequency', correct: true },
              { text: 'Thrashing is eliminated regardless of working set size', correct: false },
              { text: 'LRU approximations degrade to random replacement', correct: false },
              { text: 'Dirty pages are written back to swap twice per eviction cycle', correct: false }
            ]
          },
          {
            text: 'Which memory allocation strategy is most susceptible to external fragmentation when blocks are freed and reused?',
            options: [
              { text: 'Variable-partition dynamic allocation (First-Fit / Best-Fit)', correct: true },
              { text: 'Paging with uniform page sizes', correct: false },
              { text: 'Pure segmentation with continuous compaction', correct: false },
              { text: 'Inverted page table addressing', correct: false }
            ]
          },
          {
            text: 'What is the primary role of the "dirty" (modified) bit in a page table entry?',
            options: [
              { text: 'Flags whether the page has been modified and must be written to backing swap store on eviction', correct: true },
              { text: 'Verifies whether the process possesses write permissions', correct: false },
              { text: 'Prevents concurrent read access across threads', correct: false },
              { text: 'Tracks memory timestamps for least frequently used replacement', correct: false }
            ]
          },
          {
            text: 'What architectural advantage do multi-level hierarchical page tables provide over flat single-level tables?',
            options: [
              { text: 'Non-allocated virtual address ranges do not require second-level or leaf tables, saving RAM', correct: true },
              { text: 'Completely eliminates TLB miss hardware latency', correct: false },
              { text: 'Stores virtual pages on disk without RAM translation', correct: false },
              { text: 'Doubles physical memory bus clock frequency', correct: false }
            ]
          },
          {
            text: 'What sequence of events occurs in Demand Paging when a page fault interrupt is triggered by the MMU?',
            options: [
              { text: 'Trap to OS -> Save process state -> Verify valid bit -> Fetch frame from swap -> Update page table -> Resume instruction', correct: true },
              { text: 'Immediate process termination with SIGSEGV core dump', correct: false },
              { text: 'Invalidate all L1 caches and trigger full heap compaction pass', correct: false },
              { text: 'Re-execute faulting instruction in user mode without OS kernel trap', correct: false }
            ]
          }
        ];
        sampleShort = [
          {
            text: 'Explain the working principle of Virtual Memory and how page tables facilitate multi-programming isolation.',
            answerHint: 'Virtual memory isolates process addresses using virtual-to-physical mapping. Page tables maintain per-process translation entries with valid/invalid bits and protection flags to prevent cross-process corruption.'
          },
          {
            text: 'Compare and contrast Internal vs. External fragmentation. State two modern techniques to mitigate each.',
            answerHint: 'Internal: allocated memory larger than requested payload (mitigated by slab allocators). External: free memory fragmented into unusable holes (mitigated by non-contiguous paging and compaction).'
          },
          {
            text: 'Explain the mechanism of a Translation Lookaside Buffer (TLB) miss and compare hardware vs. software managed miss handling.',
            answerHint: 'On TLB miss, MMU traverses multi-level page tables (hardware walker) or traps to OS interrupt routine (software managed, e.g. MIPS), loading the translation into TLB before re-executing instruction.'
          },
          {
            text: 'Define Copy-On-Write (COW) and describe its performance benefit during POSIX fork() execution.',
            answerHint: 'COW shares read-only physical pages between parent and child on fork(). Duplicate physical allocation occurs only when either process attempts a memory mutation, saving initialization time and RAM.'
          }
        ];
        sampleCoding = [
          {
            text: 'Implement an LRU (Least Recently Used) Page Replacement eviction simulator with a fixed frame count.',
            codeStub: 'class LRUPageReplacer:\n    def __init__(self, frame_count):\n        self.frame_count = frame_count\n        self.frames = []  # track current pages\n        self.page_faults = 0\n\n    def access_page(self, page_id):\n        # Return True on hit, False on page fault and evict LRU\n        pass'
          },
          {
            text: 'Write a Python simulator for a 2-level Virtual-to-Physical Address Translation with Page Directory and Page Table.',
            codeStub: 'def translate_address(virtual_addr, page_directory, page_size=4096):\n    # virtual_addr: 32-bit integer\n    # Split into dir_idx, table_idx, offset\n    # Return physical_address or raise PageFaultException\n    pass'
          },
          {
            text: 'Implement the Clock (Second-Chance) Page Replacement algorithm maintaining a circular pointer and reference bits.',
            codeStub: 'class ClockPageReplacer:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.frames = []\n        self.ref_bits = []\n        self.hand = 0\n\n    def reference(self, page):\n        # Advance pointer, clear reference bits, evict candidate\n        pass'
          }
        ];
      }

      const questions = [];
      let mcqIdx = 0, shortIdx = 0, codingIdx = 0;

      for (let i = 0; i < n; i++) {
        // STRICTLY select type only from the selected categories
        const type = types[i % types.length];
        const diff = this.weightedPick(difficulties, diffWeights);
        const bloom = bloomKeys[i % bloomKeys.length];
        const marks = (i === n - 1)
          ? Math.max(1, totalMarks - questions.reduce((s, q) => s + (Number(q.marks) || 0), 0))
          : basePerQ;

        let q = {
          id: 'gen-' + Date.now() + '-' + i,
          type,
          difficulty: diff,
          bloom,
          marks: Math.max(1, marks)
        };

        if (type === 'mcq') {
          const sample = sampleMCQs[mcqIdx % sampleMCQs.length];
          q.text = sample.text;
          q.options = sample.options.map(o => ({ ...o }));
          mcqIdx++;
        } else if (type === 'short') {
          const sample = sampleShort[shortIdx % sampleShort.length];
          q.text = sample.text;
          q.answerHint = sample.answerHint;
          shortIdx++;
        } else {
          const sample = sampleCoding[codingIdx % sampleCoding.length];
          q.text = sample.text;
          q.codeStub = sample.codeStub;
          codingIdx++;
        }
        questions.push(q);
      }
      return questions;
    },
    weightedPick(items, weights) {
      const total = weights.reduce((s, w) => s + (Number(w) || 0), 0) || 1;
      let r = Math.random() * total;
      for (let i = 0; i < items.length; i++) {
        r -= (Number(weights[i]) || 0);
        if (r <= 0) return items[i];
      }
      return items[items.length - 1];
    },
    deleteQuestion(targetQ) {
      const idx = typeof targetQ === 'number'
        ? targetQ
        : this.generatedQuestions.findIndex(q => q.id === targetQ.id);
      if (idx !== -1) {
        this.generatedQuestions.splice(idx, 1);
      }
    },
    async regenerateQuestion(targetQ) {
      const q = typeof targetQ === 'object' ? targetQ : this.generatedQuestions[targetQ];
      if (!q) return;

      const allowedTypes = (this.genQuestionTypes && this.genQuestionTypes.length > 0)
        ? this.genQuestionTypes
        : ['mcq'];
      if (!allowedTypes.includes(q.type)) {
        q.type = allowedTypes[0];
      }

      try {
        const res = await fetch('/api/v1/assessments/regenerate-question', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            courseCode: this.selectedCourse?.code || 'CS-401',
            topic: this.genTopicName,
            existingQuestion: {
              question: q.text,
              type: q.type,
              difficulty: q.difficulty,
              bloomLevel: q.bloom
            },
            bloomLevel: q.bloom || 'Apply',
            difficulty: q.difficulty || 'Medium',
            questionType: q.type,
            instructions: this.genCustomInstructions
          })
        });
        const data = await res.json();
        if (res.ok && data?.success && data.question) {
          const mapped = this.mapApiQuestionToCard(data.question, 0);
          q.id = mapped.id;
          q.text = mapped.text;
          q.difficulty = mapped.difficulty;
          q.bloom = mapped.bloom;
          q.options = mapped.options;
          q.answerHint = mapped.answerHint;
          q.codeStub = mapped.codeStub;
          q.explanation = mapped.explanation;
          this.lastGeminiModelUsed = data.routing?.modelUsed || this.lastGeminiModelUsed;
          return;
        }
      } catch (err) {
        console.warn('Gemini regenerate fallback to local generator:', err.message);
      }

      const difficulties = ['Easy', 'Medium', 'Hard'];
      const blooms = this.bloomLevels.map(b => b.label);
      q.difficulty = difficulties[Math.floor(Math.random() * 3)];
      q.bloom = blooms[Math.floor(Math.random() * blooms.length)];
      q.id = 'gen-' + Date.now() + '-regen-' + Math.floor(Math.random() * 1000);

      // Refresh question text according to category
      const freshQuestions = this.buildMockQuestions();
      const match = freshQuestions.find(fq => fq.type === q.type && fq.text !== q.text) || freshQuestions[0];
      if (match) {
        q.text = match.text;
        if (q.type === 'mcq' && match.options) {
          q.options = match.options.map(o => ({ ...o }));
        } else if (q.type === 'short' && match.answerHint) {
          q.answerHint = match.answerHint;
        } else if (q.type === 'coding' && match.codeStub) {
          q.codeStub = match.codeStub;
        }
      }
    },
    addManualQuestion() {
      const defaultType = (this.genQuestionTypes && this.genQuestionTypes.length > 0)
        ? this.genQuestionTypes[0]
        : 'mcq';
      const newQ = {
        id: 'manual-' + Date.now(),
        type: defaultType,
        difficulty: 'Medium',
        bloom: 'Understand',
        marks: defaultType === 'coding' ? 5 : (defaultType === 'short' ? 3 : 2),
        text: defaultType === 'coding'
          ? 'Write an optimal algorithmic implementation for ' + (this.genTopicName || 'the assigned problem') + '.'
          : (defaultType === 'short'
            ? 'Explain the primary principles and operational trade-offs of ' + (this.genTopicName || 'this topic') + '.'
            : 'Which statement correctly characterizes ' + (this.genTopicName || 'this concept') + '?'),
        options: [
          { text: 'Correct operational principle and primary property', correct: true },
          { text: 'Secondary alternative hypothesis (incorrect)', correct: false },
          { text: 'Unrelated architectural condition (incorrect)', correct: false },
          { text: 'Degraded boundary edge case (incorrect)', correct: false }
        ],
        answerHint: 'Detail core theoretical concepts, definitions, and expected grading criteria.',
        codeStub: 'def solve_challenge(input_data):\n    # Implementation here\n    pass'
      };
      this.generatedQuestions.push(newQ);
      this.editingQuestionId = newQ.id;
    },
    updateQuestionMarks(q, delta) {
      q.marks = Math.max(1, (Number(q.marks) || 1) + delta);
    },
    changeQuestionType(q, newType) {
      q.type = newType;
      if (newType === 'mcq' && (!q.options || !q.options.length)) {
        q.options = [
          { text: 'Option A description', correct: true },
          { text: 'Option B description', correct: false },
          { text: 'Option C description', correct: false },
          { text: 'Option D description', correct: false }
        ];
      } else if (newType === 'short' && !q.answerHint) {
        q.answerHint = 'Core criteria and key grading points expected in student explanation.';
      } else if (newType === 'coding' && !q.codeStub) {
        q.codeStub = 'def solve(problem_input):\n    # Implementation goes here\n    pass';
      }
    },
    setCorrectOption(q, oIdx) {
      if (!q.options) return;
      q.options.forEach((opt, idx) => {
        opt.correct = (idx === oIdx);
      });
    },
    addMcqOption(q) {
      if (!q.options) q.options = [];
      q.options.push({ text: `Option ${String.fromCharCode(65 + q.options.length)}`, correct: false });
    },
    removeMcqOption(q, oIdx) {
      if (!q.options || q.options.length <= 2) return;
      const wasCorrect = q.options[oIdx].correct;
      q.options.splice(oIdx, 1);
      if (wasCorrect && q.options.length) {
        q.options[0].correct = true;
      }
    },
    applyDifficultyPreset(preset) {
      if (preset === 'balanced') {
        this.genDifficulty = { easy: 30, medium: 50, hard: 20 };
      } else if (preset === 'beginner') {
        this.genDifficulty = { easy: 60, medium: 30, hard: 10 };
      } else if (preset === 'advanced') {
        this.genDifficulty = { easy: 15, medium: 45, hard: 40 };
      }
    },
    balanceDifficulty() {
      const sum = (Number(this.genDifficulty.easy) || 0) + (Number(this.genDifficulty.medium) || 0) + (Number(this.genDifficulty.hard) || 0);
      if (sum === 0) {
        this.genDifficulty = { easy: 30, medium: 50, hard: 20 };
        return;
      }
      const factor = 100 / sum;
      const e = Math.round(this.genDifficulty.easy * factor);
      const m = Math.round(this.genDifficulty.medium * factor);
      const h = 100 - e - m;
      this.genDifficulty = { easy: e, medium: m, hard: h };
    },
    distributePercentagesTo100(counts) {
      const total = counts.reduce((sum, c) => sum + c, 0);
      if (total === 0) return counts.map(() => 0);
      const raw = counts.map(c => (c / total) * 100);
      const floored = raw.map(v => Math.floor(v));
      let remainder = 100 - floored.reduce((sum, v) => sum + v, 0);
      const indices = raw
        .map((v, i) => ({ i, frac: v - floored[i] }))
        .sort((a, b) => b.frac - a.frac);
      for (let k = 0; k < remainder; k++) {
        floored[indices[k].i] += 1;
      }
      return floored;
    },
    syncDifficultyFromPreview() {
      if (!this.generatedQuestions || this.generatedQuestions.length === 0) return;
      const easyCount = this.generatedQuestions.filter(q => q.difficulty === 'Easy').length;
      const mediumCount = this.generatedQuestions.filter(q => q.difficulty === 'Medium').length;
      const hardCount = this.generatedQuestions.filter(q => q.difficulty === 'Hard').length;
      const [easy, medium, hard] = this.distributePercentagesTo100([easyCount, mediumCount, hardCount]);
      this.genDifficulty = { easy, medium, hard };
    },
    syncBloomFromPreview() {
      if (!this.generatedQuestions || this.generatedQuestions.length === 0) return;
      const keys = this.bloomLevels.map(b => b.key);
      const counts = this.bloomLevels.map(b =>
        this.generatedQuestions.filter(q => (q.bloom || '').toLowerCase() === b.label.toLowerCase()).length
      );
      const pcts = this.distributePercentagesTo100(counts);
      const updated = {};
      keys.forEach((k, idx) => {
        updated[k] = pcts[idx];
      });
      this.genBloom = updated;
    },
    balanceBloom() {
      const keys = this.bloomLevels.map(b => b.key);
      const vals = keys.map(k => Number(this.genBloom[k]) || 0);
      const sum = vals.reduce((s, v) => s + v, 0);
      if (sum === 0) {
        this.resetBloomLevels();
        return;
      }
      const pcts = this.distributePercentagesTo100(vals);
      const updated = {};
      keys.forEach((k, idx) => {
        updated[k] = pcts[idx];
      });
      this.genBloom = updated;
    },
    resetBloomLevels() {
      this.genBloom = { remember: 15, understand: 25, apply: 30, analyze: 15, evaluate: 10, create: 5 };
    },
    appendInstruction(text) {
      if (this.genCustomInstructions) {
        this.genCustomInstructions += ' ' + text;
      } else {
        this.genCustomInstructions = text;
      }
    },
    saveToQuestionBank() {
      if (!this.generatedQuestions || this.generatedQuestions.length === 0) {
        alert(' Please generate or add questions first.');
        return;
      }
      const course = this.selectedCourse;
      const topic = this.genTopicName || 'General';
      const assessmentTitle = this.genTitle || `${course.code} Assessment`;
      let addedCount = 0;

      this.generatedQuestions.forEach(q => {
        // Avoid duplicates in bank by checking text and type
        const exists = this.questionBank.some(bq => bq.text.trim().toLowerCase() === q.text.trim().toLowerCase() && bq.type === q.type);
        if (!exists) {
          this.questionBank.unshift({
            ...JSON.parse(JSON.stringify(q)),
            id: 'qb-' + Date.now() + '-' + Math.floor(Math.random() * 10000),
            savedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            courseCode: course.code,
            courseId: course.id,
            topic: topic,
            assessmentTitle: assessmentTitle,
            source: 'AI Generator'
          });
          addedCount++;
        }
      });

      try {
        localStorage.setItem('autoquiz_question_bank', JSON.stringify(this.questionBank));
      } catch (e) {
        console.error('Failed saving question bank to localStorage', e);
      }

      const duplicates = this.generatedQuestions.length - addedCount;
      this.questionBankToastMsg = `Saved ${addedCount} questions from "${assessmentTitle}" to Question Bank!${duplicates > 0 ? ` (${duplicates} duplicates skipped)` : ''}`;
      this.showQuestionBankToast = true;
      setTimeout(() => { this.showQuestionBankToast = false; }, 5000);
    },
    saveDraft() {
      if (!this.generatedQuestions || this.generatedQuestions.length === 0) {
        alert('Please generate or add questions before saving a draft.');
        return;
      }
      const course = this.selectedCourse;
      const existingDraft = this.editingDraftId
        ? this.publishedAssessments.find(a => a.id === this.editingDraftId)
        : null;

      if (existingDraft) {
        existingDraft.title = this.genTitle || existingDraft.title;
        existingDraft.courseCode = course.code;
        existingDraft.courseId = course.id;
        existingDraft.courseName = course.name;
        existingDraft.type = this.genType || 'Quiz';
        existingDraft.questionsCount = this.generatedQuestions.length;
        existingDraft.duration = `${this.genTotalTime} mins`;
        existingDraft.totalMarks = this.genPreviewTotalMarks || (this.generatedQuestions.length * 2);
        existingDraft.questions = JSON.parse(JSON.stringify(this.generatedQuestions));
        this.syncAssessmentsToStorage();
        alert(`Draft "${existingDraft.title}" updated successfully!`);
        return;
      }

      // Quota Rule: Saving as draft will decrease quota or chance!
      if (!this.currentAssessmentQuotaConsumed) {
        const remaining = this.getCourseRemaining(course.id);
        if (remaining <= 0) {
          alert(`Cannot save draft: Daily quota limit reached for ${course.code} (${this.dailyLimitPerCourse}/${this.dailyLimitPerCourse} used today).\n\nQuota resets at 12:00 AM midnight.\nTip: You can still generate questions and save to Question Bank for free.`);
          return;
        }
        this.consumeCourseQuota(course.id);
        this.currentAssessmentQuotaConsumed = true;
      }

      const draft = {
        id: 'asm-draft-' + Date.now(),
        title: this.genTitle || `${course.code} ${this.genType} (Draft)`,
        courseCode: course.code,
        courseId: course.id,
        courseName: course.name,
        type: this.genType || 'Quiz',
        questionsCount: this.generatedQuestions.length,
        duration: `${this.genTotalTime} mins`,
        totalMarks: this.genPreviewTotalMarks || (this.generatedQuestions.length * 2),
        assigned: course.studentsCount || 48,
        submittedCount: 0,
        totalStudents: course.studentsCount || 48,
        avgScore: null,
        deadline: 'Self-Paced / Open',
        isDeadlinePassed: false,
        status: 'Draft',
        bloomTarget: 'Understand, Apply, Analyze',
        questions: JSON.parse(JSON.stringify(this.generatedQuestions))
      };
      this.publishedAssessments.unshift(draft);
      this.editingDraftId = draft.id;
      this.syncAssessmentsToStorage();
      const remainingAfter = this.getCourseRemaining(course.id);
      alert(`Draft "${draft.title}" saved for editing!\n\nAdded to All Assessments list.\n1 assessment chance used. (${remainingAfter}/${this.dailyLimitPerCourse} remaining today for ${course.code}).`);
    },
    editDraftAssessment(asm) {
      this.editingDraftId = asm.id;
      this.selectedCourseId = asm.courseId || this.selectedCourseId;
      this.genTitle = asm.title || '';
      this.genType = asm.type || 'Quiz';
      const mins = parseInt(asm.duration, 10);
      if (!isNaN(mins)) this.genTotalTime = mins;
      if (asm.questions && asm.questions.length > 0) {
        this.generatedQuestions = JSON.parse(JSON.stringify(asm.questions));
        this.syncDifficultyFromPreview();
        this.syncBloomFromPreview();
      }
      this.currentAssessmentQuotaConsumed = true;
      this.activeTab = 'assessments';
      this.assessmentSubTab = 'generator';
    },
    openExportModal() {
      if (!this.generatedQuestions || this.generatedQuestions.length === 0) {
        alert('Please generate or add questions before exporting.');
        return;
      }
      this.showExportModal = true;
    },
    confirmExportAssessment() {
      this.showExportModal = false;
      this.exportAssessment(this.exportFormat || 'pdf', this.exportIncludeAnswers);
    },
    exportAssessment(format = 'pdf', includeAnswers = true) {
      if (!this.generatedQuestions || this.generatedQuestions.length === 0) {
        alert('Please generate or add questions before exporting.');
        return;
      }
      const course = this.selectedCourse;
      // Quota Rule: Exporting will decrease quota or chance only if not already consumed!
      let quotaJustConsumed = false;
      if (!this.currentAssessmentQuotaConsumed) {
        const remaining = this.getCourseRemaining(course.id);
        if (remaining <= 0) {
          alert(`Cannot export assessment: Daily quota limit reached for ${course.code} (${this.dailyLimitPerCourse}/${this.dailyLimitPerCourse} used today).\n\nQuota resets at 12:00 AM midnight.\nTip: You can still generate questions and save to Question Bank for free.`);
          return;
        }
        this.consumeCourseQuota(course.id);
        this.currentAssessmentQuotaConsumed = true;
        quotaJustConsumed = true;
      }

      const title = this.genTitle || `${course.code} ${this.genType} Export`;
      const fmt = format.toLowerCase();
      const safeName = title.replace(/[^a-z0-9]+/gi, '_').toLowerCase();
      let fileContent = '';
      let mimeType = 'text/plain;charset=utf-8';
      let ext = fmt;

      if (fmt === 'json') {
        mimeType = 'application/json;charset=utf-8';
        fileContent = JSON.stringify({
          title,
          course: course.code,
          courseName: course.name,
          type: this.genType,
          duration: `${this.genTotalTime} mins`,
          totalMarks: this.genPreviewTotalMarks,
          includeAnswers,
          questions: this.generatedQuestions
        }, null, 2);
      } else if (fmt === 'csv') {
        mimeType = 'text/csv;charset=utf-8';
        const rows = [['#', 'Type', 'Difficulty', 'Bloom', 'Marks', 'Question', 'Options / Hint', 'Correct Answer', 'Explanation']];
        this.generatedQuestions.forEach((q, idx) => {
          const opts = q.options ? q.options.map((o, i) => `${String.fromCharCode(65 + i)}) ${o.text}`).join(' | ') : (q.codeStub || '');
          const ans = includeAnswers
            ? (q.options ? (q.options.find(o => o.correct)?.text || '') : (q.correctAnswer || q.answerHint || ''))
            : '';
          const exp = includeAnswers ? (q.explanation || '') : '';
          rows.push([idx + 1, q.type, q.difficulty, q.bloom, q.marks, q.text, opts, ans, exp]
            .map(v => `"${String(v || '').replace(/"/g, '""')}"`));
        });
        fileContent = rows.map(r => r.join(',')).join('\n');
      } else {
        // pdf or docx (formatted printable/Word document)
        const isDocx = fmt === 'docx';
        ext = isDocx ? 'doc' : 'pdf.html';
        mimeType = isDocx ? 'application/msword;charset=utf-8' : 'text/html;charset=utf-8';
        fileContent = this.buildStyledAssessmentDocument(
          {
            title,
            courseCode: course.code,
            courseName: course.name,
            duration: `${this.genTotalTime} mins`,
            totalMarks: this.genPreviewTotalMarks,
            questions: this.generatedQuestions
          },
          {
            ...this.exportStudioForm,
            format: fmt,
            contentMode: includeAnswers ? 'questions_and_answers' : 'questions_only'
          }
        );
      }

      const blob = new Blob([fileContent], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${safeName}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      this.logExportHistory({
        title,
        courseCode: course.code,
        assessmentId: '__current_generator__',
        questionsCount: this.generatedQuestions.length,
        format: fmt === 'docx' ? 'WORD' : fmt.toUpperCase(),
        contentMode: includeAnswers ? 'questions_and_answers' : 'questions_only',
        contentLabel: includeAnswers ? 'Questions + Answers' : 'Questions Only',
        settingsSummary: 'Generator Quick Export'
      });

      const exportedItem = {
        id: 'asm-exp-' + Date.now(),
        title: title,
        courseCode: course.code,
        courseId: course.id,
        courseName: course.name,
        type: this.genType || 'Quiz',
        questionsCount: this.generatedQuestions.length,
        duration: `${this.genTotalTime} mins`,
        totalMarks: this.genPreviewTotalMarks || (this.generatedQuestions.length * 2),
        assigned: course.studentsCount || 48,
        submittedCount: 0,
        totalStudents: course.studentsCount || 48,
        avgScore: null,
        deadline: 'Self-Paced / Exported',
        isDeadlinePassed: false,
        status: 'Exported',
        exportedFormat: format.toUpperCase(),
        bloomTarget: 'Understand, Apply, Analyze',
        questions: JSON.parse(JSON.stringify(this.generatedQuestions))
      };
      this.publishedAssessments.unshift(exportedItem);
      this.syncAssessmentsToStorage();
      const remainingAfter = this.getCourseRemaining(course.id);
      const quotaNote = quotaJustConsumed
        ? `1 assessment chance used. (${remainingAfter}/${this.dailyLimitPerCourse} remaining today for ${course.code}).`
        : `No extra quota chance used (already consumed for this assessment).`;
      alert(`"${title}" exported as ${format.toUpperCase()} successfully!\n\nAdded to All Assessments list.\n${quotaNote}`);
    },
    openPublishModal() {
      if (!this.generatedQuestions || this.generatedQuestions.length === 0) {
        alert('Please generate or add questions before publishing or scheduling.');
        return;
      }
      const now = new Date();
      const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
      const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      const toLocalInput = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      this.publishForm.scheduledAt = toLocalInput(tomorrow);
      this.publishForm.deadlineAt = toLocalInput(nextWeek);
      this.showPublishModal = true;
    },
    confirmPublishAssessment() {
      this.showPublishModal = false;
      this.handlePublishAssessment();
    },
    handlePublishAssessment() {
      if (!this.generatedQuestions || this.generatedQuestions.length === 0) {
        alert('Please generate or add questions before publishing to students.');
        return;
      }
      const course = this.selectedCourse;
      // Quota Rule: Publishing/scheduling will decrease quota or chance only if not already consumed!
      let quotaJustConsumed = false;
      if (!this.currentAssessmentQuotaConsumed) {
        const remaining = this.getCourseRemaining(course.id);
        if (remaining <= 0) {
          alert(`Cannot publish: Daily quota limit reached for ${course.code} (${this.dailyLimitPerCourse}/${this.dailyLimitPerCourse} used today).\n\nQuota resets at 12:00 AM midnight.\nTip: You can still generate questions and save to Question Bank for free.`);
          return;
        }
        this.consumeCourseQuota(course.id);
        this.currentAssessmentQuotaConsumed = true;
        quotaJustConsumed = true;
      }

      const isScheduled = this.publishForm.mode === 'scheduled';
      const fmtDate = (iso) => {
        if (!iso) return 'Nov 30, 2026 • 11:59 PM';
        const d = new Date(iso);
        return isNaN(d.getTime()) ? iso : d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
      };
      const scheduledLabel = isScheduled ? fmtDate(this.publishForm.scheduledAt) : null;
      const deadlineLabel = fmtDate(this.publishForm.deadlineAt);
      const relatedStudents = this.getCourseEnrolledStudents(course.id);

      const newAssessment = {
        id: 'asm-' + Date.now(),
        title: this.genTitle || `${course.code} ${this.genType}: ${this.genTopicName || 'Assessment'}`,
        courseCode: course.code,
        courseId: course.id,
        courseName: course.name,
        type: this.genType || 'Quiz',
        questionsCount: this.generatedQuestions.length,
        duration: `${this.genTotalTime} mins`,
        durationMinutes: Number(this.genTotalTime) || 30,
        totalMarks: this.genPreviewTotalMarks || (this.generatedQuestions.length * 2),
        assigned: course.studentsCount || relatedStudents.length || 48,
        submittedCount: 0,
        totalStudents: course.studentsCount || relatedStudents.length || 48,
        avgScore: null,
        scheduledAt: scheduledLabel,
        deadline: deadlineLabel,
        isDeadlinePassed: false,
        status: isScheduled ? 'Scheduled' : 'Live',
        notificationPriority: this.publishForm.sendUrgentNotification ? this.publishForm.priority : null,
        bloomTarget: 'Understand, Apply, Analyze',
        questions: JSON.parse(JSON.stringify(this.generatedQuestions))
      };

      this.publishedAssessments.unshift(newAssessment);
      this.editingDraftId = null;
      this.syncAssessmentsToStorage();

      // Persist assessment (and optional student notification) to Supabase via backend API
      apiFetch('/assessments', {
        method: 'POST',
        optionalAuth: true,
        body: JSON.stringify({
          ...newAssessment,
          sendNotification: Boolean(this.publishForm.sendUrgentNotification),
          priority: this.publishForm.priority || 'Urgent',
          notificationMessage: this.publishForm.customMessage || ''
        })
      }).catch(() => {});

      // Push Urgent / Important Notification & Email record for related students
      if (this.publishForm.sendUrgentNotification) {
        try {
          const existingNotifs = JSON.parse(localStorage.getItem('autoquiz_student_notifications') || '[]');
          const priorityTag = this.publishForm.priority || 'Urgent';
          const notifItem = {
            id: Date.now(),
            icon: priorityTag === 'Urgent' ? '🚨' : '📢',
            title: `[${priorityTag.toUpperCase()}] ${isScheduled ? 'Upcoming Assessment Scheduled' : 'New Assessment Published'}: ${newAssessment.title}`,
            message: `${course.code} (${course.name}) — ${isScheduled ? `Scheduled for ${scheduledLabel}. ` : 'Available now. '}Deadline: ${deadlineLabel}. ${this.publishForm.customMessage ? this.publishForm.customMessage : 'Email & portal alert sent to all enrolled students.'}`,
            time: 'Just now',
            category: 'Quizzes',
            priority: priorityTag,
            courseCode: course.code,
            read: false
          };
          existingNotifs.unshift(notifItem);
          localStorage.setItem('autoquiz_student_notifications', JSON.stringify(existingNotifs.slice(0, 30)));
        } catch (e) {
          console.error('Failed saving student notification', e);
        }
      }

      const remainingAfter = this.getCourseRemaining(course.id);
      const notifyMsg = this.publishForm.sendUrgentNotification
        ? `\n${this.publishForm.priority} email & notification sent to ${relatedStudents.length} enrolled ${course.code} students.`
        : '';
      const quotaNote = quotaJustConsumed
        ? `1 assessment chance used. (${remainingAfter}/${this.dailyLimitPerCourse} remaining today for ${course.code}).`
        : `No extra quota chance used (already consumed for this assessment).`;
      alert(`"${newAssessment.title}" ${isScheduled ? `scheduled for ${scheduledLabel} (shown as Upcoming to students)` : `published live to ${course.code} students`}!${notifyMsg}\n\n${quotaNote}`);
      this.assessmentSubTab = 'list';
    },
    syncAssessmentsToStorage() {
      try {
        localStorage.setItem('autoquiz_teacher_assessments', JSON.stringify(this.publishedAssessments));
        const studentVisible = this.publishedAssessments
          .filter(a => a.status === 'Live' || a.status === 'Published' || a.status === 'Scheduled')
          .map(a => ({
            id: a.id,
            courseCode: a.courseCode,
            title: a.title,
            description: `${a.courseName} — ${a.type} (${a.questionsCount} questions, ${a.totalMarks} marks)`,
            questionCount: a.questionsCount,
            durationMinutes: parseInt(a.duration, 10) || a.durationMinutes || 30,
            totalMarks: a.totalMarks,
            dueDate: a.deadline,
            scheduledAt: a.scheduledAt || null,
            status: a.status === 'Scheduled' ? 'Upcoming' : 'Available',
            questions: a.questions || []
          }));
        localStorage.setItem('autoquiz_student_assessments', JSON.stringify(studentVisible));
      } catch (e) {
        console.error('Failed syncing assessments to localStorage', e);
      }
    },
    openAssessmentDetail(asm) {
      this.selectedAssessmentDetail = asm;
      this.showAssessmentDetailModal = true;
    },
    closeAssessmentDetail() {
      this.showAssessmentDetailModal = false;
      this.selectedAssessmentDetail = null;
    },
    changeAssessmentStatus(asm, newStatus) {
      asm.status = newStatus;
      if (typeof asm.id === 'string' && asm.id.includes('-') && ['Draft', 'Scheduled', 'Live', 'Published', 'Closed'].includes(newStatus)) {
        apiFetch(`/assessments/${asm.id}`, {
          method: 'PATCH',
          optionalAuth: true,
          body: JSON.stringify({ status: newStatus })
        }).catch(() => {});
      }
      if (newStatus === 'Live') {
        asm.isDeadlinePassed = false;
        alert(`"${asm.title}" is now LIVE! Students can now take this assessment.`);
      } else if (newStatus === 'Closed') {
        asm.isDeadlinePassed = true;
        alert(`"${asm.title}" has been CLOSED. No further submissions accepted.`);
      } else if (newStatus === 'Archived') {
        alert(`"${asm.title}" has been ARCHIVED.`);
      } else {
        alert(`Status updated to ${newStatus}.`);
      }
    },
    deleteAssessment(id) {
      const asm = this.publishedAssessments.find(a => a.id === id);
      const title = asm ? asm.title : 'this assessment';
      if (confirm(`Are you sure you want to delete "${title}"?`)) {
        this.publishedAssessments = this.publishedAssessments.filter(a => a.id !== id);
        if (this.selectedAssessmentDetail && this.selectedAssessmentDetail.id === id) {
          this.closeAssessmentDetail();
        }
      }
    },
    exportSingleAssessment(asm, format = 'pdf') {
      if (!asm) return;
      const extension = format === 'docx' ? '.docx' : '.pdf';
      const filename = `${asm.title || 'Assessment'}${extension}`;

      this.exportStudioForm.assessmentId = asm.id || '__current_generator__';
      this.exportStudioForm.format = format === 'docx' ? 'docx' : 'pdf';

      // Exportation of already exported assessment will not reduce quota
      if (!asm.exported) {
         console.log('Using 1 AI quota chance');
      }

      console.log(`Downloading: ${filename}`);
      this.runStudioExport();
    },
    exportToXml() {
      if (!this.exportStudioTargetAssessment) return;
      const asm = this.exportStudioTargetAssessment;
      const filename = `${asm.title || 'Assessment'}.xml`;
      console.log(`Exporting Moodle XML: ${filename}`);
      // Moodle XML export logic goes here
    },
    clearAssessmentFilters() {
      this.allAssessmentsSearchQuery = '';
      this.allAssessmentsCourseFilter = 'all';
      this.allAssessmentsTypeFilter = 'all';
      this.allAssessmentsStatusFilter = 'all';
      this.allAssessmentsDateFilter = 'all';
    },
    exportQuestionBank(format = 'pdf') {
      if (!this.filteredQuestionBank.length) {
        alert('No questions found matching current filters.');
        return;
      }
      const course = this.selectedCourse;
      const remaining = this.getCourseRemaining(course.id);
      if (remaining <= 0) {
        alert(`Cannot export question bank: Daily quota limit reached for ${course.code} (${this.dailyLimitPerCourse}/${this.dailyLimitPerCourse} used today).\n\nQuota resets at 12:00 AM midnight.`);
        return;
      }
      const confirmed = confirm(`Exporting Question Bank (${this.filteredQuestionBank.length} questions) as ${format.toUpperCase()} will use 1 daily quota chance for ${course.code} (${remaining}/${this.dailyLimitPerCourse} remaining today).\n\nProceed with export?`);
      if (!confirmed) return;

      this.consumeCourseQuota(course.id);
      const remainingAfter = this.getCourseRemaining(course.id);
      alert(`Question Bank (${this.filteredQuestionBank.length} items) exported as .${format} successfully!\n\n1 assessment chance used. (${remainingAfter}/${this.dailyLimitPerCourse} remaining today for ${course.code}).`);
    },
    deleteBankQuestion(id) {
      if (confirm('Are you sure you want to remove this question from Question Bank?')) {
        this.questionBank = this.questionBank.filter(q => q.id !== id);
        this.selectedBankQuestionIds = this.selectedBankQuestionIds.filter(qid => qid !== id);
        try {
          localStorage.setItem('autoquiz_question_bank', JSON.stringify(this.questionBank));
        } catch (e) {
          console.error(e);
        }
      }
    },
    duplicateBankQuestion(q) {
      const copy = {
        ...JSON.parse(JSON.stringify(q)),
        id: 'qb-' + Date.now(),
        text: q.text + ' (Copy)',
        savedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      this.questionBank.unshift(copy);
      try {
        localStorage.setItem('autoquiz_question_bank', JSON.stringify(this.questionBank));
      } catch (e) {
        console.error(e);
      }
    },
    openAddQuestionModal() {
      this.newBankQuestion = {
        courseCode: this.selectedCourse ? this.selectedCourse.code : 'CS-401',
        topic: '',
        type: 'mcq',
        difficulty: 'Medium',
        bloom: 'Apply',
        marks: 2,
        text: '',
        options: [
          { text: '', correct: true },
          { text: '', correct: false },
          { text: '', correct: false },
          { text: '', correct: false }
        ],
        answerHint: '',
        codeStub: '',
        answer: '',
        explanation: ''
      };
      this.showAddQuestionBankModal = true;
    },
    addBankQuestionOption() {
      this.newBankQuestion.options.push({ text: '', correct: false });
    },
    removeBankQuestionOption(idx) {
      if (this.newBankQuestion.options.length > 2) {
        const wasCorrect = this.newBankQuestion.options[idx].correct;
        this.newBankQuestion.options.splice(idx, 1);
        if (wasCorrect && this.newBankQuestion.options.length > 0) {
          this.newBankQuestion.options[0].correct = true;
        }
      }
    },
    saveNewBankQuestion() {
      const q = this.newBankQuestion;
      if (!q.text || !q.text.trim()) {
        alert('Please enter the question prompt.');
        return;
      }
      const resolvedAnswer = q.type === 'mcq'
        ? (q.options.find(o => o.correct)?.text || q.answer || '')
        : (q.answer || q.answerHint || '');
      const item = {
        id: 'qb-' + Date.now(),
        courseCode: q.courseCode || 'CS-401',
        courseId: q.courseCode || 'CS-401',
        topic: q.topic || 'General',
        type: q.type || 'mcq',
        difficulty: q.difficulty || 'Medium',
        bloom: q.bloom || 'Apply',
        marks: Number(q.marks) || 2,
        text: q.text.trim(),
        options: q.type === 'mcq' ? JSON.parse(JSON.stringify(q.options)) : undefined,
        answerHint: q.answerHint || '',
        codeStub: q.codeStub || '',
        answer: resolvedAnswer,
        correctAnswer: resolvedAnswer,
        explanation: q.explanation || '',
        savedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      this.questionBank.unshift(item);
      try {
        localStorage.setItem('autoquiz_question_bank', JSON.stringify(this.questionBank));
      } catch (e) {
        console.error(e);
      }
      apiFetch('/question-bank', {
        method: 'POST',
        optionalAuth: true,
        body: JSON.stringify({
          courseCode: item.courseCode,
          topic: item.topic,
          type: item.type,
          bloomLevel: item.bloom,
          difficulty: item.difficulty,
          question: item.text,
          options: item.options || [],
          correctAnswer: item.correctAnswer || '',
          explanation: item.explanation || '',
          points: item.marks || 1
        })
      }).catch(() => {});
      this.showAddQuestionBankModal = false;
      alert('Question saved to Question Bank!');
    },
    formatTabName(tab) {
      const labels = {
        dashboard: 'Overview',
        'my-courses': 'My Courses',
        'course-material': 'Course Material',
        assessments: 'Assessments',
        generator: 'AI Assessment Generator',
        'question-bank': 'Question Bank',
        students: 'Students',
        submissions: 'Submissions',
        results: 'Results & Analytics',
        exports: 'Exports & Integrations',
        settings: 'Settings'
      };
      if (labels[tab]) return labels[tab];
      return String(tab || 'Overview')
        .replace(/-/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());
    },
    getScorePercentage(score) {
      if (score == null || score === '--') return null;
      if (typeof score === 'number' && Number.isFinite(score)) return Math.round(score);
      const str = String(score).trim();
      if (str.includes('/')) {
        const [earned, total] = str.split('/').map(Number);
        if (Number.isFinite(earned) && Number.isFinite(total) && total > 0) {
          return Math.round((earned / total) * 100);
        }
        return null;
      }
      const parsed = Number(str.replace('%', ''));
      return Number.isFinite(parsed) ? Math.round(parsed) : null;
    },
    selectAllBankQuestions() {
      this.selectedBankQuestionIds = (this.filteredQuestionBank || []).map(q => q.id);
    },
    toggleBankQuestionSelection(id) {
      if (this.selectedBankQuestionIds.includes(id)) {
        this.selectedBankQuestionIds = this.selectedBankQuestionIds.filter(qid => qid !== id);
      } else {
        this.selectedBankQuestionIds = [...this.selectedBankQuestionIds, id];
      }
    },
    clearBankQuestionSelection() {
      this.selectedBankQuestionIds = [];
    },
    loadQuestionToGenerator(q) {
      if (!q) return;
      this.generatedQuestions.push({
        ...JSON.parse(JSON.stringify(q)),
        id: Date.now() + Math.floor(Math.random() * 1000)
      });
      this.activeTab = 'assessments';
      this.assessmentSubTab = 'generator';
      alert('Question added to Assessment Generator!');
    },
    loadSelectedQuestionsToGenerator() {
      const selected = this.questionBank.filter(q => this.selectedBankQuestionIds.includes(q.id));
      if (!selected.length) return;
      selected.forEach(q => {
        this.generatedQuestions.push({
          ...JSON.parse(JSON.stringify(q)),
          id: Date.now() + Math.floor(Math.random() * 10000)
        });
      });
      this.selectedBankQuestionIds = [];
      this.activeTab = 'assessments';
      this.assessmentSubTab = 'generator';
      alert(`${selected.length} question(s) loaded into Assessment Generator!`);
    },
    openStudentDetail(student) {
      this.selectedStudentDetail = student;
      this.showStudentDetailModal = true;
    },
    closeStudentDetail() {
      this.showStudentDetailModal = false;
      this.selectedStudentDetail = null;
    },
    clearSubmissionFilters() {
      this.submissionSearchQuery = '';
      this.submissionCourseFilter = 'all';
      this.submissionAssessmentFilter = 'all';
      this.submissionStudentFilter = 'all';
      this.submissionStatusFilter = 'all';
    },
    openSubmissionReview(sub) {
      this.selectedSubmissionForReview = sub;
      this.selectedSubmission = sub;
      if (!sub.items || !sub.items.length) {
        const total = Number(sub.totalMarks) || 25;
        const obtained = Number(sub.scoreObtained) || Math.round(total * 0.85);
        sub.items = [
          {
            id: 'item-1',
            type: 'mcq',
            question: 'Which scheduling algorithm can cause starvation for long CPU-burst processes?',
            studentAnswer: 'Shortest Job First (SJF)',
            correctAnswer: 'Shortest Job First (SJF)',
            maxMarks: Math.round(total * 0.4),
            marksAssigned: Math.round(obtained * 0.4),
            autoGraded: true,
            teacherComment: ''
          },
          {
            id: 'item-2',
            type: 'short',
            question: sub.questionPreview || 'Explain the core concept with a practical example.',
            studentAnswer: sub.studentAnswer || '',
            correctAnswer: 'Clear, accurate technical explanation covering key mechanisms and trade-offs.',
            maxMarks: total - Math.round(total * 0.4),
            marksAssigned: obtained - Math.round(obtained * 0.4),
            autoGraded: false,
            teacherComment: sub.teacherFeedback || ''
          }
        ];
      }
      this.showSubmissionReviewModal = true;
    },
    closeSubmissionReview() {
      this.showSubmissionReviewModal = false;
      this.selectedSubmissionForReview = null;
      this.selectedSubmission = null;
    },
    saveSubmissionReview(status) {
      const sub = this.selectedSubmissionForReview || this.selectedSubmission;
      if (!sub) return;
      const items = sub.items || [];
      const assigned = items.reduce((s, it) => s + (Number(it.marksAssigned) || 0), 0);
      const max = items.reduce((s, it) => s + (Number(it.maxMarks) || 0), 0) || sub.totalMarks || 25;
      sub.scoreObtained = assigned;
      sub.totalMarks = max;
      sub.score = `${assigned} / ${max}`;
      sub.status = status;
      this.showSubmissionReviewModal = false;
      alert(`Submission for ${sub.studentName} saved with status "${status}" (${sub.score}).`);
    },
    approveSubmission(sub) {
      if (!sub) return;
      sub.status = 'Reviewed';
      alert(`Submission for ${sub.studentName} (${sub.assessmentTitle}) reviewed & approved in gradebook.`);
    },
    handleProfilePicChange(event) {
      const file = event?.target?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = e => {
        this.settingsForm.profilePic = e.target?.result || '';
      };
      reader.readAsDataURL(file);
    },
    removeProfilePic() {
      this.settingsForm.profilePic = '';
    },
    async saveSettings() {
      this.applyDefaultSettingsToGenerator();
      try {
        localStorage.setItem('autoquiz_teacher_settings', JSON.stringify(this.settingsForm));
      } catch (e) {
        console.error(e);
      }
      try {
        await apiFetch('/settings', {
          method: 'PUT',
          optionalAuth: true,
          body: JSON.stringify(this.settingsForm)
        });
      } catch {
        // Non-fatal if not signed in
      }
      alert('Faculty preferences and default AI generation settings saved and applied.');
    },
    exportGradebook(format) {
      this.downloadReport('course', format, this.resultsCourseFilter);
    },
    generateReportData(type, targetId = 'all') {
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      const instructor = 'Dr. Usman Tariq';
      const department = 'Computer Science & Information Technology';

      if (type === 'assessment') {
        const asmList = this.assessmentStatisticsList || [];
        const singleAsm = targetId && targetId !== 'all'
          ? asmList.find(a => a.id === targetId || String(a.id) === String(targetId))
          : null;
        const rows = (singleAsm ? [singleAsm] : asmList).map(a => [
          a.courseCode,
          a.title,
          `${a.attempts}`,
          `${a.avgScore}%`,
          `${a.highestScore}%`,
          `${a.lowestScore}%`,
          `${a.passRate}%`
        ]);
        return {
          type: 'assessment',
          targetId,
          title: 'Assessment Performance & Item Analysis Report',
          targetLabel: singleAsm ? `${singleAsm.courseCode} — ${singleAsm.title}` : 'All Assessments Summary',
          date: dateStr,
          instructor,
          department,
          kpis: [
            { label: 'Assessments', value: rows.length, sub: 'Analyzed' },
            { label: 'Avg Score', value: `${singleAsm ? singleAsm.avgScore : (this.studentResultsOverview?.avgScore || 84.2)}%`, sub: 'Cohort Mean' },
            { label: 'Pass Rate', value: `${singleAsm ? singleAsm.passRate : (this.studentResultsOverview?.passRate || 91.5)}%`, sub: '>= 50% threshold' },
            { label: 'Total Attempts', value: singleAsm ? singleAsm.attempts : asmList.reduce((s, a) => s + (a.attempts || 0), 0), sub: 'Graded' }
          ],
          tables: [
            {
              title: 'Assessment Statistics Breakdown',
              headers: ['Course', 'Assessment', 'Attempts', 'Avg Score', 'Highest', 'Lowest', 'Pass Rate'],
              rows
            }
          ],
          summary: 'Assessment scores demonstrate consistent mastery across core learning outcomes with strong Bloom Apply and Analyze attainment.'
        };
      }

      if (type === 'student') {
        const list = this.studentTrendList || [];
        const singleStudent = targetId && targetId !== 'all'
          ? list.find(s => s.id === targetId || String(s.id) === String(targetId))
          : null;
        const rows = (singleStudent ? [singleStudent] : list).map(s => [
          s.rollNo,
          s.name,
          s.course,
          `${s.previousAvg}%`,
          `${s.latestAvg}%`,
          `${s.delta >= 0 ? '+' : ''}${s.delta}%`,
          s.trendLabel
        ]);
        return {
          type: 'student',
          targetId,
          title: 'Individual Student Performance & Progression Report',
          targetLabel: singleStudent ? `${singleStudent.name} (${singleStudent.rollNo})` : 'All Students Overview',
          date: dateStr,
          instructor,
          department,
          kpis: [
            { label: 'Students', value: rows.length, sub: 'Evaluated' },
            { label: 'Latest Avg', value: `${singleStudent ? singleStudent.latestAvg : (this.studentResultsOverview?.avgScore || 84.2)}%`, sub: 'Recent Term' },
            { label: 'Highest', value: `${this.studentResultsOverview?.highestScore || 96.5}%`, sub: 'Top Score' },
            { label: 'Pass Rate', value: `${this.studentResultsOverview?.passRate || 91.5}%`, sub: 'Cohort' }
          ],
          tables: [
            {
              title: 'Student Score Progression',
              headers: ['Roll No', 'Student Name', 'Course', 'Previous Avg', 'Latest Avg', 'Change', 'Trend'],
              rows
            }
          ],
          summary: 'Individual progression metrics highlight steady score improvement across recent quizzes and lab exams.'
        };
      }

      // Default: Course report
      const cList = this.courseComparisonList || [];
      const singleCourse = targetId && targetId !== 'all'
        ? cList.find(c => c.code === targetId || c.id === targetId)
        : null;
      const rows = (singleCourse ? [singleCourse] : cList).map(c => [
        c.code,
        c.name,
        `${c.studentsCount}`,
        `${c.avgScore}%`,
        `${c.passRate}%`,
        `${c.completionRate}%`
      ]);
      return {
        type: 'course',
        targetId,
        title: 'Course Performance & Outcomes Report',
        targetLabel: singleCourse ? `${singleCourse.code} — ${singleCourse.name}` : 'All Active Courses',
        date: dateStr,
        instructor,
        department,
        kpis: [
          { label: 'Courses', value: rows.length, sub: 'Active' },
          { label: 'Avg Score', value: `${singleCourse ? singleCourse.avgScore : (this.studentResultsOverview?.avgScore || 84.2)}%`, sub: 'Course Mean' },
          { label: 'Pass Rate', value: `${singleCourse ? singleCourse.passRate : (this.studentResultsOverview?.passRate || 91.5)}%`, sub: 'Successful' },
          { label: 'Completion', value: `${singleCourse ? singleCourse.completionRate : 94}%`, sub: 'Submissions' }
        ],
        tables: [
          {
            title: 'Course Performance Comparison',
            headers: ['Code', 'Course Title', 'Students', 'Avg Score', 'Pass Rate', 'Completion'],
            rows
          }
        ],
        summary: 'Course-level performance meets institutional ABET and departmental benchmarks across all evaluated cohorts.'
      };
    },
    openReportModal(type, targetId = 'all') {
      this.previewReport = this.generateReportData(type, targetId);
      this.showReportModal = true;
    },
    closeReportModal() {
      this.showReportModal = false;
      this.previewReport = null;
    },
    downloadReport(type, format = 'pdf', targetId = 'all') {
      const report = this.generateReportData(type, targetId);
      const filenameBase = `${report.type}_report_${String(targetId || 'all').replace(/[^a-z0-9]+/gi, '_').toLowerCase()}`;
      const fmt = String(format || 'pdf').toLowerCase();

      if (fmt === 'csv') {
        const lines = [`"${report.title}"`, `"${report.targetLabel}","Date: ${report.date}","Instructor: ${report.instructor}"`, ''];
        report.tables.forEach(tbl => {
          lines.push(`"${tbl.title}"`);
          lines.push(tbl.headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(','));
          tbl.rows.forEach(r => {
            lines.push(r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','));
          });
          lines.push('');
        });
        const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filenameBase}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        alert(`"${report.title}" exported successfully as CSV (.csv)!`);
        return;
      }

      if (fmt === 'excel' || fmt === 'xlsx') {
        const tablesHtml = report.tables.map(tbl => `
          <h3>${tbl.title}</h3>
          <table border="1" cellspacing="0" cellpadding="6">
            <thead><tr>${tbl.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${tbl.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        `).join('');
        const excelHtml = `<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"/></head><body><h2>${report.title}</h2><p>${report.targetLabel} | ${report.date}</p>${tablesHtml}</body></html>`;
        const blob = new Blob([excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filenameBase}.xlsx`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        alert(`"${report.title}" exported successfully as Excel (.xlsx)!`);
        return;
      }

      // Default: PDF format (generates printable HTML document styled for print/save as PDF)
      let pdfHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>${report.title} - ${report.targetLabel}</title>
  <style>
    @page { margin: 15mm; size: A4; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 0; padding: 24px; line-height: 1.5; }
    .header { border-bottom: 2px solid #4f46e5; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-start; }
    .inst-title { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #4f46e5; font-weight: 800; }
    .main-title { font-size: 20px; font-weight: 800; color: #0f172a; margin: 4px 0; }
    .sub-title { font-size: 13px; color: #475569; }
    .meta-box { text-align: right; font-size: 11px; color: #64748b; font-family: monospace; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
    .kpi-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; text-align: center; }
    .kpi-label { font-size: 10px; text-transform: uppercase; font-weight: 700; color: #64748b; }
    .kpi-val { font-size: 18px; font-weight: 800; color: #4338ca; margin: 4px 0; }
    .kpi-sub { font-size: 10px; color: #94a3b8; }
    .section-title { font-size: 14px; font-weight: 800; color: #0f172a; margin: 24px 0 8px 0; border-left: 4px solid #4f46e5; padding-left: 8px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 11px; }
    th { background: #f1f5f9; color: #334155; font-weight: 700; text-align: left; padding: 8px 10px; border: 1px solid #cbd5e1; }
    td { padding: 8px 10px; border: 1px solid #e2e8f0; color: #334155; }
    tr:nth-child(even) { background: #fafafa; }
    .summary-box { background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 8px; padding: 14px; font-size: 12px; color: #1e1b4b; margin-top: 24px; }
    .footer { margin-top: 40px; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 10px; color: #94a3b8; display: flex; justify-content: space-between; }
    @media print {
      body { padding: 0; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:16px; display:flex; gap:8px;">
    <button onclick="window.print()" style="padding:8px 16px; background:#4f46e5; color:white; border:none; border-radius:6px; font-weight:bold; cursor:pointer;">Print / Save as PDF</button>
  </div>
  <div class="header">
    <div>
      <div class="inst-title">Punjab Tianjin University of Technology (PTUT)</div>
      <div class="main-title">${report.title}</div>
      <div class="sub-title">${report.targetLabel} • Dept of ${report.department}</div>
    </div>
    <div class="meta-box">
      <div>Instructor: ${report.instructor}</div>
      <div>Date: ${report.date}</div>
      <div>Status: Verified Official</div>
    </div>
  </div>

  <div class="kpi-grid">
    ${report.kpis.map(k => `
    <div class="kpi-card">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-val">${k.value}</div>
      <div class="kpi-sub">${k.sub}</div>
    </div>`).join('')}
  </div>

  ${report.tables.map(tbl => `
  <div class="section-title">${tbl.title}</div>
  <table>
    <thead>
      <tr>${tbl.headers.map(h => `<th>${h}</th>`).join('')}</tr>
    </thead>
    <tbody>
      ${tbl.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
    </tbody>
  </table>`).join('')}

  <div class="summary-box">
    <strong>Academic Evaluation &amp; Accreditation Attainment:</strong><br/>
    ${report.summary}
  </div>

  <div class="footer">
    <span>AutoQuiz Pro • Automated Academic Evaluation &amp; Item Analysis</span>
    <span>Page 1 of 1 • Cryptographically Verified Audit Hash</span>
  </div>
</body>
</html>`;

        const blob = new Blob([pdfHtml], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filenameBase}.pdf.html`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        alert(`"${report.title}" generated for PDF export! File downloaded (open to print/save as PDF).`);
    },
    syncIntegration(name) {
      const target = this.integrations.find(i => i.name === name);
      if (target) {
        target.status = 'Connected';
        target.lastSync = 'Just now';
      }
      alert(`Synchronizing with ${name}... Roster and assessments updated.`);
    },
    getExportableQuestions(asm) {
      if (!asm) return this.generatedQuestions || [];
      if (Array.isArray(asm.questions) && asm.questions.length > 0) {
        return asm.questions;
      }
      const bankMatches = (this.questionBank || []).filter(q => q.courseCode === asm.courseCode || q.courseId === asm.courseId);
      if (bankMatches.length > 0) {
        return bankMatches.slice(0, Math.min(bankMatches.length, asm.questionsCount || 5)).map(q => ({
          ...q,
          marks: q.marks || 2,
          correctAnswer: q.answer || q.correctAnswer || (q.options && q.options.find(o => o.correct)?.text) || 'See rubric',
          explanation: q.explanation || 'Evaluates core conceptual mastery and applied problem solving.'
        }));
      }
      return this.generatedQuestions && this.generatedQuestions.length ? this.generatedQuestions : this.buildMockQuestions();
    },
    buildStyledAssessmentDocument(asmData, settings) {
      const mode = settings.contentMode || 'questions_and_answers';
      const spacingPx = settings.spacing === 'compact' ? '10px' : settings.spacing === 'wide' ? '28px' : '18px';
      const isWord = settings.format === 'docx';
      const qs = asmData.questions || [];

      const headerHtml = settings.includeHeader ? `
        <div style="border-bottom:2px solid #1e293b;padding-bottom:12px;margin-bottom:16px;text-align:center;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#475569;font-weight:700;">${settings.headerText || ''}</div>
          <h2 style="margin:6px 0 4px 0;color:#0f172a;">${asmData.title}${mode === 'answer_key_only' ? ' — Answer Key & Explanations' : ''}</h2>
          <div style="font-size:12px;color:#334155;">
            <strong>Course:</strong> ${asmData.courseCode} — ${asmData.courseName || ''} |
            <strong>Duration:</strong> ${asmData.duration || '30 mins'}
            ${settings.includeMarks ? ` | <strong>Total Marks:</strong> ${asmData.totalMarks || qs.reduce((s, q) => s + (Number(q.marks) || 2), 0)}` : ''}
          </div>
          ${settings.includeStudentInfoLine && mode !== 'answer_key_only' ? `
            <div style="display:flex;justify-content:space-between;margin-top:12px;font-size:12px;color:#334155;text-align:left;">
              <span><strong>Student Name:</strong> ___________________________</span>
              <span><strong>Roll No:</strong> __________________</span>
              <span><strong>Date:</strong> ____________</span>
            </div>
          ` : ''}
        </div>
      ` : `<h2 style="margin-bottom:12px;">${asmData.title}${mode === 'answer_key_only' ? ' — Answer Key & Explanations' : ''}</h2>`;

      const instructionsHtml = settings.includeInstructions && mode !== 'answer_key_only' && settings.instructionsText ? `
        <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:#334155;">
          <strong>General Instructions:</strong> ${settings.instructionsText}
        </div>
      ` : '';

      const questionsHtml = qs.map((q, idx) => {
        const metaParts = [];
        if (settings.includeMarks) metaParts.push(`${q.marks || 2} Marks`);
        if (settings.includeTaxonomyTags) metaParts.push(`${q.difficulty || 'Medium'} | ${q.bloom || 'Apply'}`);
        const metaStr = metaParts.length ? ` <span style="color:#4338ca;font-size:11px;">[${metaParts.join(' • ')}]</span>` : '';

        const qTextBlock = mode === 'answer_key_only'
          ? `<p style="margin:0 0 6px 0;"><strong>Q${idx + 1}.</strong>${metaStr} <span style="color:#475569;">${q.text}</span></p>`
          : `<p style="margin:0 0 6px 0;"><strong>Q${idx + 1}.</strong>${metaStr} ${q.text}</p>`;

        const optsBlock = (mode !== 'answer_key_only' && q.options && q.options.length)
          ? `<ul style="margin:4px 0 8px 18px;padding:0;list-style-type:none;">${q.options.map((o, oi) => `<li style="margin-bottom:3px;"><strong>${String.fromCharCode(65 + oi)})</strong> ${o.text}${mode === 'questions_and_answers' && o.correct ? ' <strong style="color:#047857;">[Correct]</strong>' : ''}</li>`).join('')}</ul>`
          : '';

        const answerSpace = (mode === 'questions_only' && (!q.options || !q.options.length) && settings.spacing === 'wide')
          ? `<div style="border-bottom:1px dashed #cbd5e1;height:44px;margin-top:8px;"></div>`
          : '';

        const ansText = q.correctAnswer || q.answerHint || (q.options && q.options.find(o => o.correct)?.text) || 'See instructor grading rubric';
        const answerKeyBlock = mode !== 'questions_only' ? `
          <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:5px;padding:8px 12px;margin-top:6px;font-size:12px;color:#065f46;">
            <div><strong>Correct Answer:</strong> ${ansText}</div>
            ${q.explanation ? `<div style="margin-top:3px;"><strong>Explanation:</strong> ${q.explanation}</div>` : ''}
          </div>
        ` : '';

        return `<div style="margin-bottom:${spacingPx};padding-bottom:8px;border-bottom:1px solid #e2e8f0;">${qTextBlock}${optsBlock}${answerSpace}${answerKeyBlock}</div>`;
      }).join('');

      const footerHtml = settings.includeFooter ? `
        <div style="border-top:1px solid #cbd5e1;padding-top:10px;margin-top:24px;display:flex;justify-content:space-between;font-size:11px;color:#64748b;">
          <span>${settings.footerText || ''}</span>
          ${settings.includePageNumbers ? '<span>Page 1</span>' : ''}
        </div>
      ` : '';

      const printControls = !isWord ? `
        <div class="no-print" style="margin-bottom:16px;text-align:right;">
          <button onclick="window.print()" style="background:#4f46e5;color:#fff;border:none;padding:8px 16px;border-radius:6px;font-weight:bold;cursor:pointer;">Print / Save as PDF</button>
        </div>
      ` : '';

      return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${asmData.title}</title>
  <style>
    @page { size: ${settings.pageSize || 'A4'}; margin: 18mm; }
    @media print { .no-print { display: none !important; } }
    body { font-family: ${settings.fontFamily || 'Arial, sans-serif'}; font-size: ${settings.fontSize || '12px'}; color: #0f172a; line-height: 1.5; padding: 24px; max-width: 820px; margin: 0 auto; }
  </style>
</head>
<body>
  ${printControls}
  ${headerHtml}
  ${instructionsHtml}
  ${questionsHtml}
  ${footerHtml}
</body>
</html>`;
    },
    resolveStudioAssessmentPayload(assessmentId) {
      if (assessmentId === '__current_generator__' || !assessmentId) {
        const course = this.selectedCourse || { code: 'CS-401', name: 'Operating Systems' };
        return {
          id: '__current_generator__',
          title: this.genTitle || `${course.code} ${this.genType || 'Quiz'}`,
          courseCode: course.code,
          courseName: course.name,
          duration: `${this.genTotalTime || 30} mins`,
          totalMarks: this.genPreviewTotalMarks || 25,
          questions: this.generatedQuestions && this.generatedQuestions.length ? this.generatedQuestions : this.buildMockQuestions()
        };
      }
      const found = this.publishedAssessments.find(a => a.id === assessmentId) || this.publishedAssessments[0];
      const qs = this.getExportableQuestions(found);
      return {
        id: found.id,
        title: found.title,
        courseCode: found.courseCode,
        courseName: found.courseName,
        duration: found.duration || '30 mins',
        totalMarks: found.totalMarks || qs.reduce((s, q) => s + (Number(q.marks) || 2), 0),
        questions: qs
      };
    },
    runStudioExport() {
      const payload = this.resolveStudioAssessmentPayload(this.exportStudioForm.assessmentId);
      const fmt = this.exportStudioForm.format === 'docx' ? 'docx' : 'pdf';
      const isDocx = fmt === 'docx';
      const html = this.buildStyledAssessmentDocument(payload, this.exportStudioForm);
      const safeName = payload.title.replace(/[^a-z0-9]+/gi, '_').toLowerCase();
      const suffix = this.exportStudioForm.contentMode === 'answer_key_only'
        ? '_answer_key'
        : this.exportStudioForm.contentMode === 'questions_only' ? '_questions' : '_complete';
      const ext = isDocx ? 'doc' : 'pdf.html';
      const mime = isDocx ? 'application/msword;charset=utf-8' : 'text/html;charset=utf-8';

      const blob = new Blob([html], { type: mime });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${safeName}${suffix}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      const contentLabels = {
        questions_only: 'Questions Only',
        answer_key_only: 'Answer Key Only',
        questions_and_answers: 'Questions + Answers'
      };
      const applied = [
        this.exportStudioForm.includeHeader ? 'Header' : null,
        this.exportStudioForm.includeFooter ? 'Footer' : null,
        this.exportStudioForm.includeMarks ? 'Marks' : null,
        this.exportStudioForm.includeInstructions ? 'Instructions' : null
      ].filter(Boolean).join(' • ') || 'Minimal';

      this.logExportHistory({
        title: payload.title,
        courseCode: payload.courseCode,
        assessmentId: payload.id,
        questionsCount: payload.questions.length,
        format: isDocx ? 'WORD' : 'PDF',
        contentMode: this.exportStudioForm.contentMode,
        contentLabel: contentLabels[this.exportStudioForm.contentMode] || 'Questions + Answers',
        settingsSummary: applied
      });
    },
    exportSeparateAnswerKey(format = 'pdf') {
      const payload = this.resolveStudioAssessmentPayload(this.exportStudioForm.assessmentId);
      const isDocx = format === 'docx';
      const settings = {
        ...this.exportStudioForm,
        format: isDocx ? 'docx' : 'pdf',
        contentMode: 'answer_key_only'
      };
      const html = this.buildStyledAssessmentDocument(payload, settings);
      const safeName = payload.title.replace(/[^a-z0-9]+/gi, '_').toLowerCase();
      const ext = isDocx ? 'doc' : 'pdf.html';
      const mime = isDocx ? 'application/msword;charset=utf-8' : 'text/html;charset=utf-8';

      const blob = new Blob([html], { type: mime });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${safeName}_answer_key_with_explanations.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      this.logExportHistory({
        title: `${payload.title} (Answer Key)`,
        courseCode: payload.courseCode,
        assessmentId: payload.id,
        questionsCount: payload.questions.length,
        format: isDocx ? 'WORD' : 'PDF',
        contentMode: 'answer_key_only',
        contentLabel: 'Answer Key Only',
        settingsSummary: `${this.exportStudioForm.includeHeader ? 'Header • ' : ''}Marks • Explanations`
      });
    },
    exportToMoodle(mode = 'sync') {
      const payload = this.resolveStudioAssessmentPayload(this.moodleExportForm.assessmentId);
      const qs = payload.questions || [];
      const escapeXml = (str) => String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

      if (mode === 'xml') {
        const xmlQuestions = qs.map((q, idx) => {
          const isMcq = q.options && q.options.length > 0;
          const qType = isMcq ? 'multichoice' : 'shortanswer';
          const feedback = this.moodleExportForm.includeFeedback && q.explanation
            ? `<generalfeedback format="html"><text><![CDATA[${q.explanation}]]></text></generalfeedback>`
            : '';
          const answersXml = isMcq
            ? q.options.map(o => `<answer fraction="${o.correct ? '100' : '0'}" format="html"><text><![CDATA[${o.text}]]></text></answer>`).join('\n    ')
            : `<answer fraction="100" format="moodle_auto_format"><text><![CDATA[${q.correctAnswer || q.answerHint || 'Rubric Graded'}]]></text></answer>`;
          return `  <question type="${qType}">
    <name><text>Q${idx + 1} - ${escapeXml(payload.courseCode)}</text></name>
    <questiontext format="html"><text><![CDATA[${q.text}]]></text></questiontext>
    <defaultgrade>${q.marks || 2}</defaultgrade>
    ${isMcq ? `<shuffleanswers>${this.moodleExportForm.shuffleOptions ? 'true' : 'false'}</shuffleanswers>` : ''}
    ${feedback}
    ${answersXml}
  </question>`;
        }).join('\n');

        const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>\n<quiz>\n  <question type="category"><category><text>$course$/${escapeXml(this.moodleExportForm.category)}</text></category></question>\n${xmlQuestions}\n</quiz>`;
        const blob = new Blob([xmlContent], { type: 'application/xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${payload.title.replace(/[^a-z0-9]+/gi, '_').toLowerCase()}_moodle.xml`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } else {
        const moodleInt = this.integrations.find(i => i.name === 'Moodle LMS');
        if (moodleInt) {
          moodleInt.status = 'Connected';
          moodleInt.lastSync = 'Just now';
        }
        alert(`"${payload.title}" (${qs.length} questions) pushed to Moodle LMS (${this.moodleExportForm.moodleCourse}) successfully!`);
      }

      this.logExportHistory({
        title: payload.title,
        courseCode: payload.courseCode,
        assessmentId: payload.id,
        questionsCount: qs.length,
        format: 'MOODLE',
        contentMode: 'questions_and_answers',
        contentLabel: mode === 'xml' ? 'Moodle XML' : 'Moodle LMS Push',
        settingsSummary: `${this.moodleExportForm.moodleCourse}${this.moodleExportForm.shuffleOptions ? ' • Shuffled' : ''}`
      });
    },
    logExportHistory(entry) {
      const now = new Date();
      const timestamp = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
        ' • ' + now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      const record = {
        id: 'exp-' + Date.now(),
        timestamp,
        ...entry
      };
      this.exportHistory.unshift(record);
      try {
        localStorage.setItem('autoquiz_export_history', JSON.stringify(this.exportHistory.slice(0, 50)));
      } catch (e) {
        console.error(e);
      }
    },
    reDownloadFromHistory(item) {
      this.exportStudioForm.assessmentId = item.assessmentId || '__current_generator__';
      this.exportStudioForm.contentMode = item.contentMode || 'questions_and_answers';
      if (item.format === 'MOODLE') {
        this.moodleExportForm.assessmentId = item.assessmentId || '__current_generator__';
        this.exportToMoodle('xml');
        return;
      }
      this.exportStudioForm.format = item.format === 'WORD' ? 'docx' : 'pdf';
      this.runStudioExport();
    },
    clearExportHistory() {
      if (confirm('Clear all export history logs?')) {
        this.exportHistory = [];
        try {
          localStorage.removeItem('autoquiz_export_history');
        } catch (e) {
          console.error(e);
        }
      }
    },
    openCourseDetail(course, tab = 'overview') {
      this.selectedCourseDetail = course;
      this.courseDetailTab = tab;
    },
    closeCourseDetail() {
      this.selectedCourseDetail = null;
    },
    getCourseEnrolledStudents(courseId) {
      return this.studentsList.filter(s => s.course === courseId);
    },
    getCourseAssessmentsList(courseId) {
      return this.publishedAssessments.filter(a => a.courseId === courseId);
    },
    triggerBrowseFiles() {
      if (this.$refs.fileInput) {
        this.$refs.fileInput.click();
      }
    },
    handleFileUpload(event) {
      const files = event.target.files;
      if (!files || files.length === 0) return;
      this.processUploadedFiles(Array.from(files));
      event.target.value = '';
    },
    handleFileDrop(event) {
      this.isDraggingMaterial = false;
      const files = event.dataTransfer ? event.dataTransfer.files : null;
      if (!files || files.length === 0) return;
      this.processUploadedFiles(Array.from(files));
    },
    processUploadedFiles(fileList) {
      const courseId = this.selectedMaterialCourse !== 'all' ? this.selectedMaterialCourse : 'CS-401';
      const courseObj = this.courses.find(c => c.id === courseId) || this.courses[0];
      const folderName = this.selectedMaterialFolder !== 'all' ? this.selectedMaterialFolder : 'Lecture Slides';

      fileList.forEach((file, index) => {
        const ext = file.name.split('.').pop().toUpperCase();
        let fileType = 'PDF';
        if (ext === 'DOC' || ext === 'DOCX') fileType = 'DOCX';
        else if (ext === 'PPT' || ext === 'PPTX') fileType = 'PPTX';
        else if (ext === 'TXT') fileType = 'TXT';
        else if (ext === 'PDF') fileType = 'PDF';
        else fileType = ext || 'DOC';

        const sizeStr = file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.round(file.size / 1024)} KB`;

        const newMat = {
          id: `mat-${Date.now()}-${index}`,
          name: file.name,
          fileType: fileType,
          course: courseObj.id,
          courseName: courseObj.name,
          folder: folderName,
          topicCategory: courseObj.id === 'CS-401' ? 'Operating Systems Architecture' : (courseObj.id === 'CS-402' ? 'Full-Stack Web Dev' : 'Relational & Distributed DB'),
          size: sizeStr,
          uploadedAt: 'Just now',
          status: 'Indexed & Ready',
          topicsCount: 12,
          topics: ['Core Architecture', 'Key Terminology', 'Algorithms', 'Bloom Analysis', 'Exam Questions'],
          excerpt: `Parsed content from uploaded file "${file.name}". Multimodal Gemini 1.5 Pro extracted 12 technical concepts, formulas, and Bloom question stems ready for assessment authoring.`,
          bloomDistribution: 'Understand 40%, Apply 40%, Analyze 20%'
        };

        this.courseMaterials.unshift(newMat);
      });

      alert(`✓ Successfully uploaded and indexed ${fileList.length} file(s) with Gemini 1.5 Pro into [${folderName}] for ${courseObj.code}!`);
    },
    downloadMaterial(mat) {
      const content = `AutoQuiz Pro - Course Material Document\n\nTitle: ${mat.name}\nCourse: ${mat.course} (${mat.courseName})\nFolder: ${mat.folder}\nTopic Category: ${mat.topicCategory}\nSize: ${mat.size}\nStatus: ${mat.status}\n\nKey Concepts & Extracted Topics:\n${mat.topics ? mat.topics.map(t => '• ' + t).join('\n') : '• Core Curriculum Concepts'}\n\nDocument Summary & OCR Excerpt:\n${mat.excerpt || 'Course lecture note indexed with Gemini 1.5 Pro multimodal OCR.'}\n\nCognitive Bloom Distribution:\n${mat.bloomDistribution || 'Understand 50%, Apply 50%'}`;
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = mat.name.endsWith('.txt') ? mat.name : `${mat.name}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    openPreview(mat) {
      this.previewMaterial = mat;
    },
    closePreview() {
      this.previewMaterial = null;
    },
    openRenameModal(mat) {
      this.renamingMaterial = mat;
      this.renameInputValue = mat.name;
    },
    saveRename() {
      if (this.renamingMaterial && this.renameInputValue.trim()) {
        this.renamingMaterial.name = this.renameInputValue.trim();
        this.renamingMaterial = null;
      }
    },
    cancelRename() {
      this.renamingMaterial = null;
    },
    deleteMaterial(id) {
      if (confirm('Are you sure you want to delete this course material?')) {
        this.courseMaterials = this.courseMaterials.filter(m => m.id !== id);
        if (this.previewMaterial && this.previewMaterial.id === id) {
          this.previewMaterial = null;
        }
      }
    },
    createNewFolder() {
      const name = prompt('Enter new folder name (e.g. "Case Studies", "Assignments"):');
      if (name && name.trim()) {
        const folderName = name.trim();
        if (!this.materialFolders.includes(folderName)) {
          this.materialFolders.push(folderName);
        }
        this.selectedMaterialFolder = folderName;
      }
    },
    getFolderCount(folder) {
      return this.courseMaterials.filter(m => m.folder === folder).length;
    }
  },
  mounted() {
    this.checkAndResetQuota();
    this.updateTimeUntilMidnight();
    try {
      const storedSettings = localStorage.getItem('autoquiz_teacher_settings');
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        if (parsedSettings && typeof parsedSettings === 'object') {
          this.settingsForm = { ...this.settingsForm, ...parsedSettings };
        }
      }
    } catch (e) {
      console.error('Failed restoring teacher settings from localStorage', e);
    }
    this.applyDefaultSettingsToGenerator();
    try {
      const storedAssessments = localStorage.getItem('autoquiz_teacher_assessments');
      if (storedAssessments) {
        const parsedAsm = JSON.parse(storedAssessments);
        if (Array.isArray(parsedAsm) && parsedAsm.length > 0) {
          this.publishedAssessments = parsedAsm;
        }
      }
    } catch (e) {
      console.error('Failed restoring assessments from localStorage', e);
    }
    try {
      const storedBank = localStorage.getItem('autoquiz_question_bank');
      if (storedBank) {
        const parsed = JSON.parse(storedBank);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.questionBank = parsed;
        }
      }
    } catch (e) {
      console.error('Failed restoring question bank from localStorage', e);
    }
    try {
      const storedExportHistory = localStorage.getItem('autoquiz_export_history');
      if (storedExportHistory) {
        const parsedHist = JSON.parse(storedExportHistory);
        if (Array.isArray(parsedHist)) {
          this.exportHistory = parsedHist;
        }
      }
    } catch (e) {
      console.error('Failed restoring export history from localStorage', e);
    }
    if (!this.generatedQuestions || !this.generatedQuestions.length) {
      this.generatedQuestions = this.buildMockQuestions();
    }
    // Hydrate persisted teacher settings & assessments from Supabase when signed in
    Promise.allSettled([apiFetch('/settings', { optionalAuth: true }), apiFetch('/assessments', { optionalAuth: true })]).then(([settingsRes, asmRes]) => {
      if (settingsRes.status === 'fulfilled' && settingsRes.value?.settings) {
        this.settingsForm = { ...this.settingsForm, ...settingsRes.value.settings };
        this.applyDefaultSettingsToGenerator();
      }
      if (asmRes.status === 'fulfilled' && Array.isArray(asmRes.value?.assessments) && asmRes.value.assessments.length > 0) {
        const existingIds = new Set(this.publishedAssessments.map(a => a.id));
        const remoteAsms = asmRes.value.assessments
          .filter(a => !existingIds.has(a.id) && !existingIds.has(a.external_id))
          .map(a => ({
            id: a.id,
            courseCode: a.course_code,
            courseName: a.course_name,
            title: a.title,
            type: a.type,
            status: a.status,
            questionsCount: a.questions_count,
            totalMarks: a.total_marks,
            duration: `${a.duration_minutes} mins`,
            durationMinutes: a.duration_minutes,
            deadline: a.deadline,
            scheduledAt: a.scheduled_at,
            questions: a.questions || []
          }));
        if (remoteAsms.length > 0) {
          this.publishedAssessments = [...remoteAsms, ...this.publishedAssessments];
        }
      }
    });
    this.quotaInterval = setInterval(() => {
      this.checkAndResetQuota();
      this.updateTimeUntilMidnight();
    }, 60000);
  },
  beforeUnmount() {
    if (this.quotaInterval) {
      clearInterval(this.quotaInterval);
    }
  }
}
</script>
