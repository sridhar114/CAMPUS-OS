import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { GraduationCap, Building2, MapPin, MessageSquare, CheckCircle2, UserPlus } from 'lucide-react';

export const AlumniPortal: React.FC = () => {
  const { alumni, requestMentorship } = useCampusData();

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-300">
            Global Alumni & Mentorship Directory
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Connect with Campus Alumni</h1>
          <p className="text-xs text-indigo-100 mt-1">
            Over 12,000 alumni working at Google, Meta, Apple, Microsoft, Goldman Sachs, and top startups.
          </p>
        </div>
      </div>

      {/* Alumni Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {alumni.map((alm) => (
          <div
            key={alm.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={alm.avatar}
                  alt={alm.name}
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/20"
                />
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{alm.name}</h3>
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {alm.currentRole} @ {alm.company}
                  </p>
                  <p className="text-[10px] text-slate-400">Batch of {alm.batch}</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <div className="font-semibold text-slate-800 dark:text-slate-200">Expertise:</div>
                <div className="flex flex-wrap gap-1">
                  {alm.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {alm.location}
              </span>

              {alm.mentorshipRequested ? (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mentorship Requested
                </span>
              ) : (
                <button
                  onClick={() => requestMentorship(alm.id)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1 transition-colors"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Request Mentorship
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
