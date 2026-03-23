import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday, isWeekend } from 'date-fns';
import { ChevronLeft, ChevronRight, Clock, LogIn, LogOut } from 'lucide-react';
import { cn, type DayRecord, formatDuration, getClockStatus, isRestDay } from '../utils';
import { motion, AnimatePresence } from 'motion/react';

interface CalendarProps {
  records: Record<string, DayRecord>;
  onSelectDay: (date: Date) => void;
}

export function Calendar({ records, onSelectDay }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  // Add padding for start of month
  const firstDayOfMonth = startOfMonth(currentMonth).getDay();
  const padding = Array.from({ length: (firstDayOfMonth + 6) % 7 }).map((_, i) => null);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-semibold tracking-tight">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-2 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-2 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-zinc-100 rounded-lg overflow-hidden border border-zinc-100">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <div key={day} className="bg-zinc-50 py-3 text-center text-xs font-medium text-zinc-500 uppercase tracking-wider">
            {day}
          </div>
        ))}
        
        {padding.map((_, i) => (
          <div key={`pad-${i}`} className="bg-white h-24 sm:h-32" />
        ))}

        {days.map(day => {
          const dateKey = format(day, 'yyyy-MM-dd');
          const record = records[dateKey];
          const status = getClockStatus(record);
          const isCurrentToday = isToday(day);
          const isRest = isRestDay(day);

          return (
            <button
              key={dateKey}
              onClick={() => onSelectDay(day)}
              className={cn(
                "bg-white h-24 sm:h-32 p-2 flex flex-col items-start gap-1 transition-all hover:bg-zinc-50 relative group text-left",
                isCurrentToday && "bg-blue-50/30",
                isRest && !isCurrentToday && "bg-zinc-50/50"
              )}
            >
              <div className="flex items-center gap-1.5">
                <span className={cn(
                  "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                  isCurrentToday ? "bg-zinc-900 text-white" : "text-zinc-900",
                  isRest && !isCurrentToday && "text-zinc-400"
                )}>
                  {format(day, 'd')}
                </span>
                {isRest && (
                  <span className="text-[10px] font-bold px-1 py-0.5 rounded bg-orange-100 text-orange-600 leading-none">
                    休
                  </span>
                )}
              </div>

              {record && (
                <div className="mt-auto w-full space-y-1 overflow-hidden">
                  {record.clockIn && (
                    <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-medium truncate">
                      <LogIn className="w-2.5 h-2.5 shrink-0" />
                      {format(new Date(record.clockIn), 'HH:mm')}
                    </div>
                  )}
                  {record.clockOut && (
                    <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-medium truncate">
                      <LogOut className="w-2.5 h-2.5 shrink-0" />
                      {format(new Date(record.clockOut), 'HH:mm')}
                    </div>
                  )}
                  {record.duration !== null && (
                    <div className="text-[10px] text-zinc-400 font-mono truncate">
                      {formatDuration(record.duration)}
                    </div>
                  )}
                </div>
              )}
              
              {status === 'working' && (
                <div className="absolute top-2 right-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
