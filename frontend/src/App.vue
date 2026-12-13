<template>
  <div class="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] font-jakarta antialiased">
    <!-- Navigation Header (Hidden on Dashboard Routes) -->
    <header v-if="!isDashboard" class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Brand Mark Logo according to AutoQuiz Pro specification -->
          <router-link to="/" class="flex items-center gap-3 group">
            <AQBrandMark variant="dark" size="md" />
            <div>
              <span class="text-lg font-extrabold tracking-tight text-slate-900">AutoQuiz <span class="text-[#4F46E5]">Pro</span></span>
              <span class="hidden sm:inline-flex items-center gap-1.5 ml-2 text-xs font-semibold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200/60">
                <img v-if="universityLogoUrl" :src="universityLogoUrl" alt="University Logo" class="w-3.5 h-3.5 rounded-sm bg-white object-contain" />
                <span>{{ universityShortName }}</span>
              </span>
            </div>
          </router-link>

          <!-- Centralized Navigation Links -->
          <nav class="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/60">
            <router-link
              to="/"
              class="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
              :class="$route.path === '/' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              Home
            </router-link>
            <router-link
              to="/about"
              class="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
              :class="$route.path === '/about' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              About
            </router-link>
            <router-link
              to="/services"
              class="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
              :class="$route.path === '/services' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              Services
            </router-link>
            <router-link
              to="/pricing"
              class="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
              :class="$route.path === '/pricing' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              Pricing
            </router-link>
            <router-link
              to="/contact"
              class="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
              :class="$route.path === '/contact' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              Contact
            </router-link>
            <!-- Portals Direct Menu -->
            <div class="relative group">
              <button
                class="px-3 py-1.5 rounded-full text-xs font-semibold text-indigo-700 bg-indigo-50/70 hover:bg-indigo-100 flex items-center gap-1 transition-all"
              >
                <span>Portals</span>
                <span class="text-[10px]">▾</span>
              </button>
              <div class="hidden group-hover:block absolute left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 text-xs space-y-1">
                <router-link to="/tdashboard" class="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 font-medium transition-colors">
                  <span>📚</span>
                  <span>Teacher Portal</span>
                </router-link>
                <router-link to="/sdashboard" class="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 font-medium transition-colors">
                  <span>🎓</span>
                  <span>Student Portal</span>
                </router-link>
                <router-link to="/adashboard" class="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 hover:bg-amber-50 hover:text-amber-700 font-medium transition-colors">
                  <span>⚙️</span>
                  <span>Admin Portal</span>
                </router-link>
              </div>
            </div>
          </nav>

          <!-- Right Side Authentication Buttons + Night Mode Toggle -->
          <div class="hidden md:flex items-center gap-3">
            <NightModeToggle />
            <template v-if="currentUser">
              <router-link
                :to="dashboardRoute"
                class="h-[38px] px-3.5 flex items-center text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
              >
                {{ currentUser.full_name || currentUser.email }}
              </router-link>
              <button
                type="button"
                @click="handleSignOut"
                class="h-[38px] px-3.5 flex items-center text-xs font-semibold text-slate-600 hover:text-red-600 border border-slate-200 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </template>
            <template v-else>
              <router-link
                to="/login"
                class="h-[38px] px-3.5 flex items-center text-xs font-semibold text-slate-700 hover:text-indigo-600 transition-colors"
              >
                Sign In
              </router-link>
              <router-link
                to="/signup"
                class="h-[38px] px-4 flex items-center text-xs font-bold text-white bg-[#4F46E5] hover:bg-[#3730A3] rounded-lg shadow-sm transition-all"
              >
                Sign Up
              </router-link>
            </template>
          </div>

          <!-- Mobile Menu Toggle Button -->
          <div class="flex items-center gap-2 md:hidden">
            <NightModeToggle compact iconOnly />
            <button
              @click="mobileMenuOpen = !mobileMenuOpen"
              class="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Dropdown Navigation -->
      <div v-show="mobileMenuOpen" class="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg">
        <router-link
          to="/"
          @click="mobileMenuOpen = false"
          class="block px-3 py-2 rounded-lg text-base font-medium"
          :class="$route.path === '/' ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-slate-700 hover:bg-slate-50'"
        >
          Home
        </router-link>
        <router-link
          to="/about"
          @click="mobileMenuOpen = false"
          class="block px-3 py-2 rounded-lg text-base font-medium"
          :class="$route.path === '/about' ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-slate-700 hover:bg-slate-50'"
        >
          About
        </router-link>
        <router-link
          to="/services"
          @click="mobileMenuOpen = false"
          class="block px-3 py-2 rounded-lg text-base font-medium"
          :class="$route.path === '/services' ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-slate-700 hover:bg-slate-50'"
        >
          Services
        </router-link>
        <router-link
          to="/pricing"
          @click="mobileMenuOpen = false"
          class="block px-3 py-2 rounded-lg text-base font-medium"
          :class="$route.path === '/pricing' ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-slate-700 hover:bg-slate-50'"
        >
          Pricing
        </router-link>
        <router-link
          to="/contact"
          @click="mobileMenuOpen = false"
          class="block px-3 py-2 rounded-lg text-base font-medium"
          :class="$route.path === '/contact' ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-slate-700 hover:bg-slate-50'"
        >
          Contact
        </router-link>

        <div class="pt-4 border-t border-slate-200 flex gap-3">
          <router-link
            to="/login"
            @click="mobileMenuOpen = false"
            class="flex-1 text-center py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700 text-sm"
          >
            Sign In
          </router-link>
          <router-link
            to="/signup"
            @click="mobileMenuOpen = false"
            class="flex-1 text-center py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm shadow-sm"
          >
            Sign Up
          </router-link>
        </div>
      </div>
    </header>

    <!-- Main Content Area Rendered by Router -->
    <main class="flex-grow">
      <ErrorBoundary :key="$route.fullPath">
        <router-view />
      </ErrorBoundary>
    </main>

    <!-- Complete Professional Footer (Hidden on Dashboard Routes) -->
    <footer v-if="!isDashboard" class="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">

          <!-- Brand Info -->
          <div class="lg:col-span-2 space-y-4">
            <div class="flex items-center gap-3">
              <AQBrandMark variant="dark" size="md" />
              <span class="text-xl font-bold tracking-tight text-white">AutoQuiz <span class="text-indigo-400">Pro</span></span>
            </div>
            <p class="text-slate-400 text-sm leading-relaxed max-w-sm">
              Intelligent quiz generation and automated grading platform engineered exclusively for the Punjab Tianjin University of Technology (PTUT).
            </p>
            <div class="pt-2">
              <span class="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                <img v-if="universityLogoUrl" :src="universityLogoUrl" alt="University Logo" class="w-4 h-4 rounded-sm bg-white object-contain p-0.5" />
                <span v-else>🏛️</span>
                <span>{{ universityBrandName ? `${universityBrandName} Official Tool` : 'PTUT Official Academic Tool' }}</span>
              </span>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="space-y-4">
            <h4 class="text-white font-semibold text-sm uppercase tracking-wider">Navigation</h4>
            <ul class="space-y-2.5 text-sm">
              <li><router-link to="/" class="hover:text-indigo-400 transition-colors">Home</router-link></li>
              <li><router-link to="/about" class="hover:text-indigo-400 transition-colors">About Us</router-link></li>
              <li><router-link to="/services" class="hover:text-indigo-400 transition-colors">Services</router-link></li>
              <li><router-link to="/pricing" class="hover:text-indigo-400 transition-colors">Pricing & Access</router-link></li>
              <li><router-link to="/contact" class="hover:text-indigo-400 transition-colors">Contact Us</router-link></li>
            </ul>
          </div>

          <!-- Portals & Auth -->
          <div class="space-y-4">
            <h4 class="text-white font-semibold text-sm uppercase tracking-wider">Portals</h4>
            <ul class="space-y-2.5 text-sm">
              <li><router-link to="/tdashboard" class="hover:text-indigo-400 transition-colors">Teacher Portal</router-link></li>
              <li><router-link to="/sdashboard" class="hover:text-indigo-400 transition-colors">Student Portal (.ptut)</router-link></li>
              <li><router-link to="/adashboard" class="hover:text-indigo-400 transition-colors">Admin Portal</router-link></li>
              <li><router-link to="/login" class="hover:text-indigo-400 transition-colors">Sign In</router-link></li>
              <li><router-link to="/signup" class="hover:text-indigo-400 transition-colors">Register Account</router-link></li>
            </ul>
          </div>

          <!-- Legal & Support -->
          <div class="space-y-4">
            <h4 class="text-white font-semibold text-sm uppercase tracking-wider">Legal & Help</h4>
            <ul class="space-y-2.5 text-sm">
              <li><router-link to="/contact" class="hover:text-indigo-400 transition-colors">IT Support</router-link></li>
              <li><router-link to="/about" class="hover:text-indigo-400 transition-colors">Privacy Policy</router-link></li>
              <li><router-link to="/services" class="hover:text-indigo-400 transition-colors">Terms of Service</router-link></li>
              <li><router-link to="/about" class="hover:text-indigo-400 transition-colors">Anti-Cheat Guidelines</router-link></li>
              <li><router-link to="/pricing" class="hover:text-indigo-400 transition-colors">Institutional Licensing</router-link></li>
            </ul>
          </div>

        </div>

        <!-- Footer Bottom Bar -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 Punjab Tianjin University of Technology (PTUT). All rights reserved.</p>
          <div class="flex items-center gap-6">
            <router-link to="/about" class="hover:text-slate-300 transition-colors">Privacy</router-link>
            <router-link to="/services" class="hover:text-slate-300 transition-colors">Terms</router-link>
            <router-link to="/contact" class="hover:text-slate-300 transition-colors">Security</router-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import AQBrandMark from './components/AQBrandMark.vue';
