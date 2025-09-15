const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// GET /api/events - Get all events (paginated)
router.get('/', async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    try {
        const events = await Event.find().skip(skip).limit(limit);
        const totalEvents = await Event.countDocuments();
        const totalPages = Math.ceil(totalEvents / limit);
        res.json({ events, totalPages });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST /api/events/my-events - Get paginated events for a student
router.post('/my-events', async (req, res) => {
  const { eventIds } = req.body;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  if (!eventIds || !Array.isArray(eventIds)) {
    return res.status(400).json({ message: 'eventIds are required' });
  }

  try {
    const events = await Event.find({ _id: { $in: eventIds } })
      .skip(skip)
      .limit(limit);

    const totalEvents = await Event.countDocuments({ _id: { $in: eventIds } });
    const totalPages = Math.ceil(totalEvents / limit);

    res.json({ events, totalPages });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
