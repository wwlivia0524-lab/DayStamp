import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { isWeekend } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface DayRecord {
  date: string; // YYYY-MM-DD
  clockIn: string | null; // ISO string
  clockOut: string | null; // ISO string
  duration: number | null; // minutes
}

export type ClockStatus = 'not-started' | 'working' | 'completed';

export function getClockStatus(record?: DayRecord): ClockStatus {
  if (!record || !record.clockIn) return 'not-started';
  if (record.clockIn && !record.clockOut) return 'working';
  return 'completed';
}

export function formatDuration(minutes: number | null): string {
  if (minutes === null) return '--';
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return `${hours}h ${mins}m`;
}

/**
 * Basic Chinese Holiday detection for 2026
 * Note: Real-world apps would use an API for this as dates change annually.
 */
export function isChineseHoliday(date: Date): boolean {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = date.getFullYear();

  if (year !== 2026) return false;

  // New Year
  if (month === 1 && day === 1) return true;
  
  // Spring Festival (2026: Feb 17 - Feb 23)
  if (month === 2 && (day >= 17 && day <= 23)) return true;
  
  // Qingming (2026: April 5)
  if (month === 4 && day === 5) return true;
  
  // Labor Day (2026: May 1 - May 5)
  if (month === 5 && (day >= 1 && day <= 5)) return true;
  
  // Dragon Boat (2026: June 19)
  if (month === 6 && day === 19) return true;
  
  // Mid-Autumn (2026: Sept 25)
  if (month === 9 && day === 25) return true;
  
  // National Day (2026: Oct 1 - Oct 7)
  if (month === 10 && (day >= 1 && day <= 7)) return true;

  return false;
}

export function isRestDay(date: Date): boolean {
  return isWeekend(date) || isChineseHoliday(date);
}
