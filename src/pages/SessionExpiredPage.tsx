import React from 'react';
import { Clock, LogIn } from 'lucide-react';

interface SessionExpiredPageProps {
  onReAuthenticate: () => void;
}

export const SessionExpiredPage: React.FC<SessionExpiredPageProps> = ({ onReAuthenticate }) => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-amber-200 dark:border-amber-500/30 shadow-xl backdrop-blur-xl text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400 mx-auto">
          <Clock className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 py-1 px-3 rounded-full border border-amber-200 dark:border-amber-800/50">
            SECURITY TIMEOUT
          </span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Session Expired</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Your active Campus OS authentication token has expired. Please re-authenticate to verify your identity.
          </p>
        </div>

        <button
          onClick={onReAuthenticate}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          <span>Re-Authenticate Session</span>
        </button>
      </div>
    </div>
  );
};
