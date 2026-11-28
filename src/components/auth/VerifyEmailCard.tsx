import React, { useState } from 'react';
import { Mail, CheckCircle, RefreshCw, LogOut, ShieldAlert, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface VerifyEmailCardProps {
  onVerifiedSuccess?: () => void;
}

export const VerifyEmailCard: React.FC<VerifyEmailCardProps> = ({ onVerifiedSuccess }) => {
  const { user, resendVerification, verifyEmailNow, logout } = useAuth();
  const [isSending, setIsSending] = useState<boolean>(false);
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const [msg, setMsg] = useState<string | null>(null);

  const handleResend = async () => {
    if (!user?.email || resendCooldown > 0) return;
    setIsSending(true);
    setMsg(null);
    try {
      const res = await resendVerification(user.email);
      setMsg(res.message);
      setResendCooldown(60);
      const timer = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } finally {
      setIsSending(false);
    }
  };

  const handleConfirmVerified = async () => {
    await verifyEmailNow();
    if (onVerifiedSuccess) {
      onVerifiedSuccess();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl backdrop-blur-xl space-y-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 mx-auto animate-bounce">
        <Mail className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Verify Your Email Address</h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Campus OS requires institutional email verification before unlocking portal access.
        </p>
        <p className="text-xs font-mono font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 py-1.5 px-3 rounded-xl border border-amber-200 dark:border-amber-800/50 inline-block mt-1">
          {user?.email || 'student@campus.edu'}
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-left space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <ShieldAlert className="w-4 h-4 text-amber-500 dark:text-amber-400" />
          <span>Verification Protocol</span>
        </div>
        <ul className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1 list-disc list-inside">
          <li>Check your inbox for a verification link from Campus OS Security.</li>
          <li>Click the link in the email to activate your account.</li>
          <li>Return to this page or click 'I Have Verified' below.</li>
        </ul>
      </div>

      {msg && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
          {msg}
        </div>
      )}

      <div className="space-y-3">
        <button
          onClick={handleConfirmVerified}
          className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-semibold text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-4 h-4" />
          <span>I've Verified My Email (Continue)</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={handleResend}
          disabled={isSending || resendCooldown > 0}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium text-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSending ? 'animate-spin' : ''}`} />
          {resendCooldown > 0 ? `Resend email in ${resendCooldown}s` : 'Resend Verification Email'}
        </button>
      </div>

      <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80">
        <button
          onClick={logout}
          className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 flex items-center justify-center gap-1.5 mx-auto transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign out and use another account</span>
        </button>
      </div>
    </div>
  );
};
