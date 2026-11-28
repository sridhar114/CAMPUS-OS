import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Auth Pages
import { LandingPage } from './pages/LandingPage';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { VerifyEmailCard } from './components/auth/VerifyEmailCard';
import { UnauthorizedPage } from './pages/UnauthorizedPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SessionExpiredPage } from './pages/SessionExpiredPage';

// Dashboards
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { FacultyDashboard } from './components/dashboards/FacultyDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { PlacementDashboard } from './components/dashboards/PlacementDashboard';
import { ParentDashboard } from './components/dashboards/ParentDashboard';

// Portals
import { LmsPortal } from './components/portals/LmsPortal';
import { PlacementPortal } from './components/portals/PlacementPortal';
import { AiAssistantPortal } from './components/portals/AiAssistantPortal';
import { ScholarshipPortal } from './components/portals/ScholarshipPortal';
import { SocialNetworkPortal } from './components/portals/SocialNetworkPortal';
import { EventManagementPortal } from './components/portals/EventManagementPortal';
import { LibraryPortal } from './components/portals/LibraryPortal';
import { HostelTransportPortal } from './components/portals/HostelTransportPortal';
import { CampusMarketplacePortal } from './components/portals/CampusMarketplacePortal';
import { AlumniPortal } from './components/portals/AlumniPortal';
import { ComplaintPortal } from './components/portals/ComplaintPortal';
import { NotificationsPortal } from './components/portals/NotificationsPortal';

export function App() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'landing':
        return (
          <LandingPage
            onSelectRoleLogin={() => setActiveTab('login')}
            onNavigateRegister={() => setActiveTab('register')}
          />
        );

      case 'login':
        return (
          <div className="py-8">
            <LoginForm
              onNavigateRegister={() => setActiveTab('register')}
              onNavigateForgotPassword={() => setActiveTab('forgot_password')}
              onSuccessRedirect={() => setActiveTab('dashboard')}
            />
          </div>
        );

      case 'register':
        return (
          <div className="py-8">
            <RegisterForm
              onNavigateLogin={() => setActiveTab('login')}
              onSuccessRegistered={() => setActiveTab('verify_email')}
            />
          </div>
        );

      case 'forgot_password':
        return <ForgotPasswordPage onBackToLogin={() => setActiveTab('login')} />;

      case 'verify_email':
        return (
          <div className="py-12 flex items-center justify-center">
            <VerifyEmailCard onVerifiedSuccess={() => setActiveTab('dashboard')} />
          </div>
        );

      case 'unauthorized':
        return (
          <UnauthorizedPage
            onReturnHome={() => setActiveTab('dashboard')}
            onNavigateLogin={() => setActiveTab('login')}
          />
        );

      case 'session_expired':
        return <SessionExpiredPage onReAuthenticate={() => setActiveTab('login')} />;

      case 'dashboard':
        return (
          <ProtectedRoute onNavigateLogin={() => setActiveTab('login')}>
            {user?.role === 'faculty' && <FacultyDashboard />}
            {(user?.role === 'admin' || user?.role === 'principal' || user?.role === 'super_admin') && (
              <AdminDashboard />
            )}
            {(user?.role === 'placement_officer' || user?.role === 'recruiter') && (
              <PlacementDashboard />
            )}
            {user?.role === 'parent' && <ParentDashboard />}
            {user?.role === 'student' && (
              <StudentDashboard onNavigate={(tab) => setActiveTab(tab)} />
            )}
            {!user?.role && <StudentDashboard onNavigate={(tab) => setActiveTab(tab)} />}
          </ProtectedRoute>
        );

      case 'lms':
        return (
          <ProtectedRoute allowedRoles={['student', 'faculty', 'admin', 'principal', 'super_admin']} onNavigateLogin={() => setActiveTab('login')}>
            <LmsPortal />
          </ProtectedRoute>
        );

      case 'placement':
      case 'placements':
        return (
          <ProtectedRoute allowedRoles={['student', 'placement_officer', 'recruiter', 'admin', 'super_admin']} onNavigateLogin={() => setActiveTab('login')}>
            {user?.role === 'placement_officer' || user?.role === 'recruiter' ? (
              <PlacementDashboard />
            ) : (
              <PlacementPortal />
            )}
          </ProtectedRoute>
        );

      case 'ai-assistant':
      case 'ai_copilot':
      case 'ai_exam_gen':
      case 'ai_ats_scorer':
        return (
          <ProtectedRoute onNavigateLogin={() => setActiveTab('login')}>
            <AiAssistantPortal />
          </ProtectedRoute>
        );

      case 'scholarships':
        return (
          <ProtectedRoute allowedRoles={['student', 'admin', 'accounts', 'super_admin']} onNavigateLogin={() => setActiveTab('login')}>
            <ScholarshipPortal />
          </ProtectedRoute>
        );

      case 'social':
      case 'events':
        return (
          <ProtectedRoute onNavigateLogin={() => setActiveTab('login')}>
            <SocialNetworkPortal />
          </ProtectedRoute>
        );

      case 'library':
        return (
          <ProtectedRoute allowedRoles={['student', 'faculty', 'librarian', 'admin', 'super_admin']} onNavigateLogin={() => setActiveTab('login')}>
            <LibraryPortal />
          </ProtectedRoute>
        );

      case 'hostel-transport':
      case 'hostel_transport':
        return (
          <ProtectedRoute allowedRoles={['student', 'hostel_warden', 'transport_manager', 'admin', 'super_admin']} onNavigateLogin={() => setActiveTab('login')}>
            <HostelTransportPortal />
          </ProtectedRoute>
        );

      case 'marketplace':
        return (
          <ProtectedRoute onNavigateLogin={() => setActiveTab('login')}>
            <CampusMarketplacePortal />
          </ProtectedRoute>
        );

      case 'alumni':
        return (
          <ProtectedRoute onNavigateLogin={() => setActiveTab('login')}>
            <AlumniPortal />
          </ProtectedRoute>
        );

      case 'complaints':
        return (
          <ProtectedRoute onNavigateLogin={() => setActiveTab('login')}>
            <ComplaintPortal />
          </ProtectedRoute>
        );

      case 'notifications':
      case 'alerts':
        return (
          <ProtectedRoute
            allowedRoles={[
              'student',
              'faculty',
              'admin',
              'parent',
              'placement_officer',
              'recruiter',
              'club_coordinator',
              'librarian',
              'hostel_warden',
              'transport_manager',
              'accounts',
              'principal',
              'super_admin',
            ]}
            onNavigateLogin={() => setActiveTab('login')}
          >
            <NotificationsPortal onNavigate={(tab) => setActiveTab(tab)} />
          </ProtectedRoute>
        );

      case 'admin_erp':
        return (
          <ProtectedRoute allowedRoles={['admin', 'principal', 'super_admin']} onNavigateLogin={() => setActiveTab('login')}>
            <AdminDashboard />
          </ProtectedRoute>
        );

      case 'attendance_manager':
        return (
          <ProtectedRoute allowedRoles={['faculty', 'admin', 'principal', 'super_admin']} onNavigateLogin={() => setActiveTab('login')}>
            <FacultyDashboard />
          </ProtectedRoute>
        );

      default:
        return <NotFoundPage onReturnHome={() => setActiveTab('landing')} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors flex flex-col font-sans">
      <Navbar
        theme={theme}
        setTheme={setTheme}
        onOpenAi={() => setActiveTab('ai_copilot')}
        onOpenSidebar={() => setSidebarOpen(true)}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setSidebarOpen(false);
          }}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">{renderActiveView()}</div>
        </main>
      </div>
    </div>
  );
}

export default App;
