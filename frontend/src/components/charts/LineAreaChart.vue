<template>
  <div class="relative w-full">
    <div class="h-60 w-full relative">
      <svg viewBox="0 0 500 220" class="w-full h-full overflow-visible select-none" @mouseleave="hoveredIndex = null">
        <defs>
          <!-- 20% Vertical Gradient Fill according to specification -->
          <linearGradient :id="'lineGrad-' + uid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" :stop-color="lineColor" stop-opacity="0.20" />
            <stop offset="100%" :stop-color="lineColor" stop-opacity="0.0" />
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

        <!-- Benchmark / Second Series Line (e.g. Class Average) if provided -->
        <g v-if="secondaryPointsPath">
          <path
            :d="secondaryPointsPath"
            fill="none"
            stroke="#94A3B8"
            stroke-width="2"
            stroke-dasharray="4,4"
          />
        </g>

        <!-- Subtle 20% Area Gradient -->
        <path :d="areaPath" :fill="'url(#lineGrad-' + uid + ')'" />

        <!-- Smooth Monotone Curve (2.5px stroke) -->
        <path
          :d="linePath"
          fill="none"
          :stroke="lineColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- Active Data Point Nodes -->
        <g v-for="(pt, idx) in points" :key="'node-' + idx" @mouseenter="hoveredIndex = idx">
          <!-- Pulse / Target Area -->
          <circle
            :cx="pt.x"
            :cy="pt.y"
            r="12"
            fill="transparent"
            class="cursor-pointer"
          />
          <!-- Outer Ring -->
          <circle
            :cx="pt.x"
            :cy="pt.y"
            :r="hoveredIndex === idx ? 7 : 5"
            fill="#FFFFFF"
            :stroke="lineColor"
            stroke-width="2.5"
            class="transition-all duration-200 cursor-pointer shadow-sm"
          />
          <!-- Center Dot -->
          <circle
            :cx="pt.x"
            :cy="pt.y"
            :r="hoveredIndex === idx ? 3.5 : 2"
            :fill="lineColor"
          />
          <!-- Value Label -->
          <text
            :x="pt.x"
            :y="pt.y - 10"
            text-anchor="middle"
            class="text-[11px] font-mono tabular-nums font-bold transition-opacity"
            :class="hoveredIndex === idx ? 'fill-slate-900 font-extrabold' : 'fill-slate-500'"
          >
            {{ valuePrefix }}{{ pt.value }}{{ valueSuffix }}
          </text>
          <!-- X-Axis Label -->
          <text
            :x="pt.x"
            y="194"
            text-anchor="middle"
            class="text-xs font-semibold fill-slate-700"
          >
            {{ pt.label }}
          </text>
          <text
            v-if="pt.sub"
            :x="pt.x"
            y="208"
            text-anchor="middle"
            class="text-[10px] fill-slate-400"
          >
            {{ pt.sub }}
          </text>
        </g>
      </svg>

      <!-- Hover Tooltip in Dark Slate (#0F172A) -->
      <div
        v-if="hoveredIndex !== null && points[hoveredIndex]"
        class="absolute pointer-events-none z-20 px-3 py-1.5 bg-[#0F172A] text-white text-xs rounded-lg shadow-lg border border-slate-700 -translate-x-1/2 -translate-y-full transition-all duration-150"
        :style="{
          left: ((points[hoveredIndex].x / 500) * 100) + '%',
          top: Math.max(10, ((points[hoveredIndex].y / 220) * 100) - 6) + '%'
        }"
      >
        <div class="font-bold text-white">{{ points[hoveredIndex].label }}</div>
        <div class="text-emerald-300 font-mono tabular-nums text-[11px] font-semibold">
          Score: {{ valuePrefix }}{{ points[hoveredIndex].value }}{{ valueSuffix }}
        </div>
        <div v-if="secondarySeries && secondarySeries[hoveredIndex] !== undefined" class="text-slate-300 font-mono tabular-nums text-[10px]">
          Avg: {{ secondarySeries[hoveredIndex] }}{{ valueSuffix }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
let counter = 0;
export default {
  name: 'LineAreaChart',
  props: {
    items: {
      type: Array,
      required: true
      // format: [{ label: 'Wk 1', value: 72, sub: 'Quiz 1' }, ...]
    },
    secondarySeries: {
      type: Array,
      default: null // [70, 75, 78, ...]
    },
    lineColor: {
      type: String,
      default: '#10B981' // Emerald (#10B981) for Student, Indigo (#4F46E5) for Teachers
    },
    valueSuffix: {
      type: String,
      default: '%'
    },
    valuePrefix: {
      type: String,
      default: ''
    },
    max: {
      type: Number,
      default: 100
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
    points() {
      const count = this.items.length;
      if (count === 0) return [];
      const startX = 60;
      const endX = 460;
      const totalWidth = endX - startX;
      const step = count > 1 ? totalWidth / (count - 1) : 0;
      const chartHeight = 155; // 175 - 20

      return this.items.map((item, idx) => {
        const val = Number(item.value) || 0;
        const x = count === 1 ? (startX + endX) / 2 : startX + idx * step;
        const y = 175 - (val / this.maxY) * chartHeight;
        return {
          label: item.label,
          sub: item.sub || '',
          value: val,
          x,
          y
        };
      });
    },
    linePath() {
      const pts = this.points;
      if (pts.length === 0) return '';
      if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
      // Monotone cubic bezier
      return pts.reduce((acc, pt, i, arr) => {
        if (i === 0) return `M ${pt.x} ${pt.y}`;
        const prev = arr[i - 1];
        const cx1 = prev.x + (pt.x - prev.x) * 0.45;
        const cy1 = prev.y;
        const cx2 = prev.x + (pt.x - prev.x) * 0.55;
        const cy2 = pt.y;
        return `${acc} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${pt.x} ${pt.y}`;
      }, '');
    },
    areaPath() {
      const pts = this.points;
      if (pts.length === 0) return '';
      const first = pts[0];
      const last = pts[pts.length - 1];
      return `${this.linePath} L ${last.x} 175 L ${first.x} 175 Z`;
    },
    secondaryPointsPath() {
      if (!this.secondarySeries || this.secondarySeries.length === 0) return null;
      const pts = this.points;
      const chartHeight = 155;
      const secPts = pts.map((p, idx) => {
        const val = Number(this.secondarySeries[idx]) || 0;
        return {
          x: p.x,
          y: 175 - (val / this.maxY) * chartHeight
        };
      });
      return secPts.reduce((acc, pt, i, arr) => {
        if (i === 0) return `M ${pt.x} ${pt.y}`;
        const prev = arr[i - 1];
        const cx1 = prev.x + (pt.x - prev.x) * 0.45;
        const cy1 = prev.y;
        const cx2 = prev.x + (pt.x - prev.x) * 0.55;
        const cy2 = pt.y;
        return `${acc} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${pt.x} ${pt.y}`;
      }, '');
    }
  }
}
</script>

