<template>
  <div class="space-y-20 pb-16">
    <!-- SECTION 1: HERO -->
    <section class="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-indigo-50/50 via-transparent to-transparent">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
          <img v-if="universityLogoUrl" :src="universityLogoUrl" alt="University Logo" class="w-5 h-5 rounded-md bg-white object-contain p-0.5" />
          <span v-else>🏛️</span>
          <span>{{ universityBrandName }}</span>
        </div>
        <h1 class="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-none mb-6">
          Intelligent Quiz Generation & Assessment <br class="hidden sm:inline" />
          <span class="bg-gradient-to-r from-indigo-600 to-teal-600 bg-clip-text text-transparent">Powered by Gemini AI</span>
        </h1>
        <p class="max-w-3xl mx-auto text-lg sm:text-xl text-slate-600 font-normal leading-relaxed mb-10">
          Transform lecture notes and PDFs instantly into rigorous quizzes, automated MCQs, and smart AI grading with absolute teacher oversight for all PTUT departments.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <router-link to="/contact" class="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5">
            Request Access
          </router-link>
          <a href="#portals" class="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold rounded-xl shadow-sm transition-all">
            Explore Portals
          </a>
          <button
            type="button"
            @click="handleToggleNightMode"
            :aria-pressed="nightMode"
            class="px-6 py-4 rounded-xl border font-semibold shadow-sm transition-all inline-flex items-center gap-2.5 cursor-pointer"
            :class="nightMode
              ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-600'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'"
          >
            <svg v-if="nightMode" class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <span>{{ nightMode ? 'Day Mode' : 'Night Mode' }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- SECTION 2: METRICS & STATS BAR -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div class="text-center">
          <div class="text-3xl sm:text-4xl font-extrabold text-indigo-600 font-mono mb-1">Gemini</div>
          <div class="text-xs sm:text-sm text-slate-500 font-medium">Smart Question Generation</div>
        </div>
        <div class="text-center">
          <div class="text-3xl sm:text-4xl font-extrabold text-indigo-600 font-mono mb-1">3 / day</div>
          <div class="text-xs sm:text-sm text-slate-500 font-medium">Teacher Quiz Quota</div>
        </div>
        <div class="text-center">
          <div class="text-3xl sm:text-4xl font-extrabold text-indigo-600 font-mono mb-1">100%</div>
          <div class="text-xs sm:text-sm text-slate-500 font-medium">Teacher Mark Approval</div>
        </div>
        <div class="text-center">
          <div class="text-3xl sm:text-4xl font-extrabold text-indigo-600 font-mono mb-1">Secure</div>
          <div class="text-xs sm:text-sm text-slate-500 font-medium">Anti-Cheat & Tab Logging</div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: ROLE PORTALS -->
    <section id="portals" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">Choose Your Portal</h2>
        <p class="text-slate-600">Role-based secure access tailored for PTUT administration, faculty members, and enrolled students.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Teacher Portal -->
        <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-t-4 border-t-indigo-600">
          <div class="space-y-4">
            <span class="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md">Faculty</span>
            <div class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl font-bold">📚</div>
            <h3 class="text-2xl font-bold text-slate-900">Teacher Portal</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Upload lecture notes or PDFs, generate AI quizzes with MCQs, short answers, and code assessments, and review grades with confidence scores.</p>
            <ul class="space-y-2.5 pt-4 border-t border-slate-100 text-sm text-slate-600">
              <li class="flex items-center gap-2">✓ PDF & lecture notes parser</li>
              <li class="flex items-center gap-2">✓ AI rubrics & answer keys</li>
              <li class="flex items-center gap-2">✓ Grade override & publishing</li>
            </ul>
          </div>
          <button @click="handleLogin('Teacher')" class="mt-8 w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-colors">
            Sign in as Teacher
          </button>
        </div>

        <!-- Student Portal -->
        <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-t-4 border-t-teal-500">
          <div class="space-y-4">
            <span class="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-teal-50 text-teal-700 rounded-md">Student</span>
            <div class="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl font-bold">🎓</div>
            <h3 class="text-2xl font-bold text-slate-900">Student Portal</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Sign in securely with your PTUT Google account (.ptut), take active quizzes with live timers, autosave answers, and view released results.</p>
            <ul class="space-y-2.5 pt-4 border-t border-slate-100 text-sm text-slate-600">
              <li class="flex items-center gap-2">✓ Google OAuth with .ptut email</li>
              <li class="flex items-center gap-2">✓ Live timer & autosave</li>
              <li class="flex items-center gap-2">✓ Instant result notifications</li>
            </ul>
          </div>
          <button @click="handleLogin('Student')" class="mt-8 w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl shadow-sm transition-colors">
            Sign in with Google (.ptut)
          </button>
        </div>

        <!-- Admin Portal -->
        <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow border-t-4 border-t-amber-500">
          <div class="space-y-4">
            <span class="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-amber-50 text-amber-700 rounded-md">Administration</span>
            <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl font-bold">⚙️</div>
            <h3 class="text-2xl font-bold text-slate-900">Admin Portal</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Manage departments, assign faculty courses, invite teachers, and inspect privacy-safe aggregate system logs and reports.</p>
            <ul class="space-y-2.5 pt-4 border-t border-slate-100 text-sm text-slate-600">
              <li class="flex items-center gap-2">✓ Secure credential setup</li>
              <li class="flex items-center gap-2">✓ Department & course mapping</li>
              <li class="flex items-center gap-2">✓ Privacy-first aggregate reports</li>
            </ul>
          </div>
          <button @click="handleLogin('Admin')" class="mt-8 w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl shadow-sm transition-colors">
            Sign in as Admin
          </button>
        </div>
      </div>
    </section>

    <!-- SECTION 4: END-TO-END WORKFLOW -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">End-to-End Workflow</h2>
        <p class="text-slate-600">From teacher note uploads to student submission and final grade release in 4 simple steps.</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <div class="font-mono text-2xl font-extrabold text-indigo-600">01</div>
          <h3 class="text-lg font-bold text-slate-900">Course Setup & Notes</h3>
          <p class="text-sm text-slate-600 leading-relaxed">Admin assigns courses to teachers. Teachers upload lecture notes or PDFs as reference material for AI quiz creation.</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <div class="font-mono text-2xl font-extrabold text-indigo-600">02</div>
          <h3 class="text-lg font-bold text-slate-900">AI Generation & Edit</h3>
          <p class="text-sm text-slate-600 leading-relaxed">Gemini AI generates MCQs, short answers, and coding problems with answer keys. Teachers review and edit questions.</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <div class="font-mono text-2xl font-extrabold text-indigo-600">03</div>
          <h3 class="text-lg font-bold text-slate-900">Student Attempts</h3>
          <p class="text-sm text-slate-600 leading-relaxed">Enrolled students attempt the published quiz under secure conditions with live autosave and active timers.</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <div class="font-mono text-2xl font-extrabold text-indigo-600">04</div>
          <h3 class="text-lg font-bold text-slate-900">Smart Grading & Release</h3>
          <p class="text-sm text-slate-600 leading-relaxed">MCQs auto-mark; written and coding answers receive AI confidence scores. Teachers approve marks and release results.</p>
        </div>
      </div>
    </section>

    <!-- SECTION 5: GEMINI AI ENGINE -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white border border-slate-200 rounded-3xl p-8 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <span class="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">🧠 Powered by Gemini</span>
          <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight">Intelligent Assessment Engine</h2>
          <p class="text-slate-600 leading-relaxed">
            Leveraging state-of-the-art AI to generate questions that test deep comprehension rather than rote memorization, complete with robust grading rubrics.
          </p>
          <ul class="space-y-3 text-sm text-slate-700 font-medium">
            <li class="flex items-center gap-3">
              <span class="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">✓</span>
              Multi-Format Support: MCQs, descriptive short answers, and coding tasks.
            </li>
            <li class="flex items-center gap-3">
              <span class="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">✓</span>
              Confidence Scoring: AI evaluates written answers and assigns confidence metrics.
            </li>
            <li class="flex items-center gap-3">
              <span class="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">✓</span>
              Controlled Quotas: 3 successful generations per teacher/course daily, resetting at 12 AM PKT.
            </li>
          </ul>
        </div>
        <div class="bg-[#0B0F19] text-[#38BDF8] font-mono p-6 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-inner border border-slate-800">
          <span class="text-slate-500">// Gemini AI Quiz Generation Payload</span><br/>
          {<br/>
          &nbsp;&nbsp;<span class="text-pink-400">"model"</span>: <span class="text-emerald-400">"gemini-pro"</span>,<br/>
          &nbsp;&nbsp;<span class="text-pink-400">"topic"</span>: <span class="text-emerald-400">"Data Structures & Algorithms"</span>,<br/>
          &nbsp;&nbsp;<span class="text-pink-400">"constraints"</span>: {<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<span class="text-pink-400">"mcq"</span>: 10,<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<span class="text-pink-400">"coding"</span>: 2,<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;<span class="text-pink-400">"difficulty"</span>: <span class="text-emerald-400">"intermediate"</span><br/>
          &nbsp;&nbsp;}<br/>
          }
        </div>
      </div>
    </section>

    <!-- SECTION 6: ANTI-CHEAT & INTEGRITY -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">Anti-Cheat & Academic Integrity</h2>
        <p class="text-slate-600">Built-in monitoring to ensure fairness without automated punitive actions.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <div class="text-3xl mb-2">📋</div>
          <h3 class="text-lg font-bold text-slate-900">Copy & Paste Blocking</h3>
          <p class="text-sm text-slate-600 leading-relaxed">Clipboard operations are restricted during active quiz attempts to encourage authentic problem-solving.</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <div class="text-3xl mb-2">👀</div>
          <h3 class="text-lg font-bold text-slate-900">Tab-Switch Logging</h3>
          <p class="text-sm text-slate-600 leading-relaxed">Browser focus changes and tab switches are logged for instructor review, preserving academic transparency.</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <div class="text-3xl mb-2">⏱️</div>
          <h3 class="text-lg font-bold text-slate-900">Live Autosave & Timers</h3>
          <p class="text-sm text-slate-600 leading-relaxed">Continuous autosave ensures student answers are never lost, backed by strict countdown enforcement.</p>
        </div>
      </div>
    </section>

    <!-- SECTION 7: PTUT ECOSYSTEM -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-gradient-to-r from-indigo-600 to-teal-600 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl space-y-6">
        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Designed Exclusively for PTUT</h2>
        <p class="max-w-2xl mx-auto text-white/90 text-base sm:text-lg leading-relaxed">
          Built to streamline academic evaluations across engineering, technology, and applied sciences departments at Punjab Tianjin University of Technology.
        </p>
        <router-link to="/contact" class="inline-block px-8 py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-md hover:bg-slate-100 transition-colors">
          Get Started Now
        </router-link>
      </div>
    </section>

    <!-- SECTION 8: TECH STACK -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">Locked Technology Stack</h2>
        <p class="text-slate-600">Modern, reliable, and scalable architecture ensuring high availability and secure data handling.</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm">
          <div class="text-3xl">⚡</div>
          <div>
            <h4 class="font-bold text-slate-900 text-sm">Vue 3 + Vite</h4>
            <p class="text-xs text-slate-500">Reactive frontend</p>
          </div>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm">
          <div class="text-3xl">🟢</div>
          <div>
            <h4 class="font-bold text-slate-900 text-sm">Node + Express</h4>
            <p class="text-xs text-slate-500">REST API backend</p>
          </div>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm">
          <div class="text-3xl">🗄️</div>
          <div>
            <h4 class="font-bold text-slate-900 text-sm">Supabase</h4>
            <p class="text-xs text-slate-500">DB & Google Auth</p>
          </div>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm">
          <div class="text-3xl">✨</div>
          <div>
            <h4 class="font-bold text-slate-900 text-sm">Gemini API</h4>
            <p class="text-xs text-slate-500">AI generation</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 9: FAQ & SYSTEM RULES -->
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">Frequently Asked Questions</h2>
        <p class="text-slate-600">Common questions about AutoQuiz Pro workflows and security rules.</p>
      </div>
      <div class="space-y-4">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">How do teachers sign in?</h4>
          <p class="text-sm text-slate-600 leading-relaxed">Teachers are invited exclusively by the Administrator. Once registered, they sign in with their secure credentials to manage their assigned courses.</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Can students sign in with personal Gmail accounts?</h4>
          <p class="text-sm text-slate-600 leading-relaxed">No. Student authentication strictly requires an official `.ptut` domain Google account and active enrollment on the course roster.</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">What happens when a teacher exceeds the daily AI quota?</h4>
          <p class="text-sm text-slate-600 leading-relaxed">Teachers are limited to 3 successful quiz generations per course per day. Quotas reset automatically every day at 12 AM Pakistan time.</p>
        </div>
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Are administrators allowed to view individual student marks?</h4>
          <p class="text-sm text-slate-600 leading-relaxed">No. To maintain privacy, administrators only see aggregate department statistics and system logs; grade reviews and overrides are strictly restricted to teachers.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { isNightMode, toggleNightMode } from '../lib/theme.js';
import { universityLogoUrl, universityBrandName } from '../lib/branding.js';

export default {
  name: 'HomeView',
  computed: {
    nightMode() {
      return isNightMode.value;
    },
    universityLogoUrl() {
      return universityLogoUrl.value;
    },
    universityBrandName() {
      return universityBrandName.value;
    }
  },
  methods: {
    handleToggleNightMode() {
      toggleNightMode();
    },
    handleLogin(role) {
      if (role === 'Teacher') {
        this.$router.push('/tdashboard');
      } else if (role === 'Student') {
        this.$router.push('/sdashboard');
      } else if (role === 'Admin') {
        this.$router.push('/adashboard');
      } else {
        this.$router.push('/login');
      }
    }
  }
}
</script>
