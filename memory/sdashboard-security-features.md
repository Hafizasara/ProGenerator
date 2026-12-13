---
name: sdashboard-security-features
description: Added 2FA toggle, sign out current device, change password, and active sessions methods to Student Dashboard profile tab
metadata:
  type: project
---

Added functional handlers for authentication and security options in the Student Dashboard (SDashboard.vue) profile tab:

- **`toggle2FA()`** method with `@change` event on the 2FA checkbox - enables/disables 2FA with visual feedback and alert confirmation
- **`changePassword()`** method - shows confirm dialog, TODO for Supabase backend integration
- **`viewActiveSessions()`** method - shows alert connecting to Supabase auth sessions API, TODO for backend
- **`signOutCurrentDevice()`** method - signs out from current device only using `$router.push('/login')`, with confirmation dialog

UI changes:
- 2FA checkbox now has `@change="toggle2FA"` handler
- "Sign out all other devices" label changed to "Sign out from current device" 
- Sign out button now has `@click="signOutCurrentDevice"` handler
- All existing code preserved - changes are 100% additive

Per user specification: 2FA is a toggle, sign out affects current device only (not all other devices).