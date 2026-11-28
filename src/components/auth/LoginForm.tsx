import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { RoleSelector } from './RoleSelector';
import { GoogleButton } from './GoogleButton';
import { OTPInput } from './OTPInput';
import { UserRole } from '../../types';
import { loginSchema } from '../../utils/validation';
import { Eye, EyeOff, Lock, Mail, ArrowRight, KeyRound, Sparkles, AlertCircle } from 'lucide-react';

interface LoginFormProps {
  onNavigateRegister: () => void;
  onNavigateForgotPassword: () => void;
  onSuccessRedirect: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onNavigateRegister,
  onNavigateForgotPassword,
  onSuccessRedirect,
}) => {
  const { loginWithEmail, loginWithGoogle, sendOtp, verifyOtp, isLoading, authError, clearError } = useAuth();

  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [authMethod, setAuthMethod] = useState<'password' | 'otp'>('password');
  const [email, setEmail] = useState<string>('student@campus.edu');
  const [password, setPassword] = useState<string>('CampusOS#2026');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);

  // OTP State
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [activeOtpCode, setActiveOtpCode] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);

  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    clearError();
    setFormError(null);
    if (role === 'student') setEmail('student@campus.edu');
    else if (role === 'faculty') setEmail('faculty@campus.edu');
    else if (role === 'admin') setEmail('admin@campus.edu');
  };

  const handlePasswordLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    clearError();

    // Zod validation
    const valResult = loginSchema.safeParse({ email, password, rememberMe });
    if (!valResult.success) {
      setFormError(valResult.error.issues[0]?.message || 'Invalid login details.');
      return;
    }

    const res = await loginWithEmail(email, password, selectedRole);
    if (res.success) {
      onSuccessRedirect();
    }
  };

  const handleSendOtpClick = async () => {
    setFormError(null);
    clearError();

    if (!email || !email.includes('@')) {
      setFormError('Please provide a valid institutional email address to send OTP.');
      return;
    }

    const res = await sendOtp(email, selectedRole);
    if (res.success) {
      setOtpSent(true);
      setActiveOtpCode(res.otpCode);
    }
  };

  const handleVerifyOtp = async (code: string) => {
    setFormError(null);
    clearError();

    const res = await verifyOtp(email, code, selectedRole);
    if (res.success) {
      onSuccessRedirect();
    }
  };

  const handleGoogleSignIn = async () => {
    setFormError(null);
    clearError();

    const res = await loginWithGoogle(selectedRole);
    if (res.success) {
      onSuccessRedirect();
    }
  };

  // Quick Demo Fast-Pass Login Helper
  const handleQuickDemoLogin = async (role: UserRole) => {
    setSelectedRole(role);
    const demoEmail = `${role}@campus.edu`;
    setEmail(demoEmail);
    const res = await loginWithEmail(demoEmail, 'CampusOS#2026', role);
    if (res.success) {
      onSuccessRedirect();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl backdrop-blur-xl space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Sign In to Campus OS</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400">Integrated University ERP & AI Learning Platform</p>
      </div>

      {/* Role Tabs */}
      <RoleSelector selectedRole={selectedRole} onChange={handleRoleChange} disabled={isLoading} />

      {/* Auth Method Switcher (Password vs Email OTP) */}
      <div className="flex rounded-xl bg-slate-100 dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 text-xs font-medium">
        <button
          type="button"
          onClick={() => {
            setAuthMethod('password');
            setOtpSent(false);
          }}
          className={`flex-1 py-1.5 rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
            authMethod === 'password' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Password Auth</span>
        </button>

        <button
          type="button"
          onClick={() => setAuthMethod('otp')}
          className={`flex-1 py-1.5 rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
            authMethod === 'otp' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>Email OTP Auth</span>
        </button>
      </div>

      {/* Display Error Message */}
      {(formError || authError) && (
        <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-500/40 text-rose-700 dark:text-rose-200 text-xs font-medium flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-500 dark:text-rose-400 flex-shrink-0 mt-0.5" />
          <span>{formError || authError}</span>
        </div>
      )}

      {/* OTP Authentication Flow */}
      {authMethod === 'otp' ? (
        !otpSent ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Institutional Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. name@campus.edu"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              disabled={isLoading}
              onClick={handleSendOtpClick}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? 'Generating OTP...' : 'Send 6-Digit OTP Code'}
            </button>
          </div>
        ) : (
          <OTPInput
            email={email}
            onVerify={handleVerifyOtp}
            onResend={handleSendOtpClick}
            isLoading={isLoading}
            demoCode={activeOtpCode}
          />
        )
      ) : (
        /* Password Form */
        <form onSubmit={handlePasswordLoginSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Institutional Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. student@campus.edu"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
              <button
                type="button"
                onClick={onNavigateForgotPassword}
                className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Remember me on this device</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-indigo-600/25 transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In as {selectedRole.toUpperCase()}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}

      {/* Divider */}
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
        </div>
        <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
          <span className="bg-white dark:bg-slate-900 px-3 text-slate-500 font-semibold">Or continue with</span>
        </div>
      </div>

      {/* Google Sign In */}
      <GoogleButton onClick={handleGoogleSignIn} isLoading={isLoading} />

      {/* Quick Demo Access Bar */}
      <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
          <span>Quick Demo One-Click Sign-In:</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => handleQuickDemoLogin('student')}
            className="py-1 px-2 rounded-lg bg-white dark:bg-indigo-900/60 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 border border-indigo-200 dark:border-transparent text-[11px] font-medium transition-colors"
          >
            Student Demo
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemoLogin('faculty')}
            className="py-1 px-2 rounded-lg bg-white dark:bg-indigo-900/60 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 border border-indigo-200 dark:border-transparent text-[11px] font-medium transition-colors"
          >
            Faculty Demo
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemoLogin('admin')}
            className="py-1 px-2 rounded-lg bg-white dark:bg-indigo-900/60 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 border border-indigo-200 dark:border-transparent text-[11px] font-medium transition-colors"
          >
            Admin Demo
          </button>
        </div>
      </div>

      {/* Footer Register Link */}
      <div className="text-center pt-2 border-t border-slate-200 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400">
        Don't have a Campus OS account?{' '}
        <button
          type="button"
          onClick={onNavigateRegister}
          className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 underline underline-offset-2 transition-colors ml-1"
        >
          Create New Account
        </button>
      </div>
    </div>
  );
};
