import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { scoreAtsResume } from '../../services/api';
import {
  Briefcase,
  Building2,
  DollarSign,
  Users,
  Award,
  Sparkles,
  FileCheck,
  Plus,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

export const PlacementDashboard: React.FC = () => {
  const { jobs, addJob } = useCampusData();

  // Create Drive Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [title, setTitle] = useState('');
  const [pkg, setPkg] = useState('14 LPA');
  const [minCgpa, setMinCgpa] = useState('7.5');
  const [location, setLocation] = useState('Bengaluru');
  const [desc, setDesc] = useState('');

  // ATS Resume Evaluator state
  const [resumeInput, setResumeInput] = useState(
    `Aarav Sharma - B.Tech CSE Student\nSkills: Python, C++, React.js, Node.js, Express, TensorFlow, Machine Learning, Data Structures, SQL, Git.\nProjects: Full-stack Campus Operating System with AI, Neural Network Implementation in C++.\nCGPA: 8.92`
  );
  const [targetRole, setTargetRole] = useState('Software Development Engineer (SDE-1)');
  const [atsResult, setAtsResult] = useState<any>(null);
  const [evaluating, setEvaluating] = useState(false);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    addJob({
      companyName,
      title,
      type: 'Full-Time',
      package: pkg,
      location,
      minCgpa: Number(minCgpa) || 7.0,
      eligibleBranches: ['CSE', 'IT', 'ECE'],
      deadline: '2026-08-30',
      description: desc,
      rounds: ['Online Assessment', 'Technical Round', 'HR Round'],
    });
    setModalOpen(false);
    setCompanyName('');
    setTitle('');
  };

  const handleEvaluateResume = async () => {
    setEvaluating(true);
    const result = await scoreAtsResume(resumeInput, targetRole);
    setAtsResult(result);
    setEvaluating(false);
  };

  return (
    <div className="space-y-6">
      {/* Placement Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cyan-900 via-indigo-950 to-purple-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-cyan-300">
            Training & Placement Cell Portal
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Campus Recruitment Drive 2026</h1>
          <p className="text-xs text-cyan-100 mt-1">
            Managing company drives, student ATS resume scoring, and offer letter dispatches.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-cyan-400 text-indigo-950 font-bold text-xs hover:bg-cyan-300 transition-all flex items-center gap-1.5 shadow-md"
        >
          <Plus className="w-4 h-4" /> Announce Recruitment Drive
        </button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">Total Campus Offers</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">412</div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">88.4% Placement Rate</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">Highest Package</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">₹32 LPA</div>
          <p className="text-[11px] text-indigo-600 font-medium mt-1">Google India</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">Average CTC</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">₹11.8 LPA</div>
          <p className="text-[11px] text-purple-600 font-medium mt-1">+14% vs last year</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">Active Recruiters</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">68</div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">Tier-1 Companies</p>
        </div>
      </div>

      {/* AI ATS Resume Analyzer Section */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            AI ATS Resume Scoring Engine
          </h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Evaluates student resume text against corporate job descriptions to predict interview shortlisting chances.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Role
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Resume Content / Plain Text
              </label>
              <textarea
                rows={6}
                value={resumeInput}
                onChange={(e) => setResumeInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-mono text-slate-900 dark:text-white"
              />
            </div>

            <button
              onClick={handleEvaluateResume}
              disabled={evaluating}
              className="w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              {evaluating ? 'Running ATS Analysis...' : 'Evaluate Resume ATS Match'}
            </button>
          </div>

          {/* Results Box */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            {atsResult ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase">Overall ATS Match</span>
                    <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                      {atsResult.atsScore} / 100
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      atsResult.atsScore >= 75
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {atsResult.atsScore >= 75 ? 'Strong Shortlist Candidate' : 'Needs Optimization'}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                    ✓ Matched Keywords
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {atsResult.matchedKeywords?.map((k: string) => (
                      <span
                        key={k}
                        className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200"
                      >
                        {k}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-red-500 mb-1">✗ Missing High-Impact Keywords</div>
                  <div className="flex flex-wrap gap-1">
                    {atsResult.missingKeywords?.map((k: string) => (
                      <span
                        key={k}
                        className="px-2 py-0.5 rounded text-[10px] font-semibold bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-200"
                      >
                        {k}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    💡 AI Improvement Tips
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1">
                    {atsResult.improvementTips?.map((tip: string, idx: number) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 p-6">
                <FileCheck className="w-10 h-10 mb-2 opacity-50" />
                <p className="text-xs">Click "Evaluate Resume" to view Gemini ATS analysis results here.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Announced Recruitment Drives List */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          Active Recruitment Drives
        </h3>
        <div className="space-y-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={job.companyLogo || 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=120&q=80'}
                  alt={job.companyName}
                  className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-200"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{job.companyName}</h4>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{job.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Package: {job.package} • Min CGPA: {job.minCgpa} • Location: {job.location}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {job.appliedCount} Applicants
                </span>
                <p className="text-[10px] text-slate-400 mt-0.5">Deadline: {job.deadline}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Drive Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Announce Campus Drive
            </h3>
            <form onSubmit={handleCreateJob} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Amazon / Adobe"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Job Role Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. SDE-1 / Data Analyst"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    CTC / Stipend
                  </label>
                  <input
                    type="text"
                    value={pkg}
                    onChange={(e) => setPkg(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Minimum CGPA
                  </label>
                  <input
                    type="text"
                    value={minCgpa}
                    onChange={(e) => setMinCgpa(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Announce Drive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
