const cron = require('node-cron');
const Event = require('../models/Event');

const updateEventStatus = async () => {
  console.log('Running cron job to update event statuses...');
  try {
    const activeEvents = await Event.find({ status: 'active' });

    for (const event of activeEvents) {
      if (event.startDate && event.startTime) {
        const eventDateTime = new Date(`${event.startDate.slice(0, 10)}T${event.startTime}`);
        if (eventDateTime < new Date()) {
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

// Schedule the cron job to run every minute.
const eventStatusJob = cron.schedule('* * * * *', updateEventStatus, {
  scheduled: false // Do not start automatically
});

module.exports = eventStatusJob;
