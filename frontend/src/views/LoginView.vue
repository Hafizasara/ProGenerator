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
          :disabled="loading"
          class="w-full py-3 text-white font-bold rounded-xl shadow-md transition-colors disabled:opacity-60"
          :class="{
            'bg-indigo-600 hover:bg-indigo-700': selectedRole === 'teacher',
            'bg-teal-600 hover:bg-teal-700': selectedRole === 'student',
            'bg-amber-600 hover:bg-amber-700': selectedRole === 'admin'
          }"
        >
          {{ loading ? 'Signing in...' : 'Sign in as ' + selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1) }}
        </button>
      </form>

      <div class="relative flex py-2 items-center">
        <div class="flex-grow border-t border-slate-200"></div>
        <span class="flex-shrink mx-4 text-xs text-slate-400 uppercase font-semibold">or</span>
        <div class="flex-grow border-t border-slate-200"></div>
      </div>

      <GoogleAuthButton
        :intended-role="selectedRole"
        action="in"
        :disabled="loading"
        @error="errorMessage = $event"
      />

      <p class="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
        Don't have an account?
        <router-link to="/signup" class="text-indigo-600 font-semibold hover:underline">Request access</router-link>
      </p>
      <p class="text-center text-sm text-slate-500">
        Have an invitation code?
        <router-link to="/faculty-signin" class="text-amber-600 font-semibold hover:underline">Sign in with invitation code</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import GoogleAuthButton from '../components/GoogleAuthButton.vue';
import { supabase, getCurrentUserProfile, getDashboardPathForRole, signInWithGoogle } from '../lib/supabase.js';

export default {
  name: 'LoginView',
  components: {
    GoogleAuthButton
  },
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
      this.$router.push(getDashboardPathForRole(role || this.selectedRole || 'student'));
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
        const { error } = await signInWithGoogle({ intendedRole: this.selectedRole });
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
