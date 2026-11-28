import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCampusData } from '../../context/CampusDataContext';
import {
  Heart,
  CalendarCheck,
  Award,
  DollarSign,
  PhoneCall,
  Home,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export const ParentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { attendance, fees, hostel } = useCampusData() as any;

  return (
    <div className="space-y-6">
      {/* Parent Welcome Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-purple-300">
            Parent Monitoring Portal
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Welcome, {user?.name}</h1>
          <p className="text-xs text-purple-200 mt-1">
            Monitoring Academic Progress & Well-being for Student: <span className="font-bold text-white">Aarav Sharma</span> (Roll: CS2023048)
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 text-right">
          <div className="text-[10px] text-purple-200 uppercase font-bold">Current Academic CGPA</div>
          <div className="text-2xl font-extrabold text-cyan-300">8.92 / 10.0</div>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Real-time Attendance Breakdown */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-indigo-600" /> Attendance Status
            </h3>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2.5 py-0.5 rounded-full">
              87.2% Regular
            </span>
          </div>

          <div className="space-y-2">
            {attendance.map((sub: any) => (
              <div
                key={sub.subjectCode}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-slate-800 dark:text-slate-200">{sub.subjectName}</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{sub.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Fee Receipts & Payment */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-amber-500" /> Fee Balance & Receipts
          </h3>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Total Semester Fee:</span>
              <span className="font-bold">₹{fees?.totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Paid Amount:</span>
              <span className="font-bold text-emerald-600">₹{fees?.paidAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t border-amber-200 dark:border-amber-800 pt-2 font-bold text-sm text-slate-900 dark:text-white">
              <span>Pending Balance:</span>
              <span className="text-amber-600">₹{(fees?.totalAmount - fees?.paidAmount).toLocaleString()}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            Due date: {fees?.dueDate}. Official online receipts generated immediately upon payment.
          </p>
        </div>

        {/* Hostel Warden & Contact */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Home className="w-5 h-5 text-purple-500" /> Hostel & Warden Report
          </h3>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
            <div>
              <span className="text-slate-400">Hostel Allocation:</span>
              <p className="font-bold text-slate-900 dark:text-white">{hostel?.blockName}</p>
            </div>
            <div>
              <span className="text-slate-400">Warden Name:</span>
              <p className="font-bold text-slate-900 dark:text-white">{hostel?.wardenName}</p>
            </div>
            <div>
              <span className="text-slate-400">Warden Helpline:</span>
              <p className="font-bold text-indigo-600 dark:text-indigo-400">{hostel?.wardenPhone}</p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Night Curfew Attendance Verified
          </div>
        </div>
      </div>
    </div>
  );
};
