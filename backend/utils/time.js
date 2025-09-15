const parseTime = (timeString) => {
    if (!timeString) return null;
    const time = timeString.match(/(\d{1,2}):(\d{2})(AM|PM)/i);
    if (!time) {
        // Fallback for 'HH:mm'
        const fallback = timeString.split(':').map(Number);
        if (fallback.length === 2 && !isNaN(fallback[0]) && !isNaN(fallback[1])) {
            return fallback[0] * 60 + fallback[1];
        }
        return null;
    }

    let [_, hours, minutes, period] = time;
    hours = parseInt(hours, 10);
    minutes = parseInt(minutes, 10);

    if (period.toUpperCase() === 'PM' && hours !== 12) {
      hours += 12;
    }
    if (period.toUpperCase() === 'AM' && hours === 12) {
      hours = 0;
    }
    return hours * 60 + minutes;
};

module.exports = { parseTime };
