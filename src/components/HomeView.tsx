import React, { useState, useEffect } from 'react';
import { format, differenceInMinutes } from 'date-fns';
import { Clock, LogIn, LogOut, CheckCircle2, PlayCircle, AlertCircle } from 'lucide-react';
import { cn, type DayRecord, formatDuration, getClockStatus, isRestDay } from '../utils';
import { motion } from 'motion/react';

interface HomeViewProps {
  records: Record<string, DayRecord>;
  onClockIn: () => void;
  onClockOut: () => void;
}

export function HomeView({ records, onClockIn, onClockOut }: HomeViewProps) {
  const [now, setNow] = useState(new Date());
  const todayKey = format(now, 'yyyy-MM-dd');
  const todayRecord = records[todayKey];
  const status = getClockStatus(todayRecord);
  const isRest = isRestDay(now);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentDuration = todayRecord?.clockIn && !todayRecord?.clockOut
    ? differenceInMinutes(now, new Date(todayRecord.clockIn))
    : todayRecord?.duration;

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-8">
      {/* Header Section */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-light tracking-tight text-zinc-900">
          {format(now, 'HH:mm:ss')}
        </h1>
        <div className="flex items-center justify-center gap-2">
          <p className="text-zinc-500 font-medium">
            {format(now, 'EEEE, MMMM do')}
          </p>
          {isRest && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-orange-100 text-orange-600">
              休
            </span>
          )}
        </div>
      </div>

      {/* Status Card */}
      <div className="card p-8 text-center space-y-6">
        <div className="flex justify-center">
          {status === 'not-started' && (
            <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400">
              <Clock className="w-8 h-8" />
            </div>
          )}
          {status === 'working' && (
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 animate-pulse">
              <PlayCircle className="w-8 h-8" />
            </div>
          )}
          {status === 'completed' && (
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          )}
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            {status === 'not-started' && (isRest ? "Enjoy your rest day!" : "Ready to start?")}
            {status === 'working' && "Currently working"}
            {status === 'completed' && "Day completed!"}
          </h2>
          <p className="text-zinc-500">
            {status === 'not-started' && (isRest ? "Today is a holiday/weekend. Clock-in is optional." : "Clock in to begin your workday.")}
            {status === 'working' && "Don't forget to clock out when you're done."}
            {status === 'completed' && "Great job! See you tomorrow."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button
            onClick={onClockIn}
            disabled={status !== 'not-started'}
            className={cn(
              "btn-primary flex items-center justify-center gap-2 min-w-[160px]",
              status === 'not-started' ? "bg-emerald-600 hover:bg-emerald-700" : "bg-zinc-100 text-zinc-400"
            )}
          >
            <LogIn className="w-5 h-5" />
            Clock In
          </button>
          <button
            onClick={onClockOut}
            disabled={status !== 'working'}
            className={cn(
              "btn-primary flex items-center justify-center gap-2 min-w-[160px]",
              status === 'working' ? "bg-zinc-900 hover:bg-zinc-800" : "bg-zinc-100 text-zinc-400"
            )}
          >
            <LogOut className="w-5 h-5" />
            Clock Out
          </button>
        </div>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-5 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Clock In</span>
          <p className="text-lg font-mono font-medium">
            {todayRecord?.clockIn ? format(new Date(todayRecord.clockIn), 'HH:mm') : '--:--'}
          </p>
        </div>
        <div className="card p-5 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Clock Out</span>
          <p className="text-lg font-mono font-medium">
            {todayRecord?.clockOut ? format(new Date(todayRecord.clockOut), 'HH:mm') : '--:--'}
          </p>
        </div>
        <div className="card p-5 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Duration</span>
          <p className="text-lg font-mono font-medium text-blue-600">
            {currentDuration !== undefined ? formatDuration(currentDuration) : '--:--'}
          </p>
        </div>
      </div>

      {status === 'completed' && !todayRecord?.clockIn && (
        <div className="flex items-center gap-2 p-4 bg-amber-50 text-amber-700 rounded-xl border border-amber-200">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">Missing clock-in record for today.</p>
        </div>
      )}
      
      {isRest && status === 'not-started' && (
        <div className="flex items-center gap-2 p-4 bg-orange-50 text-orange-700 rounded-xl border border-orange-200">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">It's a rest day! Take some time for yourself.</p>
        </div>
      )}
    </div>
  );
}
