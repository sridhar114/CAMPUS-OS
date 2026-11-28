import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { DEMO_USERS } from '../mockData/initialData';
import { authService, AuthResponse } from '../services/authService';
import { RegisterFormData } from '../utils/validation';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  isLoading: boolean;
  authError: string | null;
  loginWithEmail: (email: string, pass: string, role: UserRole) => Promise<AuthResponse>;
  loginWithGoogle: (role: UserRole) => Promise<AuthResponse>;
  sendOtp: (email: string, role: UserRole) => Promise<{ success: boolean; message: string; otpCode?: string }>;
  verifyOtp: (email: string, otp: string, role: UserRole) => Promise<AuthResponse>;
  register: (data: RegisterFormData) => Promise<AuthResponse>;
  sendPasswordReset: (email: string) => Promise<{ success: boolean; message: string }>;
  resendVerification: (email: string) => Promise<{ success: boolean; message: string }>;
  verifyEmailNow: () => Promise<void>;
  switchRole: (role: UserRole) => void;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_STORAGE_KEY = 'campus_os_active_session';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(USER_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback default
      }
    }
    return DEMO_USERS[0]; // Default demo student
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  }, [user]);

  const role: UserRole = user?.role || 'guest';
  const isAuthenticated = !!user && user.role !== 'guest';
  const isEmailVerified = user ? user.emailVerified !== false : false;

  const clearError = () => setAuthError(null);

  const loginWithEmail = async (email: string, pass: string, selectedRole: UserRole): Promise<AuthResponse> => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const res = await authService.loginWithEmail(email, pass, selectedRole);
      if (res.success && res.user) {
        setUser(res.user);
      } else if (res.message) {
        setAuthError(res.message);
      }
      return res;
    } catch (err: any) {
      const msg = err?.message || 'Failed to sign in. Please try again.';
      setAuthError(msg);
      return { success: false, message: msg };
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (selectedRole: UserRole): Promise<AuthResponse> => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const res = await authService.loginWithGoogle(selectedRole);
      if (res.success && res.user) {
        setUser(res.user);
      } else if (res.message) {
        setAuthError(res.message);
      }
      return res;
    } catch (err: any) {
      const msg = err?.message || 'Google authentication failed.';
      setAuthError(msg);
      return { success: false, message: msg };
    } finally {
      setIsLoading(false);
    }
  };

  const sendOtp = async (email: string, selectedRole: UserRole) => {
    setIsLoading(true);
    try {
      return await authService.sendOtp(email, selectedRole);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (email: string, otp: string, selectedRole: UserRole): Promise<AuthResponse> => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const res = await authService.verifyOtp(email, otp, selectedRole);
      if (res.success && res.user) {
        setUser(res.user);
      } else if (res.message) {
        setAuthError(res.message);
      }
      return res;
    } catch (err: any) {
      const msg = err?.message || 'OTP verification failed.';
      setAuthError(msg);
      return { success: false, message: msg };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterFormData): Promise<AuthResponse> => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const res = await authService.registerUser(data);
      if (res.user) {
        setUser(res.user);
      } else if (res.message) {
        setAuthError(res.message);
      }
      return res;
    } catch (err: any) {
      const msg = err?.message || 'Registration failed.';
      setAuthError(msg);
      return { success: false, message: msg };
    } finally {
      setIsLoading(false);
    }
  };

  const sendPasswordReset = async (email: string) => {
    setIsLoading(true);
    try {
      return await authService.sendPasswordResetLink(email);
    } finally {
      setIsLoading(false);
    }
  };

  const resendVerification = async (email: string) => {
    setIsLoading(true);
    try {
      return await authService.resendVerificationEmail(email);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyEmailNow = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const updated = await authService.markEmailVerified(user.email);
      if (updated) {
        setUser({ ...updated, emailVerified: true });
      } else {
        setUser({ ...user, emailVerified: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const switchRole = (newRole: UserRole) => {
    const found = DEMO_USERS.find((u) => u.role === newRole);
    if (found) {
      setUser({ ...found, emailVerified: true });
    } else {
      setUser({
        id: `usr_${newRole}_${Date.now()}`,
        name: `Demo ${newRole.replace('_', ' ').toUpperCase()}`,
        email: `${newRole}@campus.edu`,
        role: newRole,
        department: 'Campus Administration',
        collegeId: `DEMO_${newRole.toUpperCase()}`,
        emailVerified: true,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      });
    }
  };

  const logout = () => {
    setUser({
      id: 'usr_guest',
      name: 'Guest User',
      email: 'guest@campus.edu',
      role: 'guest',
      emailVerified: true,
    });
    localStorage.removeItem(USER_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        isEmailVerified,
        isLoading,
        authError,
        loginWithEmail,
        loginWithGoogle,
        sendOtp,
        verifyOtp,
        register,
        sendPasswordReset,
        resendVerification,
        verifyEmailNow,
        switchRole,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
