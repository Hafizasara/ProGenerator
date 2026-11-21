<template>
  <div class="h-screen bg-slate-50 flex overflow-hidden">
    <!-- Fixed & Immovable Sidebar -->
    <aside v-if="!activeQuiz" class="w-64 h-full bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none">
      <div class="p-6 border-b border-slate-800 flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">SD</div>
        <div class="overflow-hidden">
          <span class="text-base font-bold text-white block truncate">Student Portal</span>
          <span class="text-xs text-teal-400 font-medium truncate block">PTUT Enrolled</span>
        </div>
      </div>

      <!-- Navigation Links (Scrollable if screen is very short, but sidebar stays anchored) -->
      <nav class="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <button
          @click="currentTab = 'overview'"
          :class="currentTab === 'overview' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left"
        >
          <span>📊</span>
          <span class="truncate">Overview & Analytics</span>
        </button>

        <button
          @click="currentTab = 'assessments'"
          :class="currentTab === 'assessments' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left"
        >
          <span>📝</span>
          <span class="truncate">Assessments & Quizzes</span>
        </button>

        <button
          @click="currentTab = 'status'"
          :class="currentTab === 'status' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left"
        >
          <span>📋</span>
          <span class="truncate">Status & Audit Logs</span>
        </button>

        <button
          @click="currentTab = 'results'"
          :class="currentTab === 'results' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left"
        >
          <span>🎓</span>
          <span class="truncate">Result & Grades</span>
        </button>

        <button
          @click="currentTab = 'notifications'"
          :class="currentTab === 'notifications' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'"
          class="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors text-left"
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
          :class="currentTab === 'profile' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left"
        >
          <span>👤</span>
          <span class="truncate">Profile & Account</span>
        </button>
      </nav>

      <!-- Sidebar Footer (Profile Info & Logout) -->
      <div class="p-4 border-t border-slate-800 space-y-3 shrink-0">
        <button @click="currentTab = 'profile'" class="w-full flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-slate-800/60 transition-colors text-left">
          <div class="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
            ST
          </div>
          <div class="overflow-hidden">
            <div class="text-sm font-bold text-white truncate">{{ user.name }}</div>
            <div class="text-xs text-slate-400 truncate">{{ user.rollNo }}</div>
          </div>
        </button>
        <router-link to="/login" class="flex items-center justify-center gap-2 w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-semibold rounded-xl text-xs transition-colors">
          🚪 Sign Out
        </router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content Area (Sidebar remains fixed on the left) -->
    <main v-if="!activeQuiz" class="flex-1 h-full overflow-y-auto p-8">
      <!-- Top Header -->
      <header class="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
        <div>
          <h1 class="text-2xl font-extrabold text-slate-900">{{ tabTitle }}</h1>
          <p class="text-sm text-slate-500">Punjab Tianjin University of Technology • Computer Science Dept.</p>
        </div>
        <div class="flex items-center gap-3">
          <button @click="currentTab = 'notifications'" class="relative p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors">
            <span>🔔</span>
            <span v-if="unreadCount > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {{ unreadCount }}
            </span>
          </button>
          <span class="px-3.5 py-1.5 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full border border-teal-200">
            Fall 2026 Semester
          </span>
        </div>
      </header>

      <!-- TAB 1: OVERVIEW & ANALYTICS -->
      <div v-if="currentTab === 'overview'" class="space-y-8">
        <!-- Two Visual Graphs Side-by-Side: Bar Graph (Recent Performance) + Coloured Line Graph (Completion Rate) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <!-- 1. Recent Performance (BAR GRAPH) -->
          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-bold text-slate-900">Recent Performance (Scores)</h3>
                <p class="text-xs text-slate-500">Assessment evaluation scores (%)</p>
              </div>
              <span class="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-bold text-xs rounded-lg border border-indigo-200">
                Bar Graph
              </span>
            </div>

            <!-- SVG Bar Graph -->
            <div class="relative bg-slate-50/60 rounded-xl p-3 border border-slate-100">
              <svg viewBox="0 0 450 200" class="w-full h-56 overflow-visible select-none">
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#4f46e5" />
                    <stop offset="100%" stop-color="#818cf8" />
                  </linearGradient>
                </defs>

                <!-- Gridlines -->
                <line x1="40" y1="20" x2="430" y2="20" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                <text x="32" y="23" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">100%</text>

                <line x1="40" y1="60" x2="430" y2="60" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                <text x="32" y="63" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">75%</text>

                <line x1="40" y1="100" x2="430" y2="100" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                <text x="32" y="103" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">50%</text>

                <line x1="40" y1="140" x2="430" y2="140" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                <text x="32" y="143" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">25%</text>

                <line x1="40" y1="160" x2="430" y2="160" stroke="#cbd5e1" stroke-width="1.5" />
                <text x="32" y="163" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">0%</text>

                <!-- Bars -->
                <g v-for="(bar, idx) in barData" :key="'bg-bar-' + idx">
                  <!-- Background Track -->
                  <rect :x="bar.x" y="20" :width="bar.w" height="140" fill="#f1f5f9" rx="6" />
                  <!-- Filled Bar -->
                  <rect
                    :x="bar.x"
                    :y="bar.y"
                    :width="bar.w"
                    :height="bar.h"
                    fill="url(#barGrad)"
                    rx="6"
                    class="transition-all duration-300 hover:opacity-90"
                  />
                  <!-- Score Label on Top -->
                  <text :x="bar.cx" :y="bar.y - 6" text-anchor="middle" class="text-[11px] font-extrabold fill-indigo-700 font-mono">
                    {{ bar.percentage }}%
                  </text>
                  <!-- X-Axis Course Label -->
                  <text :x="bar.cx" y="178" text-anchor="middle" class="text-xs font-bold fill-slate-800">
                    {{ bar.courseCode }}
                  </text>
                  <text :x="bar.cx" y="192" text-anchor="middle" class="text-[10px] fill-slate-400">
                    {{ bar.title }}
                  </text>
                </g>
              </svg>
            </div>

            <div class="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
              <span class="flex items-center gap-1.5">
                <span class="w-3 h-3 rounded bg-indigo-600 inline-block"></span>
                <span>Indigo Bars: Final Assessment Scores</span>
              </span>
              <span class="font-mono text-slate-700 font-bold">Average: {{ overallAverage }}%</span>
            </div>
          </div>

          <!-- 2. Completion Rate (COLOURED LINE GRAPH) -->
          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-bold text-slate-900">Completion Rate Progress</h3>
                <p class="text-xs text-slate-500">Cumulative quiz attempt trajectory over weeks</p>
              </div>
              <span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-lg border border-emerald-200">
                Coloured Line
              </span>
            </div>

            <!-- SVG Coloured Line Graph -->
            <div class="relative bg-slate-50/60 rounded-xl p-3 border border-slate-100">
              <svg viewBox="0 0 450 200" class="w-full h-56 overflow-visible select-none">
                <defs>
                  <linearGradient id="lineAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#059669" stop-opacity="0.30" />
                    <stop offset="100%" stop-color="#059669" stop-opacity="0.0" />
                  </linearGradient>
                </defs>

                <!-- Gridlines -->
                <line x1="40" y1="20" x2="430" y2="20" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                <text x="32" y="23" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">100%</text>

                <line x1="40" y1="60" x2="430" y2="60" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                <text x="32" y="63" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">75%</text>

                <line x1="40" y1="100" x2="430" y2="100" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                <text x="32" y="103" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">50%</text>

                <line x1="40" y1="140" x2="430" y2="140" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                <text x="32" y="143" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">25%</text>

                <line x1="40" y1="160" x2="430" y2="160" stroke="#cbd5e1" stroke-width="1.5" />
                <text x="32" y="163" text-anchor="end" class="text-[10px] fill-slate-400 font-mono">0%</text>

                <!-- Gradient Area Under Coloured Line -->
                <path :d="lineAreaData" fill="url(#lineAreaGrad)" />

                <!-- Coloured Line Curve (Emerald / Teal Line) -->
                <polyline
                  :points="linePointsData"
                  fill="none"
                  stroke="#059669"
                  stroke-width="3.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <!-- Coloured Data Point Nodes -->
                <g v-for="(node, idx) in lineNodes" :key="'node-' + idx">
                  <circle
                    :cx="node.x"
                    :cy="node.y"
                    r="6"
                    fill="#ffffff"
                    stroke="#059669"
                    stroke-width="3"
                    class="shadow-md"
                  />
                  <!-- Inner dot -->
                  <circle :cx="node.x" :cy="node.y" r="2.5" fill="#059669" />
                  <!-- Rate Tag on Top -->
                  <text :x="node.x" :y="node.y - 10" text-anchor="middle" class="text-[11px] font-extrabold fill-emerald-700 font-mono">
                    {{ node.rate }}%
                  </text>
                  <!-- X-Axis Milestone Label -->
                  <text :x="node.x" y="178" text-anchor="middle" class="text-xs font-bold fill-slate-800">
                    {{ node.label }}
                  </text>
                  <text :x="node.x" y="192" text-anchor="middle" class="text-[10px] fill-slate-400">
                    {{ node.sub }}
                  </text>
                </g>
              </svg>
            </div>

            <div class="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
              <span class="flex items-center gap-1.5">
                <span class="w-4 h-1 rounded bg-emerald-600 inline-block"></span>
                <span>Emerald Line: Trajectory Towards Completion</span>
              </span>
              <span class="font-mono text-emerald-700 font-bold">Current: {{ completionRate }}%</span>
            </div>
          </div>
        </div>

        <!-- Quick Summary Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">Overall Average</div>
            <div class="text-3xl font-extrabold text-indigo-600 font-mono">{{ overallAverage }}%</div>
            <p class="text-xs text-slate-500">Calculated across 3 completed exams</p>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">Completion Rate</div>
            <div class="text-3xl font-extrabold text-emerald-600 font-mono">{{ completionRate }}%</div>
            <p class="text-xs text-slate-500">3 of 4 assigned modules submitted</p>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Attempts</div>
            <div class="text-3xl font-extrabold text-amber-500 font-mono">{{ pendingCount }}</div>
            <p class="text-xs text-slate-500">Active quizzes ready to attempt</p>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">Academic Standing</div>
            <div class="text-3xl font-extrabold text-teal-600 font-mono">Good</div>
            <p class="text-xs text-slate-500">CGPA: 3.68 (Top 10% in batch)</p>
          </div>
        </div>
      </div>

      <!-- TAB 2: ASSESSMENTS & QUIZZES -->
      <div v-if="currentTab === 'assessments'" class="space-y-6">
        <div class="flex items-center justify-between">
          <p class="text-sm text-slate-600">Active and upcoming quizzes generated by course instructors using AI.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="quiz in assessments" :key="quiz.id" class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-1 bg-teal-50 text-teal-700 font-mono font-bold text-xs rounded-lg border border-teal-200">
                  {{ quiz.courseCode }}
                </span>
                <span :class="quiz.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'" class="px-2.5 py-0.5 text-xs font-semibold rounded-full border">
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
            <div class="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between">
              <span class="text-xs text-slate-400">Due: {{ quiz.dueDate }}</span>
              <button @click="startQuiz(quiz)" class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition-colors shadow-sm">
                Start Quiz →
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 3: ATTEMPT STATUS & AUDIT LOGS -->
      <div v-if="currentTab === 'status'" class="space-y-8">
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
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="res in finalResults" :key="res.id" class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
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
              v-for="notif in notifications"
              :key="notif.id"
              :class="notif.read ? 'bg-white border-slate-200' : 'bg-teal-50/40 border-teal-200'"
              class="border rounded-2xl p-4 flex items-start gap-4 transition-all"
            >
              <div class="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-lg shadow-sm shrink-0">
                {{ notif.icon }}
              </div>
              <div class="flex-1 space-y-1">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-bold text-slate-900">{{ notif.title }}</span>
                  <span class="text-[11px] text-slate-400 font-mono">{{ notif.time }}</span>
                </div>
                <p class="text-xs text-slate-600">{{ notif.message }}</p>
                <div class="flex items-center gap-2 pt-1">
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-semibold rounded">
                    {{ notif.category }}
                  </span>
                  <span v-if="!notif.read" class="w-2 h-2 rounded-full bg-teal-600"></span>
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
      </div>
    </main>

    <!-- LIVE QUIZ RUNNER (v-if="activeQuiz") -->
    <div v-if="activeQuiz" class="flex-1 min-h-screen bg-slate-900 text-slate-100 p-8 flex flex-col justify-between">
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
        </div>
      </header>

      <!-- Active Question -->
      <div class="max-w-3xl w-full mx-auto my-8 bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-xl space-y-6">
        <div class="flex items-center justify-between text-xs text-slate-400 border-b border-slate-700 pb-4">
          <span>Question {{ currentQuestionIndex + 1 }} of {{ activeQuestions.length }}</span>
          <span>Marks: 1.0</span>
        </div>
        <h3 class="text-lg font-bold text-white leading-relaxed">
          {{ activeQuestions[currentQuestionIndex].text }}
        </h3>
        <div class="space-y-3 pt-2">
          <button
            v-for="(opt, optIdx) in activeQuestions[currentQuestionIndex].options"
            :key="optIdx"
            @click="selectOption(optIdx)"
            :class="studentAnswers[currentQuestionIndex] === optIdx ? 'bg-teal-500/20 border-teal-500 text-white font-semibold' : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-700/50'"
            class="w-full text-left p-4 rounded-2xl border text-sm transition-all flex items-center gap-3"
          >
            <span class="w-7 h-7 rounded-lg border border-slate-600 flex items-center justify-center font-bold text-xs">
              {{ String.fromCharCode(65 + optIdx) }}
            </span>
            <span>{{ opt }}</span>
          </button>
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

