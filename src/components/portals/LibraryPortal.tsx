import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { summarizeText } from '../../services/api';
import {
  Library,
  BookOpen,
  Search,
  CheckCircle2,
  Sparkles,
  FileText,
  Clock,
} from 'lucide-react';

export const LibraryPortal: React.FC = () => {
  const { books, issueBook, returnBook } = useCampusData();
  const [search, setSearch] = useState('');

  // AI Paper Summarizer state
  const [paperAbstract, setPaperAbstract] = useState(
    `Abstract: Deep Residual Learning for Image Recognition (ResNet)\n` +
      `Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously. We explicitly reformulate the layers as learning residual functions with reference to the layer inputs. We evaluate residual nets on ImageNet dataset with a depth up to 152 layers—8x deeper than VGG nets but still having lower complexity.`
  );
  const [summarizingPaper, setSummarizingPaper] = useState(false);
  const [paperSummary, setPaperSummary] = useState<string | null>(null);

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSummarizePaper = async () => {
    setSummarizingPaper(true);
    const result = await summarizeText(paperAbstract);
    setPaperSummary(result);
    setSummarizingPaper(false);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-blue-300">
            Central Digital Library & Research Repository
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">
            Library Book Catalog & E-Resources
          </h1>
          <p className="text-xs text-blue-100 mt-1">
            Over 45,000 physical volumes, IEEE/ACM journals, and AI Research Paper Summarizer.
          </p>
        </div>
      </div>

      {/* AI Research Paper Summarizer */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" /> AI Research Paper Abstract Summarizer
          </h3>
          <button
            onClick={handleSummarizePaper}
            disabled={summarizingPaper}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-4 h-4" /> {summarizingPaper ? 'Summarizing...' : 'Summarize Abstract'}
          </button>
        </div>

        <textarea
          rows={3}
          value={paperAbstract}
          onChange={(e) => setPaperAbstract(e.target.value)}
          className="w-full px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white font-mono leading-relaxed"
        />

        {paperSummary && (
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
            <div className="font-bold text-indigo-700 dark:text-indigo-300 mb-1 flex items-center gap-1">
              <Sparkles className="w-4 h-4" /> AI Digest:
            </div>
            {paperSummary}
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title, author, category, ISBN..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white"
        />
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="flex gap-4">
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-20 h-28 object-cover rounded-xl border border-slate-200 dark:border-slate-700 flex-shrink-0"
              />
              <div className="space-y-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {book.category}
                </span>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{book.author}</p>
                <p className="text-[10px] text-slate-400">ISBN: {book.isbn}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-600">
                  {book.availableCopies} Available
                </span>
                <span className="text-[10px] text-slate-400 block">Total: {book.totalCopies}</span>
              </div>

              {book.isIssued ? (
                <button
                  onClick={() => returnBook(book.id)}
                  className="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold text-xs"
                >
                  Return Book
                </button>
              ) : (
                <button
                  onClick={() => issueBook(book.id)}
                  disabled={book.availableCopies === 0}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs disabled:opacity-50 transition-colors"
                >
                  Issue Book
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
