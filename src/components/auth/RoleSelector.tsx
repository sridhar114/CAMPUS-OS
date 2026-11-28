import React from 'react';
import { UserRole } from '../../types';
import { GraduationCap, ShieldCheck, UserCheck } from 'lucide-react';

interface RoleSelectorProps {
  selectedRole: UserRole;
  onChange: (role: UserRole) => void;
  disabled?: boolean;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({ selectedRole, onChange, disabled }) => {
  const roles = [
    {
      id: 'student' as UserRole,
      label: 'Student',
      description: 'Courses, Attendance, LMS, Exam Results & Campus Network',
      icon: GraduationCap,
      badge: 'Portal 01',
    },
    {
      id: 'faculty' as UserRole,
      label: 'Faculty',
      description: 'Class Grading, Student Attendance, Course Uploads & Research',
      icon: UserCheck,
      badge: 'Portal 02',
    },
    {
      id: 'admin' as UserRole,
      label: 'Administrator',
      description: 'University ERP, User Management, Approvals & Governance',
      icon: ShieldCheck,
      badge: 'Portal 03',
    },
  ];

  return (
    <div className="w-full space-y-2">
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
        Select Portal Access Role
      </label>
      <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 backdrop-blur-md">
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;

          return (
            <button
              key={role.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange(role.id)}
              className={`relative flex flex-col items-center justify-center py-2.5 px-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                isSelected
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-600/25 scale-[1.02]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/70 dark:hover:bg-slate-800/50'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <Icon className={`w-4 h-4 mb-1 ${isSelected ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
              <span className="font-semibold tracking-tight">{role.label}</span>
              {isSelected && (
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