export default {
  name: 'SDashboard',
  components: {
    ResultDetailModal
  },
  data() {
    return {
      currentTab: 'overview',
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
      currentQuestionIndex: 0,
      quizSecondsLeft: 600,
      timerInterval: null,
      studentAnswers: {},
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
    tabTitle() {
      switch (this.currentTab) {
        case 'overview': return 'Overview & Analytics';
        case 'assessments': return 'Assessments & Quizzes';
        case 'status': return 'Attempt Status & Audit Logs';
        case 'results': return 'Result & Grades';
        case 'notifications': return 'Notifications & Announcements';
        case 'profile': return 'Student Profile & Academic Record';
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
    }
  },
  methods: {
    markAllNotificationsAsRead() {
      this.notifications.forEach(n => n.read = true);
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
      this.activeQuiz = quiz;
      this.currentQuestionIndex = 0;
      this.quizSecondsLeft = quiz.durationMinutes * 60;
      this.studentAnswers = {};
      this.startTimer();
    },
    startTimer() {
      clearInterval(this.timerInterval);
      this.timerInterval = setInterval(() => {
        if (this.quizSecondsLeft > 0) {
          this.quizSecondsLeft--;
        } else {
          this.submitQuiz();
        }
      }, 1000);
    },
    formatTimer(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    },
    selectOption(optIdx) {
      this.studentAnswers[this.currentQuestionIndex] = optIdx;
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
    submitQuiz() {
      clearInterval(this.timerInterval);
      alert('Quiz submitted successfully! Your attempt has been recorded with audit verification.');
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      this.attemptHistory.unshift({
        id: Date.now(),
        quizTitle: this.activeQuiz.title,
        courseCode: this.activeQuiz.courseCode,
        submittedAt: `Today ${timeStr}`,
        status: 'Under Review',
        score: null,
        resultId: null
      });

      this.auditLogs.unshift({
        id: Date.now(),
        icon: '🔒',
        timestamp: `Today ${timeStr}`,
        event: 'Final Submission Hash Verified',
        assessment: `${this.activeQuiz.courseCode}: ${this.activeQuiz.title}`,
        device: 'Chrome 122 • 192.168.10.45',
        status: 'Hash Verified'
      });

      this.activeQuiz = null;
      this.currentTab = 'status';
    },
    exitQuiz() {
      if (confirm('Are you sure you want to exit the quiz? Your progress will be lost.')) {
        clearInterval(this.timerInterval);
        this.activeQuiz = null;
      }
    }
  },
  beforeUnmount() {
    clearInterval(this.timerInterval);
  }
}
</script>
