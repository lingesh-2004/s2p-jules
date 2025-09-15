import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatTimeRange = (startTime, endTime) => {
  if (!startTime && !endTime) return "-";
  if (startTime && !endTime) return startTime;
  if (!startTime && endTime) return endTime;
  return `${startTime} - ${endTime}`;
};

export const formatDuration = (duration) => {
  if (!duration) return "-";

  let totalMinutes = 0;

  if (typeof duration === 'object' && duration !== null) {
    const hours = parseInt(duration.hours, 10) || 0;
    const minutes = parseInt(duration.minutes, 10) || 0;
    totalMinutes = (hours * 60) + minutes;
  } else if (typeof duration === 'number') {
    totalMinutes = duration;
  } else if (typeof duration === 'string') {
    const parsed = parseInt(duration, 10);
    if (!isNaN(parsed)) {
      totalMinutes = parsed;
    } else {
      return "-";
    }
  } else {
    return "-";
  }

  if (totalMinutes < 0) return "-";
  if (totalMinutes === 0) return "0m";

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  let result = '';
  if (hours > 0) {
    result += `${hours}h`;
  }
  if (minutes > 0) {
    if (result) result += ' ';
    result += `${minutes}m`;
  }

  return result || "-";
};
