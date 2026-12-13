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
          @click="activeTab = 'config'"
          :class="activeTab === 'config' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🛠️</span>
          <span class="truncate">Global Environment</span>
        </button>

        <button
          @click="activeTab = 'database'"
          :class="activeTab === 'database' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🗄️</span>
          <span class="truncate">Supabase Pool</span>
        </button>

        <button
          @click="activeTab = 'security'"
          :class="activeTab === 'security' ? 'bg-red-500/10 text-red-400 font-semibold border-l-2 border-red-500' : 'text-slate-400 hover:text-white hover:bg-slate-800/60 font-medium'"
          class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left"
        >
          <span>🔒</span>
          <span class="truncate">Security Audit Logs</span>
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

        <!-- TAB: OVERVIEW & ANALYTICS -->
        <div v-if="activeTab === 'dashboard'" class="space-y-6">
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
      ]
    };
  }
}
</script>
