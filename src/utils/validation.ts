import { z } from 'zod';

export const passwordRegex = {
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  special: /[^A-Za-z0-9]/,
};

export const passwordRequirements = [
  { id: 'length', label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { id: 'uppercase', label: 'At least 1 uppercase letter (A-Z)', test: (p: string) => passwordRegex.uppercase.test(p) },
  { id: 'lowercase', label: 'At least 1 lowercase letter (a-z)', test: (p: string) => passwordRegex.lowercase.test(p) },
  { id: 'number', label: 'At least 1 number (0-9)', test: (p: string) => passwordRegex.number.test(p) },
  { id: 'special', label: 'At least 1 special character (!@#$%^&*)', test: (p: string) => passwordRegex.special.test(p) },
];

export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address format'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Valid institutional email is required'),
    phone: z.string().min(10, 'Phone number must be at least 10 digits').regex(/^[0-9+\-\s()]+$/, 'Invalid phone number'),
    collegeId: z.string().min(3, 'College ID/Roll No is required'),
    department: z.string().min(1, 'Department is required'),
    branch: z.string().min(1, 'Branch is required'),
    year: z.string().min(1, 'Year of study is required'),
    section: z.string().min(1, 'Section is required'),
    role: z.enum(['student', 'faculty', 'admin']),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(passwordRegex.uppercase, 'Password must contain an uppercase letter')
      .regex(passwordRegex.lowercase, 'Password must contain a lowercase letter')
      .regex(passwordRegex.number, 'Password must contain a number')
      .regex(passwordRegex.special, 'Password must contain a special character'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    terms: z.boolean().refine((val) => val === true, {
      message: 'You must accept the Terms of Service and Privacy Policy',
    }),
    avatar: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email format'),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export const otpSchema = z.object({
  otp: z.string().length(6, 'OTP must be exactly 6 digits').regex(/^\d+$/, 'OTP must contain only numbers'),
});

export type OtpFormData = z.infer<typeof otpSchema>;
