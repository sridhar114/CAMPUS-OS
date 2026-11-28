import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, RefreshCw, Timer, Sparkles } from 'lucide-react';

interface OTPInputProps {
  email: string;
  onVerify: (otp: string) => void;
  onResend: () => void;
  isLoading?: boolean;
  demoCode?: string;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  email,
  onVerify,
  onResend,
  isLoading,
  demoCode,
}) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [resendCooldown, setResendCooldown] = useState<number>(60);
  const [expiryTime, setExpiryTime] = useState<number>(300); // 5 mins in seconds

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Expiry Timer (5 mins)
  useEffect(() => {
    if (expiryTime <= 0) return;
    const timer = setInterval(() => {
      setExpiryTime((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [expiryTime]);

  // Resend Cooldown Timer (60s)
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    const fullCode = newDigits.join('');
    if (fullCode.length === 6) {
      onVerify(fullCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const newDigits = pastedData.split('');
      setDigits(newDigits);
      onVerify(pastedData);
      inputRefs.current[5]?.focus();
    }
  };

  const handleResendClick = () => {
    if (resendCooldown > 0) return;
    setResendCooldown(60);
    setExpiryTime(300);
    onResend();
  };

  const handleAutofillDemo = () => {
    if (demoCode && demoCode.length === 6) {
      const newDigits = demoCode.split('');
      setDigits(newDigits);
      onVerify(demoCode);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="w-full space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mx-auto">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Enter Security OTP</h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
          We sent a 6-digit authentication code to{' '}
          <span className="font-semibold text-indigo-600 dark:text-indigo-300">{email}</span>
        </p>
      </div>

      {/* 6 Digits Inputs */}
      <div className="flex justify-center gap-2 sm:gap-3 my-4">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-indigo-700 dark:text-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none transition-all shadow-inner"
          />
        ))}
      </div>

      {/* Expiry & Resend Timers */}
      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 px-2">
        <div className="flex items-center gap-1">
          <Timer className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>Code expires in:</span>
          <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">{formatTime(expiryTime)}</span>
        </div>

        <button
          type="button"
          onClick={handleResendClick}
          disabled={resendCooldown > 0}
          className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium disabled:text-slate-400 dark:disabled:text-slate-600 disabled:cursor-not-allowed transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${resendCooldown > 0 ? '' : 'animate-spin'}`} />
          {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend OTP'}
        </button>
      </div>

      {/* Quick Autofill Helper for Testing */}
      {demoCode && (
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-indigo-800 dark:text-indigo-200">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-cyan-400 animate-pulse" />
            <span>
              Demo Security Code: <strong className="font-mono text-indigo-700 dark:text-cyan-300">{demoCode}</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={handleAutofillDemo}
            className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors shadow-sm"
          >
            Autofill
          </button>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="button"
        disabled={isLoading || digits.join('').length < 6}
        onClick={() => onVerify(digits.join(''))}
        className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? 'Verifying OTP Code...' : 'Verify OTP & Continue'}
      </button>
    </div>
  );
};
