import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCampusData } from '../../context/CampusDataContext';
import { getAttendanceInsights } from '../../services/api';
import {
  GraduationCap,
  CalendarCheck,
  BookOpen,
  DollarSign,
  Award,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Upload,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Home,
  Bus,
} from 'lucide-react';

export const StudentDashboard: React.FC<{ onNavigate: (tab: string) => void }> = ({
  onNavigate,
}) => {
  const { user } = useAuth();
  const { attendance, assignments, submitAssignment, fees, MOCK_TIMETABLE, results } =
    useCampusData() as any;

  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [selectedAsgModal, setSelectedAsgModal] = useState<string | null>(null);
  const [fileNameInput, setFileNameInput] = useState('');

  // Overall attendance calculation
  const totalConducted = attendance.reduce((acc: number, curr: any) => acc + curr.conducted, 0);
  const totalAttended = attendance.reduce((acc: number, curr: any) => acc + curr.attended, 0);
  const overallPercentage = totalConducted > 0 ? ((totalAttended / totalConducted) * 100).toFixed(1) : '0';

  const handleFetchInsight = async () => {
    setLoadingInsight(true);
    const text = await getAttendanceInsights(attendance);
    setAiInsight(text);
    setLoadingInsight(false);
  };

  const handleAssignmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedAsgModal && fileNameInput.trim()) {
      submitAssignment(selectedAsgModal, fileNameInput.trim());
      setSelectedAsgModal(null);
      setFileNameInput('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Student Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
              alt={user?.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-lg"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{user?.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-400/20 text-cyan-300 border border-cyan-400/30">
                  {user?.rollNumber || 'CS2023048'}
                </span>
              </div>
              <p className="text-sm text-indigo-200 mt-1">
                {user?.department} • Semester {user?.semester || 6} ({user?.batch || '2022-2026'})
              </p>
              <div className="flex items-center gap-4 mt-3 text-xs text-indigo-100">
                <span className="flex items-center gap-1">
                  <Home className="w-3.5 h-3.5 text-cyan-400" /> {user?.hostelRoom || 'Hostel Block B'}
                </span>
                <span className="flex items-center gap-1">
                  <Bus className="w-3.5 h-3.5 text-cyan-400" /> {user?.busRoute || 'Route 12'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-row md:flex-col items-center md:items-end gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 w-full md:w-auto justify-between">
            <div className="text-left md:text-right">
              <div className="text-xs text-indigo-200 uppercase font-bold tracking-wider">Current CGPA</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-cyan-300 flex items-center gap-1">
                {user?.cgpa || 8.92} <span className="text-xs font-normal text-indigo-200">/ 10.0</span>
              </div>
            </div>
            <button
              onClick={() => onNavigate('scholarships')}
              className="px-3 py-1.5 rounded-xl bg-cyan-400 text-indigo-950 text-xs font-bold hover:bg-cyan-300 transition-colors flex items-center gap-1"
            >
              <Award className="w-3.5 h-3.5" /> View Scholarships
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase">Overall Attendance</span>
            <CalendarCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{overallPercentage}%</div>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> Safe margin for exams
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase">Assignments</span>
            <BookOpen className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {assignments.filter((a: any) => a.status === 'pending').length} Pending
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Due within this week</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase">Fee Balance</span>
            <DollarSign className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            ₹{(fees?.totalAmount - fees?.paidAmount).toLocaleString()}
          </div>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium mt-1">
            Due by {fees?.dueDate}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase">Rank in Batch</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">Top 5%</div>
          <p className="text-[11px] text-slate-500 mt-1">Rank #8 of 180 Students</p>
        </div>
      </div>

      {/* Main Grid: Subject Attendance & Timetable */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Breakdown & AI Insights (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Subject Attendance Tracker</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Must maintain above 75% in each subject to receive hall ticket.
                </p>
              </div>
              <button
                onClick={handleFetchInsight}
                disabled={loadingInsight}
                className="px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold text-xs border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5 hover:bg-indigo-100 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-indigo-500" />
                {loadingInsight ? 'Analyzing...' : 'AI Safe Bunk Advice'}
              </button>
            </div>

            {/* AI Insight Alert Box */}
            {aiInsight && (
              <div className="mb-6 p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/80 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                <div className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-4 h-4 text-indigo-500" /> Campus OS AI Attendance Analysis:
                </div>
                {aiInsight}
              </div>
            )}

            <div className="space-y-4">
              {attendance.map((sub: any) => {
                const isLow = sub.percentage < 75;
                return (
                  <div
                    key={sub.subjectCode}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/60"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mr-2">
                          {sub.subjectCode}
                        </span>
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {sub.subjectName}
                        </span>
                      </div>
                      <div className="text-right">
                        <span
                          className={`text-sm font-extrabold ${
                            isLow ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                        >
                          {sub.percentage}%
                        </span>
                        <span className="text-[10px] text-slate-400 ml-1">
                          ({sub.attended}/{sub.conducted})
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isLow ? 'bg-red-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${sub.percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Assignments */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Active Assignments</h3>
              <span className="text-xs text-indigo-600 font-semibold">{assignments.length} Total</span>
            </div>

            <div className="space-y-3">
              {assignments.map((asg: any) => (
                <div
                  key={asg.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {asg.subjectCode}
                      </span>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{asg.title}</h4>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {asg.description}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                      <span>Due: {asg.dueDate}</span>
                      <span>Max Marks: {asg.maxMarks}</span>
                    </div>
                  </div>

                  <div>
                    {asg.status === 'submitted' ? (
                      <span className="px-3 py-1 rounded-xl text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Submitted
                      </span>
                    ) : (
                      <button
                        onClick={() => setSelectedAsgModal(asg.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1 transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" /> Submit Work
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar Column: Timetable & AI Quick Tools */}
        <div className="space-y-6">
          {/* Today's Schedule */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-500" /> Today's Schedule (Monday)
            </h3>

            <div className="space-y-4">
              {MOCK_TIMETABLE.map((slot: any) => (
                <div key={slot.id} className="relative pl-4 border-l-2 border-indigo-500 space-y-1">
                  <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                    {slot.time}
                  </div>
                  <div className="font-semibold text-xs text-slate-800 dark:text-slate-200">
                    {slot.subject} ({slot.type})
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {slot.room} • {slot.faculty}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick AI Tools Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-lg">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-200">
              <Sparkles className="w-4 h-4 text-cyan-300" /> Instant AI Tools
            </div>
            <h4 className="font-bold text-lg mt-2">Study Copilot & Exam Prep</h4>
            <p className="text-xs text-indigo-100 mt-1">
              Ask AI to generate revision flashcards, summarize syllabus units, or debug C++/Python code.
            </p>
            <button
              onClick={() => onNavigate('ai_copilot')}
              className="mt-4 w-full py-2 px-4 rounded-2xl bg-white text-indigo-950 font-bold text-xs hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
            >
              Open AI Assistant Hub <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Submit Assignment Modal */}
      {selectedAsgModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-700 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Upload Assignment Work
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Enter your document/code file path or name to record submission in Campus OS database.
            </p>
            <form onSubmit={handleAssignmentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  File Name / Github URL
                </label>
                <input
                  type="text"
                  required
                  value={fileNameInput}
                  onChange={(e) => setFileNameInput(e.target.value)}
                  placeholder="e.g. neural_net_aarav_sharma.pdf"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAsgModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Confirm Submission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
