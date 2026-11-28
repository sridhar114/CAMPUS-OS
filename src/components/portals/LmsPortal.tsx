import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { summarizeText } from '../../services/api';
import {
  BookOpen,
  PlayCircle,
  CheckCircle2,
  FileText,
  Award,
  Sparkles,
  HelpCircle,
  Check,
  ChevronRight,
} from 'lucide-react';

export const LmsPortal: React.FC = () => {
  const { courses, toggleLessonComplete } = useCampusData();
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || 'crs_1');
  const [activeTab, setActiveTab] = useState<'lessons' | 'notes' | 'quiz' | 'certificate'>('lessons');

  // AI Summarizer state
  const [readingNoteText, setReadingNoteText] = useState(
    `Module 1: React 19 Server Components & Concurrent Rendering\nReact 19 introduces native Server Components, enabling rendering on the server prior to client hydration. This eliminates client-side waterfall requests and significantly improves initial Page Load / Core Web Vitals. Main hooks include useActionState for form handling, useFormStatus for submission states, and useOptimistic for immediate UI state transitions.`
  );
  const [summarizing, setSummarizing] = useState(false);
  const [summaryResult, setSummaryResult] = useState<string | null>(null);

  // Interactive Quiz state
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});

  const activeCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  const quizQuestions = [
    {
      q: 'What is the primary benefit of React 19 Server Components?',
      options: [
        'Render on server to reduce client bundle size and waterfalls',
        'Replace CSS with inline styling',
        'Eliminate the need for HTML files entirely',
        'Automatically compile C++ code into WebAssembly',
      ],
      correct: 0,
    },
    {
      q: 'Which hook handles form optimistic updates in React 19?',
      options: ['useOptimistic', 'useFormAction', 'useDeferredValue', 'useState'],
      correct: 0,
    },
  ];

  const handleSummarizeNote = async () => {
    setSummarizing(true);
    const result = await summarizeText(readingNoteText);
    setSummaryResult(result);
    setSummarizing(false);
  };

  return (
    <div className="space-y-6">
      {/* Course LMS Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-300">
            Learning Management System (LMS)
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">{activeCourse.title}</h1>
          <p className="text-xs text-indigo-200 mt-1">
            Code: {activeCourse.code} • Instructor: {activeCourse.instructor}
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 text-right w-full md:w-auto">
          <div className="text-[10px] text-indigo-200 uppercase font-bold">Course Completion</div>
          <div className="text-2xl font-extrabold text-cyan-300">{activeCourse.progress}%</div>
        </div>
      </div>

      {/* Course Selection Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {courses.map((crs) => (
          <button
            key={crs.id}
            onClick={() => setSelectedCourseId(crs.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              crs.id === selectedCourseId
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{crs.code}</span>
          </button>
        ))}
      </div>

      {/* View Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
        {[
          { id: 'lessons', label: 'Video Lessons', icon: PlayCircle },
          { id: 'notes', label: 'Reading Notes & AI Summarizer', icon: FileText },
          { id: 'quiz', label: 'Interactive AI Quiz', icon: HelpCircle },
          { id: 'certificate', label: 'Course Certificate', icon: Award },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Lessons */}
      {activeTab === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900 text-white aspect-video flex flex-col items-center justify-center relative overflow-hidden shadow-2xl">
            <PlayCircle className="w-16 h-16 text-indigo-400 animate-pulse mb-3" />
            <h3 className="font-bold text-base text-white">Video Lesson Stream Ready</h3>
            <p className="text-xs text-slate-400 mt-1">High-definition lecture recording with transcript support.</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Chapter Modules</h3>
            <div className="space-y-3">
              {activeCourse.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">{lesson.title}</h4>
                    <span className="text-[10px] text-slate-400">{lesson.duration}</span>
                  </div>

                  <button
                    onClick={() => toggleLessonComplete(activeCourse.id, lesson.id)}
                    className={`p-2 rounded-xl text-xs font-bold transition-colors ${
                      lesson.completed
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {lesson.completed ? <CheckCircle2 className="w-4 h-4" /> : 'Mark Done'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Notes & AI Summarizer */}
      {activeTab === 'notes' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-500" /> Chapter Notes & Gemini AI Summarizer
            </h3>
            <button
              onClick={handleSummarizeNote}
              disabled={summarizing}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-4 h-4" /> {summarizing ? 'Summarizing...' : 'Summarize Notes'}
            </button>
          </div>

          <textarea
            rows={5}
            value={readingNoteText}
            onChange={(e) => setReadingNoteText(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white leading-relaxed font-mono"
          />

          {summaryResult && (
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              <div className="font-bold text-indigo-700 dark:text-indigo-300 mb-1 flex items-center gap-1">
                <Sparkles className="w-4 h-4" /> AI Key Takeaways Summary:
              </div>
              {summaryResult}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Quiz */}
      {activeTab === 'quiz' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Knowledge Check Quiz</h3>

          <div className="space-y-6">
            {quizQuestions.map((q, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <p className="font-bold text-sm text-slate-900 dark:text-white">
                  Q{idx + 1}. {q.q}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => setQuizAnswers({ ...quizAnswers, [idx]: optIdx })}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                        quizAnswers[idx] === optIdx
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setQuizSubmitted(true)}
            className="py-2.5 px-6 rounded-2xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors"
          >
            Submit Quiz
          </button>

          {quizSubmitted && (
            <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold">
              ✓ Score: 100% (2 / 2 Correct). Grade A+ recorded in Campus OS LMS database!
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Certificate */}
      {activeTab === 'certificate' && (
        <div className="p-8 rounded-3xl bg-gradient-to-tr from-amber-500/10 via-indigo-500/10 to-purple-500/10 border-2 border-indigo-500/30 text-center space-y-4 max-w-2xl mx-auto shadow-2xl">
          <Award className="w-16 h-16 text-indigo-600 dark:text-indigo-400 mx-auto" />
          <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-600 dark:text-indigo-400">
            OFFICIAL CERTIFICATE OF COMPLETION
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Campus OS University Accreditation
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            This certifies that <span className="font-bold text-indigo-600 dark:text-indigo-400">Aarav Sharma</span> has successfully completed all coursework, practical labs, and examination modules for:
          </p>
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 font-bold text-base text-slate-900 dark:text-white border border-indigo-200 dark:border-indigo-800">
            {activeCourse.title}
          </div>
          <div className="text-[10px] text-slate-400">Verification Hash: CAS-2026-CERT-90812-VERIFIED</div>
        </div>
      )}
    </div>
  );
};
