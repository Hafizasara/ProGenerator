<template>
  <div class="min-h-[85vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
      <div class="text-center space-y-2">
        <div class="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-xl mx-auto shadow-sm">
          AQ
        </div>
        <h2 class="text-2xl font-extrabold text-slate-900">Request Access</h2>
        <p class="text-sm text-slate-600">Register your PTUT account for AutoQuiz Pro</p>
      </div>

      <div class="bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs p-3 rounded-xl">
        ℹ️ Faculty accounts are provisioned upon Administrator invitation. Students must sign in using their official <strong>.ptut</strong> Google credentials.
      </div>

      <form @submit.prevent="handleSignup" class="space-y-4">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Full Name</label>
          <input type="text" v-model="form.name" required class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm" placeholder="Dr. Sarah Khan" />
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">PTUT Email Address</label>
          <input type="email" v-model="form.email" required class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm" placeholder="sarah.khan@ptut.edu.pk" />
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Role</label>
          <select v-model="form.role" class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm bg-white">
            <option value="student">Student (.ptut Google SSO)</option>
            <option value="teacher">Teacher (Requires Admin Invitation)</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">Password</label>
          <input type="password" v-model="form.password" required class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-sm" placeholder="••••••••" />
        </div>

        <button type="submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-colors">
          Submit Registration Request
        </button>
      </form>

      <p class="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
        Already have an account?
        <router-link to="/login" class="text-indigo-600 font-semibold hover:underline">Sign in</router-link>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SignupView',
  data() {
    return {
      form: {
        name: '',
        email: '',
        role: 'student',
        password: ''
      }
    };
  },
  methods: {
    handleSignup() {
      alert(`Registration request submitted for ${this.form.email} as ${this.form.role}.`);
      this.form.name = '';
      this.form.email = '';
      this.form.password = '';
    }
  }
}
</script>
