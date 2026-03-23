import React from 'react';
import { format } from 'date-fns';
import { X, Clock, LogIn, LogOut, AlertCircle, Calendar as CalendarIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { cn, type DayRecord, formatDuration, isRestDay } from '../utils';

interface DayDetailProps {
  date: Date;
  record?: DayRecord;
  onClose: () => void;
}

export function DayDetail({ date, record, onClose }: DayDetailProps) {
  const isRest = isRestDay(date);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl border-l border-zinc-200 z-50 p-8 overflow-y-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-600">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Day Details</h2>
            <div className="flex items-center gap-2">
              <p className="text-sm text-zinc-500">{format(date, 'EEEE, MMMM do, yyyy')}</p>
              {isRest && (
                <span className="text-[10px] font-bold px-1 py-0.5 rounded bg-orange-100 text-orange-600">
                  休
                </span>
              )}
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-zinc-400" />
        </button>
      </div>

      {isRest && !record && (
        <div className="mb-6 p-4 rounded-2xl bg-orange-50 border border-orange-100 flex items-center gap-3 text-orange-700">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-sm">Rest Day</p>
            <p className="text-xs opacity-80">No clock-in required for today.</p>
          </div>
        </div>
      )}

      {!record ? (
        <div className="text-center py-12 space-y-4">
          <div className="w-16 h-16 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-300 mx-auto">
            <Clock className="w-8 h-8" />
          </div>
          <p className="text-zinc-500">No records found for this day.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 space-y-1">
              <div className="flex items-center gap-2 text-emerald-600 mb-1">
                <LogIn className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Clock In</span>
              </div>
              <p className="text-2xl font-mono font-semibold text-emerald-900">
                {record.clockIn ? format(new Date(record.clockIn), 'HH:mm') : '--:--'}
              </p>
              <p className="text-[10px] text-emerald-600/70">
                {record.clockIn ? format(new Date(record.clockIn), 'MMM d, yyyy') : ''}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-1">
              <div className="flex items-center gap-2 text-zinc-500 mb-1">
                <LogOut className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Clock Out</span>
              </div>
              <p className="text-2xl font-mono font-semibold text-zinc-900">
                {record.clockOut ? format(new Date(record.clockOut), 'HH:mm') : '--:--'}
              </p>
              <p className="text-[10px] text-zinc-400">
                {record.clockOut ? format(new Date(record.clockOut), 'MMM d, yyyy') : ''}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Total Duration</span>
              <p className="text-3xl font-mono font-bold text-blue-900">
                {formatDuration(record.duration)}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <Clock className="w-6 h-6" />
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-semibold text-zinc-900 px-1">Status Summary</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-zinc-100 text-sm">
                <span className="text-zinc-500">Attendance</span>
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                  record.clockIn && record.clockOut ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                )}>
                  {record.clockIn && record.clockOut ? "Complete" : "Incomplete"}
                </span>
              </div>
              {record.clockIn && !record.clockOut && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-xs text-amber-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>This record is missing a clock-out time. The duration shown is not yet finalized.</p>
                </div>
              )}
              {isRest && (
                <div className="p-3 rounded-xl bg-orange-50 border border-orange-100 text-xs text-orange-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>This was a rest day. Clock-in records are optional.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
