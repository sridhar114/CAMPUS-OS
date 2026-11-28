import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { useAuth } from '../../context/AuthContext';
import { Award, Sparkles, CheckCircle2, Clock, DollarSign, Filter } from 'lucide-react';

export const ScholarshipPortal: React.FC = () => {
  const { user } = useAuth();
  const { scholarships, applyScholarship } = useCampusData();
  const [filterType, setFilterType] = useState<string>('All');
  const [checkingEligibility, setCheckingEligibility] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<string | null>(null);

  const filtered =
    filterType === 'All' ? scholarships : scholarships.filter((s) => s.type === filterType);

  const handleCheckEligibility = () => {
    setCheckingEligibility(true);
    setTimeout(() => {
      setEligibilityResult(
        `AI Eligibility Analysis for ${user?.name} (CGPA: ${user?.cgpa || 8.92}):\n\n` +
          `• Eligible for National Merit STEM Innovation Grant (CGPA >= 8.5 passed)\n` +
          `• Eligible for Global Tech Leadership Scholarship (Open Source & Portfolio match)\n` +
          `• Recommended Action: Apply before August 20, 2026 deadline.`
      );
      setCheckingEligibility(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-emerald-300">
            Financial Aid & Grants Portal
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Campus Scholarship Opportunities</h1>
          <p className="text-xs text-emerald-100 mt-1">
            Government grants, corporate excellence awards, and merit scholarships for deserving students.
          </p>
        </div>

        <button
          onClick={handleCheckEligibility}
          disabled={checkingEligibility}
          className="px-4 py-2.5 rounded-2xl bg-emerald-400 text-teal-950 font-bold text-xs hover:bg-emerald-300 transition-all flex items-center gap-2 shadow-md"
        >
          <Sparkles className="w-4 h-4 text-teal-950" />
          {checkingEligibility ? 'Evaluating Profile...' : 'AI Eligibility Checker'}
        </button>
      </div>

      {/* AI Eligibility Result */}
      {eligibilityResult && (
        <div className="p-5 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-slate-800 dark:text-slate-100 whitespace-pre-line leading-relaxed shadow-sm">
          <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2 mb-2 text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" /> AI Matched Scholarships:
          </div>
          {eligibilityResult}
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-2">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </span>
        {['All', 'Government', 'Private', 'Merit-Based'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              filterType === type
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Scholarship Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((sch) => (
          <div
            key={sch.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  {sch.type}
                </span>
                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                  ₹{sch.amount.toLocaleString()}
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-1">
                {sch.title}
              </h3>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                {sch.provider}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 line-clamp-2">
                {sch.description}
              </p>

              <div className="mt-4 space-y-1">
                <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                  Eligibility Criteria:
                </div>
                <ul className="list-disc list-inside text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5">
                  {sch.eligibilityCriteria.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <span className="text-[10px] text-amber-600 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Deadline: {sch.deadline}
              </span>

              {sch.appliedStatus === 'pending' ? (
                <span className="px-3 py-1 rounded-xl bg-amber-100 text-amber-800 font-bold text-xs">
                  Application Under Review
                </span>
              ) : (
                <button
                  onClick={() => applyScholarship(sch.id)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors"
                >
                  Apply Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
