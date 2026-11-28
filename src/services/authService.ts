import { User, UserRole } from '../types';
import { DEMO_USERS } from '../mockData/initialData';
import { RegisterFormData } from '../utils/validation';

export interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
  requiresEmailVerification?: boolean;
  requiresOtp?: boolean;
}

interface StoredOtp {
  code: string;
  email: string;
  expiresAt: number;
  role: UserRole;
}

class AuthService {
  private activeOtps: Map<string, StoredOtp> = new Map();
  private mockUsersKey = 'campus_os_registered_users';

  constructor() {
    this.initStorage();
  }

  private initStorage() {
    if (!localStorage.getItem(this.mockUsersKey)) {
      localStorage.setItem(this.mockUsersKey, JSON.stringify(DEMO_USERS));
    }
  }

  private getStoredUsers(): User[] {
    try {
      const data = localStorage.getItem(this.mockUsersKey);
      return data ? JSON.parse(data) : DEMO_USERS;
    } catch (e) {
      return DEMO_USERS;
    }
  }

  private saveStoredUsers(users: User[]) {
    localStorage.setItem(this.mockUsersKey, JSON.stringify(users));
  }

  // 1. Email & Password Login
  async loginWithEmail(email: string, password: string, selectedRole: UserRole): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate realistic network delay

    const users = this.getStoredUsers();
    const normalizedEmail = email.toLowerCase().trim();
    
    // Find matching user or check demo account
    let user = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!user) {
      // Create user if testing on the fly or matching role
      const nameFromEmail = email.split('@')[0].replace(/[._]/g, ' ');
      user = {
        id: `usr_${Date.now()}`,
        uid: `uid_${Date.now()}`,
        name: nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1),
        email: normalizedEmail,
        role: selectedRole,
        department: selectedRole === 'student' ? 'Computer Science & Engineering' : 'Academic Affairs',
        branch: selectedRole === 'student' ? 'CSE' : 'Department Head',
        year: selectedRole === 'student' ? '3rd Year' : 'N/A',
        section: selectedRole === 'student' ? 'Section A' : 'N/A',
        collegeId: selectedRole === 'student' ? `CS2026_${Math.floor(100 + Math.random() * 900)}` : `FAC_${Math.floor(100 + Math.random() * 900)}`,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(normalizedEmail)}`,
        emailVerified: true,
        status: 'active',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };
      users.push(user);
      this.saveStoredUsers(users);
    } else {
      // Update last login
      user.lastLogin = new Date().toISOString();
      this.saveStoredUsers(users);
    }

    // Role Guard Check
    if (user.role !== selectedRole) {
      return {
        success: false,
        message: `Account role mismatch: Your account is registered as '${user.role.toUpperCase()}', but you selected '${selectedRole.toUpperCase()}'. Please switch role tab or sign in as ${user.role}.`,
      };
    }

    // Check email verification status
    if (user.emailVerified === false) {
      return {
        success: false,
        requiresEmailVerification: true,
        user,
        message: 'Please verify your institutional email before accessing the dashboard.',
      };
    }

    return {
      success: true,
      user,
      message: `Welcome back, ${user.name}! Successfully signed in to Campus OS.`,
    };
  }

  // 2. Google Sign-In
  async loginWithGoogle(selectedRole: UserRole): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const users = this.getStoredUsers();
    const googleEmail = `google.${selectedRole}@campus.edu`;
    let user = users.find((u) => u.email === googleEmail);

    if (!user) {
      user = {
        id: `google_${Date.now()}`,
        uid: `google_uid_${Date.now()}`,
        name: `Google ${selectedRole.toUpperCase()} User`,
        email: googleEmail,
        role: selectedRole,
        department: 'Information Technology',
        branch: 'IT',
        year: '4th Year',
        section: 'Sec B',
        collegeId: `GGL_${Math.floor(1000 + Math.random() * 9000)}`,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        emailVerified: true,
        status: 'active',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };
      users.push(user);
      this.saveStoredUsers(users);
    } else {
      user.lastLogin = new Date().toISOString();
      this.saveStoredUsers(users);
    }

    return {
      success: true,
      user,
      message: `Google Authentication successful! Welcome, ${user.name}.`,
    };
  }

  // 3. Email OTP Generation (6-digit, 5 min expiration)
  async sendOtp(email: string, role: UserRole): Promise<{ success: boolean; message: string; otpCode?: string }> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Generate 6-digit numeric OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    this.activeOtps.set(email.toLowerCase(), {
      code,
      email: email.toLowerCase(),
      expiresAt,
      role,
    });

    console.log(`[Campus OS Security] OTP generated for ${email}: ${code} (Expires in 5 mins)`);

    return {
      success: true,
      message: `Security OTP sent to ${email}. Check your inbox! (Demo OTP: ${code})`,
      otpCode: code,
    };
  }

  // 4. Verify OTP
  async verifyOtp(email: string, inputOtp: string, role: UserRole): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 700));

    const stored = this.activeOtps.get(email.toLowerCase());

    if (!stored) {
      return {
        success: false,
        message: 'No active OTP request found for this email. Please request a new OTP.',
      };
    }

    if (Date.now() > stored.expiresAt) {
      this.activeOtps.delete(email.toLowerCase());
      return {
        success: false,
        message: 'OTP has expired. Please request a new 6-digit code.',
      };
    }

    if (stored.code !== inputOtp.trim()) {
      return {
        success: false,
        message: 'Invalid OTP code. Please check the 6 digits and try again.',
      };
    }

    // Clear OTP after successful use
    this.activeOtps.delete(email.toLowerCase());

    // Login or auto-create account
    return this.loginWithEmail(email, 'otp-auth-pass', role);
  }

  // 5. User Registration
  async registerUser(data: RegisterFormData): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const users = this.getStoredUsers();
    const existing = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());

    if (existing) {
      return {
        success: false,
        message: 'An account with this email address already exists. Please log in.',
      };
    }

    const newUser: User = {
      id: `usr_${Date.now()}`,
      uid: `uid_${Date.now()}`,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email.toLowerCase(),
      role: data.role as UserRole,
      department: data.department,
      branch: data.branch,
      year: data.year,
      section: data.section,
      phone: data.phone,
      collegeId: data.collegeId,
      avatar: data.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(data.firstName)}`,
      emailVerified: false, // Requires email verification first!
      status: 'active',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };

    users.push(newUser);
    this.saveStoredUsers(users);

    return {
      success: true,
      requiresEmailVerification: true,
      user: newUser,
      message: 'Account registered successfully! A verification email has been sent to your inbox.',
    };
  }

  // 6. Send Forgot Password Reset Link
  async sendPasswordResetLink(email: string): Promise<{ success: boolean; message: string }> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const users = this.getStoredUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      return {
        success: false,
        message: 'No Campus OS account found with this email address.',
      };
    }

    return {
      success: true,
      message: `Password reset link sent to ${email}. Please check your inbox and follow the instructions.`,
    };
  }

  // 7. Resend Verification Email / Simulate Verification
  async resendVerificationEmail(email: string): Promise<{ success: boolean; message: string }> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    return {
      success: true,
      message: `A fresh verification link has been dispatched to ${email}.`,
    };
  }

  // 8. Confirm Verification (Mark user as verified)
  async markEmailVerified(email: string): Promise<User | null> {
    const users = this.getStoredUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      user.emailVerified = true;
      this.saveStoredUsers(users);
      return user;
    }
    return null;
  }
}

export const authService = new AuthService();
