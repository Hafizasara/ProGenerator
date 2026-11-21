<template>
  <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">

      <!-- Header -->
      <div class="flex items-start justify-between border-b border-slate-100 pb-4">
        <div>
          <span class="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-mono font-bold text-xs rounded mb-1 inline-block">
            {{ res.courseCode }} - {{ res.courseName }}
          </span>
          <h3 class="text-xl font-extrabold text-slate-900">{{ res.title }}</h3>
          <p class="text-xs text-slate-500 mt-0.5">Approved by: {{ res.teacher }} • Released on: {{ res.releasedOn }}</p>
        </div>
        <button @click="$emit('close')" class="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 text-lg">
          ✕
        </button>
      </div>

      <!-- Score Summary -->
      <div v-if="res.settings.resultReleased" class="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
        <div>
          <span class="text-slate-400 block font-medium">Marks Earned</span>
          <span class="font-extrabold text-indigo-600 font-mono text-base">{{ res.obtainedMarks }} / {{ res.totalMarks }}</span>
        </div>
        <div>
          <span class="text-slate-400 block font-medium">Percentage</span>
          <span class="font-extrabold text-slate-800 font-mono text-base">{{ res.percentage }}%</span>
        </div>
        <div>
          <span class="text-slate-400 block font-medium">Final Grade</span>
          <span class="font-extrabold text-emerald-600 font-mono text-base">{{ res.grade || 'N/A' }}</span>
        </div>
      </div>
      <div v-else class="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center text-sm font-semibold text-slate-500">
        Results have not been released by the instructor yet.
      </div>

      <!-- Teacher Feedback / Comments -->
      <div v-if="res.settings.feedbackReleased && res.settings.resultReleased" class="space-y-2 text-xs">
        <h4 class="font-bold text-slate-900 uppercase tracking-wider">Teacher Comments & Feedback</h4>
        <p class="text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 italic">
          "{{ res.feedback || 'No comments provided.' }}"
        </p>
      </div>

      <!-- Grading Breakdown -->
      <div v-if="res.settings.feedbackReleased && res.settings.resultReleased" class="space-y-2 text-xs">
        <h4 class="font-bold text-slate-900 uppercase tracking-wider">Grading Breakdown</h4>
        <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-1 font-mono text-[11px] text-slate-600">
          <div v-for="(breakdown, idx) in res.gradingBreakdown" :key="idx" class="flex justify-between border-b border-slate-200/50 pb-1">
            <span>{{ breakdown.item }}</span>
            <span>{{ breakdown.marks }} pts</span>
          </div>
        </div>
      </div>

      <!-- Question-by-Question Review (If enabled) -->
      <div v-if="res.settings.questionReviewEnabled && res.settings.resultReleased" class="space-y-3">
        <h4 class="font-bold text-slate-900 uppercase tracking-wider text-xs">Question Review</h4>
        <div v-for="(q, idx) in res.questions" :key="idx" class="border border-slate-100 rounded-xl p-4 bg-white space-y-2">
          <p class="text-sm font-semibold text-slate-800">{{ idx + 1 }}. {{ q.text }}</p>
          <div class="text-xs space-y-1">
            <p>Your Answer: <span class="font-medium text-slate-700">{{ q.studentAnswer }}</span></p>
            <p v-if="res.settings.answerKeyReleased" class="font-medium">
              Correct Answer: <span class="text-emerald-600">{{ q.correctAnswer }}</span>
            </p>
          </div>
        </div>
      </div>

      <div v-else-if="res.settings.resultReleased" class="text-xs text-slate-400 italic text-center py-4">
        Question-by-question review is disabled for this assessment.
      </div>

      <div class="pt-4 border-t border-slate-100 text-right">
        <button @click="$emit('close')" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl">
          Close Transcript
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ResultDetailModal',
  props: {
    res: {
      type: Object,
      required: true
    }
  }
}
</script>
