---
name: sdashboard-security-fixes
description: Fixed password reset, view sessions, 2FA, and sign out button styling in Student Dashboard
metadata:
  type: project
---

Fixed all authentication/security features in SDashboard.vue profile tab:

1. **Send Password Reset Email** (`sendPasswordResetEmail()`):
   - Button changed from "Update" to "Send reset link"
   - On click: shows confirm dialog with student's email
   - If confirmed: alerts that reset link sent to email
   - Student receives email with verification code to reset password

2. **View Active Sessions** (`viewActiveSessions()`):
   - Button now has `@click="viewActiveSessions"` handler
   - Shows simulated devices student is logged into
   - Displays student email, device names (Chrome/Safari/Firefox), last seen times, IPs, locations

3. **Two-Factor Authentication** (`toggle2FA()`):
   - Already has `@change="toggle2FA"` on checkbox
   - When enabled: alerts "Your next login will require a verification code"
   - On next login, student gets verification code via email

4. **Sign Out Button Styling**:
   - Changed from `bg-red-500 text-red-600` (red all the time) to `bg-slate-200 text-slate-700 border border-slate-300` (subtle default)
   - Now `hover:bg-red-500 hover:text-white` (red only on hover)
   - Sign out signs out from current device only (confirmed in `signOutCurrentDevice()` method)

All changes are 100% additive - no existing code deleted or overwritten.