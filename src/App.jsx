import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Community from './pages/Community';
import Government from './pages/Government';
import Utilities from './pages/Utilities';
import Businesses from './pages/Businesses';
import Events from './pages/Events';
import Contact from './pages/Contact';
import Forms from './pages/Forms';
import Employment from './pages/Employment';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Mfa from './pages/Mfa';
import AdminLogin from './pages/admin/AdminLogin';
import RequireStaff from './components/admin/RequireStaff';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminContent from './pages/admin/AdminContent';
import AdminAgendas from './pages/admin/AdminAgendas';
import AdminMinutes from './pages/admin/AdminMinutes';
import AdminEvents from './pages/admin/AdminEvents';
import AdminJobs from './pages/admin/AdminJobs';
import AdminEmployees from './pages/admin/AdminEmployees';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/community" element={<Community />} />
      <Route path="/government" element={<Government />} />
      <Route path="/utilities" element={<Utilities />} />
      <Route path="/businesses" element={<Businesses />} />
      <Route path="/events" element={<Events />} />
      <Route path="/forms" element={<Forms />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/employment" element={<Employment />} />

      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<Mfa />} />

      <Route element={<RequireStaff />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/agendas" element={<AdminAgendas />} />
          <Route path="/admin/minutes" element={<AdminMinutes />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/jobs" element={<AdminJobs />} />
          <Route path="/admin/employees" element={<AdminEmployees />} />
        </Route>
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App