<template>
  <div class="h-screen bg-slate-50 flex overflow-hidden font-inter">
    <!-- Fixed 260px Sidebar (#0F172A) -->
    <aside class="w-[260px] h-full bg-[#0F172A] text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none">
      <div class="p-5 border-b border-slate-800 flex items-center gap-3">
        <AQBrandMark variant="dark" size="md" />
        <div class="overflow-hidden">
          <div class="flex items-center gap-1.5">
            <span class="text-base font-extrabold text-white tracking-tight">AutoQuiz</span>
            <span class="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">HOD</span>
          </div>
          <span class="text-xs text-slate-400 font-medium truncate block">{{ departmentName }}</span>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <button
          @click="activeTab = 'overview'"
          :class="activeTab === 'overview' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>⚡</span>
          <span class="truncate">Overview &amp; Analytics</span>
        </button>

        <button
          @click="activeTab = 'faculty'"
          :class="activeTab === 'faculty' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>👩‍🏫</span>
          <span class="truncate">Faculty &amp; Teachers</span>
        </button>

        <button
          @click="activeTab = 'courses'"
          :class="activeTab === 'courses' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>📚</span>
          <span class="truncate">Courses &amp; Semesters</span>
        </button>

        <button
          @click="activeTab = 'assignments'"
          :class="activeTab === 'assignments' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>🔗</span>
          <span class="truncate">Course-Teacher Assignments</span>
        </button>

        <button
          @click="activeTab = 'students'"
          :class="activeTab === 'students' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>🎓</span>
          <span class="truncate">Students &amp; Enrollment</span>
        </button>

        <button
          @click="activeTab = 'assessments'"
          :class="activeTab === 'assessments' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>📝</span>
          <span class="truncate">Assessment Review &amp; Approval</span>
        </button>

        <button
          @click="activeTab = 'attendance'"
          :class="activeTab === 'attendance' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>✅</span>
          <span class="truncate">Attendance &amp; Eligibility</span>
        </button>

        <button
          @click="activeTab = 'submissions'"
          :class="activeTab === 'submissions' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>📥</span>
          <span class="truncate">Submissions &amp; Grading</span>
        </button>

        <button
          @click="activeTab = 'results'"
          :class="activeTab === 'results' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>📈</span>
          <span class="truncate">Results &amp; Performance</span>
        </button>

        <button
          @click="activeTab = 'reports'"
          :class="activeTab === 'reports' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>📊</span>
          <span class="truncate">Department Reports</span>
        </button>

        <button
          @click="activeTab = 'announcements'"
          :class="activeTab === 'announcements' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>📢</span>
          <span class="truncate">Announcements &amp; Notifications</span>
        </button>

        <button
          @click="activeTab = 'settings'"
          :class="activeTab === 'settings' ? 'bg-indigo-500/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm transition-colors text-left"
        >
          <span>⚙️</span>
          <span class="truncate">Department Settings</span>
        </button>
      </nav>

      <!-- Sidebar Footer -->
      <div class="p-4 border-t border-slate-800 space-y-2.5 shrink-0">
        <div class="flex items-center gap-3 px-2 py-1.5">
          <div class="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
            HD
          </div>
          <div class="overflow-hidden">
            <div class="text-sm font-semibold text-white truncate">Dr. Salman Raza</div>
            <div class="text-xs text-slate-400 truncate">HOD · {{ departmentName }}</div>
          </div>
        </div>
        <router-link to="/login" class="flex items-center justify-center gap-2 w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg text-xs transition-colors">
          🚪 Sign Out
        </router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content -->
    <main class="flex-1 h-full overflow-y-auto">
      <!-- 64px Fixed Sticky Top Header -->
      <header class="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
        <div class="flex items-center text-xs text-slate-500 gap-1.5">
          <span>{{ universityName }}</span>
          <span>/</span>
          <span>{{ departmentName }}</span>
          <span>/</span>
          <span class="font-semibold text-slate-900 capitalize">{{ activeTab }}</span>
        </div>
        <div class="flex items-center gap-3">
          <NightModeToggle compact />
          <span class="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200/60">
            Department Scope Only
          </span>
        </div>
      </header>

      <!-- Main Bento Canvas -->
      <div class="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
        <div>
          <h2 class="text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">{{ departmentName }} — Academic Execution</h2>
          <p class="text-[14px] leading-[20px] text-slate-500">Appointed by University Admin · Manage faculty course loads, assessments, and student outcomes within {{ departmentName }}.</p>
        </div>

        <!-- TAB: OVERVIEW -->
        <div v-if="activeTab === 'overview'" class="space-y-6">
          <!-- 8 Data-Backed Department KPIs -->
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Teachers</div>
              <div class="text-xl font-bold text-indigo-600 mt-1 tabular-nums">{{ facultyList.length }}</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Students</div>
              <div class="text-xl font-bold text-emerald-600 mt-1 tabular-nums">{{ studentsList.length }}</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Programs</div>
              <div class="text-xl font-bold text-slate-900 mt-1 tabular-nums">{{ uniqueProgramsCount }}</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Courses</div>
              <div class="text-xl font-bold text-slate-900 mt-1 tabular-nums">{{ coursesList.length }}</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Active Semesters</div>
              <div class="text-xl font-bold text-slate-900 mt-1 tabular-nums">{{ activeSemestersCount }}</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Active Assessments</div>
              <div class="text-xl font-bold text-indigo-600 mt-1 tabular-nums">{{ assessmentsList.length }}</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Pending Approvals</div>
              <div class="text-xl font-bold text-amber-600 mt-1 tabular-nums">{{ pendingApprovalsCount }}</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Pending Grading</div>
              <div class="text-xl font-bold text-red-600 mt-1 tabular-nums">{{ pendingGradingCount }}</div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-8 space-y-6">
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <h3 class="text-[16px] font-semibold text-[#0F172A]">Course-wise Performance (%)</h3>
                <BarChart :items="coursePerformance" primaryColor="#4F46E5" secondaryColor="#818CF8" valueSuffix="%" />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                  <h4 class="text-sm font-semibold text-[#0F172A]">Assessment Completion</h4>
                  <div v-for="a in assessmentsList" :key="a.id" class="flex justify-between text-xs py-1 border-b border-slate-100 last:border-0">
                    <span class="text-slate-700">{{ a.course }} · {{ a.title }}</span>
                    <span class="font-mono font-semibold text-emerald-700">{{ a.avgScore }}</span>
                  </div>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                  <h4 class="text-sm font-semibold text-[#0F172A]">Teacher Activity</h4>
                  <div v-for="f in facultyList" :key="f.id" class="flex justify-between text-xs py-1 border-b border-slate-100 last:border-0">
                    <span class="text-slate-700">{{ f.name }}</span>
                    <span class="font-mono text-indigo-700">{{ f.courses.length }} courses</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-4 space-y-5">
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <h3 class="text-[16px] font-semibold text-[#0F172A]">Quick Actions</h3>
                <div class="grid grid-cols-1 gap-2">
                  <button @click="activeTab = 'faculty'" class="w-full px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 text-left">Assign Teachers</button>
                  <button @click="activeTab = 'assessments'" class="w-full px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 text-left">Review Assessments</button>
                  <button @click="activeTab = 'attendance'" class="w-full px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-left">Check Attendance</button>
                  <button @click="activeTab = 'announcements'" class="w-full px-3.5 py-2 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 hover:bg-amber-100 text-left">Publish Department Announcement</button>
                </div>
              </div>

              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-2">
                <h4 class="text-sm font-semibold text-[#0F172A]">Deadlines &amp; Recent Activity</h4>
                <ul class="text-xs text-slate-600 space-y-1.5">
                  <li v-for="(d, i) in departmentDeadlines" :key="i">• {{ d }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: FACULTY & ASSIGNMENTS -->
        <div v-if="activeTab === 'faculty'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-[16px] font-semibold text-[#0F172A]">Department Faculty &amp; Teachers</h3>
              <p class="text-xs text-slate-500">Operational directory: assignments, workload, AI generation activity, and pending grading within {{ departmentName }}.</p>
            </div>
          </div>
          <div class="overflow-x-auto border border-slate-200 rounded-lg">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th class="py-2.5 px-4">Teacher</th>
                  <th class="py-2.5 px-4">Faculty ID</th>
                  <th class="py-2.5 px-4">Designation</th>
                  <th class="py-2.5 px-4">Course / Semester</th>
                  <th class="py-2.5 px-4">Workload</th>
                  <th class="py-2.5 px-4">Pending Grading</th>
                  <th class="py-2.5 px-4">Status</th>
                  <th class="py-2.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 text-xs">
                <tr v-for="f in facultyList" :key="f.id" class="hover:bg-slate-50/80">
                  <td class="py-2.5 px-4">
                    <div class="font-semibold text-slate-900">{{ f.name }}</div>
                    <div class="text-slate-500">{{ f.email }}</div>
                  </td>
                  <td class="py-2.5 px-4 font-mono text-slate-600">{{ f.id }}</td>
                  <td class="py-2.5 px-4 text-slate-700">{{ f.designation }}</td>
                  <td class="py-2.5 px-4">
                    <div class="flex flex-wrap gap-1">
                      <span v-for="c in f.courses" :key="c" class="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-medium">{{ c }} ({{ f.semester }})</span>
                    </div>
                  </td>
                  <td class="py-2.5 px-4 font-mono text-slate-700">{{ f.workload }}</td>
                  <td class="py-2.5 px-4 font-mono" :class="f.pendingGrading > 0 ? 'text-amber-700 font-semibold' : 'text-slate-500'">{{ f.pendingGrading }}</td>
                  <td class="py-2.5 px-4">
                    <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">{{ f.status }}</span>
                  </td>
                  <td class="py-2.5 px-4 text-right whitespace-nowrap space-x-1">
                    <button @click="selectedFacultyProfile = f" class="px-2.5 py-1 rounded-md font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700">Profile</button>
                    <button @click="openAssignCourse(f)" class="px-2.5 py-1 rounded-md font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700">Assign</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Teacher Profile Modal -->
        <div v-if="selectedFacultyProfile" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-lg font-bold text-slate-900">{{ selectedFacultyProfile.name }}</h3>
                <p class="text-xs text-slate-500 font-mono">{{ selectedFacultyProfile.id }} · {{ selectedFacultyProfile.email }}</p>
              </div>
              <button @click="selectedFacultyProfile = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div><span class="text-slate-400 block">Designation</span><span class="font-semibold text-slate-800">{{ selectedFacultyProfile.designation }}</span></div>
              <div><span class="text-slate-400 block">Workload</span><span class="font-semibold text-slate-800">{{ selectedFacultyProfile.workload }}</span></div>
              <div><span class="text-slate-400 block">AI Generations (Operational)</span><span class="font-semibold text-indigo-700">{{ selectedFacultyProfile.aiGenerations }} requests</span></div>
              <div><span class="text-slate-400 block">Pending Grading</span><span class="font-semibold text-amber-700">{{ selectedFacultyProfile.pendingGrading }} items</span></div>
            </div>
            <div>
              <div class="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Assigned Courses ({{ selectedFacultyProfile.semester }})</div>
              <div class="flex flex-wrap gap-1.5">
                <span v-for="c in selectedFacultyProfile.courses" :key="c" class="px-2.5 py-1 rounded-full text-xs bg-indigo-50 text-indigo-700 font-medium">{{ c }}</span>
              </div>
            </div>
            <div class="flex justify-end">
              <button @click="selectedFacultyProfile = null" class="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white">Close</button>
            </div>
          </div>
        </div>

        <!-- TAB: PROGRAMS & COURSES -->
        <div v-if="activeTab === 'courses'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 class="text-[16px] font-semibold text-[#0F172A]">Courses &amp; Semesters</h3>
              <p class="text-xs text-slate-500">HOD manages department execution within delegated permissions; University Admin manages institution-wide academic structure.</p>
            </div>
          </div>
          <div class="overflow-x-auto border border-slate-200 rounded-lg">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th class="py-2.5 px-4">Code</th>
                  <th class="py-2.5 px-4">Course Title</th>
                  <th class="py-2.5 px-4">Cr. Hrs</th>
                  <th class="py-2.5 px-4">Program</th>
                  <th class="py-2.5 px-4">Semester / Session</th>
                  <th class="py-2.5 px-4">Assigned Teacher</th>
                  <th class="py-2.5 px-4">Enrolled</th>
                  <th class="py-2.5 px-4">Progress</th>
                  <th class="py-2.5 px-4">Status</th>
                  <th class="py-2.5 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 text-xs">
                <tr v-for="c in coursesList" :key="c.code" class="hover:bg-slate-50/80">
                  <td class="py-2.5 px-4 font-mono font-semibold text-indigo-700">{{ c.code }}</td>
                  <td class="py-2.5 px-4 font-semibold text-slate-900">{{ c.title }}</td>
                  <td class="py-2.5 px-4 font-mono text-slate-600">{{ c.credits }}</td>
                  <td class="py-2.5 px-4 text-slate-600">{{ c.program }}</td>
                  <td class="py-2.5 px-4 text-slate-700">{{ c.semester }}</td>
                  <td class="py-2.5 px-4 text-slate-700">{{ c.instructor }}</td>
                  <td class="py-2.5 px-4 font-mono text-slate-700">{{ c.enrolled }}</td>
                  <td class="py-2.5 px-4 font-mono text-emerald-700">{{ c.progress }}%</td>
                  <td class="py-2.5 px-4">
                    <span class="px-2 py-0.5 rounded-full font-semibold" :class="c.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'">{{ c.status }}</span>
                  </td>
                  <td class="py-2.5 px-4 text-right">
                    <button @click="selectedCourseDetail = c" class="px-2.5 py-1 rounded-md font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700">Inspect</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Course Detail Modal -->
        <div v-if="selectedCourseDetail" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-lg font-bold text-slate-900">{{ selectedCourseDetail.code }} — {{ selectedCourseDetail.title }}</h3>
                <p class="text-xs text-slate-500">{{ selectedCourseDetail.program }} · {{ selectedCourseDetail.semester }} · {{ selectedCourseDetail.credits }} Cr. Hrs</p>
              </div>
              <button @click="selectedCourseDetail = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div><span class="text-slate-400 block">Assigned Teacher</span><span class="font-semibold text-slate-800">{{ selectedCourseDetail.instructor }}</span></div>
              <div><span class="text-slate-400 block">Enrolled Students</span><span class="font-semibold text-slate-800">{{ selectedCourseDetail.enrolled }}</span></div>
              <div><span class="text-slate-400 block">Course Progress</span><span class="font-semibold text-emerald-700">{{ selectedCourseDetail.progress }}%</span></div>
              <div><span class="text-slate-400 block">Assessment Activity</span><span class="font-semibold text-indigo-700">{{ selectedCourseDetail.assessmentsCount }} assessments</span></div>
            </div>
            <div>
              <div class="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Historical Offerings</div>
              <div class="flex flex-wrap gap-1.5">
                <span v-for="h in selectedCourseDetail.history" :key="h" class="px-2.5 py-1 rounded-full text-xs bg-slate-100 text-slate-700">{{ h }}</span>
              </div>
            </div>
            <div class="flex justify-end">
              <button @click="selectedCourseDetail = null" class="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white">Close</button>
            </div>
          </div>
        </div>

        <!-- TAB: ASSESSMENTS & QUALITY -->
        <div v-if="activeTab === 'assessments'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
          <h3 class="text-[16px] font-semibold text-[#0F172A]">Department Assessments &amp; Quality Review</h3>
          <div class="overflow-x-auto border border-slate-200 rounded-lg">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th class="py-2.5 px-4">Title</th>
                  <th class="py-2.5 px-4">Course</th>
                  <th class="py-2.5 px-4">Faculty</th>
                  <th class="py-2.5 px-4">Avg Score</th>
                  <th class="py-2.5 px-4">Status</th>
                  <th class="py-2.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 text-xs">
                <tr v-for="a in assessmentsList" :key="a.id" class="hover:bg-slate-50/80">
                  <td class="py-2.5 px-4 font-semibold text-slate-900">{{ a.title }}</td>
                  <td class="py-2.5 px-4 font-mono text-slate-600">{{ a.course }}</td>
                  <td class="py-2.5 px-4 text-slate-700">{{ a.faculty }}</td>
                  <td class="py-2.5 px-4 font-mono text-emerald-700">{{ a.avgScore }}</td>
                  <td class="py-2.5 px-4">
                    <span class="px-2 py-0.5 rounded-full font-semibold" :class="a.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'">{{ a.status }}</span>
                  </td>
                  <td class="py-2.5 px-4 text-right">
                    <button v-if="a.status !== 'Approved'" @click="a.status = 'Approved'" class="px-2.5 py-1 rounded-md font-semibold bg-emerald-600 text-white hover:bg-emerald-700">Approve</button>
                    <span v-else class="text-slate-400">Verified</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- TAB: DEPARTMENT STUDENTS -->
        <div v-if="activeTab === 'students'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
          <h3 class="text-[16px] font-semibold text-[#0F172A]">{{ departmentName }} Students &amp; Enrollment</h3>
          <div class="overflow-x-auto border border-slate-200 rounded-lg">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th class="py-2.5 px-4">Student</th>
                  <th class="py-2.5 px-4">Roll No</th>
                  <th class="py-2.5 px-4">Program</th>
                  <th class="py-2.5 px-4">Avg Score</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 text-xs">
                <tr v-for="s in studentsList" :key="s.roll" class="hover:bg-slate-50/80">
                  <td class="py-2.5 px-4 font-semibold text-slate-900">{{ s.name }}</td>
                  <td class="py-2.5 px-4 font-mono text-slate-600">{{ s.roll }}</td>
                  <td class="py-2.5 px-4 text-slate-700">{{ s.program }}</td>
                  <td class="py-2.5 px-4 font-mono font-semibold text-emerald-700">{{ s.avg }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- TAB: COURSE-TEACHER ASSIGNMENTS -->
        <div v-if="activeTab === 'assignments'" class="space-y-6">
          <!-- Alerts for Unassigned Courses & Workload Conflicts -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bg-amber-50 border border-amber-200/70 rounded-xl p-4 text-xs">
              <div class="font-bold text-amber-800">Unassigned Courses: {{ unassignedCoursesCount }}</div>
              <div class="text-amber-700 mt-0.5">All Fall 2026 offerings currently have at least one assigned teacher.</div>
            </div>
            <div class="bg-indigo-50 border border-indigo-200/70 rounded-xl p-4 text-xs">
              <div class="font-bold text-indigo-800">Workload Check</div>
              <div class="text-indigo-700 mt-0.5">No faculty member exceeds the 9 Cr. Hr department threshold.</div>
            </div>
          </div>

          <!-- Assign / Reassign Form -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <h3 class="text-[16px] font-semibold text-[#0F172A]">Assign / Reassign Teachers by Semester</h3>
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <select v-model="assignmentForm.course" class="h-[38px] px-3 rounded-lg border border-slate-200 bg-white">
                <option v-for="c in coursesList" :key="c.code" :value="c.code">{{ c.code }} — {{ c.title }}</option>
              </select>
              <select v-model="assignmentForm.teacher" class="h-[38px] px-3 rounded-lg border border-slate-200 bg-white">
                <option v-for="f in facultyList" :key="f.id" :value="f.name">{{ f.name }}</option>
              </select>
              <input v-model="assignmentForm.term" type="text" placeholder="Effective Term (e.g. Fall 2026)" class="h-[38px] px-3 rounded-lg border border-slate-200" />
              <button @click="recordTeacherAssignment" class="h-[38px] px-4 rounded-lg font-semibold bg-indigo-600 text-white hover:bg-indigo-700">
                Save Assignment
              </button>
            </div>
          </div>

          <!-- Assignment History & Audit Table -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
            <h3 class="text-[16px] font-semibold text-[#0F172A]">Assignment History &amp; Audit Trail</h3>
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-4">Course</th>
                    <th class="py-2.5 px-4">Effective Term</th>
                    <th class="py-2.5 px-4">Assigned Teacher</th>
                    <th class="py-2.5 px-4">Confirmation</th>
                    <th class="py-2.5 px-4">Assigned By</th>
                    <th class="py-2.5 px-4">Timestamp</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-xs">
                  <tr v-for="(h, i) in assignmentHistory" :key="i" class="hover:bg-slate-50/80">
                    <td class="py-2.5 px-4 font-mono font-semibold text-indigo-700">{{ h.course }}</td>
                    <td class="py-2.5 px-4 text-slate-700">{{ h.term }}</td>
                    <td class="py-2.5 px-4 font-semibold text-slate-900">{{ h.teacher }}</td>
                    <td class="py-2.5 px-4">
                      <span class="px-2 py-0.5 rounded-full font-semibold" :class="h.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'">{{ h.status }}</span>
                    </td>
                    <td class="py-2.5 px-4 text-slate-600">{{ h.actor }}</td>
                    <td class="py-2.5 px-4 font-mono text-slate-500">{{ h.timestamp }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB: ATTENDANCE & ELIGIBILITY -->
        <div v-if="activeTab === 'attendance'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
          <h3 class="text-[16px] font-semibold text-[#0F172A]">Attendance &amp; Exam Eligibility (Min 75%)</h3>
          <div class="space-y-2 text-xs">
            <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200/70 flex justify-between"><span>Bilal Ahmed (PTUT-CS-2024-014)</span><span class="font-semibold text-emerald-700">92% — Eligible</span></div>
            <div class="p-3 rounded-lg bg-amber-50 border border-amber-200/70 flex justify-between"><span>Saad Mahmood (PTUT-CS-2024-041)</span><span class="font-semibold text-amber-700">71% — Short Attendance</span></div>
          </div>
        </div>

        <!-- TAB: SUBMISSIONS & GRADING -->
        <div v-if="activeTab === 'submissions'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
          <h3 class="text-[16px] font-semibold text-[#0F172A]">Submissions &amp; Grading Progress</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div class="p-4 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-500 block">Total Submissions</span><span class="text-xl font-bold text-slate-900">1,120</span></div>
            <div class="p-4 rounded-lg bg-emerald-50 border border-emerald-200"><span class="text-emerald-700 block">Auto-Graded</span><span class="text-xl font-bold text-emerald-800">1,045</span></div>
            <div class="p-4 rounded-lg bg-amber-50 border border-amber-200"><span class="text-amber-700 block">Pending Faculty Review</span><span class="text-xl font-bold text-amber-800">75</span></div>
          </div>
        </div>

        <!-- TAB: RESULTS & PERFORMANCE -->
        <div v-if="activeTab === 'results'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
          <h3 class="text-[16px] font-semibold text-[#0F172A]">Department Results &amp; Performance</h3>
          <BarChart :items="coursePerformance" primaryColor="#10B981" secondaryColor="#34D399" valueSuffix="%" />
        </div>

        <!-- TAB: DEPARTMENT REPORTS -->
        <div v-if="activeTab === 'reports'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
          <h3 class="text-[16px] font-semibold text-[#0F172A]">Department Reports</h3>
          <p class="text-xs text-slate-500">Export {{ departmentName }} semester performance, attendance, and assessment summaries.</p>
          <div class="flex gap-2">
            <button class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 text-white">Export CSV</button>
            <button class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700">Export PDF</button>
          </div>
        </div>

        <!-- TAB: ANNOUNCEMENTS & NOTIFICATIONS -->
        <div v-if="activeTab === 'announcements'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
          <h3 class="text-[16px] font-semibold text-[#0F172A]">Department Announcements &amp; Notifications</h3>
          <div class="space-y-2 text-xs">
            <div class="p-3 rounded-lg bg-slate-50 border border-slate-200"><strong>Midterm Schedule:</strong> All CS faculty must submit quiz blueprints by Friday.</div>
            <div class="p-3 rounded-lg bg-slate-50 border border-slate-200"><strong>Lab Assessment:</strong> CS-101 Lab 3 approved and published.</div>
          </div>
        </div>

        <!-- TAB: DEPARTMENT SETTINGS -->
        <div v-if="activeTab === 'settings'" class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
          <h3 class="text-[16px] font-semibold text-[#0F172A]">Department Settings</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div><label class="block font-semibold text-slate-700 mb-1">Department Name</label><input :value="departmentName" disabled class="w-full h-[36px] px-3 rounded-lg border border-slate-200 bg-slate-50" /></div>
            <div><label class="block font-semibold text-slate-700 mb-1">Min Attendance Threshold (%)</label><input type="number" value="75" class="w-full h-[36px] px-3 rounded-lg border border-slate-200" /></div>
          </div>
        </div>

        <!-- Assign Course Modal -->
        <div v-if="assigningFaculty" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 class="text-base font-bold text-slate-900">Assign Course to {{ assigningFaculty.name }}</h3>
            <select v-model="selectedCourseToAssign" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white">
              <option v-for="c in coursesList" :key="c.code" :value="c.code">{{ c.code }} — {{ c.title }}</option>
            </select>
            <div class="flex justify-end gap-2">
              <button @click="assigningFaculty = null" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">Cancel</button>
              <button @click="confirmAssignCourse" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white">Assign</button>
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

export default {
  name: 'HODDashboard',
  components: { AQBrandMark, NightModeToggle, KpiSparkCard, BarChart },
  data() {
    return {
      activeTab: 'overview',
      universityName: 'PTUT',
      departmentName: 'Computer Science',
      assigningFaculty: null,
      selectedCourseToAssign: 'CS-301',
      coursePerformance: [
        { label: 'CS-101', value: 88, sub: 'Intro to Computing' },
        { label: 'CS-204', value: 81, sub: 'OOP' },
        { label: 'CS-301', value: 76, sub: 'Data Structures' },
        { label: 'CS-405', value: 84, sub: 'AI Systems' }
      ],
      selectedFacultyProfile: null,
      facultyList: [
        { id: 'FAC-1', name: 'Ayesha Khan', email: 'ayesha.khan@ptut.edu.pk', designation: 'Assistant Professor', semester: 'Fall 2026', courses: ['CS-301', 'CS-405'], workload: '6 Cr. Hrs', pendingGrading: 1, aiGenerations: 14, status: 'Active' },
        { id: 'FAC-2', name: 'Usman Tariq', email: 'usman.tariq@ptut.edu.pk', designation: 'Lecturer', semester: 'Fall 2026', courses: ['CS-101', 'CS-204'], workload: '6 Cr. Hrs', pendingGrading: 0, aiGenerations: 9, status: 'Active' }
      ],
      selectedCourseDetail: null,
      coursesList: [
        { code: 'CS-101', title: 'Intro to Computing', credits: 3, program: 'BS CS', semester: 'Fall 2026', instructor: 'Usman Tariq', enrolled: 140, progress: 82, assessmentsCount: 4, status: 'Active', history: ['Spring 2026', 'Fall 2025'] },
        { code: 'CS-204', title: 'Object Oriented Programming', credits: 4, program: 'BS CS', semester: 'Fall 2026', instructor: 'Usman Tariq', enrolled: 122, progress: 76, assessmentsCount: 3, status: 'Active', history: ['Spring 2026'] },
        { code: 'CS-301', title: 'Data Structures', credits: 4, program: 'BS CS', semester: 'Fall 2026', instructor: 'Ayesha Khan', enrolled: 118, progress: 70, assessmentsCount: 3, status: 'Active', history: ['Spring 2026', 'Fall 2025'] },
        { code: 'CS-405', title: 'AI Systems', credits: 3, program: 'BS CS', semester: 'Fall 2026', instructor: 'Ayesha Khan', enrolled: 106, progress: 65, assessmentsCount: 2, status: 'Active', history: ['Fall 2025'] }
      ],
      assessmentsList: [
        { id: 'ASM-1', title: 'Midterm Quiz #1', course: 'CS-301', faculty: 'Ayesha Khan', avgScore: '78%', status: 'Pending Review' },
        { id: 'ASM-2', title: 'Lab Assessment 3', course: 'CS-101', faculty: 'Usman Tariq', avgScore: '86%', status: 'Approved' }
      ],
      studentsList: [
        { name: 'Bilal Ahmed', roll: 'PTUT-CS-2024-014', program: 'BS CS', avg: '84%' },
        { name: 'Hira Fatima', roll: 'PTUT-CS-2024-029', program: 'BS CS', avg: '91%' }
      ],
      activeSemestersCount: 2,
      pendingGradingCount: 1,
      departmentDeadlines: [
        'Dec 18: CS-301 Midterm Quiz #1 approval due',
        'Dec 20: Semester attendance lock (75% min)',
        'Recent: CS-101 Lab Assessment 3 approved'
      ],
      assignmentForm: { course: 'CS-301', teacher: 'Ayesha Khan', term: 'Fall 2026' },
      assignmentHistory: [
        { course: 'CS-301', term: 'Fall 2026', teacher: 'Ayesha Khan', status: 'Confirmed', actor: 'Dr. Salman Raza (HOD)', timestamp: '2026-08-20 10:15' },
        { course: 'CS-101', term: 'Fall 2026', teacher: 'Usman Tariq', status: 'Confirmed', actor: 'Dr. Salman Raza (HOD)', timestamp: '2026-08-20 10:22' }
      ]
    };
  },
  computed: {
    uniqueProgramsCount() {
      return new Set(this.coursesList.map(c => c.program)).size;
    },
    pendingApprovalsCount() {
      return this.assessmentsList.filter(a => a.status !== 'Approved').length;
    },
    unassignedCoursesCount() {
      return this.coursesList.filter(c => !c.instructor).length;
    }
  },
  methods: {
    openAssignCourse(faculty) {
      this.assigningFaculty = faculty;
    },
    confirmAssignCourse() {
      if (this.assigningFaculty && !this.assigningFaculty.courses.includes(this.selectedCourseToAssign)) {
        this.assigningFaculty.courses.push(this.selectedCourseToAssign);
      }
      this.assigningFaculty = null;
    },
    recordTeacherAssignment() {
      const course = this.coursesList.find(c => c.code === this.assignmentForm.course);
      if (course) course.instructor = this.assignmentForm.teacher;
      this.assignmentHistory.unshift({
        course: this.assignmentForm.course,
        term: this.assignmentForm.term,
        teacher: this.assignmentForm.teacher,
        status: 'Confirmed',
        actor: 'Dr. Salman Raza (HOD)',
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' ')
      });
    }
  }
};
</script>
