import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import {
  Building2,
  Users,
  GraduationCap,
  DollarSign,
  Send,
  ShieldCheck,
  Plus,
  BookOpen,
  TrendingUp,
  BarChart,
  Award,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { addPost } = useCampusData();

  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeBody, setNoticeBody] = useState('');
  const [noticeCategory, setNoticeCategory] = useState<'Academic' | 'Event' | 'General'>('Academic');
  const [noticePosted, setNoticePosted] = useState(false);

  const handleBroadcastNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (noticeTitle.trim() && noticeBody.trim()) {
      addPost(`📢 OFFICIAL NOTICE: ${noticeTitle}\n\n${noticeBody}`, noticeCategory as any);
      setNoticePosted(true);
      setNoticeTitle('');
      setNoticeBody('');
      setTimeout(() => setNoticePosted(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin ERP Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-400">
            University ERP System Control
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">
            Principal & Executive Administration Cockpit
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Real-time university operations, financial receipts, accreditation audit metrics, and global broadcasts.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-2xl text-emerald-400 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" /> System Health: 100% Operational
        </div>
      </div>

      {/* University Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase">Total Enrolled</span>
            <Users className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">4,850</div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">Across 8 Departments</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase">Faculty Strength</span>
            <GraduationCap className="w-4 h-4 text-cyan-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">310</div>
          <p className="text-[11px] text-slate-500 mt-1">Student-Faculty Ratio 1:15</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase">Fee Collection</span>
            <DollarSign className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">₹24.8 Cr</div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">94.2% Collections</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase">Accreditation Index</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">NAAC A++</div>
          <p className="text-[11px] text-purple-600 font-medium mt-1">CGPA Score 3.82 / 4.0</p>
        </div>
      </div>

      {/* Broadcast Notice & Department Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Broadcast Campus Notice */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Send className="w-4 h-4 text-indigo-500" /> Campus Broadcast Notice Composer
            </h3>
            {noticePosted && (
              <span className="text-xs font-bold text-emerald-600 animate-pulse">
                ✓ Broadcast Published!
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Post urgent circulars or university announcements directly to students, parents, and faculty feeds.
          </p>

          <form onSubmit={handleBroadcastNotice} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Notice Title / Subject
              </label>
              <input
                type="text"
                required
                value={noticeTitle}
                onChange={(e) => setNoticeTitle(e.target.value)}
                placeholder="e.g. End Semester Exam Schedule & Fee Clearance Deadline"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Notice Category
              </label>
              <select
                value={noticeCategory}
                onChange={(e) => setNoticeCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              >
                <option value="Academic">Academic</option>
                <option value="Event">Event</option>
                <option value="General">General</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Circular Content
              </label>
              <textarea
                rows={4}
                required
                value={noticeBody}
                onChange={(e) => setNoticeBody(e.target.value)}
                placeholder="Detail the instructions, official dates, and department guidelines..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Publish Broadcast to Campus OS
            </button>
          </form>
        </div>

        {/* Departments Overview */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-indigo-500" /> Academic Departments
          </h3>

          <div className="space-y-3">
            {[
              { name: 'Computer Science & Engineering', head: 'Dr. Radhika Sen', students: 720, passRate: '98.2%' },
              { name: 'Electronics & Communication', head: 'Dr. S. K. Nair', students: 640, passRate: '95.8%' },
              { name: 'Mechanical Engineering', head: 'Dr. P. R. Deshmukh', students: 580, passRate: '94.1%' },
              { name: 'Civil & Environmental Engineering', head: 'Prof. K. V. Rao', students: 490, passRate: '92.6%' },
            ].map((dept, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
              >
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{dept.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Head: {dept.head} • {dept.students} Students</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-600">{dept.passRate} Pass</span>
                  <p className="text-[10px] text-slate-400">Accredited</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
