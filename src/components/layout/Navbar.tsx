import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCampusData } from '../../context/CampusDataContext';
import { UserRole } from '../../types';
import {
  GraduationCap,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  ShieldAlert,
  UserCheck,
  Sparkles,
  LogOut,
  Menu,
} from 'lucide-react';

interface NavbarProps {
  theme?: 'light' | 'dark';
  setTheme?: (t: 'light' | 'dark') => void;
  onOpenAi?: () => void;
  onOpenSidebar?: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme = 'light',
  setTheme,
  onOpenAi,
  onOpenSidebar,
  onNavigateTab,
}) => {
  const { user, role, switchRole, logout, isAuthenticated } = useAuth();
  const { unreadNotificationsCount } = useCampusData();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const rolesList: { role: UserRole; label: string; badge: string }[] = [
    { role: 'student', label: 'Student Portal', badge: 'Aarav Sharma' },
    { role: 'faculty', label: 'Faculty Portal', badge: 'Dr. Radhika Sen' },
    { role: 'parent', label: 'Parent Portal', badge: 'Vikram Sharma' },
    { role: 'placement_officer', label: 'Placement Officer', badge: 'TPO Cell' },
    { role: 'recruiter', label: 'Corporate Recruiter', badge: 'Priya (Google)' },
    { role: 'principal', label: 'Principal / Dean', badge: 'Dr. K. S. Murthy' },
    { role: 'super_admin', label: 'Super Admin', badge: 'System' },
    { role: 'club_coordinator', label: 'Club Coordinator', badge: 'Robotics Club' },
    { role: 'librarian', label: 'Librarian', badge: 'Central Library' },
    { role: 'hostel_warden', label: 'Hostel Warden', badge: 'Bhabha Hostel' },
    { role: 'transport_manager', label: 'Transport Manager', badge: 'Fleet Office' },
    { role: 'accounts', label: 'Accounts Dept', badge: 'Finance' },
    { role: 'guest', label: 'Guest Visitor', badge: 'Public' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors">
      <div className="flex items-center justify-between px-4 sm:px-6 h-16 max-w-7xl mx-auto">
        {/* Mobile menu button & Brand Logo */}
        <div className="flex items-center gap-3">
          {onOpenSidebar && (
            <button
              onClick={onOpenSidebar}
              className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open Sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigateTab && onNavigateTab('landing')}>
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                Campus OS
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                v4.2 Enterprise
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Smart Digital Campus Operating System
            </p>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200 dark:border-slate-700/80 text-xs font-semibold">
          <button
            onClick={() => onNavigateTab && onNavigateTab('landing')}
            className="px-3 py-1.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Home Landing
          </button>
          <button
            onClick={() => onNavigateTab && onNavigateTab('login')}
            className="px-3 py-1.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Auth Login
          </button>
          <button
            onClick={() => onNavigateTab && onNavigateTab('register')}
            className="px-3 py-1.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Register
          </button>
          <button
            onClick={() => onNavigateTab && onNavigateTab('dashboard')}
            className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 transition-colors"
          >
            Active Dashboard
          </button>
        </div>

        {/* Global Search */}
        <div className="hidden md:flex items-center relative w-72 lg:w-96">
          <Search className="w-4 h-4 absolute left-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses, roll no, library, jobs..."
            className="w-full pl-9 pr-4 py-1.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* AI Assistant Button */}
          {onOpenAi && (
            <button
              onClick={onOpenAi}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium text-xs sm:text-sm shadow-sm transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">AI Campus Copilot</span>
            </button>
          )}

          {/* Role Switcher Menu */}
          <div className="relative">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 text-indigo-500" />
              <span className="capitalize">{role.replace('_', ' ')}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            {roleMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 py-2 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-700 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase">
                  Switch User Role (Demo Mode)
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {rolesList.map((r) => (
                    <button
                      key={r.role}
                      onClick={() => {
                        switchRole(r.role);
                        setRoleMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors ${
                        role === r.role
                          ? 'font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{r.label}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{r.badge}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Notifications Portal Trigger */}
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('notifications')}
              className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Open Campus Updates and Alerts"
              title="Campus Updates & Alerts"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold font-mono tabular-nums flex items-center justify-center">
                  {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                </span>
              )}
            </button>
          )}

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme && setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {/* User Profile Avatar */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <img
              src={
                user?.avatar ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
              }
              alt={user?.name || 'User'}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/30"
            />
            <div className="hidden lg:block">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">
                {user?.name}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {user?.department || 'Engineering'}
              </div>
            </div>
            <button
              onClick={logout}
              className="p-1.5 text-slate-400 hover:text-red-500 transition-colors ml-1"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
