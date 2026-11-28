import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { VerifyEmailCard } from './VerifyEmailCard';
import { ShieldX, Lock, LogIn } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  onNavigateLogin?: () => void;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
  onNavigateLogin,
}) => {
  const { user, isAuthenticated, isEmailVerified } = useAuth();

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl backdrop-blur-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Authentication Required</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Please log in with your Campus OS credentials to access this portal page.
          </p>
          <button
            onClick={onNavigateLogin}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Go to Login Page</span>
          </button>
        </div>
      </div>
    );
  }

  // Check email verification
  if (!isEmailVerified && user.emailVerified === false) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <VerifyEmailCard />
      </div>
    );
  }

  // Check Role Permissions
  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-rose-200 dark:border-rose-500/30 shadow-xl backdrop-blur-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 flex items-center justify-center text-rose-600 dark:text-rose-400 mx-auto">
            <ShieldX className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">403 - Restricted Access</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Your role (<strong className="text-rose-600 dark:text-rose-300 uppercase">{user.role}</strong>) does not have authorization to view this section.
          </p>
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 text-[11px] text-rose-700 dark:text-rose-300">
            Allowed Roles for this Portal: {allowedRoles.map((r) => r.toUpperCase()).join(', ')}
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
