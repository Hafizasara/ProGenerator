<template>
  <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
    <!-- Navigation Header (Hidden on Dashboard Routes) -->
    <header v-if="!isDashboard" class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <router-link to="/" class="flex items-center gap-3 group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
              AQ
            </div>
            <div>
              <span class="text-xl font-bold tracking-tight text-slate-900">AutoQuiz <span class="text-indigo-600">Pro</span></span>
              <span class="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200">PTUT</span>
            </div>
          </router-link>

          <!-- Centralized Navigation Links -->
          <nav class="hidden md:flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60 shadow-inner">
            <router-link
              to="/"
              class="px-4 py-2 rounded-full text-sm font-medium transition-all"
              :class="$route.path === '/' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              Home
            </router-link>
            <router-link
              to="/about"
              class="px-4 py-2 rounded-full text-sm font-medium transition-all"
              :class="$route.path === '/about' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              About
            </router-link>
            <router-link
              to="/services"
              class="px-4 py-2 rounded-full text-sm font-medium transition-all"
              :class="$route.path === '/services' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              Services
            </router-link>
            <router-link
              to="/pricing"
              class="px-4 py-2 rounded-full text-sm font-medium transition-all"
              :class="$route.path === '/pricing' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              Pricing
            </router-link>
            <router-link
              to="/contact"
              class="px-4 py-2 rounded-full text-sm font-medium transition-all"
              :class="$route.path === '/contact' ? 'text-indigo-600 bg-white shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'"
            >
              Contact
            </router-link>
          </nav>

          <!-- Right Side Authentication Buttons -->
          <div class="hidden md:flex items-center gap-3">
            <router-link
              to="/login"
              class="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors"
            >
              Sign In
            </router-link>
            <router-link
              to="/signup"
              class="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/20 transition-all hover:-translate-y-0.5"
            >
              Sign Up
            </router-link>
          </div>

          <!-- Mobile Menu Toggle Button -->
          <div class="flex items-center gap-3 md:hidden">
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
      <router-view />
    </main>

    <!-- Complete Professional Footer (Hidden on Dashboard Routes) -->
    <footer v-if="!isDashboard" class="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">

          <!-- Brand Info -->
          <div class="lg:col-span-2 space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                AQ
              </div>
              <span class="text-xl font-bold tracking-tight text-white">AutoQuiz <span class="text-indigo-400">Pro</span></span>
            </div>
            <p class="text-slate-400 text-sm leading-relaxed max-w-sm">
              Intelligent quiz generation and automated grading platform engineered exclusively for the Punjab Tianjin University of Technology (PTUT).
            </p>
            <div class="pt-2">
              <span class="inline-block text-xs font-semibold px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                🏛️ PTUT Official Academic Tool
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
              <li><router-link to="/login" class="hover:text-indigo-400 transition-colors">Teacher Portal</router-link></li>
              <li><router-link to="/login" class="hover:text-indigo-400 transition-colors">Student Portal (.ptut)</router-link></li>
              <li><router-link to="/login" class="hover:text-indigo-400 transition-colors">Admin Portal</router-link></li>
              <li><router-link to="/login" class="hover:text-indigo-400 transition-colors">Sign In</router-link></li>
              <li><router-link to="/signup" class="hover:text-indigo-400 transition-colors">Register Account</router-link></li>
            </ul>
          </div>

          <!-- Legal & Support -->
          <div class="space-y-4">
            <h4 class="text-white font-semibold text-sm uppercase tracking-wider">Legal & Help</h4>
            <ul class="space-y-2.5 text-sm">
              <li><router-link to="/contact" class="hover:text-indigo-400 transition-colors">IT Support</router-link></li>
              <li><a href="#" class="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" class="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" class="hover:text-indigo-400 transition-colors">Anti-Cheat Guidelines</a></li>
              <li><a href="#" class="hover:text-indigo-400 transition-colors">Gemini AI Quota FAQ</a></li>
            </ul>
          </div>

        </div>

        <!-- Footer Bottom Bar -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 Punjab Tianjin University of Technology (PTUT). All rights reserved.</p>
          <div class="flex items-center gap-6">
            <a href="#" class="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" class="hover:text-slate-300 transition-colors">Terms</a>
            <a href="#" class="hover:text-slate-300 transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      mobileMenuOpen: false
    };
  },
  computed: {
    isDashboard() {
      const path = this.$route.path;
      return path.includes('dashboard') || path.includes('sdashboard') || path.includes('tdashboard') || path.includes('adashboard') || path.includes('superadmindashboard');
    }
  }
};
</script>
