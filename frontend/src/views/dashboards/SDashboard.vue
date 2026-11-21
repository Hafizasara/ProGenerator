<template>
  <div class="min-h-screen bg-slate-50 flex">
    <!-- Sidebar -->
    <aside v-if="!activeQuiz" class="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
      <div class="p-6 border-b border-slate-800 flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-md">SD</div>
        <div>
          <span class="text-base font-bold text-white block">Student Portal</span>
          <span class="text-xs text-teal-400 font-medium">PTUT Enrolled</span>
        </div>
      </div>

      <nav class="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <button @click="currentTab = 'overview'" :class="currentTab === 'overview' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left">
          <span>📊</span> Overview & Analytics
        </button>
        <button @click="currentTab = 'assessments'" :class="currentTab === 'assessments' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left">
          <span>📝</span> Assessments & Quizzes
        </button>
        <button @click="currentTab = 'status'" :class="currentTab === 'status' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left">
          <span>📋</span> Attempt Status
        </button>
        <button @click="currentTab = 'results'" :class="currentTab === 'results' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800 font-medium'" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors text-left">
          <span>🎓</span> Result & Grades
        </button>
      </nav>

      <div class="p-4 border-t border-slate-800 space-y-3">
        <div class="flex items-center gap-3 px-2">
          <div class="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-sm">ST</div>
          <div class="overflow-hidden">
            <div class="text-sm font-bold text-white truncate">{{ user.name }}</div>
            <div class="text-xs text-slate-400 truncate">{{ user.email }}</div>
          </div>
        </div>
        <router-link to="/login" class="flex items-center justify-center gap-2 w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-semibold rounded-xl text-xs transition-colors">🚪 Sign Out</router-link>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main v-if="!activeQuiz" class="flex-1 p-8 overflow-y-auto">
      <header class="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
        <div>
          <h1 class="text-2xl font-extrabold text-slate-900">{{ tabTitle }}</h1>
          <p class="text-sm text-slate-500">Punjab Tianjin University of Technology</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full border border-teal-200">Enrolled: 4 Courses</span>
        </div>
      </header>

      <!-- TAB 1: OVERVIEW & ANALYTICS -->
      <div v-if="currentTab === 'overview'" class="space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Recent Performance Bar & Line Graph -->
          <div class="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="text-lg font-bold text-slate-900">Recent Performance (Scores by Assessment)</h3>
                <p class="text-xs text-slate-500 font-medium">Evaluation trend across completed quizzes</p>
              </div>
              <!-- Chart Mode Toggle -->
              <div class="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                <button
                  @click="chartType = 'both'"
                  :class="chartType === 'both' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'"
                  class="px-2.5 py-1 rounded-lg transition-all"
                >
                  📊 & 📈 Both
                </button>
                <button
                  @click="chartType = 'bar'"
                  :class="chartType === 'bar' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'"
                  class="px-2.5 py-1 rounded-lg transition-all"
                >
                  📶 Bar
                </button>
                <button
                  @click="chartType = 'line'"
                  :class="chartType === 'line' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'"
                  class="px-2.5 py-1 rounded-lg transition-all"
                >
                  📈 Line
                </button>
              </div>
            </div>

            <!-- SVG Bar & Line Chart Canvas -->
            <div class="w-full relative bg-slate-50/50 rounded-xl p-3 border border-slate-100">
              <svg viewBox="0 0 600 240" class="w-full h-64 overflow-visible select-none">
                <defs>
                  <!-- Bar Gradient -->
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#4f46e5" />
                    <stop offset="100%" stop-color="#818cf8" />
                  </linearGradient>
                  <!-- Bar Hover Gradient -->
                  <linearGradient id="barHoverGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#4338ca" />
                    <stop offset="100%" stop-color="#6366f1" />
                  </linearGradient>
                  <!-- Line Area Fill Gradient -->
                  <linearGradient id="lineAreaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0d9488" stop-opacity="0.35" />
                    <stop offset="100%" stop-color="#0d9488" stop-opacity="0.0" />
                  </linearGradient>
                </defs>

                <!-- Horizontal Grid Lines & Y-Axis Labels -->
                <g class="text-slate-400 font-mono text-[10px]">
                  <!-- 100% -->
                  <line x1="50" y1="25" x2="570" y2="25" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                  <text x="42" y="28" text-anchor="end" fill="#94a3b8">100%</text>

                  <!-- 75% -->
                  <line x1="50" y1="66" x2="570" y2="66" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                  <text x="42" y="69" text-anchor="end" fill="#94a3b8">75%</text>

                  <!-- 50% -->
                  <line x1="50" y1="107" x2="570" y2="107" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                  <text x="42" y="110" text-anchor="end" fill="#94a3b8">50%</text>

                  <!-- 25% -->
                  <line x1="50" y1="148" x2="570" y2="148" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1" />
                  <text x="42" y="151" text-anchor="end" fill="#94a3b8">25%</text>

                  <!-- 0% Baseline -->
                  <line x1="50" y1="190" x2="570" y2="190" stroke="#cbd5e1" stroke-width="1.5" />
                  <text x="42" y="193" text-anchor="end" fill="#94a3b8">0%</text>
                </g>

                <!-- BARS (Rendered when chartType is 'both' or 'bar') -->
                <g v-if="chartType === 'both' || chartType === 'bar'">
                  <g
                    v-for="(pt, idx) in chartCoords.points"
                    :key="'bar-' + pt.id"
                    @mouseenter="hoveredIndex = idx"
                    @mouseleave="hoveredIndex = null"
                    class="cursor-pointer transition-all duration-200"
                  >
                    <!-- Background slot track -->
                    <rect
                      :x="pt.barX"
                      y="25"
                      :width="pt.barW"
                      height="165"
                      fill="#f8fafc"
                      rx="8"
                    />
                    <!-- Active Bar -->
                    <rect
                      :x="pt.barX"
                      :y="pt.barY"
                      :width="pt.barW"
                      :height="pt.barH"
                      :fill="hoveredIndex === idx ? 'url(#barHoverGradient)' : 'url(#barGradient)'"
                      rx="8"
                      class="transition-all duration-300"
                    />
                    <!-- Score on top of bar -->
                    <text
                      :x="pt.cx"
                      :y="pt.barY - 8"
                      text-anchor="middle"
                      class="text-[11px] font-extrabold fill-indigo-700"
                    >
                      {{ pt.percentage }}%
                    </text>
                  </g>
                </g>

                <!-- LINE GRAPH (Rendered when chartType is 'both' or 'line') -->
                <g v-if="chartType === 'both' || chartType === 'line'">
                  <!-- Area Fill -->
                  <path
                    :d="chartCoords.areaPath"
                    fill="url(#lineAreaGradient)"
                  />
                  <!-- Main Connected Stroke -->
                  <polyline
                    :points="chartCoords.linePoints"
                    fill="none"
                    stroke="#0d9488"
                    stroke-width="3.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <!-- Line Data Points (Nodes) -->
                  <g
                    v-for="(pt, idx) in chartCoords.points"
                    :key="'node-' + pt.id"
                    @mouseenter="hoveredIndex = idx"
                    @mouseleave="hoveredIndex = null"
                    class="cursor-pointer"
                  >
                    <circle
                      :cx="pt.cx"
                      :cy="pt.cy"
                      :r="hoveredIndex === idx ? 8 : 5.5"
                      fill="#ffffff"
                      stroke="#0d9488"
                      stroke-width="3"
                      class="transition-all duration-200 shadow-md"
                    />
                    <!-- Indicator dot in node center -->
                    <circle
                      :cx="pt.cx"
                      :cy="pt.cy"
                      r="2"
                      fill="#0d9488"
                    />
                  </g>
                </g>

                <!-- X-Axis Labels -->
                <g v-for="pt in chartCoords.points" :key="'label-' + pt.id">
                  <text
                    :x="pt.cx"
                    y="210"
                    text-anchor="middle"
                    class="text-xs font-bold fill-slate-800"
                  >
                    {{ pt.courseCode }}
                  </text>
                  <text
                    :x="pt.cx"
                    y="226"
                    text-anchor="middle"
                    class="text-[10px] fill-slate-400"
                  >
                    {{ pt.title }}
                  </text>
                </g>
              </svg>

              <!-- Hover Tooltip -->
              <div
                v-if="hoveredIndex !== null && chartCoords.points[hoveredIndex]"
                class="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-sm text-white px-3.5 py-2 rounded-xl text-xs shadow-xl border border-slate-700 pointer-events-none transition-all"
              >
                <div class="font-bold text-teal-300">
                  {{ chartCoords.points[hoveredIndex].courseCode }} - {{ chartCoords.points[hoveredIndex].title }}
                </div>
                <div class="text-[11px] text-slate-300 flex items-center gap-2 mt-0.5">
                  <span>Score: <strong class="text-white font-mono">{{ chartCoords.points[hoveredIndex].obtainedMarks }} / {{ chartCoords.points[hoveredIndex].totalMarks }}</strong></span>
                  <span>•</span>
                  <span>Percentage: <strong class="text-emerald-400 font-mono">{{ chartCoords.points[hoveredIndex].percentage }}%</strong></span>
                  <span>•</span>
                  <span>Grade: <strong class="text-amber-400 font-mono">{{ chartCoords.points[hoveredIndex].grade }}</strong></span>
                </div>
              </div>
            </div>

            <!-- Legend -->
            <div class="flex flex-wrap items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-600">
              <div class="flex items-center gap-5">
                <span class="flex items-center gap-2 font-medium">
                  <span class="w-3.5 h-3.5 rounded bg-indigo-600 inline-block shadow-sm"></span>
                  <span>Bar: Assessment Score (%)</span>
                </span>
                <span class="flex items-center gap-2 font-medium">
                  <span class="w-4 h-1 rounded bg-teal-600 inline-block"></span>
                  <span class="w-2 h-2 rounded-full border border-teal-600 bg-white inline-block -ml-1"></span>
                  <span>Line: Performance Trend</span>
                </span>
              </div>
              <span class="text-slate-400 text-[11px]">Hover over bars or dots for quiz details</span>
            </div>
          </div>

          <!-- Quick Stats Cards -->
          <div class="space-y-6">
            <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
              <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">Overall Average</div>
              <div class="text-4xl font-extrabold text-indigo-600 font-mono">{{ overallAverage }}%</div>
              <p class="text-xs text-slate-500">Across all completed assessments</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
              <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">Completion Rate</div>
              <div class="text-4xl font-extrabold text-teal-600 font-mono">{{ completionRate }}%</div>
              <p class="text-xs text-slate-500">3 of 4 assigned quizzes attempted</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2">
              <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Attempts</div>
              <div class="text-4xl font-extrabold text-amber-500 font-mono">{{ pendingCount }}</div>
              <p class="text-xs text-slate-500">Quizzes available to take</p>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 2: ASSESSMENTS & QUIZZES -->
      <div v-if="currentTab === 'assessments'" class="space-y-6">
        <div class="flex items-center justify-between">
          <p class="text-sm text-slate-600">Active and upcoming quizzes generated by course instructors.</p>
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

      <!-- TAB 3: ATTEMPT STATUS -->
      <div v-if="currentTab === 'status'" class="space-y-6">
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
      chartType: 'both',
      hoveredIndex: null,
      user: { name: 'Ahmed Khan', email: 'ahmed.k22@ptut.edu.pk' },
      selectedResultModal: null,
      activeQuiz: null,
      currentQuestionIndex: 0,
      quizSecondsLeft: 600,
      timerInterval: null,
      studentAnswers: {},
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
        case 'status': return 'Attempt Status';
        case 'results': return 'Result & Grades';
        default: return 'Student Portal';
      }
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
    chartCoords() {
      const top = 25;
      const bottom = 190;
      const h = bottom - top; // 165
      const left = 50;
      const totalW = 520;
      const n = (this.finalResults && this.finalResults.length) ? this.finalResults.length : 1;
      const spacing = totalW / n;
      const barW = Math.min(64, Math.max(36, spacing * 0.45));

      const points = this.finalResults.map((r, i) => {
        const cx = Math.round(left + spacing * i + spacing / 2);
        const cy = Math.round(bottom - (r.percentage / 100) * h);
        const barX = Math.round(cx - barW / 2);
        const barH = Math.round((r.percentage / 100) * h);
        return {
          ...r,
          cx,
          cy,
          barX,
          barY: cy,
          barW,
          barH
        };
      });

      const linePoints = points.map(p => `${p.cx},${p.cy}`).join(' ');
      const areaPath = points.length
        ? `M ${points[0].cx},${bottom} ` + points.map(p => `L ${p.cx},${p.cy}`).join(' ') + ` L ${points[points.length - 1].cx},${bottom} Z`
        : '';

      return { points, linePoints, areaPath };
    }
  },
  methods: {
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
      alert('Quiz submitted successfully! Your attempt has been sent for AI grading.');
      this.attemptHistory.unshift({
        id: Date.now(),
        quizTitle: this.activeQuiz.title,
        courseCode: this.activeQuiz.courseCode,
        submittedAt: 'Just now',
        status: 'Under Review',
        score: null,
        resultId: null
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
