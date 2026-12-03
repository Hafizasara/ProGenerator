<template>
  <div class="space-y-3">
    <div class="flex items-center justify-between text-xs text-slate-500 pb-1 border-b border-slate-100">
      <span class="font-semibold text-slate-700">Cognitive Level / Topic</span>
      <div class="flex items-center gap-1.5 text-[11px]">
        <span>Low</span>
        <span class="w-3 h-3 rounded" :class="accent === 'indigo' ? 'bg-indigo-100' : 'bg-emerald-100'"></span>
        <span class="w-3 h-3 rounded" :class="accent === 'indigo' ? 'bg-indigo-300' : 'bg-emerald-300'"></span>
        <span class="w-3 h-3 rounded" :class="accent === 'indigo' ? 'bg-indigo-500' : 'bg-emerald-500'"></span>
        <span class="w-3 h-3 rounded" :class="accent === 'indigo' ? 'bg-indigo-700' : 'bg-emerald-700'"></span>
        <span>Mastery</span>
      </div>
    </div>

    <div class="space-y-2">
      <div
        v-for="(row, idx) in matrix"
        :key="'row-' + idx"
        class="flex items-center gap-3 text-xs"
      >
        <span class="w-28 text-slate-700 font-medium truncate shrink-0">{{ row.topic }}</span>
        <div class="flex-1 grid grid-cols-4 gap-1.5">
          <div
            v-for="(score, sIdx) in row.scores"
            :key="'score-' + sIdx"
            :class="getIntensityClass(score)"
            class="h-7 rounded-md flex items-center justify-center font-mono tabular-nums font-bold text-[11px] transition-transform hover:scale-105 cursor-pointer shadow-2xs"
            :title="`${row.topic} (${levels[sIdx]}): ${score}%`"
          >
            {{ score }}%
          </div>
        </div>
      </div>
    </div>

    <!-- Levels Legend -->
    <div class="grid grid-cols-4 gap-1.5 text-[10px] text-slate-400 font-medium pl-31 text-center">
      <span v-for="(lvl, idx) in levels" :key="'lvl-' + idx" class="truncate">{{ lvl }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TopicHeatmap',
  props: {
    matrix: {
      type: Array,
      default: () => [
        { topic: 'Algorithms', scores: [92, 85, 78, 88] },
        { topic: 'Data Structs', scores: [88, 90, 82, 74] },
        { topic: 'Databases', scores: [95, 84, 89, 91] },
        { topic: 'OS & Concurr.', scores: [80, 72, 68, 64] },
      ]
    },
    levels: {
      type: Array,
      default: () => ['Recall', 'Understand', 'Apply', 'Analyze']
    },
    accent: {
      type: String,
      default: 'emerald' // 'emerald' or 'indigo'
    }
  },
  methods: {
    getIntensityClass(score) {
      if (this.accent === 'indigo') {
        if (score >= 85) return 'bg-indigo-700 text-white';
        if (score >= 75) return 'bg-indigo-500 text-white';
        if (score >= 65) return 'bg-indigo-300 text-slate-900';
        return 'bg-indigo-100 text-slate-700';
      }
      // Emerald 4-step scale: 100, 300, 500, 700
      if (score >= 85) return 'bg-emerald-700 text-white';
      if (score >= 75) return 'bg-emerald-500 text-white';
      if (score >= 65) return 'bg-emerald-300 text-slate-900';
      return 'bg-emerald-100 text-slate-700';
    }
  }
}
</script>

