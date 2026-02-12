
import { ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const hoursTotal = Math.floor(Math.abs(diff) / (1000 * 60 * 60));
  const days = Math.floor(hoursTotal / 24);

  const isPast = diff < 0;

  if (days > 0) {
    return `${isPast ? 'Overdue by' : 'Due in'} ${days} ${days === 1 ? 'day' : 'days'}`;
  }
  if (hoursTotal > 0) {
    return `${isPast ? 'Overdue by' : 'Due in'} ${hoursTotal} ${hoursTotal === 1 ? 'hour' : 'hours'}`;
  }
  return isPast ? 'Overdue' : 'Due very soon';
}

export function getDetailedRelativeTime(date: Date): string {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  
  if (diff <= 0) return "That's in the past.";

  const totalMinutes = Math.floor(diff / (1000 * 60));
  const totalHours = Math.floor(totalMinutes / 60);
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;

  const parts = [];
  if (days > 0) parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
  if (hours > 0) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
  if (days === 0 && hours === 0 && minutes >= 0) parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`);

  if (parts.length === 0) return "Due right now.";
  
  return `That's in ${parts.join(', ')}.`;
}
