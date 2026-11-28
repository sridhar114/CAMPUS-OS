import React from 'react';
import {
  GraduationCap,
  ShieldCheck,
  UserCheck,
  Sparkles,
  ArrowRight,
  Lock,
  Award,
  Users,
  CheckCircle,
} from 'lucide-react';
import { UserRole } from '../types';

interface LandingPageProps {
  onSelectRoleLogin: (role: UserRole) => void;
  onNavigateRegister: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onSelectRoleLogin,
  onNavigateRegister,
}) => {
  return (
    <div className="relative min-h-[85vh] overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      {/* Subtle Ambient Accent Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-3/4 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Hero Banner */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
            <span>Campus OS v4.2 • Enterprise University Management</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
            Next-Gen University <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-cyan-600 to-purple-600 dark:from-indigo-400 dark:via-cyan-300 dark:to-purple-400">
              Authentication & Operating System
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Role-based zero-trust security with Firebase Authentication, instant OTP verification, multi-portal access control, and integrated academic workflows.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onSelectRoleLogin('student')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-sm shadow-lg shadow-indigo-600/25 transition-all active:scale-95 flex items-center gap-2"
            >
              <GraduationCap className="w-5 h-5" />
              <span>Student Portal Login</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onNavigateRegister}
              className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-white font-bold text-sm backdrop-blur-md transition-all active:scale-95 shadow-sm"
            >
              Create Account
            </button>
          </div>
        </div>

        {/* 3 Portal Role Gateway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Student Portal Card */}
          <div className="group relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-700 dark:text-indigo-400 uppercase bg-indigo-50 dark:bg-indigo-950/60 py-1 px-2.5 rounded-full border border-indigo-200 dark:border-indigo-800/50">
              ROLE: STUDENT
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-3 mb-2">Student Portal</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Access real-time course LMS, track attendance percentages, view exam grade sheets, register for campus placements, and apply for scholarships.
            </p>
            <button
              onClick={() => onSelectRoleLogin('student')}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-600/20 hover:bg-indigo-600 text-indigo-700 dark:text-indigo-200 hover:text-white font-semibold text-xs border border-indigo-200 dark:border-indigo-500/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Enter Student Gateway</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Faculty Portal Card */}
          <div className="group relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-cyan-400 dark:hover:border-cyan-500/50 shadow-sm hover:shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-600/20 border border-cyan-200 dark:border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
              <UserCheck className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-700 dark:text-cyan-400 uppercase bg-cyan-50 dark:bg-cyan-950/60 py-1 px-2.5 rounded-full border border-cyan-200 dark:border-cyan-800/50">
              ROLE: FACULTY
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-3 mb-2">Faculty Portal</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Manage class attendance registers, publish assignment grades, upload course materials, conduct AI exam generation, and track student research.
            </p>
            <button
              onClick={() => onSelectRoleLogin('faculty')}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-50 dark:bg-cyan-600/20 hover:bg-cyan-600 text-cyan-700 dark:text-cyan-200 hover:text-white font-semibold text-xs border border-cyan-200 dark:border-cyan-500/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Enter Faculty Gateway</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Admin Portal Card */}
          <div className="group relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-500/50 shadow-sm hover:shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-600/20 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-purple-700 dark:text-purple-400 uppercase bg-purple-50 dark:bg-purple-950/60 py-1 px-2.5 rounded-full border border-purple-200 dark:border-purple-800/50">
              ROLE: ADMINISTRATOR
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-3 mb-2">Administrator ERP</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              University-wide governance, user account provisioning, hostel/transport management, complaint ticketing resolution, and academic analytics.
            </p>
            <button
              onClick={() => onSelectRoleLogin('admin')}
              className="w-full py-2.5 px-4 rounded-xl bg-purple-50 dark:bg-purple-600/20 hover:bg-purple-600 text-purple-700 dark:text-purple-200 hover:text-white font-semibold text-xs border border-purple-200 dark:border-purple-500/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Enter Admin Gateway</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Security Features Showcase */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 shadow-sm backdrop-blur-xl grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
              <Lock className="w-4 h-4" />
              <span>Firebase Auth</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">Encrypted JWT session tokens & secure credential storage</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>Email & OTP</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">6-digit timed OTP verification & institutional email checks</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-purple-600 dark:text-purple-400 font-bold text-sm">
              <Users className="w-4 h-4" />
              <span>RBAC Isolation</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">Isolated route guards prevent unauthorized portal crossing</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
              <Award className="w-4 h-4" />
              <span>Firestore Sync</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">Real-time user profile sync & audit logs</p>
          </div>
        </div>
      </div>
    </div>
  );
};
