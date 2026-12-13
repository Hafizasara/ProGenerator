<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-sm text-center space-y-5">
      <div class="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl mx-auto shadow-sm">
        AQ
      </div>

      <template v-if="errorMessage">
        <div class="space-y-2">
          <h2 class="text-xl font-extrabold text-slate-900">Google Sign-In Failed</h2>
          <p class="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3 leading-relaxed">
            {{ errorMessage }}
          </p>
        </div>
        <div class="flex items-center justify-center gap-3 pt-2">
          <router-link
            to="/login"
            class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
          >
            Back to Sign In
          </router-link>
          <router-link
            to="/signup"
            class="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
          >
            Back to Sign Up
          </router-link>
        </div>
      </template>

      <template v-else>
        <div class="flex flex-col items-center gap-3 py-2">
          <svg class="animate-spin h-7 w-7 text-indigo-600" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <h2 class="text-lg font-extrabold text-slate-900">Completing Google Sign-In…</h2>
          <p class="text-xs text-slate-500">{{ statusMessage }}</p>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import { supabase, ensureUserProfile, getDashboardPathForRole } from '../lib/supabase.js';

export default {
  name: 'AuthCallbackView',
  data() {
    return {
      statusMessage: 'Verifying your Supabase session and syncing profile...',
      errorMessage: ''
    };
  },
  methods: {
    getIntendedRole() {
      const queryRole = this.$route?.query?.role;
      let storedRole = null;
      try {
        storedRole = sessionStorage.getItem('aq_oauth_role');
        sessionStorage.removeItem('aq_oauth_role');
      } catch {
        storedRole = null;
      }
      return queryRole || storedRole || 'student';
    },
    getUrlError() {
      const hashParams = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
      const err = this.$route?.query?.error_description || this.$route?.query?.error || hashParams.get('error_description') || hashParams.get('error');
      return err ? String(err).replace(/\+/g, ' ') : '';
    },
    async resolveSession() {
      const { data: initial, error: initialErr } = await supabase.auth.getSession();
      if (initial?.session?.user) return initial.session;

      const code = this.$route?.query?.code;
      if (code) {
        const { data: exchanged, error: exchangeErr } = await supabase.auth.exchangeCodeForSession(String(code));
        if (exchanged?.session?.user) return exchanged.session;
        // If detectSessionInUrl already exchanged the single-use code concurrently, re-read session
        const { data: retry } = await supabase.auth.getSession();
        if (retry?.session?.user) return retry.session;
        if (exchangeErr) throw exchangeErr;
      }

      if (initialErr) throw initialErr;

      // Wait briefly for onAuthStateChange in case hash/URL processing finishes asynchronously
      return await new Promise((resolve) => {
        let settled = false;
        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
          if (!settled && session?.user) {
            settled = true;
            listener?.subscription?.unsubscribe();
            resolve(session);
          }
        });
        setTimeout(() => {
          if (!settled) {
            settled = true;
            listener?.subscription?.unsubscribe();
            resolve(null);
          }
        }, 3000);
      });
    }
  },
  async mounted() {
    const urlError = this.getUrlError();
    if (urlError) {
      this.errorMessage = urlError;
      return;
    }

    try {
      const session = await this.resolveSession();
      if (!session?.user) {
        this.errorMessage = 'Could not verify your Google session. Please check that the callback URL is allowed in Supabase Auth settings and try again.';
        return;
      }

      this.statusMessage = 'Syncing your PTUT profile and portal access...';
      const intendedRole = this.getIntendedRole();
      const profile = await ensureUserProfile(session.user, intendedRole);
      const targetPath = getDashboardPathForRole(
        profile?.role || session.user.user_metadata?.role || intendedRole
      );
      this.$router.replace(targetPath);
    } catch (err) {
      this.errorMessage = err?.message || 'Unable to complete Google sign-in.';
    }
  }
};
</script>

