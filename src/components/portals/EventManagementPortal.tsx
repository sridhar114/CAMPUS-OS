import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { Calendar, MapPin, Clock, Users, CheckCircle2, QrCode, Ticket } from 'lucide-react';

export const EventManagementPortal: React.FC = () => {
  const { events, registerEvent } = useCampusData();
  const [ticketModalEvent, setTicketModalEvent] = useState<any>(null);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-purple-300">
            Campus Activity & Event Hub
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Hackathons, Seminars & Cultural Fests</h1>
          <p className="text-xs text-purple-100 mt-1">
            Register for events, generate instant QR tickets, and record volunteer participation hours.
          </p>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-48">
              <img
                src={evt.bannerImage}
                alt={evt.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-white backdrop-blur-md">
                {evt.category}
              </span>
            </div>

            <div className="p-6 space-y-3">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white line-clamp-1">
                {evt.title}
              </h3>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                Organized by: {evt.organizer}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                {evt.description}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-700">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-500" /> {evt.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-500" /> {evt.time}
                </span>
                <span className="flex items-center gap-1.5 col-span-2">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500" /> {evt.venue}
                </span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                {evt.registeredCount} Attending
              </span>

              <div className="flex items-center gap-2">
                {evt.registered && (
                  <button
                    onClick={() => setTicketModalEvent(evt)}
                    className="px-3 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center gap-1"
                  >
                    <QrCode className="w-3.5 h-3.5" /> View Ticket
                  </button>
                )}

                <button
                  onClick={() => registerEvent(evt.id)}
                  className={`px-4 py-1.5 rounded-xl font-bold text-xs transition-colors ${
                    evt.registered
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {evt.registered ? '✓ Registered' : 'Register Now'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* QR Ticket Modal */}
      {ticketModalEvent && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-sm w-full border border-slate-200 dark:border-slate-700 shadow-2xl text-center space-y-4">
            <Ticket className="w-10 h-10 text-indigo-600 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Official Campus Pass
            </h3>
            <p className="text-xs text-indigo-600 font-semibold">{ticketModalEvent.title}</p>

            <div className="p-6 rounded-2xl bg-white border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center space-y-2">
              <QrCode className="w-32 h-32 text-slate-900" />
              <span className="text-[10px] font-mono font-bold text-slate-500">
                PASS-ID: CAS-2026-{ticketModalEvent.id.toUpperCase()}
              </span>
            </div>

            <p className="text-[11px] text-slate-500">
              Scan this QR code at {ticketModalEvent.venue} entrance for instant attendance verification.
            </p>

            <button
              onClick={() => setTicketModalEvent(null)}
              className="w-full py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
            >
              Close Ticket
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
