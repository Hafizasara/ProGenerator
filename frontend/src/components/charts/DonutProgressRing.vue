<template>
  <div class="flex flex-col items-center justify-center p-2">
    <!-- SVG Donut Chart with 65% hollow center -->
    <div class="relative w-48 h-48 flex items-center justify-center">
      <svg viewBox="0 0 160 160" class="w-full h-full -rotate-90 select-none">
        <!-- Background track -->
        <circle
          cx="80"
          cy="80"
          r="58"
          fill="none"
          stroke="#F1F5F9"
          stroke-width="20"
        />

        <!-- Segments -->
        <circle
          v-for="(seg, idx) in calculatedSegments"
          :key="'seg-' + idx"
          cx="80"
          cy="80"
          r="58"
          fill="none"
          :stroke="seg.color"
          stroke-width="20"
          :stroke-dasharray="`${seg.dash} ${circumference}`"
          :stroke-dashoffset="seg.offset"
          class="transition-all duration-500 cursor-pointer hover:opacity-90"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = null"
        />
      </svg>

      <!-- Hollow Center (65% inner radius) displaying primary summary metric in bold Slate (#0F172A) -->
      <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
        <span class="text-2xl font-extrabold text-[#0F172A] font-mono tracking-tight tabular-nums">
          {{ displayCenterValue }}
        </span>
        <span class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          {{ displayCenterLabel }}
        </span>
      </div>
    </div>

    <!-- Chart Legend -->
    <div class="w-full mt-4 grid grid-cols-2 gap-2 text-xs">
      <div
        v-for="(seg, idx) in segments"
        :key="'legend-' + idx"
        class="flex items-center gap-2 p-1.5 rounded-lg transition-colors"
        :class="hoveredIndex === idx ? 'bg-slate-100/70 font-semibold' : ''"
      >
        <span class="w-2.5 h-2.5 rounded-full shrink-0" :style="{ backgroundColor: seg.color }"></span>
        <span class="text-slate-600 truncate flex-1">{{ seg.label }}</span>
        <span class="font-mono tabular-nums font-bold text-slate-800">{{ seg.value }}{{ valueSuffix }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DonutProgressRing',
  props: {
    segments: {
      type: Array,
      required: true
      // format: [{ label: 'Passed', value: 82, color: '#10B981' }, { label: 'In Progress', value: 12, color: '#4F46E5' }, { label: 'Needs Review', value: 6, color: '#F59E0B' }]
    },
    centerValue: {
      type: [String, Number],
      default: ''
    },
    centerLabel: {
      type: String,
      default: 'Passed'
    },
    valueSuffix: {
      type: String,
      default: '%'
    }
  },
  data() {
    return {
      circumference: 2 * Math.PI * 58, // radius = 58 (outer radius ~68, inner radius ~48, approx 65% hollow)
      hoveredIndex: null
    };
  },
  computed: {
    totalValue() {
      return this.segments.reduce((acc, s) => acc + (Number(s.value) || 0), 0) || 1;
    },
    displayCenterValue() {
      if (this.hoveredIndex !== null && this.segments[this.hoveredIndex]) {
        return `${this.segments[this.hoveredIndex].value}${this.valueSuffix}`;
      }
      if (this.centerValue) return this.centerValue;
      return `${this.segments[0]?.value || 0}${this.valueSuffix}`;
    },
    displayCenterLabel() {
      if (this.hoveredIndex !== null && this.segments[this.hoveredIndex]) {
        return this.segments[this.hoveredIndex].label;
      }
      return this.centerLabel;
    },
    calculatedSegments() {
      let cumulativeOffset = 0;
      return this.segments.map(seg => {
        const val = Number(seg.value) || 0;
        const fraction = val / this.totalValue;
        const dash = fraction * this.circumference;
        const offset = -cumulativeOffset;
        cumulativeOffset += dash;
        return {
          ...seg,
          dash,
          offset
        };
      });
    }
  }
}
</script>

