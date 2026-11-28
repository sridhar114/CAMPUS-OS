import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, ArrowLeft, LogOut } from 'lucide-react';

interface UnauthorizedPageProps {
  onReturnHome: () => void;
  onNavigateLogin: () => void;
}

export const UnauthorizedPage: React.FC<UnauthorizedPageProps> = ({
  onReturnHome,
  onNavigateLogin,
}) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-rose-200 dark:border-rose-500/30 shadow-xl backdrop-blur-xl text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 flex items-center justify-center text-rose-600 dark:text-rose-400 mx-auto animate-pulse">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 py-1 px-3 rounded-full border border-rose-200 dark:border-rose-800/50">
            HTTP 403 • ACCESS DENIED
          </span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Unauthorized Access Attempt</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            You do not have the required role permissions to view this portal area.
          </p>
        </div>

        {user && (
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-left text-xs space-y-1">
            <div className="text-slate-600 dark:text-slate-400">
              Current Session User: <strong className="text-slate-900 dark:text-white">{user.name}</strong>
            </div>
            <div className="text-slate-600 dark:text-slate-400">
              Active Role: <strong className="text-indigo-600 dark:text-indigo-400 uppercase">{user.role}</strong>
            </div>
          </div>
        )}

        <div className="space-y-2.5">
          <button
            onClick={onReturnHome}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Permitted Dashboard</span>
          </button>

          <button
            onClick={() => {
              logout();
              onNavigateLogin();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium text-xs transition-colors flex items-center justify-center gap-2"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out & Switch Account Role</span>
          </button>
        </div>
      </div>
    </div>
  );
};
