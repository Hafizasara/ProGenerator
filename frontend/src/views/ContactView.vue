<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
    <!-- Contact Hero -->
    <div class="text-center space-y-4">
      <span class="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">Contact Support</span>
      <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Get in Touch with PTUT IT</h1>
      <p class="max-w-2xl mx-auto text-lg text-slate-600 leading-relaxed">
        Need assistance with teacher access, course mapping, or student sign-in? Reach out to the administration.
      </p>
    </div>

    <!-- Contact Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Contact Details -->
      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
        <h3 class="text-2xl font-bold text-slate-900">Support Channels</h3>
        <div class="space-y-4 text-slate-600">
          <div class="flex items-start gap-3">
            <span class="text-xl">📧</span>
            <div>
              <strong class="block text-slate-900">Email Support</strong>
              <a href="mailto:support@ptut.edu.pk" class="text-indigo-600 hover:underline">support@ptut.edu.pk</a>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <span class="text-xl">🏛️</span>
            <div>
              <strong class="block text-slate-900">Office Location</strong>
              <p class="text-sm">Information Technology Directorate, PTUT Campus, Lahore</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <span class="text-xl">⏰</span>
            <div>
              <strong class="block text-slate-900">Working Hours</strong>
              <p class="text-sm">Monday – Friday: 9:00 AM – 5:00 PM (PKT)</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Message Form -->
      <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
        <h3 class="text-2xl font-bold text-slate-900">Send an Inquiry</h3>
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Your Name</label>
            <input type="text" v-model="form.name" required class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm" placeholder="Dr. Ali Ahmed" />
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">PTUT Email (.ptut / .edu.pk)</label>
            <input type="email" v-model="form.email" required class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm" placeholder="ali.ahmed@ptut.edu.pk" />
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Message</label>
            <textarea v-model="form.message" rows="4" required class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm resize-none" placeholder="Describe your request..."></textarea>
          </div>
          <button type="submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-colors">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { apiFetch } from '../lib/api.js';

export default {
  name: 'ContactView',
  data() {
    return {
      form: {
        name: '',
        email: '',
        message: ''
      },
      submitting: false
    };
  },
  methods: {
    async handleSubmit() {
      this.submitting = true;
      try {
        await apiFetch('/contact', {
          method: 'POST',
          body: JSON.stringify(this.form)
        });
        alert(`Thank you, ${this.form.name}. Your inquiry has been saved and sent to PTUT IT support.`);
        this.form.name = '';
        this.form.email = '';
        this.form.message = '';
      } catch (err) {
        alert(err.message || 'Failed to send inquiry. Please try again.');
      } finally {
        this.submitting = false;
      }
    }
  }
}
</script>
