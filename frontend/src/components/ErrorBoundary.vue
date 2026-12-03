<template>
  <div v-if="error" class="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
    <div class="max-w-2xl w-full bg-white border border-red-200 rounded-xl shadow-sm p-6 space-y-4">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-lg bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0 font-bold text-lg">
          !
        </div>
        <div class="min-w-0 flex-1">
          <h2 class="text-lg font-bold text-slate-900">Something went wrong rendering this view</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Caught by ErrorBoundary<span v-if="errorInfo"> ({{ errorInfo }})</span>
          </p>
        </div>
      </div>

      <div class="bg-red-50/70 border border-red-200 rounded-lg p-3.5 text-xs font-mono text-red-800 whitespace-pre-wrap break-words">
        {{ error.message || String(error) }}
      </div>

      <details v-if="error.stack" class="text-xs">
        <summary class="cursor-pointer font-semibold text-slate-600 hover:text-slate-900">Stack trace</summary>
        <pre class="mt-2 p-3 bg-slate-900 text-slate-200 rounded-lg overflow-x-auto text-[11px] leading-relaxed">{{ error.stack }}</pre>
      </details>

      <div class="flex items-center gap-3 pt-2">
        <button
          @click="resetError"
          class="h-[38px] px-4 bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-semibold rounded-lg transition-colors"
        >
          Retry Render
        </button>
        <router-link
          to="/"
          @click="resetError"
          class="h-[38px] px-4 inline-flex items-center border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
        >
          Go Home
        </router-link>
      </div>
    </div>
  </div>
  <slot v-else />
</template>

<script>
export default {
  name: 'ErrorBoundary',
  data() {
    return {
      error: null,
      errorInfo: ''
    };
  },
  errorCaptured(err, instance, info) {
    this.error = err instanceof Error ? err : new Error(String(err));
    this.errorInfo = info || '';
    console.error('[ErrorBoundary]', err, info);
    return false;
  },
  methods: {
    resetError() {
      this.error = null;
      this.errorInfo = '';
    }
  }
};
</script>

