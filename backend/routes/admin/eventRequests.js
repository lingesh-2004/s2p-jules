const express = require('express');
const router = express.Router();

const Event = require('../../models/Event');
const Mentor = require('../../models/Mentor');
const mongoose = require('mongoose');

// GET /admin/event-requests - Get all events with status 'pending approval'

// GET /admin/event-requests - Get all events with status 'pending approval', populate mentor info
router.get('/event-requests', async (req, res) => {
  try {
    const pendingEvents = await Event.find({ status: 'pending approval' });
    // Get mentor info for each event
    const mentorIds = pendingEvents
      .map(ev => {
        try {
          return new mongoose.Types.ObjectId(ev.creator);
        } catch {
          return null;
        }
      })
      .filter(id => id);
    const mentors = mentorIds.length > 0
      ? await Mentor.find({ _id: { $in: mentorIds } })
      : [];
    // Map mentorId to mentor object
    const mentorMap = {};
    mentors.forEach(m => { mentorMap[m._id] = m; });

    // Build response array
    const result = pendingEvents.map(ev => {
      const mentor = mentorMap[ev.creator] || {};
      return {
        _id: ev._id,
        title: ev.eventTitle,
        type: ev.eventType,
        startDate: ev.startDate,
        startTime: ev.startTime,
        endTime: ev.endTime,
        duration: ev.duration,
        maxParticipants: ev.maxParticipants,
        description: ev.description,
        requirements: ev.requirements,
        certificate: ev.certificate,
        status: ev.status,
        createdAt: ev.createdAt,
        mentorName: mentor.fullName || "Unknown Mentor",
        mentorEmail: mentor.email || "",
      };
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch pending event requests.' });
  }
});

module.exports = router;