import ErrorBoundary from './components/ErrorBoundary.vue';
import NightModeToggle from './components/NightModeToggle.vue';
import { supabase, getCurrentUserProfile } from './lib/supabase.js';
import { isNightMode } from './lib/theme.js';
import { universityLogoUrl, universityBrandName } from './lib/branding.js';

export default {
  name: 'App',
  components: {
    AQBrandMark,
    ErrorBoundary,
    NightModeToggle
  },
  data() {
    return {
      mobileMenuOpen: false,
      currentUser: null
    };
  },
  computed: {
    isNightMode() {
      return isNightMode.value;
    },
    universityLogoUrl() {
      return universityLogoUrl.value;
    },
    universityBrandName() {
      return universityBrandName.value;
    },
    universityShortName() {
      const n = this.universityBrandName || 'PTUT';
      const paren = n.match(/\(([^)]+)\)/);
      return paren ? paren[1] : (n.length <= 16 ? n : 'PTUT');
    },
    isDashboard() {
      const path = this.$route.path;
      return path.includes('dashboard') || path.includes('sdashboard') || path.includes('tdashboard') || path.includes('adashboard') || path.includes('superadmindashboard');
    },
    dashboardRoute() {
      const r = (this.currentUser?.role || 'student').toLowerCase();
      if (r === 'teacher') return '/tdashboard';
      if (r === 'admin') return '/adashboard';
      if (r === 'superadmin') return '/superadmindashboard';
      return '/sdashboard';
    }
  },
  methods: {
    async refreshUser() {
      this.currentUser = await getCurrentUserProfile();
    },
    async handleSignOut() {
      await supabase.auth.signOut();
      try {
        localStorage.removeItem('autoquiz_faculty_session');
      } catch {
        // Ignore storage errors
      }
      this.currentUser = null;
      this.$router.push('/login');
    }
  },
  mounted() {
    this.refreshUser();
    supabase.auth.onAuthStateChange(() => {
      this.refreshUser();
    });
  }
};
</script>
