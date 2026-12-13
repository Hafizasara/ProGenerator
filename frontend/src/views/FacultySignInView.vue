<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
      <div class="text-center space-y-2">
        <div class="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold text-xl mx-auto shadow-sm">
          <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 21a8 8 0 0116 0"/>
          </svg>
        </div>
        <h2 class="text-2xl font-extrabold text-slate-900">Faculty Sign In</h2>
        <p class="text-sm text-slate-600">Enter your email and invitation code to access the teacher dashboard</p>
      </div>

      <!-- Info Banner -->
      <div class="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3 rounded-xl flex items-start gap-2">
        <svg class="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <span class="text-sm">
          <strong>New Faculty?</strong> Use the invitation code provided by your administrator. The code is single-use and expires based on the duration set by your admin.
        </span>
      </div>

      <form @submit.prevent="handleSignIn" class="space-y-4">
        <div v-if="errorMessage" class="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl">
          {{ errorMessage }}
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Email Address</label>
          <input
            type="email"
            v-model="email"
            required
            class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-600 focus:border-amber-600 outline-none text-sm"
            placeholder="faculty@ptut.edu.pk"
            autocomplete="email"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Invitation Code</label>
          <input
            type="text"
            v-model="invitationCode"
            required
            maxlength="8"
            class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-600 focus:border-amber-600 outline-none text-sm font-mono tracking-widest text-center uppercase"
            placeholder="e.g. WUK99STU"
            autocomplete="one-time-code"
            @input="formatInvitationCode"
          />
          <p class="text-xs text-slate-400 mt-1 text-center">Enter the 8-character code provided by your administrator</p>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 text-white font-bold rounded-xl shadow-md transition-colors bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400"
        >
          <span v-if="loading" class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Signing in...
          </span>
          <span v-else>Sign In with Invitation Code</span>
        </button>
      </form>

      <div class="relative flex py-2 items-center">
        <div class="flex-grow border-t border-slate-200"></div>
        <span class="flex-shrink mx-4 text-xs text-slate-400 uppercase font-semibold">or</span>
        <div class="flex-grow border-t border-slate-200"></div>
      </div>

      <button
        type="button"
        @click="goToStandardLogin"
        class="w-full py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-sm flex items-center justify-center gap-3 transition-colors shadow-sm"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Standard Email/Password Login
      </button>

      <p class="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
        Didn't receive an invitation code?
        <router-link to="/contact" class="text-amber-600 font-semibold hover:underline">Contact Administration</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { supabase, getCurrentUserProfile, getDashboardPathForRole } from '../lib/supabase.js';
import { apiFetch } from '../lib/api.js';

export default {
  name: 'FacultySignInView',
  data() {
    return {
      email: '',
      invitationCode: '',
      loading: false,
      errorMessage: ''
    };
  },
  methods: {
    formatInvitationCode(e) {
      // Auto-format: uppercase, remove non-alphanumeric, max 8 chars
      let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (value.length > 8) value = value.slice(0, 8);
      this.invitationCode = value;
    },
    async handleSignIn() {
      this.errorMessage = '';
      this.loading = true;

      try {
        // Verify the invitation code with the backend
        const response = await apiFetch('/auth/verify-invite', {
          method: 'POST',
          body: JSON.stringify({
            email: this.email.trim(),
            code: this.invitationCode.trim()
          })
        });

        if (response.success) {
          if (response.session?.access_token && response.session?.refresh_token) {
            await supabase.auth.setSession({
              access_token: response.session.access_token,
              refresh_token: response.session.refresh_token
            });
          }

          const facultySession = response.faculty || {
            email: this.email.trim(),
            full_name: response.user?.user_metadata?.full_name || this.email.trim().split('@')[0],
            role: response.user?.user_metadata?.role || 'teacher',
            department: response.user?.user_metadata?.department || 'Computer Science'
          };
          try {
            localStorage.setItem('autoquiz_faculty_session', JSON.stringify(facultySession));
          } catch {
            // Ignore storage restrictions
          }

          const profile = await getCurrentUserProfile();
          const role = profile?.role || facultySession.role || 'teacher';
          this.$router.push(getDashboardPathForRole(role));
        } else {
          this.errorMessage = response.error || response.message || 'Invalid invitation code or email. Please check and try again.';
        }
      } catch (err) {
        this.errorMessage = err.message || 'Sign in failed. Please try again.';
      } finally {
        this.loading = false;
      }
    },
    goToStandardLogin() {
      this.$router.push('/login?role=teacher');
    }
  },
  mounted() {
    if (this.$route.query.email) {
      this.email = String(this.$route.query.email).trim();
    }
  }
}
</script>