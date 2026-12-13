<template>
  <div class="h-screen bg-slate-50 flex overflow-hidden font-inter">
    <!-- Fixed & Immovable 260px Sidebar (#0F172A) -->
    <aside class="w-[260px] h-full bg-[#0F172A] text-slate-300 flex flex-col border-r border-slate-800 shrink-0 select-none">
      <div class="p-5 border-b border-slate-800 flex items-center gap-3">
        <AQBrandMark variant="dark" size="md" />
        <div class="overflow-hidden">
          <div class="flex items-center gap-1.5">
            <span class="text-base font-extrabold text-white tracking-tight">AutoQuiz</span>
            <span class="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">Root</span>
          </div>
          <span class="text-xs text-slate-400 font-medium truncate block">Superadmin Portal</span>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <button
          @click="activeTab = 'dashboard'"
          :class="activeTab === 'dashboard' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>⚡</span>
          <span class="truncate">Overview & Analytics</span>
        </button>

        <button
          @click="activeTab = 'applications'"
          :class="activeTab === 'applications' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🏛️</span>
          <span class="truncate">University Applications</span>
        </button>

        <button
          @click="activeTab = 'universities'"
          :class="activeTab === 'universities' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🎓</span>
          <span class="truncate">Universities</span>
        </button>

        <button
          @click="activeTab = 'subscriptions'"
          :class="activeTab === 'subscriptions' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>💳</span>
          <span class="truncate">Subscriptions &amp; Plans</span>
        </button>

        <button
          @click="activeTab = 'users'"
          :class="activeTab === 'users' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>👥</span>
          <span class="truncate">Platform Users</span>
        </button>

        <button
          @click="activeTab = 'admins'"
          :class="activeTab === 'admins' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🛡️</span>
          <span class="truncate">Authorized Admins</span>
        </button>

        <button
          @click="activeTab = 'ai'"
          :class="activeTab === 'ai' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>✨</span>
          <span class="truncate">AI &amp; Gemini Management</span>
        </button>

        <button
          @click="activeTab = 'integrations'"
          :class="activeTab === 'integrations' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🔌</span>
          <span class="truncate">Integrations &amp; APIs</span>
        </button>

        <button
          @click="activeTab = 'analytics'"
          :class="activeTab === 'analytics' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>📊</span>
          <span class="truncate">Usage &amp; Analytics</span>
        </button>

        <button
          @click="activeTab = 'support'"
          :class="activeTab === 'support' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🎫</span>
          <span class="truncate">Support &amp; Issues</span>
        </button>

        <button
          @click="activeTab = 'audit'"
          :class="activeTab === 'audit' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>📜</span>
          <span class="truncate">Audit Logs</span>
        </button>
      </nav>

      <!-- Sidebar Footer (Profile Info & Logout) -->
      <div class="p-4 border-t border-slate-800 space-y-2.5 shrink-0">
        <div class="flex items-center gap-3 px-2 py-1.5">
          <div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
            SA
          </div>
          <div class="overflow-hidden">
            <div class="text-sm font-semibold text-white truncate">Super Administrator</div>
            <div class="text-xs text-slate-400 truncate">System Root Access</div>
          </div>
        </div>
        <router-link to="/login" class="flex items-center justify-center gap-2 w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-semibold rounded-lg text-xs transition-colors">
          🚪 Sign Out
        </router-link>
      </div>
    </aside>

    <!-- Scrollable Main Content -->
    <main class="flex-1 h-full overflow-y-auto">
      <!-- 64px Fixed Sticky Top Header (#FFFFFF surface, 1px solid #E2E8F0) -->
      <header class="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
        <div class="flex items-center gap-3">
          <div class="flex items-center text-xs text-slate-500 gap-1.5">
            <span>Superadmin</span>
            <span>/</span>
            <span class="font-semibold text-slate-900 capitalize">{{ activeTab }}</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <NightModeToggle compact />
          <span class="px-3 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-full border border-red-200/60">
            Root Authority: PTUT Master Controller
          </span>
          <div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs">
            SA
          </div>
        </div>
      </header>

      <!-- Main Bento Canvas (Max Width 1440px, Gutter 24px) -->
      <div class="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
        <div>
          <h2 class="text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-[#0F172A]">Superadmin System Operations</h2>
          <p class="text-[14px] leading-[20px] text-slate-500">Infrastructure monitoring, database pool health, and Gemini API integration metrics</p>
        </div>

        <!-- TAB: OVERVIEW & ANALYTICS -->
        <div v-if="activeTab === 'dashboard'" class="space-y-6">
          <!-- 4-Column Top KPI Stat Row (with sparkline charts) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <KpiSparkCard
              label="Database Pool"
              value="Active"
              subtext="Supabase PostgreSQL"
              trend="12ms Latency"
              trendType="up"
              color="#10B981"
              :sparkline="[18, 15, 14, 12, 13, 12]"
            />
            <KpiSparkCard
              label="Gemini API Engine"
              value="Online"
              subtext="Quota verified & healthy"
              trend="99.98% Up"
              trendType="up"
              color="#4F46E5"
              :sparkline="[99, 100, 100, 99.8, 100, 99.98]"
            />
            <KpiSparkCard
              label="Active Sessions"
              value="42"
              subtext="Students & teachers online"
              trend="+12% peak"
              trendType="up"
              color="#F59E0B"
              :sparkline="[22, 28, 35, 38, 40, 42]"
            />
            <KpiSparkCard
              label="Cluster CPU Load"
              value="14%"
              subtext="Node.js 20 cluster"
              trend="Optimal"
              trendType="up"
              color="#10B981"
              :sparkline="[18, 16, 15, 13, 12, 14]"
            />
          </div>
          <!-- Platform & Growth KPI Cards -->
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Universities</div>
              <div class="text-xl font-bold text-slate-900 mt-1 tabular-nums">18 <span class="text-xs font-normal text-emerald-600">(15 active)</span></div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Pending Apps</div>
              <div class="text-xl font-bold text-amber-600 mt-1 tabular-nums">{{ universityApplications.filter(a => a.status === 'Pending' || a.status === 'Under Review').length }}</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Total Users</div>
              <div class="text-xl font-bold text-slate-900 mt-1 tabular-nums">4,820</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Teachers</div>
              <div class="text-xl font-bold text-indigo-600 mt-1 tabular-nums">312</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Students</div>
              <div class="text-xl font-bold text-emerald-600 mt-1 tabular-nums">4,490</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">Assessments</div>
              <div class="text-xl font-bold text-slate-900 mt-1 tabular-nums">1,245</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-[11px] font-semibold text-slate-500">AI Gen Today</div>
              <div class="text-xl font-bold text-indigo-600 mt-1 tabular-nums">128</div>
            </div>
          </div>

          <!-- Quick Actions & Subscription / Institution Summary -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h3 class="text-[15px] font-semibold text-[#0F172A]">Quick Actions</h3>
              <div class="grid grid-cols-2 gap-2.5">
                <button @click="activeTab = 'applications'" class="px-3 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 text-left">Review Applications</button>
                <button @click="activeTab = 'applications'" class="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 text-left">Register University</button>
                <button @click="activeTab = 'admins'" class="px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-left">Activate Subscription</button>
                <button @click="activeTab = 'ai'" class="px-3 py-2 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-left">View AI Usage</button>
              </div>
              <div class="pt-2 border-t border-slate-100 space-y-1.5">
                <div class="text-xs font-semibold text-slate-700">Recent Platform Activity</div>
                <ul class="text-xs text-slate-500 space-y-1">
                  <li>• NUST submitted university application (APP-2094)</li>
                  <li>• PTUT generated 42 AI quizzes today</li>
                  <li>• UET Lahore 1-year plan renewed</li>
                </ul>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h3 class="text-[15px] font-semibold text-[#0F172A]">Institutions &amp; Subscriptions</h3>
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70"><span class="text-slate-500 block">Recently Registered</span><span class="font-bold text-slate-900">3 this month</span></div>
                <div class="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/60"><span class="text-amber-700 block">Expiring Soon</span><span class="font-bold text-amber-800">2 institutions</span></div>
                <div class="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200/60"><span class="text-emerald-700 block">Active Plans</span><span class="font-bold text-emerald-800">15 (9 1-Yr, 6 6-Mo)</span></div>
                <div class="p-2.5 rounded-lg bg-red-50/70 border border-red-200/60"><span class="text-red-700 block">Suspended / Expired</span><span class="font-bold text-red-800">1 Susp · 2 Exp</span></div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
              <h3 class="text-[15px] font-semibold text-[#0F172A]">AI Summary by Institution</h3>
              <div class="space-y-2 text-xs">
                <div class="flex justify-between py-1 border-b border-slate-100"><span class="text-slate-600">PTUT</span><span class="font-mono font-semibold text-slate-900">74 reqs · 99.1% ok · 1.3s</span></div>
                <div class="flex justify-between py-1 border-b border-slate-100"><span class="text-slate-600">UET Lahore</span><span class="font-mono font-semibold text-slate-900">38 reqs · 97.4% ok · 1.6s</span></div>
                <div class="flex justify-between py-1"><span class="text-slate-600">FAST-NUCES</span><span class="font-mono font-semibold text-slate-900">16 reqs · 100% ok · 1.2s</span></div>
              </div>
            </div>
          </div>
          <!-- 8/4 Asymmetric Bento Grid: Bar/Line Charts (8-Col) + Donut & Heatmap (4-Col) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- 8-Column Primary Analytics Area -->
            <div class="lg:col-span-8 space-y-6">
              <!-- Graph 1: API Request Volume (Vertical Bar Chart) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">API Ingestion & Service Request Volume</h3>
                    <p class="text-xs text-slate-500">Hourly request distribution (Top-rounded 4px bars)</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                    Requests / Hr
                  </span>
                </div>
                <BarChart
                  :items="hourlyApiRequests"
                  primaryColor="#4F46E5"
                  secondaryColor="#818CF8"
                  valueSuffix=" reqs"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="text-slate-500">Zero dropped requests across all endpoints</span>
                  <span class="font-mono font-bold text-slate-800">Peak: 380 req/hr</span>
                </div>
              </div>

              <!-- Graph 2: Concurrency & System Throughput (Line & Area Graph) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">System Concurrency & Response Latency</h3>
                    <p class="text-xs text-slate-500">Smooth monotone curve (2.5px stroke) with subtle 20% vertical gradient fill</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Latency (ms)
                  </span>
                </div>
                <LineAreaChart
                  :items="latencyPoints"
                  lineColor="#10B981"
                  valueSuffix="ms"
                  :max="150"
                />
                <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span class="text-slate-500">Supabase DB average roundtrip: 14ms</span>
                  <span class="font-mono font-bold text-emerald-700">Average: 45ms</span>
                </div>
              </div>
            </div>

            <!-- 4-Column Secondary Panel (Donut Breakdown & System Services) -->
            <div class="lg:col-span-4 space-y-6">
              <!-- Graph 3: Database Storage & Microservice Distribution (Donut & Circle Diagram) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Storage Utilization</h3>
                    <p class="text-xs text-slate-500">65% hollow center radial ring</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    Disk Mix
                  </span>
                </div>
                <DonutProgressRing
                  :segments="storageDistributionSegments"
                  centerValue="38%"
                  centerLabel="Storage Used"
                />
              </div>

              <!-- Graph 4: Cluster Subsystems Health (Heatmap) -->
              <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Subsystems Health</h3>
                    <p class="text-xs text-slate-500">4-step Emerald operational scale</p>
                  </div>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                    Health Matrix
                  </span>
                </div>
                <TopicHeatmap
                  :matrix="subsystemMatrix"
                  :levels="['Core', 'Auth', 'Pool', 'Audit']"
                  accent="emerald"
                />
              </div>
            </div>
          </div>

          <!-- Section: Environment & Configuration (Preserved) -->
          <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Environment & Deployment Parameters</h3>
              <span class="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">Production Ready</span>
            </div>
            <div class="space-y-2 font-mono text-xs text-slate-700 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div class="flex justify-between py-1 border-b border-slate-200/60">
                <span class="text-slate-400">SUPABASE_URL</span>
                <span class="font-bold text-slate-900">https://jijcbkukorexiiklrdqx.supabase.co</span>
              </div>
              <div class="flex justify-between py-1 border-b border-slate-200/60">
                <span class="text-slate-400">NODE_ENV</span>
                <span class="font-bold text-slate-900">development</span>
              </div>
              <div class="flex justify-between py-1 border-b border-slate-200/60">
                <span class="text-slate-400">SERVER_PORT</span>
                <span class="font-bold text-slate-900">5000</span>
              </div>
              <div class="flex justify-between py-1">
                <span class="text-slate-400">AI_QUOTA_RESET_TIME</span>
                <span class="font-bold text-slate-900">00:00 PKT</span>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: PLATFORM USERS -->
        <div v-if="activeTab === 'users'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Platform Users Directory</h3>
                <p class="text-xs text-slate-500">Search and filter users across universities, roles, and departments. Academic records and unrestricted impersonation are disabled.</p>
              </div>
              <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 self-start">
                {{ filteredPlatformUsers.length }} of {{ platformUsers.length }} users
              </span>
            </div>

            <!-- Search & Filters -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <input
                v-model="userFilters.search"
                type="text"
                placeholder="Search name, email, or ID..."
                class="lg:col-span-2 h-[38px] px-3 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
              <select v-model="userFilters.university" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm text-slate-700 bg-white">
                <option value="">All Universities</option>
                <option v-for="uni in userUniversityOptions" :key="uni" :value="uni">{{ uni }}</option>
              </select>
              <select v-model="userFilters.role" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm text-slate-700 bg-white">
                <option value="">All Roles</option>
                <option value="Student">Student</option>
                <option value="Teacher">Teacher</option>
                <option value="Admin">Admin</option>
              </select>
              <select v-model="userFilters.department" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm text-slate-700 bg-white">
                <option value="">All Departments</option>
                <option v-for="dept in userDepartmentOptions" :key="dept" :value="dept">{{ dept }}</option>
              </select>
              <div class="flex gap-2">
                <select v-model="userFilters.status" class="flex-1 h-[38px] px-3 rounded-lg border border-slate-200 text-sm text-slate-700 bg-white">
                  <option value="">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                </select>
                <input
                  v-model="userFilters.date"
                  type="date"
                  title="Filter by registration date (on or after)"
                  class="h-[38px] px-2 rounded-lg border border-slate-200 text-xs text-slate-700 bg-white"
                />
              </div>
            </div>

            <!-- Users Table -->
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-4">User</th>
                    <th class="py-3 px-4">User ID</th>
                    <th class="py-3 px-4">Role</th>
                    <th class="py-3 px-4">University / Dept</th>
                    <th class="py-3 px-4">Status</th>
                    <th class="py-3 px-4">Registered</th>
                    <th class="py-3 px-4">Last Login</th>
                    <th class="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-sm">
                  <tr v-for="user in filteredPlatformUsers" :key="user.id" class="hover:bg-slate-50/80 transition-colors">
                    <td class="py-3 px-4">
                      <div class="font-semibold text-slate-900">{{ user.name }}</div>
                      <div class="text-xs text-slate-500">{{ user.email }}</div>
                    </td>
                    <td class="py-3 px-4 font-mono text-xs text-slate-600">{{ user.id }}</td>
                    <td class="py-3 px-4">
                      <span
                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        :class="{
                          'bg-emerald-50 text-emerald-700': user.role === 'Student',
                          'bg-indigo-50 text-indigo-700': user.role === 'Teacher',
                          'bg-amber-50 text-amber-700': user.role === 'Admin'
                        }"
                      >
                        {{ user.role }}
                      </span>
                    </td>
                    <td class="py-3 px-4">
                      <div class="text-slate-800 font-medium">{{ user.university }}</div>
                      <div class="text-xs text-slate-500">{{ user.department }}</div>
                    </td>
                    <td class="py-3 px-4">
                      <span
                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        :class="user.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'"
                      >
                        {{ user.status }}
                      </span>
                    </td>
                    <td class="py-3 px-4 font-mono text-xs text-slate-600">{{ user.registeredAt }}</td>
                    <td class="py-3 px-4 font-mono text-xs text-slate-600">{{ user.lastLogin }}</td>
                    <td class="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                      <button
                        @click="openUserProfile(user)"
                        class="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                      >
                        View
                      </button>
                      <button
                        @click="openEditUser(user)"
                        class="px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        @click="toggleUserStatus(user)"
                        class="px-2.5 py-1 rounded-md text-xs font-semibold transition-colors"
                        :class="user.status === 'Active' ? 'bg-red-50 hover:bg-red-100 text-red-700' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'"
                      >
                        {{ user.status === 'Active' ? 'Suspend' : 'Reactivate' }}
                      </button>
                    </td>
                  </tr>
                  <tr v-if="filteredPlatformUsers.length === 0">
                    <td colspan="8" class="py-8 text-center text-sm text-slate-500">
                      No users match the current search or filter criteria.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- User Profile Modal -->
        <div v-if="selectedUser" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-lg font-bold text-slate-900">{{ selectedUser.name }}</h3>
                <p class="text-xs text-slate-500 font-mono">{{ selectedUser.id }} · {{ selectedUser.email }}</p>
              </div>
              <button @click="selectedUser = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div><span class="text-slate-400 block">Role</span><span class="font-semibold text-slate-800">{{ selectedUser.role }}</span></div>
              <div><span class="text-slate-400 block">Status</span><span class="font-semibold text-slate-800">{{ selectedUser.status }}</span></div>
              <div><span class="text-slate-400 block">University</span><span class="font-semibold text-slate-800">{{ selectedUser.university }}</span></div>
              <div><span class="text-slate-400 block">Department</span><span class="font-semibold text-slate-800">{{ selectedUser.department }}</span></div>
            </div>
            <div class="space-y-1.5">
              <div class="text-xs font-semibold text-slate-700 uppercase tracking-wider">Memberships & Assigned Courses</div>
              <div class="flex flex-wrap gap-1.5">
                <span v-for="course in selectedUser.courses" :key="course" class="px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                  {{ course }}
                </span>
                <span v-if="!selectedUser.courses || selectedUser.courses.length === 0" class="text-xs text-slate-400">No course assignments</span>
              </div>
            </div>
            <div class="space-y-1.5">
              <div class="text-xs font-semibold text-slate-700 uppercase tracking-wider">Recent Activity</div>
              <ul class="text-xs text-slate-600 space-y-1 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <li v-for="(act, idx) in selectedUser.activity" :key="idx">• {{ act }}</li>
              </ul>
            </div>
            <div class="flex justify-end pt-2">
              <button @click="selectedUser = null" class="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800">Close</button>
            </div>
          </div>
        </div>

        <!-- Edit Permitted Basic Fields Modal -->
        <div v-if="editingUser" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-base font-bold text-slate-900">Edit Basic Account Fields</h3>
                <p class="text-xs text-slate-500">Permitted profile fields only. Academic records cannot be modified here.</p>
              </div>
              <button @click="editingUser = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input v-model="editingUser.name" type="text" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">University</label>
                <input v-model="editingUser.university" type="text" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                <input v-model="editingUser.department" type="text" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button @click="editingUser = null" class="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200">Cancel</button>
              <button @click="saveUserBasicFields" class="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700">Save Changes</button>
            </div>
          </div>
        </div>

        <!-- TAB: AUTHORIZED ADMINS -->
        <div v-if="activeTab === 'admins'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold tracking-[-0.01em] text-[#0F172A]">Authorized Admins &amp; Permissions</h3>
                <p class="text-xs text-slate-500">Manage privileged platform admins and institution-scoped University Admins with explicit permission sets.</p>
              </div>
              <button
                @click="openInviteAdminModal"
                class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors self-start"
              >
                + Invite / Add Admin
              </button>
            </div>

            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-4">Admin</th>
                    <th class="py-3 px-4">Role</th>
                    <th class="py-3 px-4">Scope</th>
                    <th class="py-3 px-4">Permissions</th>
                    <th class="py-3 px-4">Status</th>
                    <th class="py-3 px-4">Last Login</th>
                    <th class="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-sm">
                  <tr v-for="admin in authorizedAdmins" :key="admin.id" class="hover:bg-slate-50/80 transition-colors">
                    <td class="py-3 px-4">
                      <div class="font-semibold text-slate-900">{{ admin.name }}</div>
                      <div class="text-xs text-slate-500">{{ admin.email }}</div>
                    </td>
                    <td class="py-3 px-4">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                        {{ admin.role }}
                      </span>
                    </td>
                    <td class="py-3 px-4 text-xs text-slate-700 font-medium">
                      {{ admin.scope }}
                    </td>
                    <td class="py-3 px-4">
                      <div class="flex flex-wrap gap-1 max-w-[260px]">
                        <span v-for="perm in admin.permissions" :key="perm" class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
                          {{ perm }}
                        </span>
                      </div>
                    </td>
                    <td class="py-3 px-4">
                      <span
                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        :class="{
                          'bg-emerald-50 text-emerald-700': admin.status === 'Active',
                          'bg-amber-50 text-amber-700': admin.status === 'Suspended',
                          'bg-red-50 text-red-700': admin.status === 'Revoked'
                        }"
                      >
                        {{ admin.status }}
                      </span>
                    </td>
                    <td class="py-3 px-4 font-mono text-xs text-slate-600">{{ admin.lastLogin }}</td>
                    <td class="py-3 px-4 text-right whitespace-nowrap space-x-1">
                      <button
                        @click="openEditAdminPermissions(admin)"
                        class="px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700"
                      >
                        Permissions
                      </button>
                      <button
                        @click="selectedAdminActivity = admin"
                        class="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
                      >
                        Activity
                      </button>
                      <button
                        v-if="admin.status !== 'Revoked'"
                        @click="toggleAdminStatus(admin)"
                        class="px-2.5 py-1 rounded-md text-xs font-semibold"
                        :class="admin.status === 'Active' ? 'bg-amber-50 hover:bg-amber-100 text-amber-700' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'"
                      >
                        {{ admin.status === 'Active' ? 'Suspend' : 'Activate' }}
                      </button>
                      <button
                        v-if="admin.status !== 'Revoked'"
                        @click="revokeAdmin(admin)"
                        class="px-2.5 py-1 rounded-md text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-700"
                      >
                        Revoke
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Invite / Edit Admin Permissions Modal -->
        <div v-if="adminModal" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-base font-bold text-slate-900">{{ adminModal.isNew ? 'Invite / Add Authorized Admin' : 'Edit Admin Permissions' }}</h3>
                <p class="text-xs text-slate-500">University Admin privileges remain institution-scoped.</p>
              </div>
              <button @click="adminModal = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input v-model="adminModal.name" :disabled="!adminModal.isNew" type="text" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm disabled:bg-slate-50" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                <input v-model="adminModal.email" :disabled="!adminModal.isNew" type="email" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm disabled:bg-slate-50" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Role</label>
                <select v-model="adminModal.role" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white">
                  <option value="Platform Admin">Platform Admin</option>
                  <option value="University Admin">University Admin</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Scope</label>
                <input v-model="adminModal.scope" type="text" placeholder="e.g. Global or PTUT" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
              </div>
            </div>
            <div class="space-y-2">
              <div class="text-xs font-semibold text-slate-700 uppercase tracking-wider">Explicit Permissions</div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <label v-for="perm in availableAdminPermissions" :key="perm" class="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" :value="perm" v-model="adminModal.permissions" class="rounded border-slate-300 text-indigo-600" />
                  <span class="capitalize">{{ perm }}</span>
                </label>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button @click="adminModal = null" class="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200">Cancel</button>
              <button @click="saveAdminModal" class="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700">Save</button>
            </div>
          </div>
        </div>

        <!-- Admin Activity Modal -->
        <div v-if="selectedAdminActivity" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-base font-bold text-slate-900">{{ selectedAdminActivity.name }} — Activity</h3>
                <p class="text-xs text-slate-500">{{ selectedAdminActivity.role }} · {{ selectedAdminActivity.scope }}</p>
              </div>
              <button @click="selectedAdminActivity = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <ul class="text-xs text-slate-600 space-y-1.5 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <li v-for="(item, i) in selectedAdminActivity.activity" :key="i">• {{ item }}</li>
            </ul>
            <div class="flex justify-end">
              <button @click="selectedAdminActivity = null" class="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800">Close</button>
            </div>
          </div>
        </div>

        <!-- TAB: AI & GEMINI MANAGEMENT -->
        <div v-if="activeTab === 'ai'" class="space-y-6">
          <!-- AI Usage Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Requests Today / Month</div>
              <div class="text-2xl font-bold text-slate-900 mt-1 tabular-nums">128 <span class="text-sm font-normal text-slate-400">/ 3,420</span></div>
              <div class="text-xs text-emerald-600 font-semibold mt-1">+14% vs yesterday</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Success / Failure</div>
              <div class="text-2xl font-bold text-slate-900 mt-1 tabular-nums">98.4% <span class="text-sm font-normal text-red-500">/ 1.6%</span></div>
              <div class="text-xs text-slate-500 mt-1">Rate-limit &amp; timeout guarded</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Avg Response Time</div>
              <div class="text-2xl font-bold text-slate-900 mt-1 tabular-nums">1.42s</div>
              <div class="text-xs text-indigo-600 font-semibold mt-1">Timeout: {{ aiConfig.timeoutMs }}ms</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
              <div class="text-xs font-semibold text-slate-500">Active AI Users</div>
              <div class="text-2xl font-bold text-slate-900 mt-1 tabular-nums">34</div>
              <div class="text-xs text-slate-500 mt-1">Teachers generating today</div>
            </div>
          </div>

          <!-- Provider, Credentials & Quota Configuration -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="text-[16px] leading-[24px] font-semibold text-[#0F172A]">Provider &amp; Model Configuration</h3>
                  <p class="text-xs text-slate-500">Configure Gemini model, credentials (masked), timeouts, and retries.</p>
                </div>
                <span
                  class="px-2.5 py-1 rounded-full text-xs font-semibold"
                  :class="aiConnectionStatus === 'Connected' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'"
                >
                  {{ aiConnectionStatus }}
                </span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Provider</label>
                  <input type="text" value="Google Gemini" disabled class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-slate-50 text-slate-600" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Model / Version</label>
                  <select v-model="aiConfig.model" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white">
                    <option value="gemini-2.5-flash">gemini-2.5-flash</option>
                    <option value="gemini-2.5-pro">gemini-2.5-pro</option>
                    <option value="gemini-2.0-flash">gemini-2.0-flash</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Timeout (ms)</label>
                  <input v-model.number="aiConfig.timeoutMs" type="number" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Max Retries</label>
                  <input v-model.number="aiConfig.retries" type="number" min="0" max="5" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
                </div>
              </div>

              <div class="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-slate-700">Backend Credential Status</span>
                  <span class="font-mono text-slate-600">{{ aiConfig.maskedKey }}</span>
                </div>
                <div class="flex gap-2">
                  <input
                    v-model="newGeminiKeyInput"
                    type="password"
                    placeholder="Enter new API key to rotate..."
                    class="flex-1 h-[36px] px-3 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                  <button @click="rotateGeminiKey" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800">
                    Rotate Key
                  </button>
                </div>
              </div>

              <div class="flex items-center justify-between pt-1">
                <span class="text-xs text-slate-500">{{ aiTestMessage }}</span>
                <button @click="testGeminiConnection" class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700">
                  Test Connection
                </button>
              </div>
            </div>

            <!-- Quota & Generation Rules -->
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold text-[#0F172A]">Quota &amp; Generation Rules</h3>
                <p class="text-xs text-slate-500">Initial quota: 3 generation requests per teacher per course per calendar day (resets at midnight).</p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Daily Quota (per teacher/course)</label>
                  <input v-model.number="aiConfig.dailyQuota" type="number" min="1" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Reset Timezone</label>
                  <select v-model="aiConfig.timezone" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white">
                    <option value="Asia/Karachi (PKT)">Asia/Karachi (PKT)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Default Difficulty</label>
                  <select v-model="aiConfig.defaultDifficulty" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white">
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Max Questions / Request</label>
                  <input v-model.number="aiConfig.maxQuestions" type="number" min="1" max="50" class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
                </div>
              </div>
              <div class="space-y-1.5">
                <div class="text-xs font-semibold text-slate-700">Allowed Question Types</div>
                <div class="flex flex-wrap gap-3 text-xs text-slate-700">
                  <label v-for="qt in ['MCQ', 'True/False', 'Short Answer', 'Coding']" :key="qt" class="flex items-center gap-1.5">
                    <input type="checkbox" :value="qt" v-model="aiConfig.questionTypes" class="rounded border-slate-300 text-indigo-600" />
                    <span>{{ qt }}</span>
                  </label>
                </div>
              </div>
              <div class="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200">
                Safeguards active: Rate-limit backoff, unavailable model fallback, timeout abort, and strict JSON schema validation.
              </div>
            </div>
          </div>

          <!-- Usage by University & Teacher -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
            <h3 class="text-[16px] leading-[24px] font-semibold text-[#0F172A]">Quota Usage by University &amp; Teacher</h3>
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-4">University</th>
                    <th class="py-2.5 px-4">Teacher</th>
                    <th class="py-2.5 px-4">Course</th>
                    <th class="py-2.5 px-4">Used Today</th>
                    <th class="py-2.5 px-4">Remaining Quota</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  <tr v-for="row in aiQuotaUsage" :key="row.id" class="hover:bg-slate-50/80">
                    <td class="py-2.5 px-4 font-medium text-slate-800">{{ row.university }}</td>
                    <td class="py-2.5 px-4 text-slate-700">{{ row.teacher }}</td>
                    <td class="py-2.5 px-4 font-mono text-xs text-slate-600">{{ row.course }}</td>
                    <td class="py-2.5 px-4 font-mono text-xs">{{ row.used }} / {{ aiConfig.dailyQuota }}</td>
                    <td class="py-2.5 px-4">
                      <span
                        class="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        :class="Math.max(0, aiConfig.dailyQuota - row.used) === 0 ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'"
                      >
                        {{ Math.max(0, aiConfig.dailyQuota - row.used) }} left
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- AI Request Logs -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
            <h3 class="text-[16px] leading-[24px] font-semibold text-[#0F172A]">AI Generation Request Logs</h3>
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-4">Request ID</th>
                    <th class="py-2.5 px-4">University / Teacher</th>
                    <th class="py-2.5 px-4">Course</th>
                    <th class="py-2.5 px-4">Model</th>
                    <th class="py-2.5 px-4">Time</th>
                    <th class="py-2.5 px-4">Duration</th>
                    <th class="py-2.5 px-4">Status</th>
                    <th class="py-2.5 px-4">Safe Error Details</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  <tr v-for="log in aiRequestLogs" :key="log.id" class="hover:bg-slate-50/80">
                    <td class="py-2.5 px-4 font-mono text-xs text-slate-600">{{ log.id }}</td>
                    <td class="py-2.5 px-4">
                      <div class="font-medium text-slate-800">{{ log.teacher }}</div>
                      <div class="text-xs text-slate-500">{{ log.university }}</div>
                    </td>
                    <td class="py-2.5 px-4 font-mono text-xs text-slate-600">{{ log.course }}</td>
                    <td class="py-2.5 px-4 font-mono text-xs text-indigo-700">{{ log.model }}</td>
                    <td class="py-2.5 px-4 font-mono text-xs text-slate-500">{{ log.time }}</td>
                    <td class="py-2.5 px-4 font-mono text-xs text-slate-600">{{ log.duration }}</td>
                    <td class="py-2.5 px-4">
                      <span
                        class="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        :class="log.status === 'Success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'"
                      >
                        {{ log.status }}
                      </span>
                    </td>
                    <td class="py-2.5 px-4 text-xs text-slate-500">{{ log.error || '—' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB: UNIVERSITY APPLICATIONS -->
        <div v-if="activeTab === 'applications'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold text-[#0F172A]">University Onboarding Applications</h3>
                <p class="text-xs text-slate-500">Review, verify evidence, approve with subscription plan &amp; first University Admin invite, or reject with reason.</p>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 self-start">
                {{ filteredApplications.length }} applications
              </span>
            </div>

            <!-- Search & Filters -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                v-model="appFilters.search"
                type="text"
                placeholder="Search university name or Application ID..."
                class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm"
              />
              <select v-model="appFilters.status" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white">
                <option value="">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Needs More Information">Needs More Information</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
              <input v-model="appFilters.date" type="date" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white" />
            </div>

            <!-- Applications Table -->
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-4">University</th>
                    <th class="py-3 px-4">App ID</th>
                    <th class="py-3 px-4">Official Email / Website</th>
                    <th class="py-3 px-4">Location</th>
                    <th class="py-3 px-4">Contact Person</th>
                    <th class="py-3 px-4">Submitted</th>
                    <th class="py-3 px-4">Status</th>
                    <th class="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  <tr v-for="app in filteredApplications" :key="app.id" class="hover:bg-slate-50/80">
                    <td class="py-3 px-4 font-semibold text-slate-900">{{ app.university }}</td>
                    <td class="py-3 px-4 font-mono text-xs text-slate-600">{{ app.id }}</td>
                    <td class="py-3 px-4">
                      <div class="text-xs text-slate-800">{{ app.email }}</div>
                      <div class="text-xs text-indigo-600">{{ app.website }}</div>
                    </td>
                    <td class="py-3 px-4 text-xs text-slate-600">{{ app.location }}</td>
                    <td class="py-3 px-4 text-xs text-slate-700">{{ app.contactPerson }}</td>
                    <td class="py-3 px-4 font-mono text-xs text-slate-600">{{ app.submittedAt }}</td>
                    <td class="py-3 px-4">
                      <span
                        class="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        :class="{
                          'bg-amber-50 text-amber-700': app.status === 'Pending' || app.status === 'Needs More Information',
                          'bg-indigo-50 text-indigo-700': app.status === 'Under Review',
                          'bg-emerald-50 text-emerald-700': app.status === 'Approved',
                          'bg-red-50 text-red-700': app.status === 'Rejected'
                        }"
                      >
                        {{ app.status }}
                      </span>
                    </td>
                    <td class="py-3 px-4 text-right">
                      <button @click="openApplicationDetail(app)" class="px-3 py-1 rounded-md text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700">
                        Review
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Application Review Modal -->
        <div v-if="selectedApplication" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-lg font-bold text-slate-900">{{ selectedApplication.university }}</h3>
                <p class="text-xs text-slate-500 font-mono">{{ selectedApplication.id }} · Domain: {{ selectedApplication.domain }}</p>
              </div>
              <button @click="selectedApplication = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>

            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div><span class="text-slate-400 block">Contact Person</span><span class="font-semibold text-slate-800">{{ selectedApplication.contactPerson }}</span></div>
              <div><span class="text-slate-400 block">Official Email</span><span class="font-semibold text-slate-800">{{ selectedApplication.email }}</span></div>
              <div><span class="text-slate-400 block">Website</span><span class="font-semibold text-indigo-600">{{ selectedApplication.website }}</span></div>
              <div><span class="text-slate-400 block">Location</span><span class="font-semibold text-slate-800">{{ selectedApplication.location }}</span></div>
            </div>

            <div>
              <div class="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Evidence Documents</div>
              <div class="flex flex-wrap gap-2">
                <span v-for="doc in selectedApplication.evidence" :key="doc" class="px-2.5 py-1 rounded-md text-xs bg-slate-100 text-slate-700 font-medium">📄 {{ doc }}</span>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Internal Review Notes / Decision Reason</label>
              <textarea v-model="selectedApplication.notes" rows="2" class="w-full p-2.5 rounded-lg border border-slate-200 text-xs"></textarea>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-indigo-50/50 p-3.5 rounded-lg border border-indigo-200/60">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Subscription Plan</label>
                <select v-model="approvalForm.duration" class="w-full h-[36px] px-2.5 rounded-lg border border-slate-200 text-xs bg-white">
                  <option value="6-Month Plan">6-Month Plan</option>
                  <option value="1-Year Plan">1-Year Plan</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Start Date</label>
                <input v-model="approvalForm.startDate" type="date" class="w-full h-[36px] px-2.5 rounded-lg border border-slate-200 text-xs bg-white" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">First University Admin Email</label>
                <input v-model="approvalForm.adminEmail" type="email" class="w-full h-[36px] px-2.5 rounded-lg border border-slate-200 text-xs bg-white" />
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
              <div class="flex gap-2">
                <button @click="updateApplicationStatus('Under Review')" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100">Mark Under Review</button>
                <button @click="updateApplicationStatus('Needs More Information')" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 hover:bg-amber-100">Request Evidence</button>
              </div>
              <div class="flex gap-2">
                <button @click="updateApplicationStatus('Rejected')" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100">Reject</button>
                <button @click="updateApplicationStatus('Approved')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700">Approve &amp; Invite Admin</button>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: UNIVERSITIES -->
        <div v-if="activeTab === 'universities'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 class="text-[16px] leading-[24px] font-semibold text-[#0F172A]">Registered Universities</h3>
                <p class="text-xs text-slate-500">Institution profiles, academic counts, subscription status, and governance actions.</p>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 self-start">
                {{ filteredUniversities.length }} universities
              </span>
            </div>

            <!-- Search & Filters -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input v-model="uniFilters.search" type="text" placeholder="Search name or code..." class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm" />
              <select v-model="uniFilters.status" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white">
                <option value="">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
              </select>
              <select v-model="uniFilters.subscription" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white">
                <option value="">All Plans</option>
                <option value="1-Year Plan">1-Year Plan</option>
                <option value="6-Month Plan">6-Month Plan</option>
              </select>
              <input v-model="uniFilters.expiry" type="date" title="Filter by expiry on or before" class="h-[38px] px-3 rounded-lg border border-slate-200 text-sm bg-white" />
            </div>

            <!-- Universities Cards -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div v-for="uni in filteredUniversities" :key="uni.code" class="border border-slate-200 rounded-xl p-4 space-y-3 hover:border-indigo-200 transition-colors">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {{ uni.code }}
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-slate-900">{{ uni.name }}</h4>
                      <div class="text-xs text-slate-500">{{ uni.email }} · {{ uni.website }}</div>
                      <div class="text-xs text-slate-400">{{ uni.location }} · Registered {{ uni.registeredAt }}</div>
                    </div>
                  </div>
                  <span
                    class="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                    :class="uni.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'"
                  >
                    {{ uni.status }}
                  </span>
                </div>

                <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center bg-slate-50 p-2.5 rounded-lg border border-slate-200/70 text-xs">
                  <div><span class="block font-bold text-slate-900">{{ uni.counts.departments }}</span><span class="text-[11px] text-slate-500">Depts</span></div>
                  <div><span class="block font-bold text-slate-900">{{ uni.counts.programs }}</span><span class="text-[11px] text-slate-500">Programs</span></div>
                  <div><span class="block font-bold text-slate-900">{{ uni.counts.courses }}</span><span class="text-[11px] text-slate-500">Courses</span></div>
                  <div><span class="block font-bold text-slate-900">{{ uni.counts.admins }}</span><span class="text-[11px] text-slate-500">Admins</span></div>
                  <div><span class="block font-bold text-slate-900">{{ uni.counts.teachers }}</span><span class="text-[11px] text-slate-500">Teachers</span></div>
                  <div><span class="block font-bold text-slate-900">{{ uni.counts.students }}</span><span class="text-[11px] text-slate-500">Students</span></div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                  <div class="text-slate-600">
                    Plan: <span class="font-semibold text-slate-900">{{ uni.subscription }}</span> · Expires <span class="font-mono">{{ uni.expiry }}</span>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <button @click="selectedUniversity = uni" class="px-2.5 py-1 rounded-md font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700">View</button>
                    <button @click="activeTab = 'subscriptions'" class="px-2.5 py-1 rounded-md font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700">Subscription</button>
                    <button
                      v-if="uni.status === 'Active'"
                      @click="openSuspendUniversity(uni)"
                      class="px-2.5 py-1 rounded-md font-semibold bg-red-50 hover:bg-red-100 text-red-700"
                    >
                      Suspend
                    </button>
                    <button
                      v-else
                      @click="reactivateUniversity(uni)"
                      class="px-2.5 py-1 rounded-md font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                    >
                      Reactivate
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- University Details Modal -->
        <div v-if="selectedUniversity" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-lg font-bold text-slate-900">{{ selectedUniversity.name }} ({{ selectedUniversity.code }})</h3>
                <p class="text-xs text-slate-500">{{ selectedUniversity.location }} · {{ selectedUniversity.email }}</p>
              </div>
              <button @click="selectedUniversity = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div><span class="text-slate-400 block">Subscription</span><span class="font-semibold text-slate-800">{{ selectedUniversity.subscription }} ({{ selectedUniversity.expiry }})</span></div>
              <div><span class="text-slate-400 block">AI Usage Today</span><span class="font-semibold text-indigo-700">{{ selectedUniversity.aiUsageToday }} generations</span></div>
              <div><span class="text-slate-400 block">Assessments Created</span><span class="font-semibold text-slate-800">{{ selectedUniversity.assessmentsCount }}</span></div>
              <div><span class="text-slate-400 block">Status</span><span class="font-semibold text-slate-800">{{ selectedUniversity.status }}</span></div>
            </div>
            <div class="space-y-1">
              <div class="text-xs font-semibold text-slate-700 uppercase tracking-wider">Timeline &amp; Audit</div>
              <ul class="text-xs text-slate-600 space-y-1 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <li v-for="(item, idx) in selectedUniversity.timeline" :key="idx">• {{ item }}</li>
              </ul>
            </div>
            <div class="flex justify-end gap-2">
              <button @click="activeTab = 'users'; selectedUniversity = null" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700">View Users</button>
              <button @click="selectedUniversity = null" class="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white">Close</button>
            </div>
          </div>
        </div>

        <!-- Suspend University Modal (Requires Reason) -->
        <div v-if="suspendingUniversity" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 class="text-base font-bold text-slate-900">Suspend {{ suspendingUniversity.name }}</h3>
            <p class="text-xs text-slate-500">Suspension preserves all academic records and creates an audit entry. A reason is required.</p>
            <textarea v-model="suspendReason" rows="3" placeholder="Enter suspension reason..." class="w-full p-2.5 rounded-lg border border-slate-200 text-xs"></textarea>
            <div class="flex justify-end gap-2">
              <button @click="suspendingUniversity = null" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">Cancel</button>
              <button @click="confirmSuspendUniversity" :disabled="!suspendReason.trim()" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-red-600 text-white disabled:opacity-50">Confirm Suspend</button>
            </div>
          </div>
        </div>

        <!-- TAB: SUBSCRIPTIONS & PLANS -->
        <div v-if="activeTab === 'subscriptions'" class="space-y-6">
          <!-- Overview Cards -->
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Active</div><div class="text-2xl font-bold text-emerald-600 mt-1">15</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Expired</div><div class="text-2xl font-bold text-red-600 mt-1">2</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Expiring Soon</div><div class="text-2xl font-bold text-amber-600 mt-1">2</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">6-Month Plans</div><div class="text-2xl font-bold text-slate-900 mt-1">6</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">1-Year Plans</div><div class="text-2xl font-bold text-indigo-600 mt-1">9</div></div>
          </div>

          <!-- Expiry Alerts & Manual Plan Assignment -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 class="text-[16px] font-semibold text-[#0F172A]">Expiry Alerts (30 &amp; 7 Days) &amp; Reminders</h3>
              <p class="text-xs text-slate-500">Manual subscription management only (no payment gateway in initial FYP).</p>
              <div class="space-y-2 text-xs">
                <div class="p-3 rounded-lg bg-red-50 border border-red-200/70 flex justify-between items-center">
                  <span><strong>FAST-NUCES</strong> — Expires in 7 days (2026-12-20)</span>
                  <button @click="sendRenewalReminder('FAST-NUCES')" class="px-2.5 py-1 rounded bg-red-600 text-white font-semibold">Send Reminder</button>
                </div>
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200/70 flex justify-between items-center">
                  <span><strong>UET Lahore</strong> — Expires in 28 days (2027-01-10)</span>
                  <button @click="sendRenewalReminder('UET Lahore')" class="px-2.5 py-1 rounded bg-amber-600 text-white font-semibold">Send Reminder</button>
                </div>
              </div>
              <div v-if="reminderMessage" class="text-xs text-emerald-700 font-semibold">{{ reminderMessage }}</div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 class="text-[16px] font-semibold text-[#0F172A]">Assign / Update University Plan</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select v-model="planAssign.university" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                  <option v-for="u in universitiesList" :key="u.code" :value="u.name">{{ u.name }}</option>
                </select>
                <select v-model="planAssign.plan" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                  <option value="6-Month Plan">6-Month Plan (Optional Pricing: Reserved)</option>
                  <option value="1-Year Plan">1-Year Plan (Optional Pricing: Reserved)</option>
                </select>
                <input v-model="planAssign.startDate" type="date" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs" />
                <input v-model="planAssign.endDate" type="date" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs" />
              </div>
              <input v-model="planAssign.notes" type="text" placeholder="Internal notes..." class="w-full h-[38px] px-3 rounded-lg border border-slate-200 text-xs" />
              <div class="flex justify-end">
                <button @click="assignSubscriptionPlan" class="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700">Activate / Assign Plan</button>
              </div>
            </div>
          </div>

          <!-- Subscription History -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 class="text-[16px] font-semibold text-[#0F172A]">Subscription History &amp; Audit</h3>
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-4">University</th>
                    <th class="py-2.5 px-4">Previous → New Plan</th>
                    <th class="py-2.5 px-4">Dates</th>
                    <th class="py-2.5 px-4">Action</th>
                    <th class="py-2.5 px-4">Actor</th>
                    <th class="py-2.5 px-4">Timestamp</th>
                    <th class="py-2.5 px-4">Notes</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-xs">
                  <tr v-for="(h, i) in subscriptionHistory" :key="i" class="hover:bg-slate-50/80">
                    <td class="py-2.5 px-4 font-semibold text-slate-900">{{ h.university }}</td>
                    <td class="py-2.5 px-4">{{ h.previousPlan }} → <span class="font-semibold text-indigo-700">{{ h.newPlan }}</span></td>
                    <td class="py-2.5 px-4 font-mono text-slate-600">{{ h.dates }}</td>
                    <td class="py-2.5 px-4 font-semibold text-slate-800">{{ h.action }}</td>
                    <td class="py-2.5 px-4 text-slate-600">{{ h.actor }}</td>
                    <td class="py-2.5 px-4 font-mono text-slate-500">{{ h.timestamp }}</td>
                    <td class="py-2.5 px-4 text-slate-600">{{ h.notes }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB: USAGE & ANALYTICS -->
        <div v-if="activeTab === 'analytics'" class="space-y-6">
          <!-- Filters & Export -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 class="text-[16px] font-semibold text-[#0F172A]">Platform Usage &amp; Analytics</h3>
                <p class="text-xs text-slate-500">Filter by date range, university, role, department, and feature; export reports.</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button @click="exportAnalyticsCsv" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700">Export CSV</button>
                <button @click="exportStatusMessage = 'Excel export queued'" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100">Export Excel</button>
                <button @click="exportStatusMessage = 'PDF report prepared'" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200">Export PDF</button>
              </div>
            </div>
            <div v-if="exportStatusMessage" class="text-xs font-semibold text-emerald-700">{{ exportStatusMessage }}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input v-model="analyticsFilters.dateFrom" type="date" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs" />
              <select v-model="analyticsFilters.university" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Universities</option>
                <option v-for="u in universitiesList" :key="u.code" :value="u.name">{{ u.name }}</option>
              </select>
              <select v-model="analyticsFilters.role" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Roles</option>
                <option value="Teacher">Teacher</option>
                <option value="Student">Student</option>
                <option value="Admin">Admin</option>
              </select>
              <select v-model="analyticsFilters.department" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Software Engineering">Software Engineering</option>
              </select>
              <select v-model="analyticsFilters.feature" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Features</option>
                <option value="AI Generator">AI Generator</option>
                <option value="Materials">Materials</option>
                <option value="Question Bank">Question Bank</option>
                <option value="Assessments">Assessments</option>
                <option value="Exports">Exports</option>
                <option value="Integrations">Integrations</option>
              </select>
            </div>
          </div>

          <!-- Platform Metrics Cards -->
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Active Institutions</div><div class="text-2xl font-bold text-slate-900 mt-1">15</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Monthly Active Users</div><div class="text-2xl font-bold text-indigo-600 mt-1">3,890</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Assessments</div><div class="text-2xl font-bold text-slate-900 mt-1">1,245</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Attempts</div><div class="text-2xl font-bold text-emerald-600 mt-1">18,420</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">Materials</div><div class="text-2xl font-bold text-slate-900 mt-1">960</div></div>
            <div class="bg-white border border-slate-200 rounded-xl p-4"><div class="text-xs text-slate-500">AI Generations</div><div class="text-2xl font-bold text-indigo-600 mt-1">3,420</div></div>
          </div>

          <!-- Growth & Feature Usage Charts -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 class="text-[16px] font-semibold text-[#0F172A]">Feature Usage Breakdown</h3>
              <BarChart :items="featureUsageItems" primaryColor="#4F46E5" secondaryColor="#818CF8" valueSuffix=" uses" />
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 class="text-[16px] font-semibold text-[#0F172A]">Platform Growth Over Time</h3>
              <LineAreaChart :items="growthTrendItems" lineColor="#10B981" valueSuffix=" MAU" :max="4500" />
            </div>
          </div>

          <!-- University Comparison Table -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 class="text-[16px] font-semibold text-[#0F172A]">University Comparison</h3>
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-4">University</th>
                    <th class="py-2.5 px-4">Teachers</th>
                    <th class="py-2.5 px-4">Students</th>
                    <th class="py-2.5 px-4">Courses</th>
                    <th class="py-2.5 px-4">Assessments</th>
                    <th class="py-2.5 px-4">AI Requests</th>
                    <th class="py-2.5 px-4">Active Users</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-xs">
                  <tr v-for="u in universitiesList" :key="u.code" class="hover:bg-slate-50/80">
                    <td class="py-2.5 px-4 font-semibold text-slate-900">{{ u.name }}</td>
                    <td class="py-2.5 px-4 font-mono">{{ u.counts.teachers }}</td>
                    <td class="py-2.5 px-4 font-mono">{{ u.counts.students }}</td>
                    <td class="py-2.5 px-4 font-mono">{{ u.counts.courses }}</td>
                    <td class="py-2.5 px-4 font-mono">{{ u.assessmentsCount }}</td>
                    <td class="py-2.5 px-4 font-mono text-indigo-700">{{ u.aiUsageToday }}</td>
                    <td class="py-2.5 px-4 font-mono text-emerald-700">{{ u.counts.teachers + u.counts.students }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB: INTEGRATIONS & APIS -->
        <div v-if="activeTab === 'integrations'" class="space-y-6">
          <!-- Provider Status Summary -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 class="text-[16px] font-semibold text-[#0F172A]">Connected Providers &amp; Health</h3>
                <p class="text-xs text-slate-500">Maps and payment gateways are excluded unless a product requirement is approved.</p>
              </div>
              <span v-if="integrationFeedback" class="text-xs font-semibold text-emerald-700">{{ integrationFeedback }}</span>
            </div>
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-4">Provider</th>
                    <th class="py-2.5 px-4">Status</th>
                    <th class="py-2.5 px-4">Last Success</th>
                    <th class="py-2.5 px-4">Last Error</th>
                    <th class="py-2.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-xs">
                  <tr v-for="p in integrationProviders" :key="p.id" class="hover:bg-slate-50/80">
                    <td class="py-2.5 px-4 font-semibold text-slate-900">{{ p.name }}</td>
                    <td class="py-2.5 px-4">
                      <span class="px-2.5 py-0.5 rounded-full font-semibold" :class="p.status === 'Connected' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'">{{ p.status }}</span>
                    </td>
                    <td class="py-2.5 px-4 font-mono text-slate-600">{{ p.lastSuccess }}</td>
                    <td class="py-2.5 px-4 text-slate-500">{{ p.lastError || 'None' }}</td>
                    <td class="py-2.5 px-4 text-right">
                      <button @click="testIntegrationProvider(p)" class="px-2.5 py-1 rounded-md font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700">Test</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Email Provider & Google Forms / Moodle -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 class="text-[16px] font-semibold text-[#0F172A]">Email Provider (SMTP)</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Sender Address</label>
                  <input v-model="emailIntegration.sender" type="email" class="w-full h-[36px] px-3 rounded-lg border border-slate-200" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Protected Credentials</label>
                  <input :value="emailIntegration.maskedCreds" disabled type="text" class="w-full h-[36px] px-3 rounded-lg border border-slate-200 bg-slate-50 font-mono" />
                </div>
              </div>
              <div class="flex justify-between items-center pt-1">
                <button @click="integrationFeedback = 'Test email sent to ' + emailIntegration.sender" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700">Send Test Email</button>
                <button @click="retryFailedEmail" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 hover:bg-amber-100">Retry Failed Delivery</button>
              </div>
              <div class="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-1">
                <div v-for="(log, idx) in emailIntegration.logs" :key="idx">• {{ log }}</div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div>
                <h3 class="text-[16px] font-semibold text-[#0F172A]">Google Forms &amp; Moodle LMS</h3>
                <p class="text-xs text-slate-500">Enabled after core assessment workflow is stable.</p>
              </div>
              <div class="p-3 rounded-lg border border-slate-200 space-y-2 text-xs">
                <div class="flex justify-between items-center">
                  <span class="font-semibold text-slate-800">Google Forms OAuth</span>
                  <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-semibold">Pending Auth</span>
                </div>
                <div class="text-slate-500">Export history: 0 exports (ready post-core)</div>
              </div>
              <div class="p-3 rounded-lg border border-slate-200 space-y-2 text-xs">
                <div class="flex justify-between items-center">
                  <span class="font-semibold text-slate-800">Moodle LMS</span>
                  <span class="font-mono text-slate-500">Token: mdl_••••••8a1c</span>
                </div>
                <input v-model="moodleUrl" type="url" placeholder="https://lms.ptut.edu.pk" class="w-full h-[34px] px-2.5 rounded-lg border border-slate-200 text-xs" />
              </div>
            </div>
          </div>
        </div>

        <!-- TAB: SUPPORT & ISSUES -->
        <div v-if="activeTab === 'support'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 class="text-[16px] font-semibold text-[#0F172A]">Support &amp; Issues</h3>
                <p class="text-xs text-slate-500">Filter by status, priority, university, category, and assignee; manage ticket lifecycle.</p>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 self-start">
                {{ filteredSupportTickets.length }} tickets
              </span>
            </div>

            <!-- Filters -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <select v-model="supportFilters.status" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>
              <select v-model="supportFilters.priority" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
              <select v-model="supportFilters.university" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Universities</option>
                <option v-for="u in universitiesList" :key="u.code" :value="u.code">{{ u.code }}</option>
              </select>
              <select v-model="supportFilters.category" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Categories</option>
                <option v-for="cat in supportCategories" :key="cat" :value="cat" class="capitalize">{{ cat }}</option>
              </select>
              <select v-model="supportFilters.assignee" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Assignees</option>
                <option v-for="a in authorizedAdmins" :key="a.id" :value="a.name">{{ a.name }}</option>
              </select>
            </div>

            <!-- Ticket List -->
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-4">ID</th>
                    <th class="py-2.5 px-4">University / Submitter</th>
                    <th class="py-2.5 px-4">Subject</th>
                    <th class="py-2.5 px-4">Category</th>
                    <th class="py-2.5 px-4">Priority</th>
                    <th class="py-2.5 px-4">Date</th>
                    <th class="py-2.5 px-4">Status</th>
                    <th class="py-2.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-xs">
                  <tr v-for="t in filteredSupportTickets" :key="t.id" class="hover:bg-slate-50/80">
                    <td class="py-2.5 px-4 font-mono text-slate-600">{{ t.id }}</td>
                    <td class="py-2.5 px-4">
                      <div class="font-semibold text-slate-900">{{ t.submitter }}</div>
                      <div class="text-slate-500">{{ t.university }}</div>
                    </td>
                    <td class="py-2.5 px-4 font-medium text-slate-800">{{ t.subject }}</td>
                    <td class="py-2.5 px-4 capitalize text-slate-600">{{ t.category }}</td>
                    <td class="py-2.5 px-4">
                      <span
                        class="px-2 py-0.5 rounded-full font-semibold"
                        :class="{
                          'bg-red-50 text-red-700': t.priority === 'Critical' || t.priority === 'High',
                          'bg-amber-50 text-amber-700': t.priority === 'Medium',
                          'bg-slate-100 text-slate-700': t.priority === 'Low'
                        }"
                      >{{ t.priority }}</span>
                    </td>
                    <td class="py-2.5 px-4 font-mono text-slate-500">{{ t.date }}</td>
                    <td class="py-2.5 px-4">
                      <span
                        class="px-2 py-0.5 rounded-full font-semibold"
                        :class="{
                          'bg-amber-50 text-amber-700': t.status === 'Open',
                          'bg-indigo-50 text-indigo-700': t.status === 'In Progress',
                          'bg-emerald-50 text-emerald-700': t.status === 'Resolved',
                          'bg-slate-100 text-slate-600': t.status === 'Closed'
                        }"
                      >{{ t.status }}</span>
                    </td>
                    <td class="py-2.5 px-4 text-right">
                      <button @click="selectedTicket = t" class="px-2.5 py-1 rounded-md font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700">Open</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Ticket Details Modal -->
        <div v-if="selectedTicket" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-lg font-bold text-slate-900">{{ selectedTicket.subject }}</h3>
                <p class="text-xs text-slate-500 font-mono">{{ selectedTicket.id }} · {{ selectedTicket.university }} · {{ selectedTicket.submitter }}</p>
              </div>
              <button @click="selectedTicket = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>

            <p class="text-xs text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200">{{ selectedTicket.description }}</p>

            <div v-if="selectedTicket.attachments.length" class="flex flex-wrap gap-2 text-xs">
              <span v-for="att in selectedTicket.attachments" :key="att" class="px-2.5 py-1 rounded bg-slate-100 text-slate-700">📎 {{ att }}</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block font-semibold text-slate-700 mb-1">Assigned Support Admin</label>
                <select v-model="selectedTicket.assignee" class="w-full h-[36px] px-2.5 rounded-lg border border-slate-200 bg-white">
                  <option value="">Unassigned</option>
                  <option v-for="a in authorizedAdmins" :key="a.id" :value="a.name">{{ a.name }}</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold text-slate-700 mb-1">Priority</label>
                <select v-model="selectedTicket.priority" class="w-full h-[36px] px-2.5 rounded-lg border border-slate-200 bg-white">
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>

            <div class="space-y-1.5">
              <div class="text-xs font-semibold text-slate-700 uppercase tracking-wider">Conversation</div>
              <div class="space-y-1.5 max-h-36 overflow-y-auto bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                <div v-for="(msg, i) in selectedTicket.conversation" :key="i">
                  <strong class="text-slate-900">{{ msg.author }}:</strong> <span class="text-slate-600">{{ msg.text }}</span>
                </div>
              </div>
              <div class="flex gap-2">
                <input v-model="ticketReplyText" type="text" placeholder="Write a reply..." class="flex-1 h-[36px] px-3 rounded-lg border border-slate-200 text-xs" />
                <button @click="sendTicketReply" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700">Reply</button>
              </div>
            </div>

            <div class="flex flex-wrap justify-between gap-2 pt-2 border-t border-slate-200">
              <div class="flex flex-wrap gap-2">
                <button @click="selectedTicket.status = 'In Progress'" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700">Mark In Progress</button>
                <button @click="selectedTicket.status = 'Resolved'" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700">Resolve</button>
                <button @click="selectedTicket.status = 'Closed'" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">Close</button>
                <button v-if="selectedTicket.status === 'Closed' || selectedTicket.status === 'Resolved'" @click="selectedTicket.status = 'Open'" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700">Reopen</button>
              </div>
              <button @click="selectedTicket = null" class="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white">Done</button>
            </div>
          </div>
        </div>

        <!-- TAB: AUDIT LOGS -->
        <div v-if="activeTab === 'audit'" class="space-y-6">
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 class="text-[16px] font-semibold text-[#0F172A]">Platform Audit Logs (Append-Only)</h3>
                <p class="text-xs text-slate-500">Immutable record of approvals, rejections, suspensions, activations, permission, credential, and settings changes.</p>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 self-start">
                {{ filteredAuditLogs.length }} entries
              </span>
            </div>

            <!-- Search & Filters -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input v-model="auditFilters.actor" type="text" placeholder="Search actor..." class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs" />
              <input v-model="auditFilters.action" type="text" placeholder="Filter action..." class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs" />
              <select v-model="auditFilters.university" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Universities</option>
                <option value="Global">Global</option>
                <option v-for="u in universitiesList" :key="u.code" :value="u.code">{{ u.code }}</option>
              </select>
              <input v-model="auditFilters.date" type="date" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white" />
              <select v-model="auditFilters.outcome" class="h-[38px] px-3 rounded-lg border border-slate-200 text-xs bg-white">
                <option value="">All Outcomes</option>
                <option value="Success">Success</option>
                <option value="Failed">Failed</option>
              </select>
            </div>

            <!-- Audit Table -->
            <div class="overflow-x-auto border border-slate-200 rounded-lg">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th class="py-2.5 px-4">Actor / Role</th>
                    <th class="py-2.5 px-4">Action</th>
                    <th class="py-2.5 px-4">Target</th>
                    <th class="py-2.5 px-4">University</th>
                    <th class="py-2.5 px-4">Timestamp</th>
                    <th class="py-2.5 px-4">Result</th>
                    <th class="py-2.5 px-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-xs">
                  <tr v-for="log in filteredAuditLogs" :key="log.id" class="hover:bg-slate-50/80">
                    <td class="py-2.5 px-4">
                      <div class="font-semibold text-slate-900">{{ log.actor }}</div>
                      <div class="text-slate-500">{{ log.role }}</div>
                    </td>
                    <td class="py-2.5 px-4 font-medium text-slate-800">{{ log.action }}</td>
                    <td class="py-2.5 px-4 font-mono text-slate-600">{{ log.target }}</td>
                    <td class="py-2.5 px-4 text-slate-700">{{ log.university }}</td>
                    <td class="py-2.5 px-4 font-mono text-slate-500">{{ log.timestamp }}</td>
                    <td class="py-2.5 px-4">
                      <span class="px-2 py-0.5 rounded-full font-semibold" :class="log.result === 'Success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'">{{ log.result }}</span>
                    </td>
                    <td class="py-2.5 px-4 text-right">
                      <button @click="selectedAuditLog = log" class="px-2.5 py-1 rounded-md font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700">Inspect</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Audit Log Details Modal -->
        <div v-if="selectedAuditLog" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-base font-bold text-slate-900">{{ selectedAuditLog.action }}</h3>
                <p class="text-xs text-slate-500 font-mono">{{ selectedAuditLog.id }} · {{ selectedAuditLog.timestamp }}</p>
              </div>
              <button @click="selectedAuditLog = null" class="text-slate-400 hover:text-slate-700 text-sm font-semibold">✕</button>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div><span class="text-slate-400 block">Before</span><span class="font-mono text-slate-800">{{ selectedAuditLog.before }}</span></div>
              <div><span class="text-slate-400 block">After</span><span class="font-mono text-indigo-700">{{ selectedAuditLog.after }}</span></div>
            </div>
            <div class="text-xs text-slate-700"><span class="font-semibold">Reason:</span> {{ selectedAuditLog.reason }}</div>
            <div class="flex justify-end">
              <button @click="selectedAuditLog = null" class="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white">Close</button>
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

export default {
  name: 'SADashboard',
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
      hourlyApiRequests: [
        { label: '08:00', value: 140, sub: 'Morning login' },
        { label: '11:00', value: 310, sub: 'Class quizzes' },
        { label: '14:00', value: 380, sub: 'Afternoon peak' },
        { label: '17:00', value: 240, sub: 'Evening tests' },
        { label: '20:00', value: 110, sub: 'Night reviews' }
      ],
      latencyPoints: [
        { label: '08:00', value: 35, sub: 'Normal' },
        { label: '11:00', value: 52, sub: 'Normal' },
        { label: '14:00', value: 68, sub: 'Peak' },
        { label: '17:00', value: 48, sub: 'Normal' },
        { label: '20:00', value: 32, sub: 'Optimal' }
      ],
      storageDistributionSegments: [
        { label: 'Quiz Data', value: 52, color: '#4F46E5' },
        { label: 'Audit Logs', value: 24, color: '#10B981' },
        { label: 'PDF Sources', value: 16, color: '#F59E0B' },
        { label: 'Free Space', value: 8, color: '#94A3B8' }
      ],
      subsystemMatrix: [
        { topic: 'Auth Gateway', scores: [99, 98, 99, 100] },
        { topic: 'Gemini Engine', scores: [98, 97, 99, 99] },
        { topic: 'Postgres Pool', scores: [100, 99, 100, 99] },
        { topic: 'Audit Ledger', scores: [100, 100, 99, 100] }
      ],
      userFilters: {
        search: '',
        university: '',
        role: '',
        department: '',
        status: '',
        date: ''
      },
      selectedUser: null,
      editingUser: null,
      platformUsers: [
        {
          id: 'USR-1042',
          name: 'Ayesha Khan',
          email: 'ayesha.khan@ptut.edu.pk',
          role: 'Teacher',
          university: 'PTUT',
          department: 'Computer Science',
          status: 'Active',
          registeredAt: '2026-01-14',
          lastLogin: '2026-12-13 07:40',
          courses: ['CS-301 Data Structures', 'CS-405 AI Systems'],
          activity: ['Generated quiz for CS-301', 'Updated rubric for Midterm']
        },
        {
          id: 'USR-1089',
          name: 'Bilal Ahmed',
          email: 'bilal.ahmed@ptut.edu.pk',
          role: 'Student',
          university: 'PTUT',
          department: 'Software Engineering',
          status: 'Active',
          registeredAt: '2026-02-03',
          lastLogin: '2026-12-12 21:15',
          courses: ['SE-202 Web Engineering', 'CS-301 Data Structures'],
          activity: ['Submitted Quiz #4 in SE-202', 'Viewed feedback report']
        },
        {
          id: 'USR-1104',
          name: 'Dr.Tariq Mahmood',
          email: 'tariq.mahmood@uet.edu.pk',
          role: 'Admin',
          university: 'UET Lahore',
          department: 'Administration',
          status: 'Active',
          registeredAt: '2026-01-05',
          lastLogin: '2026-12-13 06:55',
          courses: [],
          activity: ['Approved 3 faculty invites', 'Reviewed department quotas']
        },
        {
          id: 'USR-1156',
          name: 'Zainab Fatima',
          email: 'zainab.f@ptut.edu.pk',
          role: 'Student',
          university: 'PTUT',
          department: 'Computer Science',
          status: 'Suspended',
          registeredAt: '2026-03-19',
          lastLogin: '2026-11-28 14:10',
          courses: ['CS-101 Intro to Computing'],
          activity: ['Account suspended by admin review']
        }
      ],
      availableAdminPermissions: [
        'applications',
        'universities',
        'subscriptions',
        'users',
        'AI configuration',
        'integrations',
        'analytics',
        'audit',
        'settings'
      ],
      adminModal: null,
      selectedAdminActivity: null,
      authorizedAdmins: [
        {
          id: 'ADM-01',
          name: 'Sanaullah Qureshi',
          email: 'sanaullah@autoquiz.pro',
          role: 'Platform Admin',
          scope: 'Global Platform',
          permissions: ['applications', 'universities', 'subscriptions', 'users', 'AI configuration', 'audit'],
          status: 'Active',
          lastLogin: '2026-12-13 07:10',
          activity: ['Updated Gemini retry policy', 'Approved UET Lahore onboarding']
        },
        {
          id: 'ADM-02',
          name: 'Dr. Tariq Mahmood',
          email: 'tariq.mahmood@ptut.edu.pk',
          role: 'University Admin',
          scope: 'PTUT (Institution-scoped)',
          permissions: ['users', 'analytics', 'settings'],
          status: 'Active',
          lastLogin: '2026-12-12 19:45',
          activity: ['Invited 4 CS faculty members', 'Reviewed PTUT department quotas']
        }
      ],
      aiConnectionStatus: 'Connected',
      aiTestMessage: 'Last verified: 200 OK',
      newGeminiKeyInput: '',
      aiConfig: {
        model: 'gemini-2.5-flash',
        maskedKey: 'AIza••••••••••••••••9f2A',
        timeoutMs: 15000,
        retries: 2,
        dailyQuota: 3,
        timezone: 'Asia/Karachi (PKT)',
        defaultDifficulty: 'Medium',
        maxQuestions: 20,
        questionTypes: ['MCQ', 'True/False', 'Short Answer']
      },
      aiQuotaUsage: [
        { id: 'Q-1', university: 'PTUT', teacher: 'Ayesha Khan', course: 'CS-301', used: 2 },
        { id: 'Q-2', university: 'PTUT', teacher: 'Ayesha Khan', course: 'CS-405', used: 3 },
        { id: 'Q-3', university: 'UET Lahore', teacher: 'Kamran Ali', course: 'SE-204', used: 1 }
      ],
      aiRequestLogs: [
        { id: 'REQ-8821', university: 'PTUT', teacher: 'Ayesha Khan', course: 'CS-301', model: 'gemini-2.5-flash', time: '07:42:10', duration: '1,240ms', status: 'Success', error: '' },
        { id: 'REQ-8819', university: 'UET Lahore', teacher: 'Kamran Ali', course: 'SE-204', model: 'gemini-2.5-flash', time: '07:18:04', duration: '15,002ms', status: 'Timeout', error: 'Upstream request exceeded 15000ms timeout' },
        { id: 'REQ-8815', university: 'PTUT', teacher: 'Ayesha Khan', course: 'CS-405', model: 'gemini-2.5-pro', time: '06:55:31', duration: '1,890ms', status: 'Success', error: '' }
      ],
      appFilters: {
        search: '',
        status: '',
        date: ''
      },
      selectedApplication: null,
      approvalForm: {
        duration: '1-Year Plan',
        startDate: '2026-12-13',
        adminEmail: ''
      },
      universityApplications: [
        {
          id: 'APP-2094',
          university: 'NUST Islamabad',
          email: 'registrar@nust.edu.pk',
          website: 'https://nust.edu.pk',
          location: 'Islamabad, PK',
          contactPerson: 'Dr. Imran Qureshi',
          submittedAt: '2026-12-12',
          status: 'Pending',
          domain: 'nust.edu.pk',
          evidence: ['HEC_Charter_2026.pdf', 'Domain_Ownership_TXT.png'],
          notes: ''
        },
        {
          id: 'APP-2091',
          university: 'COMSATS Lahore',
          email: 'admin@cuilahore.edu.pk',
          website: 'https://lahore.comsats.edu.pk',
          location: 'Lahore, PK',
          contactPerson: 'Prof. Nadia Tariq',
          submittedAt: '2026-12-10',
          status: 'Under Review',
          domain: 'cuilahore.edu.pk',
          evidence: ['Authorization_Letter.pdf'],
          notes: 'Verifying official domain MX records.'
        }
      ],
      uniFilters: { search: '', status: '', subscription: '', expiry: '' },
      selectedUniversity: null,
      suspendingUniversity: null,
      suspendReason: '',
      universitiesList: [
        {
          code: 'PTUT',
          name: 'Punjab Tianjin University of Technology',
          email: 'info@ptut.edu.pk',
          website: 'https://ptut.edu.pk',
          location: 'Lahore, PK',
          registeredAt: '2026-01-02',
          subscription: '1-Year Plan',
          expiry: '2027-01-02',
          status: 'Active',
          counts: { departments: 6, programs: 12, courses: 48, admins: 2, teachers: 64, students: 1420 },
          aiUsageToday: 74,
          assessmentsCount: 412,
          timeline: ['2026-01-02: University onboarded on 1-Year Plan', '2026-12-13: 74 AI generations today']
        },
        {
          code: 'UET',
          name: 'UET Lahore',
          email: 'registrar@uet.edu.pk',
          website: 'https://uet.edu.pk',
          location: 'Lahore, PK',
          registeredAt: '2026-01-10',
          subscription: '1-Year Plan',
          expiry: '2027-01-10',
          status: 'Active',
          counts: { departments: 10, programs: 22, courses: 86, admins: 3, teachers: 112, students: 2150 },
          aiUsageToday: 38,
          assessmentsCount: 530,
          timeline: ['2026-01-10: University onboarded on 1-Year Plan']
        }
      ],
      reminderMessage: '',
      planAssign: {
        university: 'Punjab Tianjin University of Technology',
        plan: '1-Year Plan',
        startDate: '2026-12-13',
        endDate: '2027-12-13',
        notes: ''
      },
      subscriptionHistory: [
        {
          university: 'PTUT',
          previousPlan: 'None',
          newPlan: '1-Year Plan',
          dates: '2026-01-02 to 2027-01-02',
          action: 'Activated',
          actor: 'Superadmin',
          timestamp: '2026-01-02 09:00',
          notes: 'Initial institutional onboarding'
        }
      ],
      exportStatusMessage: '',
      analyticsFilters: {
        dateFrom: '',
        university: '',
        role: '',
        department: '',
        feature: ''
      },
      featureUsageItems: [
        { label: 'AI Gen', value: 3420, sub: 'Quizzes' },
        { label: 'Materials', value: 960, sub: 'Uploads' },
        { label: 'Q-Bank', value: 2150, sub: 'Items' },
        { label: 'Exams', value: 1245, sub: 'Published' },
        { label: 'Exports', value: 640, sub: 'CSV/PDF' },
        { label: 'Integrations', value: 290, sub: 'Webhooks' }
      ],
      growthTrendItems: [
        { label: 'Aug', value: 1800, sub: 'MAU' },
        { label: 'Sep', value: 2350, sub: 'MAU' },
        { label: 'Oct', value: 2900, sub: 'MAU' },
        { label: 'Nov', value: 3410, sub: 'MAU' },
        { label: 'Dec', value: 3890, sub: 'MAU' }
      ],
      integrationFeedback: '',
      moodleUrl: 'https://lms.ptut.edu.pk',
      integrationProviders: [
        { id: 'gemini', name: 'Google Gemini API', status: 'Connected', lastSuccess: '2026-12-13 08:15', lastError: '' },
        { id: 'email', name: 'Email Provider (SMTP)', status: 'Connected', lastSuccess: '2026-12-13 08:02', lastError: '1 bounced invite' },
        { id: 'gforms', name: 'Google Forms', status: 'Standby', lastSuccess: 'Not yet authorized', lastError: '' },
        { id: 'moodle', name: 'Moodle LMS', status: 'Standby', lastSuccess: 'Not yet connected', lastError: '' }
      ],
      emailIntegration: {
        sender: 'noreply@autoquiz.pro',
        maskedCreds: 'smtp_••••••••••••4c91',
        logs: [
          '08:02 Delivered invite to dr.tariq@ptut.edu.pk',
          '07:45 Bounced: invalid-addr@uet.edu.pk (Retry queued)'
        ]
      },
      supportCategories: ['account', 'subscription', 'AI', 'assessment', 'upload', 'integration', 'general'],
      supportFilters: { status: '', priority: '', university: '', category: '', assignee: '' },
      selectedTicket: null,
      ticketReplyText: '',
      supportTickets: [
        {
          id: 'TKT-401',
          university: 'PTUT',
          submitter: 'Ayesha Khan',
          subject: 'Gemini daily quota reached for CS-405',
          category: 'AI',
          priority: 'High',
          date: '2026-12-13',
          status: 'Open',
          assignee: 'Sanaullah Qureshi',
          description: 'Teacher hit the 3/day quota while regenerating midterm questions.',
          attachments: ['quota_screenshot.png'],
          conversation: [{ author: 'Ayesha Khan', text: 'Can we verify if midnight PKT reset is active?' }]
        },
        {
          id: 'TKT-398',
          university: 'UET',
          submitter: 'Kamran Ali',
          subject: 'Bulk PDF upload timeout',
          category: 'upload',
          priority: 'Medium',
          date: '2026-12-12',
          status: 'In Progress',
          assignee: 'Dr. Tariq Mahmood',
          description: 'Uploading 18MB lecture slides timed out on slow connection.',
          attachments: [],
          conversation: [{ author: 'Kamran Ali', text: 'Happens on Chrome 131.' }]
        }
      ],
      auditFilters: { actor: '', action: '', university: '', date: '', outcome: '' },
      selectedAuditLog: null,
      auditLogs: [
        {
          id: 'AUD-9012',
          actor: 'Superadmin',
          role: 'Superadmin',
          action: 'Credential Rotation',
          target: 'Gemini API Key',
          university: 'Global',
          timestamp: '2026-12-13 08:10',
          result: 'Success',
          before: 'AIza••••7c11',
          after: 'AIza••••9f2A',
          reason: 'Scheduled 90-day key rotation'
        },
        {
          id: 'AUD-9011',
          actor: 'Sanaullah Qureshi',
          role: 'Platform Admin',
          action: 'Permission Update',
          target: 'Dr. Tariq Mahmood (ADM-02)',
          university: 'PTUT',
          timestamp: '2026-12-12 19:20',
          result: 'Success',
          before: 'users, analytics',
          after: 'users, analytics, settings',
          reason: 'Granted institution settings access'
        }
      ]
    };
  },
  computed: {
    userUniversityOptions() {
      return [...new Set(this.platformUsers.map(u => u.university))];
    },
    userDepartmentOptions() {
      return [...new Set(this.platformUsers.map(u => u.department))];
    },
    filteredPlatformUsers() {
      const q = this.userFilters.search.trim().toLowerCase();
      return this.platformUsers.filter(u => {
        const matchesSearch = !q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.id.toLowerCase().includes(q);
        const matchesUni = !this.userFilters.university || u.university === this.userFilters.university;
        const matchesRole = !this.userFilters.role || u.role === this.userFilters.role;
        const matchesDept = !this.userFilters.department || u.department === this.userFilters.department;
        const matchesStatus = !this.userFilters.status || u.status === this.userFilters.status;
        const matchesDate = !this.userFilters.date || u.registeredAt >= this.userFilters.date;
        return matchesSearch && matchesUni && matchesRole && matchesDept && matchesStatus && matchesDate;
      });
    },
    filteredApplications() {
      const q = this.appFilters.search.trim().toLowerCase();
      return this.universityApplications.filter(a => {
        const matchesSearch = !q || a.university.toLowerCase().includes(q) || a.id.toLowerCase().includes(q);
        const matchesStatus = !this.appFilters.status || a.status === this.appFilters.status;
        const matchesDate = !this.appFilters.date || a.submittedAt >= this.appFilters.date;
        return matchesSearch && matchesStatus && matchesDate;
      });
    },
    filteredUniversities() {
      const q = this.uniFilters.search.trim().toLowerCase();
      return this.universitiesList.filter(u => {
        const matchesSearch = !q || u.name.toLowerCase().includes(q) || u.code.toLowerCase().includes(q);
        const matchesStatus = !this.uniFilters.status || u.status === this.uniFilters.status;
        const matchesPlan = !this.uniFilters.subscription || u.subscription === this.uniFilters.subscription;
        const matchesExpiry = !this.uniFilters.expiry || u.expiry <= this.uniFilters.expiry;
        return matchesSearch && matchesStatus && matchesPlan && matchesExpiry;
      });
    },
    filteredSupportTickets() {
      return this.supportTickets.filter(t => {
        return (!this.supportFilters.status || t.status === this.supportFilters.status) &&
          (!this.supportFilters.priority || t.priority === this.supportFilters.priority) &&
          (!this.supportFilters.university || t.university === this.supportFilters.university) &&
          (!this.supportFilters.category || t.category === this.supportFilters.category) &&
          (!this.supportFilters.assignee || t.assignee === this.supportFilters.assignee);
      });
    },
    filteredAuditLogs() {
      const actorQ = this.auditFilters.actor.trim().toLowerCase();
      const actionQ = this.auditFilters.action.trim().toLowerCase();
      return this.auditLogs.filter(l => {
        return (!actorQ || l.actor.toLowerCase().includes(actorQ)) &&
          (!actionQ || l.action.toLowerCase().includes(actionQ)) &&
          (!this.auditFilters.university || l.university === this.auditFilters.university) &&
          (!this.auditFilters.date || l.timestamp.startsWith(this.auditFilters.date)) &&
          (!this.auditFilters.outcome || l.result === this.auditFilters.outcome);
      });
    }
  },
  methods: {
    openUserProfile(user) {
      this.selectedUser = user;
    },
    openEditUser(user) {
      this.editingUser = { ...user };
    },
    saveUserBasicFields() {
      if (!this.editingUser) return;
      const idx = this.platformUsers.findIndex(u => u.id === this.editingUser.id);
      if (idx !== -1) {
        this.platformUsers[idx] = {
          ...this.platformUsers[idx],
          name: this.editingUser.name,
          university: this.editingUser.university,
          department: this.editingUser.department
        };
      }
      this.editingUser = null;
    },
    toggleUserStatus(user) {
      user.status = user.status === 'Active' ? 'Suspended' : 'Active';
      user.activity.unshift(`Account ${user.status.toLowerCase()} by Superadmin`);
    },
    openInviteAdminModal() {
      this.adminModal = {
        isNew: true,
        name: '',
        email: '',
        role: 'University Admin',
        scope: '',
        permissions: ['users', 'analytics']
      };
    },
    openEditAdminPermissions(admin) {
      this.adminModal = {
        isNew: false,
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        scope: admin.scope,
        permissions: [...admin.permissions]
      };
    },
    saveAdminModal() {
      if (!this.adminModal) return;
      if (this.adminModal.isNew) {
        if (!this.adminModal.name || !this.adminModal.email) return;
        this.authorizedAdmins.unshift({
          id: `ADM-0${this.authorizedAdmins.length + 1}`,
          name: this.adminModal.name,
          email: this.adminModal.email,
          role: this.adminModal.role,
          scope: this.adminModal.scope || (this.adminModal.role === 'Platform Admin' ? 'Global Platform' : 'Institution-scoped'),
          permissions: [...this.adminModal.permissions],
          status: 'Active',
          lastLogin: 'Pending first login',
          activity: ['Invited by Superadmin']
        });
      } else {
        const idx = this.authorizedAdmins.findIndex(a => a.id === this.adminModal.id);
        if (idx !== -1) {
          this.authorizedAdmins[idx].role = this.adminModal.role;
          this.authorizedAdmins[idx].scope = this.adminModal.scope;
          this.authorizedAdmins[idx].permissions = [...this.adminModal.permissions];
          this.authorizedAdmins[idx].activity.unshift('Permissions updated by Superadmin');
        }
      }
      this.adminModal = null;
    },
    toggleAdminStatus(admin) {
      admin.status = admin.status === 'Active' ? 'Suspended' : 'Active';
      admin.activity.unshift(`Admin ${admin.status.toLowerCase()} by Superadmin`);
    },
    revokeAdmin(admin) {
      admin.status = 'Revoked';
      admin.permissions = [];
      admin.activity.unshift('Access revoked by Superadmin');
    },
    testGeminiConnection() {
      this.aiConnectionStatus = 'Connected';
      this.aiTestMessage = `Verified ${this.aiConfig.model} at ${new Date().toLocaleTimeString()}`;
    },
    rotateGeminiKey() {
      const trimmed = this.newGeminiKeyInput.trim();
      if (trimmed.length < 8) return;
      this.aiConfig.maskedKey = `${trimmed.slice(0, 4)}••••••••••••••••${trimmed.slice(-4)}`;
      this.newGeminiKeyInput = '';
      this.aiTestMessage = 'Credential rotated (masked). Run Test Connection to verify.';
    },
    openApplicationDetail(app) {
      this.selectedApplication = app;
      this.approvalForm.adminEmail = app.email;
    },
    updateApplicationStatus(newStatus) {
      if (!this.selectedApplication) return;
      this.selectedApplication.status = newStatus;
      this.selectedApplication = null;
    },
    openSuspendUniversity(uni) {
      this.suspendingUniversity = uni;
      this.suspendReason = '';
    },
    confirmSuspendUniversity() {
      if (!this.suspendingUniversity || !this.suspendReason.trim()) return;
      this.suspendingUniversity.status = 'Suspended';
      this.suspendingUniversity.timeline.unshift(`Suspended: ${this.suspendReason.trim()} (Academic records preserved)`);
      this.suspendingUniversity = null;
      this.suspendReason = '';
    },
    reactivateUniversity(uni) {
      uni.status = 'Active';
      uni.timeline.unshift('Reactivated by Superadmin');
    },
    sendRenewalReminder(uniName) {
      this.reminderMessage = `Renewal reminder queued for ${uniName}.`;
    },
    assignSubscriptionPlan() {
      const uni = this.universitiesList.find(u => u.name === this.planAssign.university);
      const prevPlan = uni ? uni.subscription : 'None';
      if (uni) {
        uni.subscription = this.planAssign.plan;
        uni.expiry = this.planAssign.endDate;
      }
      this.subscriptionHistory.unshift({
        university: this.planAssign.university,
        previousPlan: prevPlan,
        newPlan: this.planAssign.plan,
        dates: `${this.planAssign.startDate} to ${this.planAssign.endDate}`,
        action: 'Assigned / Updated',
        actor: 'Superadmin',
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        notes: this.planAssign.notes || 'Manual plan update'
      });
      this.planAssign.notes = '';
    },
    exportAnalyticsCsv() {
      const headers = ['University,Teachers,Students,Courses,Assessments,AI_Requests'];
      const rows = this.universitiesList.map(u => `${u.name},${u.counts.teachers},${u.counts.students},${u.counts.courses},${u.assessmentsCount},${u.aiUsageToday}`);
      const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'platform-analytics-report.csv';
      a.click();
      URL.revokeObjectURL(url);
      this.exportStatusMessage = 'CSV report downloaded.';
    },
    testIntegrationProvider(provider) {
      provider.status = 'Connected';
      provider.lastSuccess = new Date().toISOString().slice(0, 16).replace('T', ' ');
      this.integrationFeedback = `${provider.name} connection verified.`;
    },
    retryFailedEmail() {
      this.emailIntegration.logs.unshift('Retry succeeded for queued delivery');
      this.integrationFeedback = 'Failed email delivery retried.';
    },
    sendTicketReply() {
      if (!this.selectedTicket || !this.ticketReplyText.trim()) return;
      this.selectedTicket.conversation.push({ author: 'Superadmin', text: this.ticketReplyText.trim() });
      this.ticketReplyText = '';
    }
  }
}
</script>
