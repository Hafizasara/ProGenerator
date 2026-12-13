<template>
  <button
    type="button"
    :disabled="disabled || state === 'redirecting'"
    @click="onClick"
    class="w-full py-3 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-60 text-slate-700 font-semibold rounded-xl text-sm flex items-center justify-center gap-3 transition-colors shadow-sm"
  >
    <svg v-if="state !== 'redirecting'" class="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.73-4.96H1.18v3.15C3.15 21.32 7.23 24 12 24z"/>
      <path fill="#FBBC05" d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.6H1.18C.43 8.13 0 9.87 0 11.7c0 1.83.43 3.57 1.18 5.1l4.09-2.56z"/>
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.15 2.68 1.18 6.6l4.09 3.15c.95-2.85 3.6-4.96 6.73-4.96z"/>
    </svg>
    <svg v-else class="animate-spin h-5 w-5 text-slate-500" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
    <span>{{ label }}</span>
  </button>
</template>

<script>
import { signInWithGoogle } from '../lib/supabase.js';

export default {
  name: 'GoogleAuthButton',
  props: {
    // 'student' | 'teacher' — the portal the visitor picked BEFORE clicking.
    intendedRole: { type: String, default: 'student' },
    // 'in' => "Continue with Google" (login page), 'up' => "Sign up with Google".
    action: { type: String, default: 'in' },
    disabled: { type: Boolean, default: false }
  },
  emits: ['error', 'redirecting'],
  data() {
    return { state: 'idle' };
  },
  computed: {
    label() {
      if (this.state === 'redirecting') return 'Redirecting to Google…';
      return 'Continue with Google';
    }
  },
  methods: {
    async onClick() {
      if (this.state === 'redirecting') return;
      this.state = 'redirecting';
      this.$emit('redirecting');
      try {
        const { error } = await signInWithGoogle({ intendedRole: this.intendedRole });
        if (error) {
          this.state = 'idle';
          this.$emit('error', error.message);
        }
        // On success the browser navigates away to Supabase/Google; nothing else to do.
      } catch (err) {
        this.state = 'idle';
        this.$emit('error', err.message || 'Google sign-in failed. Please try again.');
      }
    }
  }
};
</script>
