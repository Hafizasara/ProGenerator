<template>
  <div class="relative w-full">
    <div class="h-60 w-full relative">
      <svg viewBox="0 0 500 220" class="w-full h-full overflow-visible select-none" @mouseleave="hoveredIndex = null">
        <defs>
          <linearGradient :id="'barGrad-' + uid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" :stop-color="primaryColor" />
            <stop offset="100%" :stop-color="secondaryColor" />
          </linearGradient>
        </defs>

        <!-- Minimal Dashed Gridlines (#F1F5F9) -->
        <g stroke="#F1F5F9" stroke-dasharray="4,4" stroke-width="1.5">
          <line x1="40" y1="20" x2="480" y2="20" />
          <line x1="40" y1="65" x2="480" y2="65" />
          <line x1="40" y1="110" x2="480" y2="110" />
          <line x1="40" y1="155" x2="480" y2="155" />
        </g>
        <line x1="40" y1="175" x2="480" y2="175" stroke="#E2E8F0" stroke-width="1.5" />

        <!-- Y Axis Ticks -->
        <g class="text-[10px] fill-slate-400 font-mono" text-anchor="end">
          <text x="32" y="24">{{ maxY }}</text>
          <text x="32" y="69">{{ Math.round(maxY * 0.75) }}</text>
          <text x="32" y="114">{{ Math.round(maxY * 0.5) }}</text>
          <text x="32" y="159">{{ Math.round(maxY * 0.25) }}</text>
          <text x="32" y="179">0</text>
        </g>

        <!-- Bars with top rounded corners rx="4" ry="4" -->
        <g v-for="(bar, idx) in calculatedBars" :key="'bar-' + idx" @mouseenter="hoveredIndex = idx">
          <!-- Background slot track (subtle #F8FAFC) -->
          <rect
            :x="bar.x"
            y="20"
            :width="barWidth"
            height="155"
            fill="#F8FAFC"
            rx="4"
          />
          <!-- Active filled bar -->
          <rect
            :x="bar.x"
            :y="bar.y"
            :width="barWidth"
            :height="bar.h"
            :fill="'url(#barGrad-' + uid + ')'"
            rx="4"
            class="transition-all duration-300 cursor-pointer"
            :opacity="hoveredIndex === null || hoveredIndex === idx ? 1 : 0.6"
          />
          <!-- Value on Top -->
          <text
            :x="bar.cx"
            :y="bar.y - 6"
            text-anchor="middle"
            class="text-[11px] font-bold font-mono tabular-nums transition-opacity"
            :class="hoveredIndex === idx ? 'fill-slate-900 font-extrabold' : 'fill-slate-500'"
          >
            {{ bar.displayValue }}
          </text>
          <!-- X-Axis Label -->
          <text
            :x="bar.cx"
            y="194"
            text-anchor="middle"
            class="text-xs font-semibold fill-slate-700"
          >
            {{ bar.label }}
          </text>
          <text
            v-if="bar.sub"
            :x="bar.cx"
            y="208"
            text-anchor="middle"
            class="text-[10px] fill-slate-400"
          >
            {{ bar.sub }}
          </text>
        </g>
      </svg>

      <!-- Interactive Hover Tooltip in Dark Slate (#0F172A) -->
      <div
        v-if="hoveredIndex !== null && calculatedBars[hoveredIndex]"
        class="absolute pointer-events-none z-20 px-3 py-1.5 bg-[#0F172A] text-white text-xs rounded-lg shadow-lg border border-slate-700 -translate-x-1/2 -translate-y-full transition-all duration-150"
        :style="{
          left: ((calculatedBars[hoveredIndex].cx / 500) * 100) + '%',
          top: Math.max(10, ((calculatedBars[hoveredIndex].y / 220) * 100) - 4) + '%'
        }"
      >
        <div class="font-bold text-white">{{ calculatedBars[hoveredIndex].label }}</div>
        <div class="text-indigo-300 font-mono tabular-nums text-[11px] font-semibold">
          {{ valuePrefix }}{{ calculatedBars[hoveredIndex].value }}{{ valueSuffix }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
let counter = 0;
export default {
  name: 'BarChart',
  props: {
    items: {
      type: Array,
      required: true
      // format: [{ label: 'CS-401', value: 88, sub: 'Operating Sys' }, ...]
    },
    primaryColor: {
      type: String,
      default: '#4F46E5' // Indigo (#4F46E5), Emerald (#10B981), Amber (#F59E0B)
    },
    secondaryColor: {
      type: String,
      default: '#818CF8'
    },
    valueSuffix: {
      type: String,
      default: ''
    },
    valuePrefix: {
      type: String,
      default: ''
    },
    max: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      uid: ++counter,
      hoveredIndex: null
    };
  },
  computed: {
    maxY() {
      if (this.max) return this.max;
      const values = this.items.map(i => Number(i.value) || 0);
      const computedMax = Math.max(...values, 10);
      return Math.ceil(computedMax / 10) * 10;
    },
    barWidth() {
      const count = this.items.length || 1;
      const available = 420;
      const w = Math.min(48, Math.max(20, (available / count) * 0.6));
      return w;
    },
    calculatedBars() {
      const totalWidth = 440;
      const count = this.items.length;
      if (count === 0) return [];
      const step = totalWidth / count;
      const startX = 40;
      const chartHeight = 155; // 175 - 20

      return this.items.map((item, idx) => {
        const val = Number(item.value) || 0;
        const h = Math.max(4, (val / this.maxY) * chartHeight);
        const x = startX + idx * step + (step - this.barWidth) / 2;
        const y = 175 - h;
        return {
          label: item.label,
          sub: item.sub || '',
          value: val,
          displayValue: `${this.valuePrefix}${val}${this.valueSuffix}`,
          x,
          y,
          h,
          cx: x + this.barWidth / 2
        };
      });
    }
  }
}
</script>

