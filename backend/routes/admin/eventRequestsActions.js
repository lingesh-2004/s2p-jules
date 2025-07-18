const express = require('express');
const router = express.Router();
const Event = require('../../models/Event');
const Mentor = require('../../models/Mentor');
const Notification = require('../../models/Notification');

// PATCH /admin/event-requests/:id/approve
router.patch('/event-requests/:id/approve', async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { status: 'active' },
      { new: true }
    );
    if (!event) return res.status(404).json({ error: 'Event not found' });
    // Create notification for mentor
    // Use adminEmail and mentorEmail from request body if provided
    // Use adminEmail from request body, fallback to default if missing
    const adminEmail = req.body.adminEmail && req.body.adminEmail.trim() ? req.body.adminEmail.trim() : "admin@s2p.com";
    let mentorEmail = req.body.mentorEmail;
    if (!mentorEmail) {
      // Fallback: fetch mentor by event.creator (mentor id)
      const mentor = await Mentor.findById(event.creator);
      mentorEmail = mentor ? mentor.email : '';
    }
    await Notification.create({
      from: adminEmail,
      to: mentorEmail,
      type: 'event-request-accepted',
      payload: { eventId: event._id, eventName: event.eventTitle },
      createdAt: new Date()
    });
    res.json({ success: true, event });
  } catch (err) {
    res.status(500).json({ error: 'Failed to approve event.' });
  }
});

// PATCH /admin/event-requests/:id/reject
router.patch('/event-requests/:id/reject', async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true }
    );
    if (!event) return res.status(404).json({ error: 'Event not found' });
    // Create notification for mentor
    // Use adminEmail from request body, fallback to default if missing
    const adminEmail = req.body.adminEmail && req.body.adminEmail.trim() ? req.body.adminEmail.trim() : "admin@s2p.com";
    let mentorEmail = req.body.mentorEmail;
    if (!mentorEmail) {
      // Fallback: fetch mentor by event.creator (mentor id)
      const mentor = await Mentor.findById(event.creator);
      mentorEmail = mentor ? mentor.email : '';
    }
    await Notification.create({
      from: adminEmail,
      to: mentorEmail,
      type: 'event-request-denied',
      payload: { eventId: event._id, eventName: event.eventTitle },
      createdAt: new Date()
    });
    res.json({ success: true, event });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reject event.' });
  }
});

module.exports = router;
