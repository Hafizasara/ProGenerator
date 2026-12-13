<template>
  <div
    :class="[
      effectiveVariant === 'dark'
        ? 'bg-[#4F46E5] text-white shadow-sm aq-brand-dark'
        : 'bg-white text-[#0F172A] border border-[#E2E8F0] shadow-sm aq-brand-light',
      sizeClass
    ]"
    class="aq-brand-mark rounded-xl flex items-center justify-center shrink-0 select-none relative overflow-hidden transition-all"
  >
    <!-- University Logo (when provided) -->
    <img
      v-if="universityLogo"
      :src="universityLogo"
      alt="University Logo"
      class="absolute inset-0 w-full h-full object-cover opacity-90"
      style="z-index: 1;"
    />

    <!-- AutoQuiz Brand Mark (always rendered as base) -->
    <svg :viewBox="'0 0 100 100'" class="w-full h-full p-1.5" fill="none" xmlns="http://www.w3.org/2000/svg" :style="{ opacity: universityLogo ? 0.3 : 1 }">
      <!-- Monogram 'A' -->
      <path
        d="M20 72L36 28C36.6 26.2 38.4 25 40.5 25H43C45.1 25 46.9 26.2 47.5 28L57 54"
        :stroke="effectiveVariant === 'dark' ? '#FFFFFF' : '#0F172A'"
        stroke-width="8.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- Crossbar of 'A' -->
      <path
        d="M27 57H50"
        :stroke="effectiveVariant === 'dark' ? '#FFFFFF' : '#0F172A'"
        stroke-width="7.5"
        stroke-linecap="round"
      />

      <!-- Monogram 'Q' outer circle -->
      <path
        d="M62 30C52 30 45 38 45 50C45 62 52 70 62 70C72 70 79 62 79 50C79 38 72 30 62 30Z"
        :stroke="effectiveVariant === 'dark' ? '#FFFFFF' : '#4F46E5'"
        stroke-width="8"
        stroke-linejoin="round"
      />

      <!-- 4-point AI Star in Q Counter -->
      <path
        d="M62 44C62 47 65 50 68 50C65 50 62 53 62 56C62 53 59 50 56 50C59 50 62 47 62 44Z"
        :fill="effectiveVariant === 'dark' ? '#EEF2FF' : '#4F46E5'"
      />

      <!-- Emerald-Teal Checkmark Tail (#10B981) -->
      <path
        d="M68 62L76 70L89 54"
        stroke="#10B981"
        stroke-width="7.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>

    <!-- University logo indicator (small badge) -->
    <span v-if="universityLogo" class="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center" title="University branded">
      <svg class="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </span>
  </div>
</template>

<script>
import { isNightMode } from '../lib/theme.js';

export default {
  name: 'AQBrandMark',
  props: {
    variant: {
      type: String,
      default: 'dark', // 'dark' (indigo bg) or 'light' (white bg)
      validator: (v) => ['dark', 'light'].includes(v)
    },
    size: {
      type: String,
      default: 'md' // 'sm' (32px), 'md' (40px), 'lg' (48px), 'xl' (56px)
    },
    respectNightMode: {
      type: Boolean,
      default: true
    },
    universityLogo: {
      type: String,
      default: ''
    }
  },
  computed: {
    effectiveVariant() {
      if (this.respectNightMode && isNightMode.value) {
        return 'light';
      }
      return this.variant;
    },
    sizeClass() {
      switch (this.size) {
        case 'sm': return 'w-8 h-8';
        case 'lg': return 'w-12 h-12';
        case 'xl': return 'w-14 h-14';
        case 'md':
        default: return 'w-10 h-10';
      }
    }
  }
}
</script>

