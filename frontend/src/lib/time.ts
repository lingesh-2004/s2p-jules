export const parseTime = (timeString: string | null | undefined): number | null => {
    if (!timeString) return null;
    const time = timeString.match(/(\d{1,2}):(\d{2})(AM|PM)/i);
    if (!time) {
        const fallback = timeString.split(':').map(Number);
        if (fallback.length === 2 && !isNaN(fallback[0]) && !isNaN(fallback[1])) {
            return fallback[0] * 60 + fallback[1];
        }
        return null;
    }
    let [_, hours, minutes, period] = time;
    let numHours = parseInt(hours, 10);
    let numMinutes = parseInt(minutes, 10);
    if (period.toUpperCase() === 'PM' && numHours !== 12) {
      numHours += 12;
    }
    if (period.toUpperCase() === 'AM' && numHours === 12) {
      numHours = 0;
    }
    return numHours * 60 + numMinutes;
  };
