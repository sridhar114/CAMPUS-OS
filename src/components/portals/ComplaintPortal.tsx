import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { ShieldAlert, AlertTriangle, CheckCircle2, Clock, Plus, Send } from 'lucide-react';

export const ComplaintPortal: React.FC = () => {
  const { complaints, submitComplaint } = useCampusData();

  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<'Hostel' | 'Academic' | 'IT' | 'Mess' | 'Other'>('Hostel');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim() && description.trim()) {
      submitComplaint(category, subject.trim(), description.trim());
      setSubmitted(true);
      setSubject('');
      setDescription('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-red-900 via-rose-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-red-300">
            Student Redressal & Anti-Ragging Cell
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Campus Grievance Portal</h1>
          <p className="text-xs text-red-100 mt-1">
            Submit complaints anonymously or directly to Dean of Student Affairs with live status updates.
          </p>
        </div>
      </div>

      {/* Submit Grievance Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" /> Log New Grievance Ticket
          </h3>
          {submitted && (
            <span className="text-xs font-bold text-emerald-600 animate-pulse">
              ✓ Ticket Logged Successfully!
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Grievance Subject
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Wi-Fi router connectivity issue in Block B 3rd Floor"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Department
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              >
                <option value="Hostel">Hostel & Infrastructure</option>
                <option value="Academic">Academic & Grading</option>
                <option value="IT">IT & Network WiFi</option>
                <option value="Mess">Mess & Food Quality</option>
                <option value="Other">Other Issues</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Detailed Issue Description
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide exact details, room numbers, or dates..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" /> Submit Official Grievance Ticket
          </button>
        </form>
      </div>

      {/* Ticket History List */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Your Logged Tickets</h3>

        <div className="space-y-3">
          {complaints.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {c.category}
                  </span>
                  <span className="text-[10px] text-slate-400">Logged on {c.createdAt}</span>
                </div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">{c.subject}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{c.description}</p>
              </div>

              <div className="flex-shrink-0">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                    c.status === 'Resolved'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}
                >
                  {c.status === 'Resolved' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Clock className="w-3.5 h-3.5" />
                  )}
                  {c.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
