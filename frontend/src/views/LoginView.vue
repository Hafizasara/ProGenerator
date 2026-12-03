<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
      <div class="text-center space-y-2">
        <div class="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl mx-auto shadow-sm">
          AQ
        </div>
        <h2 class="text-2xl font-extrabold text-slate-900">Welcome Back</h2>
        <p class="text-sm text-slate-600">Sign in to your AutoQuiz Pro account</p>
      </div>

      <!-- Role selector tabs -->
      <div class="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
        <button
          type="button"
          @click="selectedRole = 'teacher'"
          :class="selectedRole === 'teacher' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'"
          class="py-2 rounded-lg transition-all"
        >
          Teacher
        </button>
        <button
          type="button"
          @click="selectedRole = 'student'"
          :class="selectedRole === 'student' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'"
          class="py-2 rounded-lg transition-all"
        >
          Student
        </button>
        <button
          type="button"
          @click="selectedRole = 'admin'"
          :class="selectedRole === 'admin' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'"
          class="py-2 rounded-lg transition-all"
        >
          Admin
        </button>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div v-if="errorMessage" class="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl">
          {{ errorMessage }}
        </div>
        <div v-if="selectedRole === 'student'" class="bg-teal-50 border border-teal-200 text-teal-800 text-xs p-3 rounded-xl flex items-center gap-2">
          <span>ℹ️</span> Students must sign in using their official <strong>.ptut</strong> Google account.
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Email Address</label>
          <input
            type="email"
            v-model="email"
            required
            class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm"
            :placeholder="selectedRole === 'student' ? 'student.id@ptut.edu.pk' : 'name@ptut.edu.pk'"
          />
        </div>

        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">Password</label>
            <router-link to="/contact" class="text-xs text-indigo-600 hover:underline">Forgot password?</router-link>
          </div>
          <input
            type="password"
            v-model="password"
            required
            class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          class="w-full py-3 text-white font-bold rounded-xl shadow-md transition-colors"
          :class="{
            'bg-indigo-600 hover:bg-indigo-700': selectedRole === 'teacher',
            'bg-teal-600 hover:bg-teal-700': selectedRole === 'student',
            'bg-amber-600 hover:bg-amber-700': selectedRole === 'admin'
          }"
        >
          Sign in as {{ selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1) }}
        </button>
      </form>

      <div v-if="selectedRole === 'student'" class="relative flex py-2 items-center">
        <div class="flex-grow border-t border-slate-200"></div>
        <span class="flex-shrink mx-4 text-xs text-slate-400 uppercase font-semibold">or</span>
        <div class="flex-grow border-t border-slate-200"></div>
      </div>

      <button
        v-if="selectedRole === 'student'"
        @click="handleGoogleLogin"
        class="w-full py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-sm flex items-center justify-center gap-3 transition-colors shadow-sm"
      >
        <svg class="w-5 h-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.73-4.96H1.18v3.15C3.15 21.32 7.23 24 12 24z"/>
          <path fill="#FBBC05" d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.6H1.18C.43 8.13 0 9.87 0 11.7c0 1.83.43 3.57 1.18 5.1l4.09-2.56z"/>
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.15 2.68 1.18 6.6l4.09 3.15c.95-2.85 3.6-4.96 6.73-4.96z"/>
        </svg>
        Sign in with Google (.ptut)
      </button>

      <p class="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
        Don't have an account?
        <router-link to="/signup" class="text-indigo-600 font-semibold hover:underline">Request access</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { supabase, getCurrentUserProfile } from '../lib/supabase.js';

export default {
  name: 'LoginView',
  data() {
    return {
      selectedRole: 'teacher',
      email: '',
      password: '',
      loading: false,
      errorMessage: ''
    };
  },
  methods: {
    routeByRole(role) {
      const r = (role || this.selectedRole || 'student').toLowerCase();
      if (r === 'teacher') {
        this.$router.push('/tdashboard');
      } else if (r === 'student') {
        this.$router.push('/sdashboard');
      } else if (r === 'admin') {
        this.$router.push('/adashboard');
      } else {
        this.$router.push('/superadmindashboard');
      }
    },
    async handleLogin() {
      this.errorMessage = '';
      this.loading = true;
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: this.email.trim(),
          password: this.password
        });
        if (error) {
          this.errorMessage = error.message;
          return;
        }
        const profile = await getCurrentUserProfile();
        const role = profile?.role || data.user?.user_metadata?.role || this.selectedRole;
        this.routeByRole(role);
      } catch (err) {
        this.errorMessage = err.message || 'Sign in failed. Please try again.';
      } finally {
        this.loading = false;
      }
    },
    async handleGoogleLogin() {
      this.errorMessage = '';
      this.loading = true;
      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: `${window.location.origin}/sdashboard`
          }
        });
        if (error) {
          this.errorMessage = error.message;
        }
      } catch (err) {
        this.errorMessage = err.message || 'Google sign in failed.';
      } finally {
        this.loading = false;
      }
    }
  },
  mounted() {
    if (this.$route.query.role) {
      const r = this.$route.query.role.toLowerCase();
      if (['teacher', 'student', 'admin'].includes(r)) {
        this.selectedRole = r;
      }
    }
  }
}
</script>
