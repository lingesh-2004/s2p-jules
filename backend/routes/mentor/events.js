const express = require('express');
const router = express.Router();

const Event = require('../../models/Event');
const Mentor = require('../../models/Mentor');

// const { ensureMentorAuth } = require('../middleware/auth'); // Uncomment if you add mentor auth middleware

// POST /mentor/events - Mentor creates an event (pending approval)
router.post('/', async (req, res) => {
  console.log('POST /api/mentor/events', req.body);
  try {
    const {
      eventType,
      eventTitle,
      hostMentor,
      startDate,
      startTime,
      duration,
      maxParticipants,
      description,
      targetAudience,
      requirements,
      certificate,
      eventLink,
      email // get mentor email from frontend
    } = req.body;

    // Only require minimal fields
    if (!eventType || !eventTitle || !hostMentor || !startDate || !maxParticipants || !description || !targetAudience || !requirements || !email) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    // Find mentor by email
    const mentor = await Mentor.findOne({ email });
    if (!mentor) {
      return res.status(404).json({ error: 'Mentor not found.' });
    }
    const creator = mentor._id;

    const event = new Event({
      eventType,
      eventTitle,
      hostMentor,
      startDate,
      startTime: req.body.startTime ? `${req.body.startTime}${req.body.startPeriod}` : '',
      endTime: req.body.endTime ? `${req.body.endTime}${req.body.endPeriod}` : '',
      duration: duration || '',
      maxParticipants,
      description,
      targetAudience,
      requirements,
      certificate: !!certificate,
      eventLink: eventLink || '',
      creator,
      status: 'pending approval',
    });
    await event.save();

    // Add event to mentor's myevents array
    await Mentor.findByIdAndUpdate(creator, { $push: { myevents: event._id } });

    res.status(201).json({ message: 'Event created and pending approval.', event });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;


