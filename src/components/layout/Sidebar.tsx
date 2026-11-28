import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  CalendarCheck,
  BookOpen,
  Briefcase,
  Award,
  Users,
  Calendar,
  Library,
  Home,
  Bus,
  AlertCircle,
  ShoppingBag,
  GraduationCap,
  Sparkles,
  FileText,
  BarChart2,
  CheckSquare,
  Settings,
  X,
  Lock,
  Bell,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange?: (tab: string) => void;
  setActiveTab?: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  setActiveTab,
  isOpen = false,
  onClose,
}) => {
  const { role } = useAuth();

  const handleSelectTab = (tabId: string) => {
    if (onTabChange) onTabChange(tabId);
    if (setActiveTab) setActiveTab(tabId);
    if (onClose) onClose();
  };

  // Role-aware navigation definitions
  const getNavItems = () => {
    switch (role) {
      case 'student':
        return [
          { id: 'landing', label: 'Home Landing', icon: Home },
          { id: 'login', label: 'Auth Sign In', icon: Lock },
          { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
          { id: 'notifications', label: 'Updates & Alerts', icon: Bell },
          { id: 'lms', label: 'Learning Portal (LMS)', icon: BookOpen },
          { id: 'placements', label: 'Placement Portal', icon: Briefcase },
          { id: 'scholarships', label: 'Scholarships', icon: Award },
          { id: 'ai_copilot', label: 'AI Campus Assistant', icon: Sparkles },
          { id: 'social', label: 'Campus Social Feed', icon: Users },
          { id: 'events', label: 'Events & Hackathons', icon: Calendar },
          { id: 'library', label: 'Digital Library', icon: Library },
          { id: 'hostel_transport', label: 'Hostel & Transport', icon: Bus },
          { id: 'marketplace', label: 'Student Marketplace', icon: ShoppingBag },
          { id: 'complaints', label: 'Complaints Portal', icon: AlertCircle },
          { id: 'alumni', label: 'Alumni Network', icon: GraduationCap },
        ];

      case 'faculty':
        return [
          { id: 'dashboard', label: 'Faculty Dashboard', icon: LayoutDashboard },
          { id: 'notifications', label: 'Updates & Alerts', icon: Bell },
          { id: 'attendance_manager', label: 'Class Attendance', icon: CalendarCheck },
          { id: 'ai_exam_gen', label: 'AI Question Generator', icon: Sparkles },
          { id: 'lms', label: 'Course Management', icon: BookOpen },
          { id: 'social', label: 'Announcements & Feed', icon: Users },
          { id: 'complaints', label: 'Grievances & Tickets', icon: AlertCircle },
        ];

      case 'placement_officer':
      case 'recruiter':
        return [
          { id: 'dashboard', label: 'Placement Cockpit', icon: LayoutDashboard },
          { id: 'notifications', label: 'Updates & Alerts', icon: Bell },
          { id: 'placements', label: 'Drive & Job Listings', icon: Briefcase },
          { id: 'ai_ats_scorer', label: 'AI ATS Resume Scorer', icon: Sparkles },
          { id: 'alumni', label: 'Alumni Referrals', icon: GraduationCap },
        ];

      case 'principal':
      case 'super_admin':
        return [
          { id: 'dashboard', label: 'Executive Analytics', icon: LayoutDashboard },
          { id: 'notifications', label: 'Updates & Alerts', icon: Bell },
          { id: 'admin_erp', label: 'Campus ERP & Users', icon: Settings },
          { id: 'placements', label: 'Placements Overview', icon: Briefcase },
          { id: 'complaints', label: 'Complaints Escalation', icon: AlertCircle },
          { id: 'social', label: 'Broadcast Notices', icon: Users },
        ];

      case 'parent':
        return [
          { id: 'dashboard', label: 'Parent Dashboard', icon: LayoutDashboard },
          { id: 'notifications', label: 'Updates & Alerts', icon: Bell },
          { id: 'hostel_transport', label: 'Hostel & Transport', icon: Home },
          { id: 'complaints', label: 'Direct Communication', icon: AlertCircle },
        ];

      case 'librarian':
        return [
          { id: 'library', label: 'Library Management', icon: Library },
          { id: 'notifications', label: 'Updates & Alerts', icon: Bell },
          { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
        ];

      case 'hostel_warden':
      case 'transport_manager':
        return [
          { id: 'hostel_transport', label: 'Hostel & Transport Hub', icon: Home },
          { id: 'notifications', label: 'Updates & Alerts', icon: Bell },
          { id: 'complaints', label: 'Maintenance Requests', icon: AlertCircle },
        ];

      default:
        return [
          { id: 'landing', label: 'Home Landing', icon: Home },
          { id: 'login', label: 'Auth Sign In', icon: Lock },
          { id: 'dashboard', label: 'Campus Dashboard', icon: LayoutDashboard },
          { id: 'notifications', label: 'Updates & Alerts', icon: Bell },
          { id: 'placements', label: 'Placements & Jobs', icon: Briefcase },
          { id: 'events', label: 'Campus Events', icon: Calendar },
          { id: 'ai_copilot', label: 'AI Assistant', icon: Sparkles },
        ];
    }
  };

  const navItems = getNavItems();

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between">
      <div className="space-y-1">
        <div className="flex items-center justify-between px-3 py-2 text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
          <span>Navigation Menu</span>
          {onClose && (
            <button onClick={onClose} className="md:hidden p-1 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* AI Campus Assistant Widget Promo Card */}
      <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-indigo-900 to-purple-950 text-white shadow-lg border border-indigo-800/50">
        <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>Gemini 3.6 Flash</span>
        </div>
        <h4 className="font-bold text-sm mt-1 text-white">Smart Study Copilot</h4>
        <p className="text-[11px] text-indigo-200 mt-1 leading-snug">
          Ask questions, summarize research papers, or generate practice quizzes instantly.
        </p>
        <button
          onClick={() => handleSelectTab('ai_copilot')}
          className="mt-3 w-full py-1.5 px-3 rounded-xl bg-white text-indigo-950 font-bold text-xs hover:bg-indigo-50 transition-colors"
        >
          Launch Assistant
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="w-64 flex-shrink-0 hidden md:block bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 transition-colors min-h-[calc(100vh-4rem)]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
          <aside className="relative w-64 bg-slate-50 dark:bg-slate-900 p-4 h-full shadow-2xl overflow-y-auto z-10 border-r border-slate-200 dark:border-slate-800">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
