const cron = require('node-cron');
const Event = require('../models/Event');
const { parseTime } = require('../utils/time');

const updateEventStatus = async () => {
  console.log('Running cron job to update event statuses...');
  try {
    // Find all events with 'active' status
    const activeEvents = await Event.find({ status: 'active' });

    const now = new Date();

    for (const event of activeEvents) {
      if (event.startDate && event.startTime) {
        const time = parseTime(event.startTime);
        if (time === null) {
            console.error(`Could not parse time: ${event.startTime} for event ${event._id}`);
            continue;
        }
        const hours = Math.floor(time / 60);
        const minutes = time % 60;

        // Create a Date object for the event datetime
        const eventDateTime = new Date(event.startDate);
        eventDateTime.setHours(hours, minutes, 0, 0); // set seconds and ms to 0

        // Compare with current time
        if (eventDateTime < now) {
          event.status = 'completed';
          await event.save();
          console.log(`Event "${event.eventTitle}" (ID: ${event._id}) has been marked as completed.`);
        }
      }
    }
  } catch (error) {
    console.error('Error updating event statuses:', error);
  }
};

// Schedule the cron job to run every minute
const eventStatusJob = cron.schedule('* * * * *', updateEventStatus, {
  scheduled: false // do not start automatically
});

module.exports = eventStatusJob;
