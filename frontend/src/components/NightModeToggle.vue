<template>
  <button
    type="button"
    @click="toggle"
    :aria-pressed="nightMode"
    :title="nightMode ? 'Switch to Day Mode' : 'Switch to Night Mode'"
    :class="[
      compact
        ? 'h-[36px] px-2.5 rounded-lg text-xs font-semibold gap-1.5'
        : 'h-[38px] px-3.5 rounded-lg text-xs font-semibold gap-2',
      nightMode
        ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-600 shadow-sm'
        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 shadow-2xs'
    ]"
    class="inline-flex items-center justify-center transition-all cursor-pointer select-none shrink-0"
  >
    <!-- Sun Icon (shown when night mode is active to switch back to day) -->
    <svg v-if="nightMode" class="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
    <!-- Moon Icon (shown when light mode is active to switch to night) -->
    <svg v-else class="w-4 h-4 text-indigo-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
    <span v-if="!iconOnly">{{ nightMode ? 'Day Mode' : 'Night Mode' }}</span>
  </button>
</template>

<script>
import { isNightMode, toggleNightMode } from '../lib/theme.js';

export default {
  name: 'NightModeToggle',
  props: {
    compact: {
      type: Boolean,
      default: false
    },
    iconOnly: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    nightMode() {
      return isNightMode.value;
    }
  },
  methods: {
    toggle() {
      toggleNightMode();
    }
  }
};
</script>

