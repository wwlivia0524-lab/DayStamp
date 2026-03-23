/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { format, differenceInMinutes } from 'date-fns';
import { Home, Calendar as CalendarIcon, Clock, Settings } from 'lucide-react';
import { HomeView } from './components/HomeView';
import { Calendar } from './components/Calendar';
import { DayDetail } from './components/DayDetail';
import { cn, type DayRecord } from './utils';
import { AnimatePresence, motion } from 'motion/react';

type View = 'home' | 'calendar';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [records, setRecords] = useState<Record<string, DayRecord>>({});
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Load records from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('daystamp_records');
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse records', e);
      }
    }
  }, []);

  // Save records to localStorage
  useEffect(() => {
    localStorage.setItem('daystamp_records', JSON.stringify(records));
  }, [records]);

  const handleClockIn = () => {
    const now = new Date();
    const dateKey = format(now, 'yyyy-MM-dd');
    
    if (records[dateKey]?.clockIn) {
      return; // Already clocked in
    }

    setRecords(prev => ({
      ...prev,
      [dateKey]: {
        date: dateKey,
        clockIn: now.toISOString(),
        clockOut: null,
        duration: null,
      }
    }));
  };

  const handleClockOut = () => {
    const now = new Date();
    const dateKey = format(now, 'yyyy-MM-dd');
    const record = records[dateKey];

    if (!record || !record.clockIn || record.clockOut) {
      return; // Not clocked in or already clocked out
    }

    const clockInDate = new Date(record.clockIn);
    const duration = differenceInMinutes(now, clockInDate);

    setRecords(prev => ({
      ...prev,
      [dateKey]: {
        ...record,
        clockOut: now.toISOString(),
        duration: Math.max(0, duration),
      }
    }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-200 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white">
              <Clock className="w-5 h-5" />
            </div>
            <span className="font-bold tracking-tight text-lg">DayStamp</span>
          </div>

          <div className="flex items-center bg-zinc-100 p-1 rounded-xl">
            <button
              onClick={() => setView('home')}
              className={cn(
                "flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
                view === 'home' ? "bg-white shadow-sm text-zinc-900" : "text-zinc-500 hover:text-zinc-700"
              )}
            >
              <Home className="w-4 h-4" />
              Home
            </button>
            <button
              onClick={() => setView('calendar')}
              className={cn(
                "flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
                view === 'calendar' ? "bg-white shadow-sm text-zinc-900" : "text-zinc-500 hover:text-zinc-700"
              )}
            >
              <CalendarIcon className="w-4 h-4" />
              Calendar
            </button>
          </div>

          <div className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
            <Settings className="w-5 h-5" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6">
        <AnimatePresence mode="wait">
          {view === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <HomeView 
                records={records} 
                onClockIn={handleClockIn} 
                onClockOut={handleClockOut} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Calendar 
                records={records} 
                onSelectDay={(date) => setSelectedDate(date)} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-400 text-xs">
        <p>&copy; 2026 DayStamp. Keep track of your time.</p>
      </footer>

      {/* Day Detail Sidebar */}
      <AnimatePresence>
        {selectedDate && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDate(null)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            />
            <DayDetail
              date={selectedDate}
              record={records[format(selectedDate, 'yyyy-MM-dd')]}
              onClose={() => setSelectedDate(null)}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
