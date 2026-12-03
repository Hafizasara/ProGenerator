<template>
  <div
    :class="[
      variant === 'dark' ? 'bg-[#4F46E5] text-white shadow-sm' : 'bg-white text-[#0F172A] border border-[#E2E8F0] shadow-sm',
      sizeClass
    ]"
    class="rounded-xl flex items-center justify-center shrink-0 select-none relative overflow-hidden transition-transform"
  >
    <svg :viewBox="'0 0 100 100'" class="w-full h-full p-1.5" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Monogram 'A' -->
      <path
        d="M20 72L36 28C36.6 26.2 38.4 25 40.5 25H43C45.1 25 46.9 26.2 47.5 28L57 54"
        :stroke="variant === 'dark' ? '#FFFFFF' : '#0F172A'"
        stroke-width="8.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- Crossbar of 'A' -->
      <path
        d="M27 57H50"
        :stroke="variant === 'dark' ? '#FFFFFF' : '#0F172A'"
        stroke-width="7.5"
        stroke-linecap="round"
      />

      <!-- Monogram 'Q' outer circle -->
      <path
        d="M62 30C52 30 45 38 45 50C45 62 52 70 62 70C72 70 79 62 79 50C79 38 72 30 62 30Z"
        :stroke="variant === 'dark' ? '#FFFFFF' : '#4F46E5'"
        stroke-width="8"
        stroke-linejoin="round"
      />

      <!-- 4-point AI Star in Q Counter -->
      <path
        d="M62 44C62 47 65 50 68 50C65 50 62 53 62 56C62 53 59 50 56 50C59 50 62 47 62 44Z"
        :fill="variant === 'dark' ? '#EEF2FF' : '#4F46E5'"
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
  </div>
</template>

<script>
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
    }
  },
  computed: {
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

