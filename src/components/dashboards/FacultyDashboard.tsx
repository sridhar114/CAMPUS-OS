import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCampusData } from '../../context/CampusDataContext';
import { generateQuestionPaper } from '../../services/api';
import {
  Users,
  CalendarCheck,
  FilePlus,
  Sparkles,
  Check,
  X,
  Upload,
  BookOpen,
  Printer,
  Download,
  AlertTriangle,
} from 'lucide-react';

export const FacultyDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addAssignment } = useCampusData();

  // Attendance Marker state
  const [studentsRoster, setStudentsRoster] = useState([
    { id: '1', roll: 'CS2023048', name: 'Aarav Sharma', isPresent: true },
    { id: '2', roll: 'CS2023049', name: 'Ananya Verma', isPresent: true },
    { id: '3', roll: 'CS2023050', name: 'Bhavya Kapoor', isPresent: false },
    { id: '4', roll: 'CS2023051', name: 'Chirag Reddy', isPresent: true },
    { id: '5', roll: 'CS2023052', name: 'Divya Nair', isPresent: true },
  ]);
  const [attendanceSaved, setAttendanceSaved] = useState(false);

  // New Assignment Modal
  const [asgModalOpen, setAsgModalOpen] = useState(false);
  const [newAsgTitle, setNewAsgTitle] = useState('');
  const [newAsgSubject, setNewAsgSubject] = useState('AI & Machine Learning');
  const [newAsgDueDate, setNewAsgDueDate] = useState('');
  const [newAsgMarks, setNewAsgMarks] = useState('50');
  const [newAsgDesc, setNewAsgDesc] = useState('');

  // AI Question Paper Generator State
  const [subjectInput, setSubjectInput] = useState('Artificial Intelligence');
  const [topicInput, setTopicInput] = useState('Supervised Learning & Decision Trees');
  const [difficultyInput, setDifficultyInput] = useState('Medium');
  const [marksInput, setMarksInput] = useState('50');
  const [generatedPaper, setGeneratedPaper] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleStudentAttendance = (id: string) => {
    setStudentsRoster((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isPresent: !s.isPresent } : s))
    );
  };

  const handleSaveAttendance = () => {
    setAttendanceSaved(true);
    setTimeout(() => setAttendanceSaved(false), 3000);
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    addAssignment({
      title: newAsgTitle,
      subject: newAsgSubject,
      subjectCode: 'CS601',
      dueDate: newAsgDueDate || '2026-08-10',
      maxMarks: Number(newAsgMarks) || 50,
      description: newAsgDesc,
    });
    setAsgModalOpen(false);
    setNewAsgTitle('');
    setNewAsgDesc('');
  };

  const handleGeneratePaper = async () => {
    setIsGenerating(true);
    setGeneratedPaper(null);
    const paper = await generateQuestionPaper({
      subject: subjectInput,
      topic: topicInput,
      difficulty: difficultyInput,
      marks: Number(marksInput),
    });
    setGeneratedPaper(paper);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      {/* Faculty Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80'}
            alt={user?.name}
            className="w-16 h-16 rounded-2xl object-cover ring-4 ring-indigo-500/30"
          />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{user?.name}</h1>
            <p className="text-xs text-indigo-300 mt-0.5">
              Professor & Head of AI Research • {user?.department || 'Computer Science & Engineering'}
            </p>
            <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-300">
              <span>Employee ID: {user?.employeeId || 'FAC_CS_102'}</span>
              <span>Active Subject: CS601 (AI & ML)</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setAsgModalOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md flex items-center gap-2 transition-all"
        >
          <FilePlus className="w-4 h-4" /> Publish New Assignment
        </button>
      </div>

      {/* Main Grid: Class Attendance Marker & AI Question Paper Generator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Attendance Marker */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-indigo-600" /> Class Attendance Marker
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                CS601: AI & Machine Learning • Section A (5 Students)
              </p>
            </div>
            {attendanceSaved && (
              <span className="px-2.5 py-1 rounded-xl text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 animate-pulse">
                ✓ Saved to ERP
              </span>
            )}
          </div>

          <div className="space-y-2">
            {studentsRoster.map((s) => (
              <div
                key={s.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mr-2">
                    {s.roll}
                  </span>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {s.name}
                  </span>
                </div>

                <button
                  onClick={() => toggleStudentAttendance(s.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                    s.isPresent
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                  }`}
                >
                  {s.isPresent ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  {s.isPresent ? 'Present' : 'Absent'}
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={handleSaveAttendance}
            className="w-full py-2.5 rounded-2xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors"
          >
            Submit Today's Attendance to Campus OS
          </button>
        </div>

        {/* AI Question Paper Generator */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              AI Question Paper Generator
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Powered by Gemini 3.6 Flash. Instantly drafts syllabus-aligned question papers.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Subject
              </label>
              <input
                type="text"
                value={subjectInput}
                onChange={(e) => setSubjectInput(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Syllabus Topic / Unit
              </label>
              <input
                type="text"
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Difficulty Level
              </label>
              <select
                value={difficultyInput}
                onChange={(e) => setDifficultyInput(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard / GATE Standard</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Total Marks
              </label>
              <input
                type="number"
                value={marksInput}
                onChange={(e) => setMarksInput(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
              />
            </div>
          </div>

          <button
            onClick={handleGeneratePaper}
            disabled={isGenerating}
            className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold hover:from-indigo-500 hover:to-purple-500 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            {isGenerating ? 'Drafting Exam Paper with Gemini...' : 'Generate Exam Question Paper'}
          </button>
        </div>
      </div>

      {/* Generated Paper Preview Modal/Panel */}
      {generatedPaper && (
        <div className="p-6 rounded-3xl bg-slate-900 text-slate-100 border border-slate-800 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-sm text-white">Generated Exam Paper Preview</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Export
              </button>
              <button
                onClick={() => setGeneratedPaper(null)}
                className="px-2 py-1 rounded-xl bg-slate-800 text-xs font-semibold text-slate-400"
              >
                Close
              </button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 font-mono text-xs whitespace-pre-wrap leading-relaxed text-indigo-100 max-h-96 overflow-y-auto">
            {generatedPaper}
          </div>
        </div>
      )}

      {/* New Assignment Modal */}
      {asgModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-lg w-full border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Publish Assignment to Students
            </h3>
            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Assignment Title
                </label>
                <input
                  type="text"
                  required
                  value={newAsgTitle}
                  onChange={(e) => setNewAsgTitle(e.target.value)}
                  placeholder="e.g. Convolutional Neural Network Architecture"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newAsgDueDate}
                    onChange={(e) => setNewAsgDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Maximum Marks
                  </label>
                  <input
                    type="number"
                    value={newAsgMarks}
                    onChange={(e) => setNewAsgMarks(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Instructions & Guidelines
                </label>
                <textarea
                  rows={3}
                  value={newAsgDesc}
                  onChange={(e) => setNewAsgDesc(e.target.value)}
                  placeholder="Detail the submission requirements, code formats, or document link..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAsgModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Publish to Students
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
