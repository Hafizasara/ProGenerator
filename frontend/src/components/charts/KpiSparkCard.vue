<template>
  <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] flex flex-col justify-between hover:border-slate-300 transition-colors">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">{{ label }}</span>
      <span
        v-if="trend"
        :class="[
          trendType === 'up' ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' :
          trendType === 'warning' ? 'bg-amber-50 text-amber-700 border-amber-200/60' :
          trendType === 'down' ? 'bg-red-50 text-red-700 border-red-200/60' :
          'bg-indigo-50 text-indigo-700 border-indigo-200/60'
        ]"
        class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border"
      >
        {{ trend }}
      </span>
    </div>

    <div class="flex items-end justify-between gap-3">
      <div>
        <div class="text-[28px] leading-[32px] font-bold text-slate-900 font-mono tracking-tight tabular-nums">
          {{ value }}
        </div>
        <p v-if="subtext" class="text-xs text-slate-500 mt-1 line-clamp-1">{{ subtext }}</p>
      </div>

      <!-- Micro Sparkline SVG Line Chart -->
      <div v-if="sparkline && sparkline.length > 1" class="w-24 h-10 shrink-0">
        <svg :viewBox="'0 0 100 40'" class="w-full h-full overflow-visible">
          <defs>
            <linearGradient :id="'sparkGrad-' + uid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" :stop-color="sparkColor" stop-opacity="0.25" />
              <stop offset="100%" :stop-color="sparkColor" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <!-- Sparkline Gradient Area -->
          <path :d="areaPath" :fill="'url(#sparkGrad-' + uid + ')'" />
          <!-- Sparkline Monotone Curve (2.5px stroke) -->
          <path
            :d="linePath"
            fill="none"
            :stroke="sparkColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script>
let counter = 0;
export default {
  name: 'KpiSparkCard',
  props: {
    label: { type: String, required: true },
    value: { type: [String, Number], required: true },
    subtext: { type: String, default: '' },
    trend: { type: String, default: '' },
    trendType: {
      type: String,
      default: 'up', // 'up', 'down', 'warning', 'neutral'
      validator: (v) => ['up', 'down', 'warning', 'neutral'].includes(v)
    },
    sparkline: {
      type: Array,
      default: () => [12, 18, 15, 25, 22, 32, 28, 40]
    },
    color: {
      type: String,
      default: '#4F46E5' // Indigo (#4F46E5), Emerald (#10B981), Amber (#F59E0B)
    }
  },
  data() {
    return {
      uid: ++counter
    };
  },
  computed: {
    sparkColor() {
      if (this.color) return this.color;
      if (this.trendType === 'up') return '#10B981';
      if (this.trendType === 'warning') return '#F59E0B';
      if (this.trendType === 'down') return '#EF4444';
      return '#4F46E5';
    },
    normalizedPoints() {
      const data = this.sparkline;
      if (!data || data.length < 2) return [];
      const min = Math.min(...data);
      const max = Math.max(...data);
      const range = max - min || 1;
      const width = 100;
      const height = 36;
      const step = width / (data.length - 1);
      return data.map((val, idx) => ({
        x: idx * step,
        y: height - ((val - min) / range) * (height - 8) - 4
      }));
    },
    linePath() {
      const pts = this.normalizedPoints;
      if (pts.length === 0) return '';
      return pts.reduce((acc, pt, i, arr) => {
        if (i === 0) return `M ${pt.x} ${pt.y}`;
        const prev = arr[i - 1];
        const cx1 = prev.x + (pt.x - prev.x) / 2;
        const cy1 = prev.y;
        const cx2 = prev.x + (pt.x - prev.x) / 2;
        const cy2 = pt.y;
        return `${acc} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${pt.x} ${pt.y}`;
      }, '');
    },
    areaPath() {
      const pts = this.normalizedPoints;
      if (pts.length === 0) return '';
      const last = pts[pts.length - 1];
      const first = pts[0];
      return `${this.linePath} L ${last.x} 40 L ${first.x} 40 Z`;
    }
  }
}
</script>

