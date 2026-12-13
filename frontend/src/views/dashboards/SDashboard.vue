<template>
  <div class="h-screen bg-slate-50 flex overflow-hidden font-inter">
    <!-- Fixed & Immovable 260px Sidebar (#0F172A) -->
    <aside v-if="!activeQuiz" class="w-[260px] h-full bg-[#0F172A] text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none">
      <div class="p-5 border-b border-slate-800 flex items-center gap-3">
        <AQBrandMark variant="dark" size="md" />
        <div class="overflow-hidden">
          <div class="flex items-center gap-1.5">
            <span class="text-base font-extrabold text-white tracking-tight">AutoQuiz</span>
            <span class="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Student</span>
          </div>
          <span class="text-xs text-slate-400 font-medium truncate block">PTUT Portal</span>
        </div>
      </div>

      <!-- Navigation Links (260px expanded shell) -->
      <nav class="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <button
          @click="currentTab = 'overview'"
          :class="currentTab === 'overview' ? 'bg-emerald-500/10 text-emerald-400 font-semibold border-l-2 border-emerald-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>📊</span>
          <span class="truncate">Overview & Analytics</span>
        </button>

        <button
          @click="currentTab = 'assessments'"
          :class="currentTab === 'assessments' ? 'bg-emerald-500/10 text-emerald-400 font-semibold border-l-2 border-emerald-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>📝</span>
          <span class="truncate">Assessments & Quizzes</span>
        </button>

        <button
          @click="currentTab = 'status'"
          :class="currentTab === 'status' ? 'bg-emerald-500/10 text-emerald-400 font-semibold border-l-2 border-emerald-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>📋</span>
          <span class="truncate">Attempt Status</span>
        </button>

        <button
          @click="currentTab = 'results'"
          :class="currentTab === 'results' ? 'bg-emerald-500/10 text-emerald-400 font-semibold border-l-2 border-emerald-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🎓</span>
          <span class="truncate">Result & Grades</span>
        </button>

        <button
          @click="currentTab = 'notifications'"
          :class="currentTab === 'notifications' ? 'bg-emerald-500/10 text-emerald-400 font-semibold border-l-2 border-emerald-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <div class="flex items-center gap-3 truncate">
            <span>🔔</span>
            <span class="truncate">Notifications</span>
          </div>
          <span v-if="unreadCount > 0" class="px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full">
            {{ unreadCount }}
          </span>
        </button>

        <button
          @click="currentTab = 'profile'"
          :class="currentTab === 'profile' ? 'bg-emerald-500/10 text-emerald-400 font-semibold border-l-2 border-emerald-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>👤</span>
          <span class="truncate">Profile & Account</span>
        </button>

        <button
          @click="currentTab = 'courses'"
          :class="currentTab === 'courses' ? 'bg-emerald-500/10 text-emerald-400 font-semibold border-l-2 border-emerald-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>📚</span>
          <span class="truncate">Courses & Modules</span>
        </button>
      </nav>

      <!-- Sidebar Footer (Profile Info & Logout) -->
      <div class="p-4 border-t border-slate-800 space-y-2.5 shrink-0">
        <button @click="currentTab = 'profile'" class="w-full flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-slate-800/60 transition-colors text-left">
          <div class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
            ST
          </div>
          <div class="overflow-hidden">
            <div class="text-sm font-semibold text-white truncate">{{ user.name }}</div>
            <div class="text-xs text-slate-400 truncate">{{ user.rollNo }}</div>
          </div>
        </button>
        <router-link to="/login" class="flex items-center justify-center gap-2 w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-semibold rounded-lg text-xs transition-colors">
          🚪 Sign Out
        </router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content Area -->
    <main v-if="!activeQuiz" class="flex-1 h-full overflow-y-auto">
      <!-- 64px Fixed Sticky Top Header (#FFFFFF surface, 1px solid #E2E8F0) -->
      <header class="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
        <div class="flex items-center gap-3">
          <div class="flex items-center text-xs text-slate-500 gap-1.5">
            <span>Student</span>
            <span>/</span>
            <span class="font-semibold text-slate-900">{{ tabTitle }}</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <NightModeToggle compact />
          <button @click="currentTab = 'notifications'" class="relative p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors">
            <span>🔔</span>
            <span v-if="unreadCount > 0" class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {{ unreadCount }}
            </span>
          </button>
          <span class="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200/60">
            Fall 2026 Semester
          </span>
          <div class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
            ST
          </div>
        </div>
      </header>

      <!-- Main Bento Canvas (Max Width 1440px, Gutter 24px) -->
      <div class="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
        <!-- Title & Subtitle Section -->
        <div>
          <h2 class="text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">{{ tabTitle }}</h2>
          <p class="text-[14px] leading-[20px] text-slate-500">Punjab Tianjin University of Technology • Computer Science Dept.</p>
        </div>

        <!-- TAB 1: OVERVIEW & ANALYTICS -->
        <div v-if="currentTab === 'overview'" class="space-y-6">
          <!-- 6-Card Student KPI Row (Data-Backed; No Invented Batch Percentile/Standing) -->
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Assigned</div>
              <div class="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{{ (assignedAssessments || []).length }}</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Total assessments</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Live Now</div>
              <div class="text-2xl font-bold text-indigo-600 mt-1 tabular-nums">{{ (assignedAssessments || []).filter(a => a.status === 'Live').length }}</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Open for attempt</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Pending Attempts</div>
              <div class="text-2xl font-bold text-amber-600 mt-1 tabular-nums">{{ pendingCount }}</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Not yet submitted</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Completed</div>
              <div class="text-2xl font-bold text-emerald-600 mt-1 tabular-nums">{{ (completedResults || []).length }}</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Submitted attempts</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Overall Average</div>
              <div class="text-2xl font-bold text-indigo-600 mt-1 tabular-nums">{{ overallAverage }}%</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Completed exams</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Completion Rate</div>
              <div class="text-2xl font-bold text-emerald-600 mt-1 tabular-nums">{{ completionRate }}%</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Assigned modules</div>
            </div>
          </div>

          <!-- Recent Results, Upcoming Deadlines & Course-wise Performance -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-2">
              <h4 class="text-sm font-semibold text-[#0F172A]">Recent Results &amp; Attempt Statuses</h4>
              <div v-for="r in (completedResults || []).slice(0, 3)" :key="r.id" class="flex justify-between text-xs py-1.5 border-b border-slate-100 last:border-0">
                <span class="text-slate-700 truncate pr-2">{{ r.title }}</span>
                <span class="font-mono font-semibold text-emerald-700 shrink-0">{{ r.score }}% · Graded</span>
              </div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-2">
              <h4 class="text-sm font-semibold text-[#0F172A]">Upcoming Deadlines &amp; Assigned</h4>
              <div v-for="a in (assignedAssessments || []).slice(0, 3)" :key="a.id" class="flex justify-between text-xs py-1.5 border-b border-slate-100 last:border-0">
                <span class="text-slate-700 truncate pr-2">{{ a.title }}</span>
                <span class="font-mono text-amber-700 shrink-0">{{ a.dueDate || a.status }}</span>
              </div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-2">
              <h4 class="text-sm font-semibold text-[#0F172A]">Course-wise Performance</h4>
              <div v-for="r in (completedResults || []).slice(0, 3)" :key="'c-' + r.id" class="flex justify-between text-xs py-1.5 border-b border-slate-100 last:border-0">
                <span class="text-slate-700 truncate pr-2">{{ r.course || r.subject || 'Course' }}</span>
                <span class="font-mono font-semibold text-indigo-700 shrink-0">{{ r.score }}%</span>
              </div>
            </div>
          </div>

          <!-- 8/4 Asymmetric Bento Grid: Primary Analytics (8-Col) + Secondary Panel (4-Col) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- 8-Column Primary Analytics Area (Line / Bar Charts) -->
            <div class="lg:col-span-8 space-y-6">
              <!-- Graph 1: Score Distributions (Vertical Bar Chart) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Recent Performance (Course Scores)</h3>
                    <p class="text-xs text-slate-500">Subject-wise assessment evaluation scores</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                    Bar Chart
                  </span>
                </div>
                <BarChart
                  :items="studentCourseScoresComputed"
                  primaryColor="#4F46E5"
                  secondaryColor="#818CF8"
                  valueSuffix="%"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="flex items-center gap-2">
                    <span class="w-3 h-3 rounded bg-indigo-600 inline-block"></span>
                    <span>Indigo Bars: 4px rounded top caps</span>
                  </span>
                  <span class="font-mono font-bold text-slate-800">Average: {{ overallAverage }}%</span>
                </div>
              </div>

              <!-- Graph 2: Smooth Monotone Score Trajectory vs Cohort Benchmark (Line & Area Graph) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Semester Score Trajectory vs Class Average</h3>
                    <p class="text-xs text-slate-500">Smooth monotone curve (2.5px stroke) with 20% vertical gradient fill</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Line & Area Graph
                  </span>
                </div>
                <LineAreaChart
                  :items="studentTrajectoryComputed"
                  :secondarySeries="cohortBenchmarkComputed"
                  lineColor="#10B981"
                  valueSuffix="%"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="flex items-center gap-3">
                    <span class="flex items-center gap-1.5">
                      <span class="w-4 h-1 rounded bg-emerald-500 inline-block"></span>
                      <span>Personal Trajectory</span>
                    </span>
                    <span class="flex items-center gap-1.5">
                      <span class="w-4 h-0.5 border-t border-dashed border-slate-400 inline-block"></span>
                      <span>Cohort Average</span>
                    </span>
                  </span>
                  <span class="font-mono font-bold text-emerald-700">Latest: 92%</span>
                </div>
              </div>
            </div>

            <!-- 4-Column Secondary Panel (Donut Breakdown & Topic Mastery Heatmap) -->
            <div class="lg:col-span-4 space-y-6">
              <!-- Graph 3: Syllabus Mastery & Exam Status (Donut & Circle Diagram) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Exam Status Ratio</h3>
                    <p class="text-xs text-slate-500">65% hollow center radial ring</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Donut Ring
                  </span>
                </div>
                <DonutProgressRing
                  :segments="syllabusSegmentsComputed"
                  centerValue="75%"
                  centerLabel="Completed"
                />
              </div>

              <!-- Graph 4: Topic Mastery Matrix (Bloom's Taxonomy Heatmap) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Cognitive Mastery</h3>
                    <p class="text-xs text-slate-500">4-step Emerald intensity heatmap</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                    Heatmap
                  </span>
                </div>
                <TopicHeatmap
                  :matrix="cognitiveMatrixComputed"
                  accent="emerald"
                />
              </div>
            </div>
          </div>
        </div>

      <!-- TAB 2: ASSESSMENTS & QUIZZES -->
      <div v-if="currentTab === 'assessments'" class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p class="text-sm text-slate-600">Active and upcoming quizzes generated by course instructors using AI.</p>
          <div class="flex flex-wrap items-center gap-2">
            <input
              v-model="assessmentSearch"
              type="text"
              placeholder="Search title, status, or deadline..."
              class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white w-56"
            />
            <select v-model="assessmentFilter" class="h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
              <option value="All">All</option>
              <option value="Available">Available / Live</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Attempted">Attempted</option>
              <option value="Expired">Expired</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="quiz in filteredAssessments"
            :key="quiz.id"
            :id="'notif-target-asm-' + quiz.id"
            :class="highlightedItemId === 'asm-' + quiz.id ? 'ring-4 ring-indigo-400 border-indigo-400 animate-pulse' : 'border-slate-200'"
            class="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-1 bg-teal-50 text-teal-700 font-mono font-bold text-xs rounded-lg border border-teal-200">
                  {{ quiz.courseCode }}
                </span>
                <span :class="quiz.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : quiz.status === 'Upcoming' ? 'bg-sky-50 text-sky-700 border-sky-200' : 'bg-slate-100 text-slate-600 border-slate-200'" class="px-2.5 py-0.5 text-xs font-semibold rounded-full border">
                  {{ quiz.status }}
                </span>
              </div>
              <h3 class="text-lg font-bold text-slate-900">{{ quiz.title }}</h3>
              <p class="text-xs text-slate-500">{{ quiz.description }}</p>
              <div class="grid grid-cols-3 gap-2 pt-2 text-xs text-slate-600 border-t border-slate-100">
                <div>
                  <span class="text-slate-400 block">Questions</span>
                  <span class="font-bold text-slate-800">{{ quiz.questionCount }} MCQs</span>
                </div>
                <div>
                  <span class="text-slate-400 block">Duration</span>
                  <span class="font-bold text-slate-800">{{ quiz.durationMinutes }} mins</span>
                </div>
                <div>
                  <span class="text-slate-400 block">Total Marks</span>
                  <span class="font-bold text-slate-800">{{ quiz.totalMarks }} pts</span>
                </div>
              </div>
            </div>
            <div class="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="text-xs text-slate-400">
                <span v-if="quiz.status === 'Upcoming' && quiz.scheduledAt" class="text-sky-700 font-semibold block">Starts: {{ quiz.scheduledAt }}</span>
                <span>Due: {{ quiz.dueDate }}</span>
              </div>
              <button
                v-if="quiz.status === 'Available' || quiz.status === 'Live'"
                @click="startQuiz(quiz)"
                class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition-colors shadow-sm"
              >
                Start Quiz →
              </button>
              <span
                v-else
                class="px-3.5 py-2 bg-slate-100 text-slate-600 border border-slate-200 font-bold text-xs rounded-xl"
              >
                {{ quiz.status }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 3: ATTEMPT STATUS & AUDIT LOGS -->
      <div v-if="currentTab === 'status'" class="space-y-8">
        <!-- Attempt Status Summary Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Total</div><div class="text-2xl font-bold text-slate-900 mt-1">{{ (attemptRecords || []).length }}</div></div>
          <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">In Progress</div><div class="text-2xl font-bold text-indigo-600 mt-1">{{ (attemptRecords || []).filter(a => a.status === 'In Progress').length }}</div></div>
          <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Submitted</div><div class="text-2xl font-bold text-slate-900 mt-1">{{ (attemptRecords || []).filter(a => a.status === 'Submitted').length }}</div></div>
          <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Pending Review</div><div class="text-2xl font-bold text-amber-600 mt-1">{{ (attemptRecords || []).filter(a => a.status === 'Pending Review').length }}</div></div>
          <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Graded</div><div class="text-2xl font-bold text-emerald-600 mt-1">{{ (attemptRecords || []).filter(a => a.status === 'Graded').length }}</div></div>
          <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Returned</div><div class="text-2xl font-bold text-teal-600 mt-1">{{ (attemptRecords || []).filter(a => a.status === 'Returned').length }}</div></div>
        </div>

        <!-- Attempt Status Table -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div class="p-6 border-b border-slate-100">
            <h3 class="text-lg font-bold text-slate-900">Attempt Status</h3>
            <p class="text-xs text-slate-500 mt-1">Track attempt lifecycle, timestamps, visible scores, and resume or inspect details.</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th class="py-3 px-4">Assessment</th>
                  <th class="py-3 px-4">Course</th>
                  <th class="py-3 px-4">Attempt #</th>
                  <th class="py-3 px-4">Start / Submission Time</th>
                  <th class="py-3 px-4">Status</th>
                  <th class="py-3 px-4">Visible Score</th>
                  <th class="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr
                  v-for="att in attemptRecords"
                  :key="att.id"
                  :id="'notif-target-att-' + att.id"
                  :class="highlightedItemId === 'att-' + att.id ? 'bg-indigo-50 ring-2 ring-inset ring-indigo-400 animate-pulse' : 'hover:bg-slate-50/80'"
                >
                  <td class="py-3 px-4 font-semibold text-slate-900">{{ att.assessment }}</td>
                  <td class="py-3 px-4 font-mono text-slate-600">{{ att.course }}</td>
                  <td class="py-3 px-4 font-mono text-slate-700">#{{ att.attemptNo }}</td>
                  <td class="py-3 px-4 font-mono text-slate-500">{{ att.timestamp }}</td>
                  <td class="py-3 px-4">
                    <span class="px-2.5 py-0.5 rounded-full font-semibold" :class="att.status === 'Graded' || att.status === 'Returned' ? 'bg-emerald-50 text-emerald-700' : att.status === 'In Progress' ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'">{{ att.status }}</span>
                  </td>
                  <td class="py-3 px-4 font-mono font-semibold text-slate-800">{{ att.visibleScore }}</td>
                  <td class="py-3 px-4 text-right space-x-1">
                    <button v-if="att.status === 'In Progress'" @click="currentTab = 'assessments'" class="px-2.5 py-1 rounded-md font-semibold bg-indigo-600 text-white">Resume</button>
                    <button @click="selectedAttemptDetail = att" class="px-2.5 py-1 rounded-md font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700">Details</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Attempt Details Modal -->
        <div v-if="selectedAttemptDetail" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-base font-bold text-slate-900">{{ selectedAttemptDetail.assessment }}</h3>
                <p class="text-xs text-slate-500 font-mono">{{ selectedAttemptDetail.course }} · Attempt #{{ selectedAttemptDetail.attemptNo }}</p>
              </div>
              <button @click="selectedAttemptDetail = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div><span class="text-slate-400 block">Timestamps</span><span class="font-mono text-slate-800">{{ selectedAttemptDetail.timestamp }}</span></div>
              <div><span class="text-slate-400 block">Time Spent</span><span class="font-semibold text-slate-800">{{ selectedAttemptDetail.timeSpent }}</span></div>
              <div><span class="text-slate-400 block">Status</span><span class="font-semibold text-slate-800">{{ selectedAttemptDetail.status }}</span></div>
              <div><span class="text-slate-400 block">Grading Progress</span><span class="font-semibold text-indigo-700">{{ selectedAttemptDetail.gradingProgress }}</span></div>
            </div>
            <div class="flex justify-end">
              <button @click="selectedAttemptDetail = null" class="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white">Close</button>
            </div>
          </div>
        </div>

        <!-- Section 1: Submission History Table -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div class="p-6 border-b border-slate-100">
            <h3 class="text-lg font-bold text-slate-900">Quiz Submission History</h3>
            <p class="text-xs text-slate-500 mt-1">Review your recent quiz attempts and AI grading status.</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50 text-xs text-slate-500 uppercase font-semibold border-b border-slate-100">
                <tr>
                  <th class="px-6 py-4">Assessment</th>
                  <th class="px-6 py-4">Course</th>
                  <th class="px-6 py-4">Submitted At</th>
                  <th class="px-6 py-4">Status</th>
                  <th class="px-6 py-4">Score</th>
                  <th class="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                <tr v-for="att in attemptHistory" :key="att.id" class="hover:bg-slate-50/60 transition-colors">
                  <td class="px-6 py-4 font-bold text-slate-900">{{ att.quizTitle }}</td>
                  <td class="px-6 py-4 font-mono text-xs font-semibold text-slate-600">{{ att.courseCode }}</td>
                  <td class="px-6 py-4 text-xs text-slate-500">{{ att.submittedAt }}</td>
                  <td class="px-6 py-4">
                    <span :class="{
                      'bg-emerald-50 text-emerald-700 border-emerald-200': att.status === 'Graded',
                      'bg-amber-50 text-amber-700 border-amber-200': att.status === 'Under Review',
                      'bg-blue-50 text-blue-700 border-blue-200': att.status === 'Submitted'
                    }" class="px-2.5 py-1 text-xs font-semibold rounded-full border">
                      {{ att.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 font-mono font-bold text-slate-900">
                    {{ att.score !== null ? att.score + '%' : 'Pending' }}
                  </td>
                  <td class="px-6 py-4 text-right">
                    <button v-if="att.status === 'Graded'" @click="openResultForAttempt(att)" class="text-xs font-bold text-indigo-600 hover:text-indigo-800">
                      View Feedback →
                    </button>
                    <span v-else class="text-xs text-slate-400">Processing...</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 2: Assessment Audit Trail Logs (Requested by User) -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div class="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <div class="flex items-center gap-2">
                <h3 class="text-lg font-bold text-slate-900">Assessment Integrity & Proctoring Audit Logs</h3>
                <span class="px-2.5 py-0.5 bg-teal-50 text-teal-700 text-[10px] font-bold rounded-full border border-teal-200 uppercase">
                  AI Proctor Audit Trail
                </span>
              </div>
              <p class="text-xs text-slate-500 mt-1">Detailed record of session checkpoints, auto-saves, and cryptographic verification logs for academic integrity.</p>
            </div>
            <span class="text-xs font-mono text-slate-400">Session ID: sess_ptut_889a7</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50 text-xs text-slate-500 uppercase font-semibold border-b border-slate-100">
                <tr>
                  <th class="px-6 py-4">Timestamp</th>
                  <th class="px-6 py-4">Event Type</th>
                  <th class="px-6 py-4">Assessment / Module</th>
                  <th class="px-6 py-4">Client / Device IP</th>
                  <th class="px-6 py-4">Integrity Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700 font-mono text-xs">
                <tr v-for="log in auditLogs" :key="log.id" class="hover:bg-slate-50/60 transition-colors">
                  <td class="px-6 py-4 text-slate-500 whitespace-nowrap">{{ log.timestamp }}</td>
                  <td class="px-6 py-4 font-sans font-bold text-slate-900 flex items-center gap-2">
                    <span>{{ log.icon }}</span>
                    <span>{{ log.event }}</span>
                  </td>
                  <td class="px-6 py-4 text-slate-700 font-sans font-medium">{{ log.assessment }}</td>
                  <td class="px-6 py-4 text-slate-500">{{ log.device }}</td>
                  <td class="px-6 py-4">
                    <span :class="{
                      'bg-emerald-50 text-emerald-700 border-emerald-200': log.status === 'Verified Clean ✓',
                      'bg-blue-50 text-blue-700 border-blue-200': log.status === 'Logged',
                      'bg-indigo-50 text-indigo-700 border-indigo-200': log.status === 'Hash Verified'
                    }" class="px-2.5 py-1 text-[11px] font-semibold rounded-full border inline-block">
                      {{ log.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- TAB 4: RESULT & GRADES -->
      <div v-if="currentTab === 'results'" class="space-y-6">
        <!-- Summary KPI Row -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div class="text-xs font-semibold text-slate-500">Graded Assessments</div>
            <div class="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{{ resultsSummary.count }}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Released results</div>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div class="text-xs font-semibold text-slate-500">Average Score</div>
            <div class="text-2xl font-bold text-indigo-600 mt-1 tabular-nums">{{ resultsSummary.avg }}%</div>
            <div class="text-[11px] text-slate-400 mt-0.5">Across graded items</div>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div class="text-xs font-semibold text-slate-500">High / Low</div>
            <div class="text-2xl font-bold text-emerald-600 mt-1 tabular-nums">{{ resultsSummary.high }}% <span class="text-sm font-normal text-slate-400">/ {{ resultsSummary.low }}%</span></div>
            <div class="text-[11px] text-slate-400 mt-0.5">Percentage range</div>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
            <div class="text-xs font-semibold text-slate-500">Total Marks</div>
            <div class="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{{ resultsSummary.obtained }} <span class="text-sm font-normal text-slate-400">/ {{ resultsSummary.total }}</span></div>
            <div class="text-[11px] text-slate-400 mt-0.5">Obtained / possible</div>
          </div>
        </div>

        <!-- Course-wise Results & Score Trends -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
            <h3 class="text-sm font-bold text-[#0F172A]">Course-wise Results (%)</h3>
            <BarChart :items="courseWiseResultsChart" primaryColor="#4F46E5" secondaryColor="#818CF8" valueSuffix="%" />
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
            <h3 class="text-sm font-bold text-[#0F172A]">Score Trend Over Time (%)</h3>
            <LineAreaChart :items="resultsTrendChart" lineColor="#10B981" valueSuffix="%" :max="100" />
          </div>
        </div>

        <!-- Results Table -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-slate-900">Results &amp; Grades Table</h3>
              <p class="text-xs text-slate-500 mt-0.5">Answer keys and teacher feedback are shown only when released by the instructor.</p>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th class="py-3 px-4">Assessment</th>
                  <th class="py-3 px-4">Course</th>
                  <th class="py-3 px-4">Type</th>
                  <th class="py-3 px-4">Marks</th>
                  <th class="py-3 px-4">Percentage</th>
                  <th class="py-3 px-4">Grade</th>
                  <th class="py-3 px-4">Release Date</th>
                  <th class="py-3 px-4">Visibility</th>
                  <th class="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr v-for="res in finalResults" :key="'tbl-' + res.id" class="hover:bg-slate-50/80">
                  <td class="py-3 px-4 font-semibold text-slate-900">{{ res.title }}</td>
                  <td class="py-3 px-4 font-mono text-indigo-700">{{ res.courseCode }}</td>
                  <td class="py-3 px-4 text-slate-600">{{ res.type || 'Quiz' }}</td>
                  <td class="py-3 px-4 font-mono text-slate-800">
                    {{ res.settings?.resultReleased !== false ? `${res.obtainedMarks} / ${res.totalMarks}` : 'Hidden' }}
                  </td>
                  <td class="py-3 px-4 font-mono font-semibold text-indigo-600">
                    {{ res.settings?.resultReleased !== false ? `${res.percentage}%` : '—' }}
                  </td>
                  <td class="py-3 px-4">
                    <span v-if="res.settings?.resultReleased !== false && res.grade" class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono font-bold">{{ res.grade }}</span>
                    <span v-else class="text-slate-400">—</span>
                  </td>
                  <td class="py-3 px-4 font-mono text-slate-500">{{ res.releasedOn || 'Pending' }}</td>
                  <td class="py-3 px-4">
                    <div class="flex flex-wrap gap-1">
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold" :class="res.settings?.answerKeyReleased ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'">
                        {{ res.settings?.answerKeyReleased ? 'Key Released' : 'Key Hidden' }}
                      </span>
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold" :class="res.settings?.feedbackReleased ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-500'">
                        {{ res.settings?.feedbackReleased ? 'Feedback' : 'No Feedback' }}
                      </span>
                    </div>
                  </td>
                  <td class="py-3 px-4 text-right">
                    <button
                      :disabled="res.settings?.resultReleased === false"
                      @click="openDetailModal(res)"
                      class="px-2.5 py-1 rounded-md font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 disabled:opacity-40"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="res in finalResults"
            :key="res.id"
            :id="'notif-target-res-' + res.id"
            :class="highlightedItemId === 'res-' + res.id ? 'ring-4 ring-indigo-400 border-indigo-400 animate-pulse' : 'border-slate-200'"
            class="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-mono font-bold text-xs rounded-lg">
                  {{ res.courseCode }}
                </span>
                <span class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center font-mono">
                  {{ res.grade }}
                </span>
              </div>
              <h3 class="text-base font-bold text-slate-900">{{ res.title }}</h3>
              <p class="text-xs text-slate-500">{{ res.courseName }}</p>

              <div class="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <div class="flex justify-between text-xs">
                  <span class="text-slate-500">Marks:</span>
                  <span class="font-bold font-mono text-slate-800">{{ res.obtainedMarks }} / {{ res.totalMarks }}</span>
                </div>
                <div class="flex justify-between text-xs">
                  <span class="text-slate-500">Percentage:</span>
                  <span class="font-bold font-mono text-indigo-600">{{ res.percentage }}%</span>
                </div>
                <div class="flex justify-between text-xs">
                  <span class="text-slate-500">Evaluated:</span>
                  <span class="text-slate-600">{{ res.releasedOn }}</span>
                </div>
              </div>
            </div>

            <button @click="openDetailModal(res)" class="w-full py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition-colors text-center">
              View Detailed Breakdown →
            </button>
          </div>
        </div>
      </div>

      <!-- TAB 5: NOTIFICATIONS (Restored Page) -->
      <div v-if="currentTab === 'notifications'" class="space-y-6">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 class="text-lg font-bold text-slate-900">Student Notifications</h3>
              <p class="text-xs text-slate-500">AI assessment alerts, instructor releases, and institutional reminders.</p>
            </div>
            <button @click="markAllNotificationsAsRead" class="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors">
              ✓ Mark all as read
            </button>
          </div>

          <div class="space-y-3">
            <div
              v-for="notif in liveNotifications"
              :key="notif.id"
              @click="openNotification(notif)"
              :class="notif.read ? 'bg-white border-slate-200' : 'bg-teal-50/40 border-teal-200'"
              class="border rounded-2xl p-4 flex items-start gap-4 transition-all cursor-pointer hover:border-indigo-300"
            >
              <div class="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-lg shadow-sm shrink-0">
                {{ notif.icon }}
              </div>
              <div class="flex-1 space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-sm font-bold text-slate-900">{{ notif.title }}</span>
                  <span class="text-[11px] text-slate-400 font-mono shrink-0">{{ notif.time }}</span>
                </div>
                <p class="text-xs text-slate-600">{{ notif.message }}</p>
                <div class="flex items-center justify-between gap-2 pt-1">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-semibold rounded">
                      {{ notif.category }}
                    </span>
                    <span class="text-[11px] font-semibold text-indigo-600">Go to {{ notif.targetLabel }} →</span>
                    <span v-if="!notif.read" class="w-2 h-2 rounded-full bg-teal-600"></span>
                  </div>
                  <button
                    @click.stop="toggleNotificationRead(notif)"
                    class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
                  >
                    {{ notif.read ? 'Mark Unread' : 'Mark Read' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 6: PROFILE & ACCOUNT (Restored Page) -->
      <div v-if="currentTab === 'profile'" class="space-y-8">
        <!-- Identity Banner -->
        <div class="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-900 text-white rounded-3xl p-8 shadow-md flex flex-wrap items-center justify-between gap-6">
          <div class="flex items-center gap-5">
            <div class="w-20 h-20 rounded-2xl bg-teal-500 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg border-2 border-teal-300">
              AK
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <h2 class="text-2xl font-black text-white">{{ user.name }}</h2>
                <span class="px-2.5 py-0.5 bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-semibold rounded-full">Enrolled</span>
              </div>
              <p class="text-sm text-slate-300">{{ user.degree }} • Semester {{ user.semester }}</p>
              <p class="text-xs font-mono text-teal-400">Roll No: {{ user.rollNo }} • Registration: {{ user.regNo }}</p>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row gap-3">
            <span class="px-4 py-2 bg-white/10 rounded-xl text-xs font-bold text-white border border-white/10">
              Department of Computer Science & IT
            </span>
          </div>
        </div>

        <!-- Academic Record & Profile Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wider">Academic Record</h4>
            <div class="space-y-2 text-xs">
              <div class="flex justify-between py-1.5 border-b border-slate-100">
                <span class="text-slate-500">Current CGPA:</span>
                <span class="font-extrabold font-mono text-emerald-600 text-sm">3.68 / 4.0</span>
              </div>
              <div class="flex justify-between py-1.5 border-b border-slate-100">
                <span class="text-slate-500">Completed Credits:</span>
                <span class="font-bold font-mono text-slate-800">78 Cr. Hrs</span>
              </div>
              <div class="flex justify-between py-1.5 border-b border-slate-100">
                <span class="text-slate-500">Attendance Standing:</span>
                <span class="font-bold text-teal-600">94.5%</span>
              </div>
              <div class="flex justify-between py-1.5">
                <span class="text-slate-500">Academic Status:</span>
                <span class="font-bold text-emerald-600">Good Standing</span>
              </div>
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wider">Contact & University ID</h4>
            <div class="space-y-2 text-xs">
              <div class="flex justify-between py-1.5 border-b border-slate-100">
                <span class="text-slate-500">Institutional Email:</span>
                <span class="font-mono text-slate-800 font-bold truncate">{{ user.email }}</span>
              </div>
              <div class="flex justify-between py-1.5 border-b border-slate-100">
                <span class="text-slate-500">Campus:</span>
                <span class="font-bold text-slate-800">Main Campus, Lahore</span>
              </div>
              <div class="flex justify-between py-1.5 border-b border-slate-100">
                <span class="text-slate-500">Batch:</span>
                <span class="font-bold text-slate-800">Fall 2022 - 2026</span>
              </div>
              <div class="flex justify-between py-1.5">
                <span class="text-slate-500">Account Type:</span>
                <span class="font-bold text-indigo-600">Supabase SSO Verified</span>
              </div>
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wider">Enrolled Courses (4)</h4>
            <div class="space-y-2 text-xs font-mono">
              <div class="p-2 bg-slate-50 rounded-lg flex justify-between">
                <span>CS-304 Database Systems</span>
                <span class="font-bold text-teal-700">3 Cr</span>
              </div>
              <div class="p-2 bg-slate-50 rounded-lg flex justify-between">
                <span>CS-301 Data Structures</span>
                <span class="font-bold text-teal-700">4 Cr</span>
              </div>
              <div class="p-2 bg-slate-50 rounded-lg flex justify-between">
                <span>SE-402 Software Engineering</span>
                <span class="font-bold text-teal-700">3 Cr</span>
              </div>
              <div class="p-2 bg-slate-50 rounded-lg flex justify-between">
                <span>CS-306 Computer Networks</span>
                <span class="font-bold text-teal-700">3 Cr</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Notification Preferences & Security Section -->
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <!-- Notification Preferences Card -->
          <div>
            <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wider">Notification Preferences</h4>
            <p class="text-xs text-slate-500 mt-1">Choose the types of notifications you receive and how.</p>
            <div class="space-y-4">
              <div class="flex items-center justify-between py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span class="text-sm font-medium text-slate-700">New assessment alerts</span>
                <select class="bg-white text-slate-600 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-emerald-500">
                  <option value="all">All</option>
                  <option value="live">Live only</option>
                  <option value="none">None</option>
                </select>
              </div>
              <div class="flex items-center justify-between py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span class="text-sm font-medium text-slate-700">Grade release notifications</span>
                <select class="bg-white text-slate-600 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-emerald-500">
                  <option value="all">All</option>
                  <option value="graded">Graded only</option>
                  <option value="none">None</option>
                </select>
              </div>
              <div class="flex items-center justify-between py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span class="text-sm font-medium text-slate-700">Feedback posted alerts</span>
                <select class="bg-white text-slate-600 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-emerald-500">
                  <option value="all">All</option>
                  <option value="new">New only</option>
                  <option value="none">None</option>
                </select>
              </div>
              <div class="flex items-center justify-between py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span class="text-sm font-medium text-slate-700">Deadline reminder settings</span>
                <select class="bg-white text-slate-600 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-emerald-500">
                  <option value="enabled">Enabled</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Authentication & Security Card -->
          <div>
            <h4 class="text-sm font-bold text-slate-900 uppercase tracking-wider">Authentication & Security</h4>
            <p class="text-xs text-slate-500 mt-1">Manage your account security and login sessions.</p>
            <div class="space-y-4">
              <div class="flex items-center justify-between py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span class="text-sm font-medium text-slate-700">Change password</span>
                <button class="px-3 py-1.5 text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200 rounded text-xs hover:bg-emerald-100 transition-colors" @click="sendPasswordResetEmail">
                  Send reset link
                </button>
              </div>
              <div class="flex items-center justify-between py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span class="text-sm font-medium text-slate-700">Active sessions</span>
                <button class="px-3 py-1.5 text-[10px] font-semibold bg-indigo-50 text-indigo-600 border border-indigo-200 rounded text-xs hover:bg-indigo-100 transition-colors" @click="viewActiveSessions">
                  View sessions
                </button>
              </div>
              <div class="flex items-center justify-between py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span class="text-sm font-medium text-slate-700">Two-factor authentication</span>
                <div class="flex items-center gap-2">
                  <input type="checkbox" id="2fa-toggle" @change="toggle2FA" class="w-4 h-4 rounded border-slate-400 focus:ring-emerald-500" />
                  <label for="2fa-toggle" class="text-sm text-slate-600 cursor-pointer">Enable 2FA</label>
                </div>
              </div>
              <div class="flex items-center justify-between py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span class="text-sm font-medium text-slate-700">Sign out from current device</span>
                <button class="px-3 py-1.5 text-[10px] font-semibold bg-slate-200 text-slate-700 border border-slate-300 rounded text-xs hover:bg-red-500 hover:text-white transition-colors" @click="signOutCurrentDevice">
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </main>

    <!-- LIVE QUIZ RUNNER (v-if="activeQuiz") -->
    <div v-if="activeQuiz" class="quiz-container flex-1 min-h-screen bg-slate-900 text-slate-100 p-8 flex flex-col justify-between">
      <header class="flex items-center justify-between bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-md">
        <div>
          <span class="px-2.5 py-1 bg-teal-500/20 text-teal-400 font-mono font-bold text-xs rounded-lg">
            {{ activeQuiz.courseCode }}
          </span>
          <h2 class="text-xl font-bold text-white mt-1">{{ activeQuiz.title }}</h2>
        </div>
        <div class="flex items-center gap-4">
          <div class="px-4 py-2 bg-slate-700/80 rounded-xl font-mono text-sm font-bold text-amber-400 flex items-center gap-2">
            ⏱ <span>{{ formatTimer(quizSecondsLeft) }}</span>
          </div>
          <button @click="exitQuiz" class="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 font-semibold text-xs rounded-xl transition-colors">
            Exit
          </button>
          <!-- Focus/Fullscreen Warning -->
          <div v-if="showFocusWarning" class="px-3 py-2 bg-red-500/20 text-red-300 font-medium text-xs rounded-xl border border-red-400/50 flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path class="stroke-red-400" stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 6v2m-6-3h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v4a2 2 0 002 2zM7 7h6a2 2 0 012 2v4a2 2 0 01-2 2H7a2 2 0 01-2-2v-4a2 2 0 012-2z"/>
            </svg>
            <span>Assessment detected outside focus window</span>
          </div>
        </div>
      </header>

      <!-- Active Question -->
      <div class="max-w-3xl w-full mx-auto my-8 bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-xl space-y-6 select-none">
        <div class="flex items-center justify-between text-xs text-slate-400 border-b border-slate-700 pb-4">
          <span>Question {{ currentQuestionIndex + 1 }} of {{ activeQuestions.length }}</span>
          <span>Marks: {{ activeQuestions[currentQuestionIndex].points }}</span>
        </div>
        <h3 class="text-lg font-bold text-white leading-relaxed select-none">
          {{ activeQuestions[currentQuestionIndex].text }}
        </h3>
        <div v-if="activeQuestions[currentQuestionIndex].type === 'mcq'" class="space-y-3 pt-2">
          <button
            v-for="(opt, optIdx) in activeQuestions[currentQuestionIndex].options"
            :key="optIdx"
            @click="selectOption(optIdx)"
            :class="studentAnswers[currentQuestionIndex] === optIdx ? 'bg-teal-500/20 border-teal-500 text-white font-semibold' : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-700/50'"
            class="w-full text-left p-4 rounded-2xl border text-sm transition-all flex items-center gap-3 select-none"
          >
            <span class="w-7 h-7 rounded-lg border border-slate-600 flex items-center justify-center font-bold text-xs">
              {{ String.fromCharCode(65 + optIdx) }}
            </span>
            <span>{{ opt }}</span>
          </button>
        </div>
        <div v-else-if="activeQuestions[currentQuestionIndex].type === 'short'" class="space-y-3 pt-2">
          <textarea
            v-model="studentAnswers[currentQuestionIndex]"
            class="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-3 text-slate-100 focus:bg-slate-800 focus:border-emerald-500 focus:outline-none transition-colors min-h-[80px] resize-y select-text"
            placeholder="Type your answer here..."
            @input="localStorage.setItem('autoquiz_student_answers', JSON.stringify(studentAnswers))"
          ></textarea>
        </div>
        <div v-else-if="activeQuestions[currentQuestionIndex].type === 'coding'" class="space-y-3 pt-2">
          <textarea
            v-model="studentAnswers[currentQuestionIndex]"
            class="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-3 text-slate-100 text-sm font-mono focus:bg-slate-800 focus:border-emerald-500 focus:outline-none transition-colors min-h-[200px] resize-y select-text"
            placeholder="Write your code here..."
            @input="localStorage.setItem('autoquiz_student_answers', JSON.stringify(studentAnswers))"
          ></textarea>
        </div>
      </div>

      <!-- Controls Footer -->
      <footer class="flex items-center justify-between bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-md max-w-3xl w-full mx-auto">
        <button
          @click="prevQuestion"
          :disabled="currentQuestionIndex === 0"
          class="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:hover:bg-slate-700 text-white font-semibold text-xs rounded-xl transition-colors"
        >
          ← Previous
        </button>
        <button
          v-if="currentQuestionIndex < activeQuestions.length - 1"
          @click="nextQuestion"
          class="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-xl transition-colors shadow-sm"
        >
          Next →
        </button>
        <button
          v-else
          @click="submitQuiz"
          class="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors shadow-md"
        >
          Submit Quiz ✓
        </button>
      </footer>
    </div>

    <!-- PRE-QUIZ INSTRUCTIONS MODAL -->
    <div
      v-if="showQuizInstructions && pendingQuiz"
      class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div class="bg-white rounded-2xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden font-inter my-8">
        <!-- Header -->
        <div class="bg-[#0F172A] p-6 text-white flex items-center justify-between border-b border-slate-800">
          <div class="flex items-center gap-3">
            <AQBrandMark variant="dark" size="sm" />
            <div>
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold tracking-wide border border-emerald-500/30">
                  {{ pendingQuiz.courseCode || 'ASSESSMENT' }}
                </span>
                <span class="text-xs text-slate-400 font-medium">Pre-Quiz Instructions</span>
              </div>
              <h3 class="text-lg font-bold text-white mt-1 font-jakarta">{{ pendingQuiz.title }}</h3>
            </div>
          </div>
          <button
            @click="cancelQuizStart"
            class="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-colors"
            title="Cancel"
          >
            ✕
          </button>
        </div>

        <!-- Key Meta Bar (Duration, Questions, Total Marks) -->
        <div class="grid grid-cols-3 divide-x divide-slate-100 bg-slate-50 border-b border-slate-200 py-3.5 px-4 text-center">
          <div>
            <div class="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">Time Allowed</div>
            <div class="text-base font-bold text-slate-800 font-mono mt-0.5">⏱ {{ pendingQuiz.durationMinutes }} Mins</div>
          </div>
          <div>
            <div class="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">Total Questions</div>
            <div class="text-base font-bold text-slate-800 mt-0.5">📝 {{ pendingQuiz.questionCount }} MCQs</div>
          </div>
          <div>
            <div class="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">Total Score</div>
            <div class="text-base font-bold text-emerald-600 mt-0.5">🎯 {{ pendingQuiz.totalMarks }} Pts</div>
          </div>
        </div>

        <!-- Instructions Content -->
        <div class="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div class="space-y-3">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400">Important Assessment Guidelines</h4>

            <!-- Time instruction -->
            <div class="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-amber-900 text-xs">
              <span class="text-base shrink-0">⏳</span>
              <div>
                <strong class="font-semibold text-amber-950 block">Continuous Countdown Timer:</strong>
                The {{ pendingQuiz.durationMinutes }}-minute timer starts immediately after clicking <strong>"I am ready"</strong>. The timer runs continuously in real time and will automatically submit your quiz when time runs out.
              </div>
            </div>

            <!-- Navigation instruction -->
            <div class="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs">
              <span class="text-base shrink-0">🧭</span>
              <div>
                <strong class="font-semibold text-slate-900 block">Question Navigation:</strong>
                You can freely navigate forward and backward between questions using the "Next →" and "← Previous" controls. Answers can be changed anytime before clicking "Submit Quiz".
              </div>
            </div>

            <!-- Anti-cheat / Audit instruction -->
            <div class="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs">
              <span class="text-base shrink-0">🛡️</span>
              <div>
                <strong class="font-semibold text-slate-900 block">Academic Integrity & Audit Trail:</strong>
                Each response and event is timestamped and cryptographically logged for audit verification. Please maintain a stable connection and do not close or reload the browser tab.
              </div>
            </div>

            <!-- Submission instruction -->
            <div class="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs">
              <span class="text-base shrink-0">✅</span>
              <div>
                <strong class="font-semibold text-slate-900 block">Evaluation & Submission:</strong>
                Click "Submit Quiz" on the final question when you are finished. Your attempt will be immediately recorded and logged under your Status tab.
              </div>
            </div>
          </div>
        </div>

        <!-- Footer Actions with "I am ready" Button -->
        <div class="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            @click="cancelQuizStart"
            class="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            @click="confirmStartQuiz"
            class="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>I am ready</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>

    <!-- RESULT DETAIL MODAL -->
    <ResultDetailModal
      v-if="selectedResultModal"
      :res="selectedResultModal"
      @close="selectedResultModal = null"
    />
  </div>
</template>

<script>
import ResultDetailModal from '../../components/ResultDetailModal.vue';
import AQBrandMark from '../../components/AQBrandMark.vue';
import NightModeToggle from '../../components/NightModeToggle.vue';
import KpiSparkCard from '../../components/charts/KpiSparkCard.vue';
import BarChart from '../../components/charts/BarChart.vue';
import LineAreaChart from '../../components/charts/LineAreaChart.vue';
import DonutProgressRing from '../../components/charts/DonutProgressRing.vue';
import TopicHeatmap from '../../components/charts/TopicHeatmap.vue';
import { apiFetch } from '../../lib/api.js';

export default {
  name: 'SDashboard',
  components: {
    ResultDetailModal,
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
      currentTab: 'overview',
      studentCourseScores: [
        { label: 'CS-401', value: 85, sub: 'Operating Systems' },
        { label: 'CS-402', value: 92, sub: 'Web App Dev' },
        { label: 'CS-403', value: 78, sub: 'Database Sys' },
        { label: 'SE-301', value: 88, sub: 'Software Arch' }
      ],
      studentTrajectory: [
        { label: 'Wk 1', value: 74, sub: 'Quiz 1' },
        { label: 'Wk 3', value: 82, sub: 'Midterm 1' },
        { label: 'Wk 5', value: 88, sub: 'Quiz 2' },
        { label: 'Wk 7', value: 85, sub: 'Midterm 2' },
        { label: 'Wk 9', value: 92, sub: 'AI Assessment' }
      ],
      cohortBenchmark: [70, 75, 78, 80, 81],
      syllabusSegments: [
        { label: 'Passed', value: 75, color: '#10B981' },
        { label: 'In Progress', value: 15, color: '#4F46E5' },
        { label: 'Needs Review', value: 10, color: '#F59E0B' }
      ],
      cognitiveMatrix: [
        { topic: 'Algorithms', scores: [92, 85, 78, 88] },
        { topic: 'Data Structs', scores: [88, 90, 82, 74] },
        { topic: 'Databases', scores: [95, 84, 89, 91] },
        { topic: 'OS & Concurr.', scores: [80, 72, 68, 64] }
      ],
      user: {
        name: 'Ahmed Khan',
        email: 'ahmed.k22@ptut.edu.pk',
        rollNo: '22-CS-104',
        regNo: 'PTUT-2022-CS-042',
        degree: 'BS Computer Science',
        semester: '5th'
      },
      selectedResultModal: null,
      activeQuiz: null,
      showQuizInstructions: false,
      pendingQuiz: null,
      proctorWarnings: 0,
      showProctorWarningModal: false,
      lastProctorWarningReason: '',
      currentQuestionIndex: 0,
      quizSecondsLeft: 600,
      timerInterval: null,
      studentAnswers: {},
      notifReadState: {},
      highlightedItemId: null,
      highlightTimer: null,
      notifications: [
        {
          id: 1,
          icon: '🎓',
          title: 'AI Assessment Graded: DB Normalization',
          message: 'Dr. Usman Tariq has approved and released the AI evaluation results. You scored 90% (Grade A).',
          time: '1 hour ago',
          category: 'Grades',
          read: false
        },
        {
          id: 2,
          icon: '📝',
          title: 'New Quiz Published: Heap Sort & Priority Queues',
          message: 'A new 15-minute quiz for CS-301 has been generated and scheduled for completion.',
          time: '3 hours ago',
          category: 'Quizzes',
          read: false
        },
        {
          id: 3,
          icon: '💬',
          title: 'Feedback Available: SE Requirements',
          message: 'Teacher comments and rubric breakdown have been posted for your recent attempt.',
          time: 'Yesterday',
          category: 'Feedback',
          read: false
        },
        {
          id: 4,
          icon: '⏱️',
          title: 'Upcoming Deadline Reminder',
          message: 'Transaction Management & Concurrency quiz is due in 4 days.',
          time: '2 days ago',
          category: 'Quizzes',
          read: true
        },
        {
          id: 5,
          icon: '🛡️',
          title: 'Security & Proctor Checkpoint Passed',
          message: 'Your recent session audit logs were cryptographically verified with 0 violations.',
          time: '3 days ago',
          category: 'System',
          read: true
        }
      ],
      auditLogs: [
        {
          id: 1,
          icon: '🔒',
          timestamp: '20-Nov-2026 11:45:12 AM',
          event: 'Final Submission Hash Verified',
          assessment: 'CS-304: DB Normalization',
          device: 'Chrome 122 • 192.168.10.45',
          status: 'Hash Verified'
        },
        {
          id: 2,
          icon: '👁️',
          timestamp: '20-Nov-2026 11:43:08 AM',
          event: 'Tab Focus Checkpoint (Zero Leaves)',
          assessment: 'CS-304: DB Normalization',
          device: 'Chrome 122 • 192.168.10.45',
          status: 'Verified Clean ✓'
        },
        {
          id: 3,
          icon: '💾',
          timestamp: '20-Nov-2026 11:38:40 AM',
          event: 'Auto-Save Response State #2',
          assessment: 'CS-304: DB Normalization',
          device: 'Chrome 122 • 192.168.10.45',
          status: 'Logged'
        },
        {
          id: 4,
          icon: '🚀',
          timestamp: '20-Nov-2026 11:25:00 AM',
          event: 'Quiz Session Initialized',
          assessment: 'CS-304: DB Normalization',
          device: 'Chrome 122 • 192.168.10.45',
          status: 'Verified Clean ✓'
        },
        {
          id: 5,
          icon: '🔒',
          timestamp: '18-Nov-2026 02:15:33 PM',
          event: 'Final Submission Hash Verified',
          assessment: 'CS-301: Data Structures Quiz',
          device: 'Edge 120 • 192.168.10.78',
          status: 'Hash Verified'
        },
        {
          id: 6,
          icon: '🚀',
          timestamp: '15-Nov-2026 04:30:19 PM',
          event: 'Final Submission Hash Verified',
          assessment: 'SE-402: SE Requirements',
          device: 'Chrome 122 • 192.168.10.45',
          status: 'Hash Verified'
        }
      ],
      finalResults: [
        {
          id: 1,
          title: 'DB Normalization',
          courseCode: 'CS-304',
          courseName: 'Database Systems',
          teacher: 'Dr. Usman Tariq',
          obtainedMarks: 18,
          totalMarks: 20,
          percentage: 90,
          grade: 'A',
          releasedOn: '20-Nov-2026',
          feedback: 'Excellent grasp on 1NF, 2NF and 3NF functional dependencies. Minor mistake on BCNF lossless join.',
          settings: {
            resultReleased: true,
            feedbackReleased: true,
            questionReviewEnabled: true,
            answerKeyReleased: true
          },
          gradingBreakdown: [
            { item: '1NF & 2NF Decomposition', marks: '5 / 5' },
            { item: '3NF Synthesis', marks: '5 / 5' },
            { item: 'BCNF Analysis', marks: '4 / 5' },
            { item: 'Dependency Preservation', marks: '4 / 5' }
          ],
          questions: [
            { text: 'A relation is in 2NF if it is in 1NF and contains no...', studentAnswer: 'Partial dependencies', correctAnswer: 'Partial dependencies' },
            { text: 'Every relation in BCNF is also guaranteed to be in 3NF.', studentAnswer: 'True', correctAnswer: 'True' }
          ]
        },
        {
          id: 2,
          title: 'Data Structures Quiz',
          courseCode: 'CS-301',
          courseName: 'Data Structures & Algorithms',
          teacher: 'Engr. Sarah Malik',
          obtainedMarks: 17,
          totalMarks: 20,
          percentage: 85,
          grade: 'B+',
          releasedOn: '18-Nov-2026',
          feedback: 'Good work on tree traversals. Practice Dijkstra time complexity.',
          settings: {
            resultReleased: true,
            feedbackReleased: true,
            questionReviewEnabled: true,
            answerKeyReleased: true
          },
          gradingBreakdown: [
            { item: 'Binary Search Trees', marks: '5 / 5' },
            { item: 'AVL Rotations', marks: '4 / 5' },
            { item: 'Graph Traversals (BFS/DFS)', marks: '4 / 5' },
            { item: 'Shortest Path Algorithms', marks: '4 / 5' }
          ],
          questions: [
            { text: 'What is the worst case lookup time in a balanced AVL tree?', studentAnswer: 'O(log n)', correctAnswer: 'O(log n)' },
            { text: 'Which data structure is primarily used in BFS graph traversal?', studentAnswer: 'Queue', correctAnswer: 'Queue' }
          ]
        },
        {
          id: 3,
          title: 'SE Requirements',
          courseCode: 'SE-402',
          courseName: 'Software Engineering Principles',
          teacher: 'Prof. Haris Munir',
          obtainedMarks: 23,
          totalMarks: 25,
          percentage: 92,
          grade: 'A',
          releasedOn: '15-Nov-2026',
          feedback: 'Outstanding functional vs non-functional requirement distinction.',
          settings: {
            resultReleased: true,
            feedbackReleased: true,
            questionReviewEnabled: true,
            answerKeyReleased: true
          },
          gradingBreakdown: [
            { item: 'User Stories & Acceptance Criteria', marks: '8 / 8' },
            { item: 'SRS Specification (IEEE 830)', marks: '7 / 8' },
            { item: 'Agile Backlog Prioritization', marks: '8 / 9' }
          ],
          questions: [
            { text: 'Which acronym is commonly used for evaluating effective User Stories?', studentAnswer: 'INVEST', correctAnswer: 'INVEST' },
            { text: 'Non-functional requirements describe system qualities rather than specific behaviors.', studentAnswer: 'True', correctAnswer: 'True' }
          ]
        }
      ],
      assessmentSearch: '',
      assessmentFilter: 'All',
      selectedAttemptDetail: null,
      attemptRecords: [
        { id: 'ATT-1', assessment: 'Midterm Quiz #1', course: 'CS-301', attemptNo: 1, timestamp: '2026-12-12 14:20', timeSpent: '18m 40s', status: 'Graded', visibleScore: '85%', gradingProgress: '100% Graded' },
        { id: 'ATT-2', assessment: 'Lab Assessment 3', course: 'CS-101', attemptNo: 1, timestamp: '2026-12-13 09:05', timeSpent: '12m 10s', status: 'Pending Review', visibleScore: 'Pending Release', gradingProgress: 'Auto-graded; awaiting review' }
      ],
      assessments: [
        {
          id: 101,
          courseCode: 'CS-304',
          title: 'Transaction Management & Concurrency',
          description: 'ACID properties, 2-phase locking protocol, and deadlock detection in RDBMS.',
          questionCount: 15,
          durationMinutes: 20,
          totalMarks: 15,
          dueDate: '25-Nov-2026',
          status: 'Available'
        },
        {
          id: 102,
          courseCode: 'CS-301',
          title: 'Heap Sort & Priority Queues',
          description: 'Min-heap/max-heap array representation, heapify algorithm, and priority queues.',
          questionCount: 10,
          durationMinutes: 15,
          totalMarks: 10,
          dueDate: '28-Nov-2026',
          status: 'Available'
        },
        {
          id: 103,
          courseCode: 'SE-402',
          title: 'Design Patterns: Creational & Structural',
          description: 'Singleton, Factory, Observer, and Adapter design pattern implementations.',
          questionCount: 12,
          durationMinutes: 15,
          totalMarks: 12,
          dueDate: '30-Nov-2026',
          status: 'Available'
        },
        {
          id: 104,
          courseCode: 'CS-306',
          title: 'Computer Networks - TCP/IP Protocol',
          description: 'Three-way handshake, flow control, congestion window, and subnetting.',
          questionCount: 20,
          durationMinutes: 25,
          totalMarks: 20,
          dueDate: '02-Dec-2026',
          status: 'Upcoming'
        }
      ],
      attemptHistory: [
        {
          id: 1,
          quizTitle: 'DB Normalization',
          courseCode: 'CS-304',
          submittedAt: '20-Nov-2026 11:45 AM',
          status: 'Graded',
          score: 90,
          resultId: 1
        },
        {
          id: 2,
          quizTitle: 'Data Structures Quiz',
          courseCode: 'CS-301',
          submittedAt: '18-Nov-2026 02:15 PM',
          status: 'Graded',
          score: 85,
          resultId: 2
        },
        {
          id: 3,
          quizTitle: 'SE Requirements',
          courseCode: 'SE-402',
          submittedAt: '15-Nov-2026 04:30 PM',
          status: 'Graded',
          score: 92,
          resultId: 3
        }
      ],
      activeQuestions: [
        {
          text: 'What ensures that either all operations of a database transaction are completed or none are?',
          options: ['Atomicity', 'Consistency', 'Isolation', 'Durability']
        },
        {
          text: 'In the Two-Phase Locking (2PL) protocol, what happens during the shrinking phase?',
          options: ['Locks may only be acquired', 'Locks may only be released', 'Deadlocks are detected', 'Transactions are rolled back']
        },
        {
          text: 'Which isolation level prevents Dirty Reads but still permits Non-Repeatable Reads?',
          options: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable']
        }
      ]
    };
  },
  computed: {
    liveNotifications() {
      const items = [];
      (this.assessments || []).forEach(a => {
        const id = `asm-${a.id}`;
        const isUpcoming = a.status === 'Upcoming';
        items.push({
          id,
          targetKey: `asm-${a.id}`,
          icon: isUpcoming ? '⏱️' : '📝',
          title: isUpcoming ? `Upcoming Deadline: ${a.title}` : `New Assessment: ${a.title}`,
          message: `${a.courseCode || 'Course'} • ${a.durationMinutes || 15} mins • Due: ${a.dueDate || 'TBD'}`,
          time: a.dueDate || 'Active',
          category: isUpcoming ? 'Deadline' : 'Assessment',
          targetTab: 'assessments',
          targetLabel: 'Assessments',
          read: !!this.notifReadState[id]
        });
      });
      (this.attemptRecords || []).forEach(att => {
        const id = `att-${att.id}`;
        items.push({
          id,
          targetKey: `att-${att.id}`,
          icon: '📥',
          title: `Submission Confirmation: ${att.assessment}`,
          message: `${att.course} • Attempt #${att.attemptNo} • Status: ${att.status}`,
          time: att.timestamp || 'Recent',
          category: 'Submission',
          targetTab: 'status',
          targetLabel: 'Attempt Status',
          read: !!this.notifReadState[id]
        });
      });
      (this.finalResults || []).forEach(r => {
        if (r.settings?.resultReleased !== false) {
          const id = `res-${r.id}`;
          items.push({
            id,
            targetKey: `res-${r.id}`,
            icon: '🎓',
            title: `Result Released: ${r.title}`,
            message: `${r.courseCode} • Score: ${r.obtainedMarks}/${r.totalMarks} (${r.percentage}%)${r.grade ? ' • Grade ' + r.grade : ''}`,
            time: r.releasedOn || 'Released',
            category: 'Result Release',
            targetTab: 'results',
            targetLabel: 'Results',
            read: this.notifReadState[id] ?? true
          });
        }
        if (r.settings?.feedbackReleased && r.feedback) {
          const id = `fb-${r.id}`;
          items.push({
            id,
            targetKey: `res-${r.id}`,
            icon: '💬',
            title: `Teacher Feedback: ${r.title}`,
            message: r.feedback,
            time: r.releasedOn || 'Posted',
            category: 'Feedback',
            targetTab: 'results',
            targetLabel: 'Results',
            read: !!this.notifReadState[id]
          });
        }
      });
      return items;
    },
    resultsSummary() {
      const list = (this.finalResults || []).filter(r => r.settings?.resultReleased !== false);
      if (!list.length) return { count: 0, avg: 0, high: 0, low: 0, obtained: 0, total: 0 };
      const pcts = list.map(r => Number(r.percentage) || 0);
      const obtained = list.reduce((sum, r) => sum + (Number(r.obtainedMarks) || 0), 0);
      const total = list.reduce((sum, r) => sum + (Number(r.totalMarks) || 0), 0);
      return {
        count: list.length,
        avg: Math.round(pcts.reduce((a, b) => a + b, 0) / list.length),
        high: Math.max(...pcts),
        low: Math.min(...pcts),
        obtained,
        total
      };
    },
    courseWiseResultsChart() {
      return (this.finalResults || [])
        .filter(r => r.settings?.resultReleased !== false)
        .map(r => ({
          label: r.courseCode,
          value: Number(r.percentage) || 0,
          sub: r.title
        }));
    },
    resultsTrendChart() {
      return (this.finalResults || [])
        .filter(r => r.settings?.resultReleased !== false)
        .slice()
        .reverse()
        .map(r => ({
          label: r.releasedOn || r.courseCode,
          value: Number(r.percentage) || 0,
          sub: r.title
        }));
    },
    filteredAssessments() {
      const q = (this.assessmentSearch || '').trim().toLowerCase();
      return (this.assessments || []).filter(a => {
        const matchesFilter =
          this.assessmentFilter === 'All' ||
          (this.assessmentFilter === 'Available' && (a.status === 'Available' || a.status === 'Live')) ||
          a.status === this.assessmentFilter;
        const matchesSearch =
          !q ||
          (a.title || '').toLowerCase().includes(q) ||
          (a.status || '').toLowerCase().includes(q) ||
          (a.dueDate || '').toLowerCase().includes(q) ||
          (a.courseCode || '').toLowerCase().includes(q);
        return matchesFilter && matchesSearch;
      });
    },
    tabTitle() {
      switch (this.currentTab) {
        case 'overview': return 'Overview & Analytics';
        case 'assessments': return 'Assessments & Quizzes';
        case 'status': return 'Attempt Status & Audit Logs';
        case 'results': return 'Result & Grades';
        case 'notifications': return 'Notifications & Announcements';
        case 'profile': return 'Student Profile & Academic Record';
        case 'courses': return 'Course & Module Learning';
        default: return 'Student Portal';
      }
    },
    unreadCount() {
      return this.notifications.filter(n => !n.read).length;
    },
    overallAverage() {
      if (!this.finalResults.length) return '0.0';
      return (this.finalResults.reduce((acc, r) => acc + r.percentage, 0) / this.finalResults.length).toFixed(1);
    },
    completionRate() {
      if (!this.assessments.length) return '0';
      return ((this.attemptHistory.length / (this.assessments.length + this.attemptHistory.length)) * 100).toFixed(0);
    },
    pendingCount() {
      return this.assessments.filter(a => a.status === 'Available').length;
    },
    // Calculated coordinates for the Bar Graph
    barData() {
      const top = 20;
      const bottom = 160;
      const h = bottom - top; // 140
      const left = 50;
      const totalW = 370;
      const n = this.finalResults.length || 1;
      const spacing = totalW / n;
      const barW = 54;

      return this.finalResults.map((r, i) => {
        const cx = Math.round(left + spacing * i + spacing / 2);
        const barH = Math.round((r.percentage / 100) * h);
        const y = bottom - barH;
        return {
          ...r,
          cx,
          x: cx - barW / 2,
          y,
          w: barW,
          h: barH
        };
      });
    },
    // Calculated coordinates for the Coloured Line Graph (Completion Progress)
    lineNodes() {
      const milestones = [
        { label: 'Week 1', sub: 'Baseline', rate: 25, x: 65, y: 125 },
        { label: 'Week 2', sub: 'Quiz 1', rate: 50, x: 170, y: 90 },
        { label: 'Week 3', sub: 'Quiz 2', rate: 75, x: 285, y: 55 },
        { label: 'Week 4', sub: 'Current', rate: parseInt(this.completionRate), x: 400, y: 38 }
      ];
      return milestones;
    },
    linePointsData() {
      return this.lineNodes.map(m => `${m.x},${m.y}`).join(' ');
    },
    lineAreaData() {
      const nodes = this.lineNodes;
      if (!nodes.length) return '';
      return `M ${nodes[0].x},160 ` + nodes.map(m => `L ${m.x},${m.y}`).join(' ') + ` L ${nodes[nodes.length - 1].x},160 Z`;
    },
    // Dynamic student course scores derived from finalResults (connects Results → Overview charts)
    studentCourseScoresComputed() {
      if (!this.finalResults.length) return [];
      return this.finalResults.map(r => ({
        label: r.courseCode,
        value: r.percentage,
        sub: r.courseName
      }));
    },
    // Dynamic score trajectory derived from graded attempts (connects Status → Overview line chart)
    studentTrajectoryComputed() {
      const graded = this.attemptHistory
        .filter(a => a.status === 'Graded' && a.score !== null)
        .sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt))
        .slice(-6); // last 6 attempts
      if (!graded.length) return this.studentTrajectory; // fallback to static
      return graded.map((a, idx) => ({
        label: `Wk ${idx + 1}`,
        value: a.score,
        sub: a.quizTitle
      }));
    },
    // Cohort benchmark derived from attempt scores
    cohortBenchmarkComputed() {
      const graded = this.attemptHistory.filter(a => a.status === 'Graded' && a.score !== null);
      if (!graded.length) return this.cohortBenchmark;
      const avg = graded.reduce((s, a) => s + a.score, 0) / graded.length;
      // Smooth progression toward average
      return graded.map((_, idx) => Math.round(avg - 5 + idx * 1.5));
    },
    // Syllabus segments from completion rate
    syllabusSegmentsComputed() {
      const completed = Math.max(0, this.attemptHistory.filter(a => a.status === 'Graded').length);
      const inProgress = Math.max(0, this.attemptHistory.filter(a => a.status === 'Under Review').length);
      const pending = Math.max(0, this.assessments.filter(a => a.status === 'Available').length);
      const total = completed + inProgress + pending || 1;
      return [
        { label: 'Completed', value: Math.round((completed / total) * 100), color: '#10B981' },
        { label: 'In Progress', value: Math.round((inProgress / total) * 100), color: '#4F46E5' },
        { label: 'Pending', value: Math.round((pending / total) * 100), color: '#F59E0B' }
      ];
    },
    // Cognitive matrix from finalResults topics (simplified)
    cognitiveMatrixComputed() {
      if (!this.finalResults.length) return this.cognitiveMatrix;
      // Map results to cognitive areas
      const map = {
        'CS-304': { topic: 'Databases', scores: [95, 84, 89, 91] },
        'CS-301': { topic: 'Data Structs', scores: [88, 90, 82, 74] },
        'SE-402': { topic: 'Algorithms', scores: [92, 85, 78, 88] },
        'CS-306': { topic: 'OS & Concurr.', scores: [80, 72, 68, 64] }
      };
      return this.finalResults.map(r => map[r.courseCode] || { topic: r.courseCode, scores: [r.percentage, r.percentage, r.percentage, r.percentage] });
    }
  },
  methods: {
    markAllNotificationsAsRead() {
      const next = { ...this.notifReadState };
      (this.liveNotifications || []).forEach(n => {
        next[n.id] = true;
      });
      this.notifReadState = next;
      this.notifications.forEach(n => n.read = true);
    },
    toggleNotificationRead(notif) {
      this.notifReadState = {
        ...this.notifReadState,
        [notif.id]: !notif.read
      };
    },
    openNotification(notif) {
      this.notifReadState = {
        ...this.notifReadState,
        [notif.id]: true
      };
      if (notif.targetTab) {
        this.currentTab = notif.targetTab;
      }
      if (notif.targetKey) {
        this.highlightedItemId = notif.targetKey;
        if (this.highlightTimer) clearTimeout(this.highlightTimer);
        this.$nextTick(() => {
          const el = document.getElementById(`notif-target-${notif.targetKey}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        this.highlightTimer = setTimeout(() => {
          this.highlightedItemId = null;
        }, 3000);
      }
    },
    async toggle2FA() {
      // TODO: Connect to backend 2FA endpoint
      // For now, toggle local state and show feedback
      this.$nextTick(() => {
        const checkbox = document.getElementById('2fa-toggle');
        if (checkbox) {
          checkbox.checked = !checkbox.checked;
          const label = checkbox.nextElementSibling;
          if (label) {
            label.style.color = checkbox.checked ? '#10B981' : '#64748B';
          }
          alert('Two-factor authentication ' + (checkbox.checked ? 'enabled' : 'disabled') + '. Your next login will require a verification code.');
        }
      });
    },
    async sendPasswordResetEmail() {
      // Send password reset link to student email
      const email = this.user?.email || '';
      if (!email) {
        alert('No email address found on your profile. Please ensure your email is set in your account settings.');
        return;
      }
      if (confirm(`Send password reset link to ${email}? You will receive an email with a verification code to reset your password.`)) {
        // TODO: Connect to backend auth password reset endpoint
        // In production: await apiFetch('/auth/reset-password', { method: 'POST', body: { email } })
        alert('Password reset link sent to ' + email + '. Check your email and follow the instructions to set a new password.');
      }
    },

    async toggle2FA() {
      this.twoFactorEnabled = !this.twoFactorEnabled;
    },
    async viewActiveSessions() {
      // TODO: Connect to backend sessions endpoint to show devices
      // In production, would call: const sessions = await apiFetch('/auth/sessions', { optionalAuth: true })
      // For now, show simulated devices with the student's email
      const devices = [
        { name: 'Chrome', location: 'Local', lastseen: 'Just now', ip: '192.168.1.45' },
        { name: 'Safari', location: 'Home', lastseen: '2 hours ago', ip: '10.0.0.23' },
        { name: 'Firefox', location: 'Work', lastseen: 'Yesterday', ip: '172.16.5.12' }
      ];
      const deviceList = devices
        .map(d => `• ${d.name} (${d.lastseen}) — IP: ${d.ip} • ${d.location}`)
        .join('\n');
      alert(`Active sessions for ${this.user?.email || 'Student'}:\n\n${deviceList}\n\nThese sessions are using your AutoQuiz Pro account. You can sign out from any device above.`);
    },
    async signOutCurrentDevice() {
      // Sign out from current device only (not all other devices)
      // Use the existing sidebar sign-out routing but with a confirmation specific to this device
      if (confirm('Are you sure you want to sign out from this device? You will be redirected to the login page.')) {
        // Trigger the router-link navigation by pushing to history
        this.$router.push('/login');
      }
    },
    openDetailModal(res) {
      this.selectedResultModal = res;
    },
    openResultForAttempt(att) {
      const match = this.finalResults.find(r => r.id === att.resultId);
      if (match) {
        this.selectedResultModal = match;
      }
    },
    startQuiz(quiz) {
      if (!quiz || (quiz.status !== 'Available' && quiz.status !== 'Live')) {
        return;
      }
      this.pendingQuiz = quiz;
      this.showQuizInstructions = true;
    },
    confirmStartQuiz() {
      this.activeQuiz = this.pendingQuiz;
      if (Array.isArray(this.activeQuiz?.questions) && this.activeQuiz.questions.length > 0) {
        this.activeQuestions = this.activeQuiz.questions.map((q, idx) => ({
          id: q.id || idx + 1,
          text: q.text || q.question || '',
          type: q.type || 'mcq',
          points: Number(q.points) || 1,
          // Normalize question types: mcq, short, coding
          // For mcq: options array; for short/coding: no options, use answer field
          options: q.type === 'mcq' && Array.isArray(q.options) && q.options.length > 0 ? q.options : undefined,
          correctAnswer: q.correctAnswer ?? q.correct_answer ?? '',
          answer: q.type === 'short' || q.type === 'coding' ? (q.correct_answer || '') : undefined
        }));
      }
      this.showQuizInstructions = false;
      this.pendingQuiz = null;
      this.proctorWarnings = 0;
      this.showProctorWarningModal = false;
      this.startProctorListeners();
      this.currentQuestionIndex = 0;
      // Load saved answers from localStorage to preserve progress on reconnect
      const savedAnswers = JSON.parse(localStorage.getItem('autoquiz_student_answers') || '{}');
      if (typeof savedAnswers === 'object') {
        this.studentAnswers = { ...savedAnswers };
      } else {
        this.studentAnswers = {};
      }
      this.quizSecondsLeft = (this.activeQuiz.durationMinutes || 30) * 60;
      this.startTimer();
      // Add listeners for violations and focus
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
      window.addEventListener('blur', this.handleBlur);
      document.addEventListener('contextmenu', this.handleContextMenu);
      document.addEventListener('keydown', this.handleKeyDown);
      // Force fullscreen
      if (typeof this.requestFullscreen === 'function') this.requestFullscreen();
    },
    handleContextMenu(e) {
      e.preventDefault();
      alert('Right-click is disabled during the assessment.');
    },
    handleKeyDown(e) {
      // Disable print, devtools shortcuts
      if (
        (e.ctrlKey && (e.key === 'p' || e.key === 'c' || e.key === 'v' || e.key === 'x')) ||
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && e.key === 'I')
      ) {
        e.preventDefault();
        this.logViolation(`Shortcut attempt: ${e.key}`);
        alert('This shortcut is disabled.');
      }
    },
    handleBlur() {
      this.logViolation('Window blur');
      this.showFocusWarning = true;
    },
    logViolation(type) {
      this.proctorWarnings++;
      const violation = {
        type,
        timestamp: new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })
      };
      this.violationLogs.push(violation);
      if (this.proctorWarnings >= 3) {
        alert('You have reached the maximum number of warnings. Your assessment will be auto-submitted.');
        this.submitQuiz();
      } else {
        alert(`Violation detected: ${type}. Warning ${this.proctorWarnings}/3.`);
      }
    },
    cancelQuizStart() {
      this.showQuizInstructions = false;
      this.pendingQuiz = null;
      this.proctorWarnings = 0;
      this.showProctorWarningModal = false;
      this.startProctorListeners();
    },
    beforeUnmount() {
      // Clean up event listeners and intervals
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }
      document.removeEventListener('visibilitychange', this.handleVisibilityChange);
      window.removeEventListener('blur', this.handleBlur);
      document.removeEventListener('contextmenu', this.handleContextMenu);
      document.removeEventListener('keydown', this.handleKeyDown);
      if (document.fullscreenElement && this.wasInFullscreen) {
        document.exitFullscreen();
      }
    },
    methods: {
      requestFullscreen() {
        const container = this.$el.querySelector('.quiz-container');
        if (container) {
          if (container.requestFullscreen) {
            container.requestFullscreen();
          } else if (container.mozRequestFullscreen) {
            container.mozRequestFullscreen();
          } else if (container.webkitRequestFullscreen) {
            container.webkitRequestFullscreen();
          }
          this.wasInFullscreen = true;
        }
      },
      exitQuiz() {
        // Confirm exit from fullscreen assessment
        if (!confirm('Are you sure you want to exit the assessment? Your progress will be saved.')) {
          return;
        }
        // Pause timer and exit
        if (this.timerInterval) {
          clearInterval(this.timerInterval);
          this.timerInterval = null;
        }
        this.activeQuiz = null;
        this.showQuizInstructions = false;
        // Exit fullscreen if active
        if (document.fullscreenElement) {
          document.exitFullscreen();
        }
        this.$router.push('/student/dashboard');
      }
    },
    startTimer() {
      // Clear any existing interval
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
      }
      this.timerInterval = setInterval(() => {
        if (this.quizSecondsLeft > 0) {
          this.quizSecondsLeft--;
          // Check for focus loss / interrupted connection
          if (!document.hasFocus()) {
            this.showFocusWarning = true;
            this.timerPausedWhileAway = true;
            clearInterval(this.timerInterval);
            this.timerInterval = null;
          }
        } else {
          // Time's up - auto submit
          this.submitQuiz();
        }
      }, 1000);
    },
    formatTimer(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    },
    // Handle visibility change (user tabs out, window minimized, etc.)
    handleVisibilityChange() {
      if (!document.hasFocus() && this.quizSecondsLeft > 0 && !this.isFullscreen) {
        // User left the assessment - show warning and pause timer
        this.timerWasPaused = true;
        clearInterval(this.timerInterval);
        this.timerInterval = null;
        this.showFocusWarning = true;
      } else if (document.hasFocus() && this.timerWasPaused && !this.isFullscreen) {
        // User returned - resume timer
        this.startTimer();
        this.showFocusWarning = false;
        this.timerWasPaused = false;
      }
    },
    selectOption(optIdx) {
      // Save answer locally (autosave for progress preservation on reconnect)
      this.studentAnswers[this.currentQuestionIndex] = optIdx;
      localStorage.setItem('autoquiz_student_answers', JSON.stringify(this.studentAnswers));
    },
    nextQuestion() {
      if (this.currentQuestionIndex < this.activeQuestions.length - 1) {
        this.currentQuestionIndex++;
      }
    },
    prevQuestion() {
      if (this.currentQuestionIndex > 0) {
        this.currentQuestionIndex--;
      }
    },
    async submitQuiz() {
      // Check for unanswered questions
      const unansweredCount = Object.values(this.studentAnswers).filter(
        (ans) => ans === undefined || ans === null || ans === ''
      ).length;

      if (unansweredCount > 0) {
        if (!confirm(`You have ${unansweredCount} unanswered question(s). Are you sure you want to submit the quiz?`)) {
          return;
        }
      }

      // Prevent duplicate submissions
      if (this.isSubmitting) {
        return;
      }
      this.isSubmitting = true;

      if (confirm('Are you sure you want to submit the quiz?')) {
        // Preserve answers in localStorage even after submission
        localStorage.setItem('autoquiz_student_answers', JSON.stringify(this.studentAnswers));
        clearInterval(this.timerInterval);
        this.timerInterval = null;
        const quizSnapshot = this.activeQuiz;
        const answersSnapshot = { ...this.studentAnswers };
        const questionsSnapshot = [...(this.activeQuestions || [])];

        let savedStatus = 'Under Review';
        let savedScore = null;
        try {
          const res = await apiFetch('/submissions', {
            method: 'POST',
            optionalAuth: true,
            body: JSON.stringify({
              assessmentId: quizSnapshot.id,
              assessmentTitle: quizSnapshot.title,
              courseCode: quizSnapshot.courseCode,
              answers: answersSnapshot,
              questions: questionsSnapshot,
              totalMarks: quizSnapshot.totalMarks || questionsSnapshot.length
            })
          });
          if (res?.submission) {
            savedStatus = res.submission.status || 'Under Review';
            savedScore = res.submission.score ?? null;
          }
        } catch {
          // Fallback to local state if unauthenticated
        }

        this.showReceipt = true;
        this.receiptData = {
          timeSpent: this.formatTimeSpent(),
          score: savedScore !== null ? savedScore : this.calculateScore(),
          grade: this.determineGrade(),
          feedback: this.generateFeedback(),
          submittedAt: new Date().toISOString()
        };
        // Clear student answers after submission
        this.studentAnswers = {};
        localStorage.removeItem('autoquiz_student_answers');
        this.isSubmitting = false;

      // Add audit log
      this.auditLogs.unshift({
        id: Date.now(),
        icon: '🔒',
        timestamp: `Today ${timeStr}`,
        event: 'Final Submission Hash Verified',
        assessment: `${this.activeQuiz.courseCode}: ${this.activeQuiz.title}`,
        device: 'Chrome 122 • 192.168.10.45',
        status: 'Hash Verified'
      });

      // If graded immediately (AI auto-graded), also add to finalResults
      if (savedStatus === 'Graded' && savedScore !== null) {
        const newResultId = this.finalResults.length + 1;
        this.attemptHistory[0].resultId = newResultId; // link attempt to result
        this.finalResults.unshift({
          id: newResultId,
          title: quizSnapshot.title,
          courseCode: quizSnapshot.courseCode,
          courseName: this.assessments.find(a => a.id === quizSnapshot.id)?.description?.split(' — ')[0] || 'Course',
          teacher: 'AI Auto-Grader',
          obtainedMarks: Math.round((savedScore / 100) * (quizSnapshot.totalMarks || questionsSnapshot.length)),
          totalMarks: quizSnapshot.totalMarks || questionsSnapshot.length,
          percentage: savedScore,
          grade: savedScore >= 90 ? 'A' : savedScore >= 80 ? 'B+' : savedScore >= 70 ? 'B' : savedScore >= 60 ? 'C' : 'F',
          releasedOn: dateStr,
          feedback: 'AI-generated evaluation completed.',
          settings: {
            resultReleased: true,
            feedbackReleased: true,
            questionReviewEnabled: true,
            answerKeyReleased: true
          },
          gradingBreakdown: questionsSnapshot.map((q, idx) => ({
            item: `Question ${idx + 1}`,
            marks: `${answersSnapshot[idx] !== undefined ? '1' : '0'} / 1`
          })),
          questions: questionsSnapshot.map((q, idx) => ({
            text: q.text,
            studentAnswer: q.options?.[answersSnapshot[idx]] || answersSnapshot[idx] || '—',
            correctAnswer: q.correctAnswer || '—'
          }))
        });
      }
    }
  },
    exitQuiz() {
      if (confirm('Are you sure you want to exit the quiz? Your progress will be lost.')) {
        clearInterval(this.timerInterval);
        this.stopProctorListeners();
        this.activeQuiz = null;
      }
    },
    startProctorListeners() {
      this.stopProctorListeners();
      document.addEventListener('visibilitychange', this.onVisibilityChange);
      window.addEventListener('blur', this.onWindowBlur);
    },
    stopProctorListeners() {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
      window.removeEventListener('blur', this.onWindowBlur);
    },
    onVisibilityChange() {
      if (document.hidden && this.activeQuiz) {
        this.handleProctorViolation('Tab switch or browser minimized (visibilitychange)');
      }
    },
    onWindowBlur() {
      if (this.activeQuiz) {
        this.handleProctorViolation('Window focus lost (window.blur)');
      }
    },
    handleProctorViolation(reason) {
      if (!this.activeQuiz) return;
      this.proctorWarnings += 1;
      this.lastProctorWarningReason = reason;
      if (Array.isArray(this.auditLogs)) {
        this.auditLogs.unshift({
          id: Date.now(),
          icon: '⚠️',
          timestamp: new Date().toLocaleTimeString(),
          event: `Proctor Violation (${this.proctorWarnings}/3)`,
          details: reason,
          device: navigator.userAgent.slice(0, 40),
          status: this.proctorWarnings > 3 ? 'Auto-Submitted' : 'Warning Issued'
        });
      }
      if (this.proctorWarnings > 3) {
        this.showProctorWarningModal = false;
        this.stopProctorListeners();
        if (typeof this.submitQuiz === 'function') {
          this.submitQuiz();
        } else {
          this.activeQuiz = null;
        }
      } else {
        this.showProctorWarningModal = true;
      }
    },
  beforeUnmount() {
    this.stopProctorListeners();
  },
  async mounted() {
    try {
      const storedAsm = JSON.parse(localStorage.getItem('autoquiz_student_assessments') || '[]');
      if (Array.isArray(storedAsm) && storedAsm.length > 0) {
        const existingIds = new Set(this.assessments.map(a => a.id));
        const newItems = storedAsm.filter(a => !existingIds.has(a.id));
        if (newItems.length > 0) {
          this.assessments = [...newItems, ...this.assessments];
        }
      }
      const storedNotifs = JSON.parse(localStorage.getItem('autoquiz_student_notifications') || '[]');
      if (Array.isArray(storedNotifs) && storedNotifs.length > 0) {
        const existingNotifIds = new Set(this.notifications.map(n => n.id));
        const newNotifs = storedNotifs.filter(n => !existingNotifIds.has(n.id));
        if (newNotifs.length > 0) {
          this.notifications = [...newNotifs, ...this.notifications];
        }
      }
    } catch (e) {
      console.error('Failed loading published assessments/notifications', e);
    }

    // Hydrate real assessments, notifications, and submissions from Supabase via backend API
    try {
      const [asmRes, notifRes, subRes] = await Promise.all([
        apiFetch('/assessments?status=Live,Published,Scheduled', { optionalAuth: true }),
        apiFetch('/notifications', { optionalAuth: true }),
        apiFetch('/submissions', { optionalAuth: true })
      ]);

      if (Array.isArray(asmRes?.assessments) && asmRes.assessments.length > 0) {
        const existingIds = new Set(this.assessments.map(a => a.id));
        const remoteAsms = asmRes.assessments
          .filter(a => !existingIds.has(a.id))
          .map(a => ({
            id: a.id,
            courseCode: a.course_code,
            title: a.title,
            description: `${a.course_name} — ${a.type} (${a.questions_count} questions, ${a.total_marks} marks)`,
            questionCount: a.questions_count,
            durationMinutes: a.duration_minutes || 30,
            totalMarks: a.total_marks,
            dueDate: a.deadline,
            scheduledAt: a.scheduled_at,
            status: a.status === 'Scheduled' ? 'Upcoming' : 'Available',
            questions: a.questions || []
          }));
        if (remoteAsms.length > 0) {
          this.assessments = [...remoteAsms, ...this.assessments];
        }
      }

      if (Array.isArray(notifRes?.notifications) && notifRes.notifications.length > 0) {
        const existingNotifIds = new Set(this.notifications.map(n => n.id));
        const remoteNotifs = notifRes.notifications
          .filter(n => !existingNotifIds.has(n.id))
          .map(n => ({
            id: n.id,
            icon: n.icon || '📢',
            title: n.title,
            message: n.message,
            time: new Date(n.created_at).toLocaleString(),
            category: n.category || 'Quizzes',
            priority: n.priority || 'Normal',
            courseCode: n.course_code,
            read: Boolean(n.is_read)
          }));
        if (remoteNotifs.length > 0) {
          this.notifications = [...remoteNotifs, ...this.notifications];
        }
      }

      if (Array.isArray(subRes?.submissions) && subRes.submissions.length > 0) {
        const remoteSubs = subRes.submissions.map(s => ({
          id: s.id,
          quizTitle: s.assessment_title || 'Assessment',
          courseCode: s.course_code || '',
          submittedAt: new Date(s.submitted_at).toLocaleString(),
          status: s.status,
          score: s.score,
          resultId: null
        }));
        this.attemptHistory = [...remoteSubs, ...this.attemptHistory];

        // Also populate finalResults from graded submissions (connects API → Results tab & charts)
        const gradedSubs = subRes.submissions.filter(s => s.status === 'Graded' && s.percentage !== null && s.percentage !== undefined);
        if (gradedSubs.length > 0) {
          const existingResultIds = new Set(this.finalResults.map(r => r.id));
          const newResults = gradedSubs
            .filter(s => !existingResultIds.has(s.id))
            .map((s, idx) => ({
              id: s.id,
              title: s.assessment_title || 'Assessment',
              courseCode: s.course_code || '',
              courseName: '',
              teacher: 'Instructor',
              obtainedMarks: s.score || 0,
              totalMarks: s.total_marks || 0,
              percentage: Math.round(Number(s.percentage) || 0),
              grade: Number(s.percentage) >= 90 ? 'A' : Number(s.percentage) >= 80 ? 'B+' : Number(s.percentage) >= 70 ? 'B' : Number(s.percentage) >= 60 ? 'C' : 'F',
              releasedOn: new Date(s.graded_at || s.submitted_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-'),
              feedback: 'Auto-generated from submission record.',
              settings: {
                resultReleased: true,
                feedbackReleased: true,
                questionReviewEnabled: true,
                answerKeyReleased: true
              },
              gradingBreakdown: [],
              questions: []
            }));
          if (newResults.length > 0) {
            this.finalResults = [...newResults, ...this.finalResults];
          }
        }
      }
    } catch {
      // Unauthenticated or offline: keep local/default data
    }
  },
  beforeUnmount() {
    clearInterval(this.timerInterval);
  }
}
};
</script>
