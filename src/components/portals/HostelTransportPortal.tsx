import React from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { Home, Bus, PhoneCall, MapPin, Clock, Utensils, Navigation } from 'lucide-react';

export const HostelTransportPortal: React.FC = () => {
  const { hostel, transport } = useCampusData() as any;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-purple-300">
            Residential & Fleet Services
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Hostel & Campus Transport Hub</h1>
          <p className="text-xs text-purple-100 mt-1">
            Mess menu, room allocation, warden contact, and real-time GPS bus tracking.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hostel & Mess Section */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Home className="w-5 h-5 text-indigo-500" /> Room Allocation & Warden
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900">
                <span className="text-slate-400">Hostel Block:</span>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{hostel?.blockName}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900">
                <span className="text-slate-400">Room Number:</span>
                <p className="font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">{hostel?.roomNumber}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900">
                <span className="text-slate-400">Occupancy:</span>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{hostel?.bedType}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900">
                <span className="text-slate-400">Warden Phone:</span>
                <p className="font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">{hostel?.wardenPhone}</p>
              </div>
            </div>
          </div>

          {/* Today Mess Menu */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Utensils className="w-5 h-5 text-amber-500" /> Today's Mess Menu
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40">
                <span className="font-bold text-amber-800 dark:text-amber-300 block mb-0.5">🍳 Breakfast (07:30 AM - 09:30 AM)</span>
                <p className="text-slate-700 dark:text-slate-300">{hostel?.messMenuToday?.breakfast}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200/60 dark:border-indigo-800/40">
                <span className="font-bold text-indigo-800 dark:text-indigo-300 block mb-0.5">🍛 Lunch (12:30 PM - 02:30 PM)</span>
                <p className="text-slate-700 dark:text-slate-300">{hostel?.messMenuToday?.lunch}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-800/40">
                <span className="font-bold text-purple-800 dark:text-purple-300 block mb-0.5">☕ Evening Snacks & Tea (05:00 PM - 06:00 PM)</span>
                <p className="text-slate-700 dark:text-slate-300">{hostel?.messMenuToday?.snacks}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/40">
                <span className="font-bold text-emerald-800 dark:text-emerald-300 block mb-0.5">🍲 Dinner (07:30 PM - 09:30 PM)</span>
                <p className="text-slate-700 dark:text-slate-300">{hostel?.messMenuToday?.dinner}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Transport Bus GPS Tracking Section */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bus className="w-5 h-5 text-indigo-500" /> Bus Tracking ({transport?.routeName})
            </h3>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center gap-1">
              <Navigation className="w-3.5 h-3.5 animate-spin text-emerald-500" /> Live GPS Signal
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Bus Plate:</span>
              <span className="font-bold text-indigo-400">{transport?.busNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Driver:</span>
              <span>{transport?.driverName} ({transport?.driverPhone})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Current Position:</span>
              <span className="font-bold text-emerald-400">{transport?.currentLocationName}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h4 className="font-bold text-xs text-slate-900 dark:text-white">Route Stops Sequence</h4>
            <div className="space-y-3 pl-2">
              {transport?.stops.map((stop: string, idx: number) => (
                <div key={idx} className="relative pl-6 border-l-2 border-indigo-500 space-y-0.5">
                  <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-indigo-100 dark:ring-indigo-950" />
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{stop}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
