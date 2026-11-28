import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { useAuth } from '../../context/AuthContext';
import {
  Briefcase,
  Building2,
  DollarSign,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Send,
} from 'lucide-react';

export const PlacementPortal: React.FC = () => {
  const { user } = useAuth();
  const { jobs, applyJob } = useCampusData();
  const [selectedJob, setSelectedJob] = useState<any>(jobs[0] || null);

  // Mock Interview Coach
  const [interviewQuestion, setInterviewQuestion] = useState(
    'Tell me about a time you optimized a slow database query or handled high concurrent users.'
  );
  const [userAnswer, setUserAnswer] = useState('');
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [ratingLoading, setRatingLoading] = useState(false);

  const handlePracticeInterview = () => {
    setRatingLoading(true);
    setTimeout(() => {
      setAiFeedback(
        `AI Interview Coach Feedback (Score 8.5/10):\n\n` +
          `• Strong points: Clear STAR framework response, mentioned database indexing and caching.\n` +
          `• Tip for Google/Microsoft: Quantify the latency reduction (e.g., 'reduced query time from 400ms to 12ms').`
      );
      setRatingLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cyan-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-cyan-300">
            Campus Placement & Career Hub
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Explore Companies & Job Openings</h1>
          <p className="text-xs text-cyan-100 mt-1">
            Apply to top global tech companies, track interview rounds, and practice with AI Mock Interview Coach.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 text-right">
          <div className="text-[10px] text-cyan-200 uppercase font-bold">Applied Drives</div>
          <div className="text-2xl font-extrabold text-cyan-300">
            {jobs.filter((j) => j.hasApplied).length} Drives
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Job List Column */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white px-1">Active Job Listings</h3>
          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => setSelectedJob(job)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                selectedJob?.id === job.id
                  ? 'bg-indigo-50/80 dark:bg-indigo-950/60 border-indigo-500 shadow-md'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={job.companyLogo}
                  alt={job.companyName}
                  className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200"
                />
                <div className="flex-1">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{job.companyName}</h4>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{job.title}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 text-[11px] text-slate-500">
                <span>{job.package}</span>
                {job.hasApplied ? (
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Applied
                  </span>
                ) : (
                  <span className="text-slate-400">Deadline: {job.deadline}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Job Detail & Practice Column (2 cols) */}
        {selectedJob && (
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedJob.companyLogo}
                    alt={selectedJob.companyName}
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/30"
                  />
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      {selectedJob.companyName}
                    </h2>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold">
                      {selectedJob.title}
                    </p>
                  </div>
                </div>

                {selectedJob.hasApplied ? (
                  <span className="px-4 py-2 rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-xs flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Application Submitted
                  </span>
                ) : (
                  <button
                    onClick={() => applyJob(selectedJob.id)}
                    className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all shadow-md"
                  >
                    Apply with Campus OS Profile
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
                  <span className="text-slate-400">CTC Package:</span>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{selectedJob.package}</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
                  <span className="text-slate-400">Min CGPA Required:</span>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{selectedJob.minCgpa}</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900">
                  <span className="text-slate-400">Location:</span>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{selectedJob.location}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">Role Description</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedJob.description}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">Selection Process Rounds</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.rounds.map((r: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold border border-indigo-200 dark:border-indigo-800"
                    >
                      Round {idx + 1}: {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Mock Interview Coach */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  AI Mock Interview Coach
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Practice answering behavioral and technical questions for {selectedJob.companyName}.
              </p>

              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs font-bold text-indigo-900 dark:text-indigo-200">
                Interviewer Question: "{interviewQuestion}"
              </div>

              <textarea
                rows={3}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your structured answer using STAR technique..."
                className="w-full px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              />

              <button
                onClick={handlePracticeInterview}
                disabled={ratingLoading}
                className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                {ratingLoading ? 'Evaluating Answer...' : 'Submit Answer for AI Review'}
              </button>

              {aiFeedback && (
                <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 text-xs font-mono whitespace-pre-line leading-relaxed">
                  {aiFeedback}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
