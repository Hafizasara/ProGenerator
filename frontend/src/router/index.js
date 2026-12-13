import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';
import ServicesView from '../views/ServicesView.vue';
import PricingView from '../views/PricingView.vue';
import ContactView from '../views/ContactView.vue';
import LoginView from '../views/LoginView.vue';
import SignupView from '../views/SignupView.vue';
import FacultySignInView from '../views/FacultySignInView.vue';
import AuthCallbackView from '../views/AuthCallbackView.vue';

// Dashboard Views
import SDashboard from '../views/dashboards/SDashboard.vue';
import TDashboard from '../views/dashboards/TDashboard.vue';
import ADashboard from '../views/dashboards/ADashboard.vue';
import SADashboard from '../views/dashboards/SADashboard.vue';
import HODDashboard from '../views/dashboards/HODDashboard.vue';

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/about', name: 'About', component: AboutView },
  { path: '/services', name: 'Services', component: ServicesView },
  { path: '/pricing', name: 'Pricing', component: PricingView },
  { path: '/contact', name: 'Contact', component: ContactView },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/signup', name: 'Signup', component: SignupView },
  { path: '/faculty-signin', name: 'FacultySignIn', component: FacultySignInView },
  { path: '/auth/callback', name: 'AuthCallback', component: AuthCallbackView },

  // Updated Dashboard Routes
  { path: '/sdashboard', name: 'SDashboard', component: SDashboard },
  { path: '/tdashboard', name: 'TDashboard', component: TDashboard },
  { path: '/adashboard', name: 'ADashboard', component: ADashboard },
  { path: '/superadmindashboard', name: 'SADashboard', component: SADashboard },
  { path: '/hoddashboard', name: 'HODDashboard', component: HODDashboard }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
