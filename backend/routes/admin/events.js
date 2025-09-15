const express = require("express");
const router = express.Router();
const Event = require("../../models/Event");

// Create a new event
router.post("/", async (req, res) => {
  try {
    // Convert startDate to Date object
    const startDate = req.body.startDate ? new Date(req.body.startDate) : null;

    // Handle time format
    let { startTime, endTime, startPeriod, endPeriod } = req.body;
    if (startTime && startPeriod) {
      startTime = `${startTime}${startPeriod}`;
    }
    if (endTime && endPeriod) {
      endTime = `${endTime}${endPeriod}`;
    }

    const event = new Event({
      eventType: req.body.eventType,
      eventTitle: req.body.eventTitle,
      hostMentor: req.body.hostMentor,
      startDate,
      startTime,
      endTime,
      duration: req.body.duration,
      maxParticipants: req.body.maxParticipants,
      description: req.body.description,
      targetAudience: req.body.targetAudience,
      requirements: req.body.requirements,
      eventLink: req.body.eventLink,
      featured: req.body.featured || false,
      certificate: req.body.certificate || false,
      registrations: 0, // always start at 0
      status: req.body.status || "active", // allow status to be set, default active
      creator: "admin",
    });
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    console.error("Event creation error:", err);
    res
      .status(500)
      .json({ error: "Failed to create event", details: err.message });
  }
});

// Get all events
router.get("/", async (req, res) => {
  try {
    // Pagination params
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const skip = (page - 1) * limit;
    const { status, search } = req.query;

    // Build query
    const query = {};
    if (status && status.toLowerCase() !== "all") {
      query.status = status;
    }
    if (req.query.eventType && req.query.eventType.toLowerCase() !== "all") {
      query.eventType = req.query.eventType;
    }
    if (search) {
      query.$or = [
        { eventTitle: { $regex: search, $options: "i" } },
        { hostMentor: { $regex: search, $options: "i" } },
      ];
    }

    // Get total count for pagination
    const total = await Event.countDocuments(query);
    const events = await Event.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      events,
      total,
    });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to fetch events", details: err.message });
  }
});

// Update event by ID
router.put("/:id", async (req, res) => {
  try {
    const eventId = req.params.id;
    const update = { ...req.body };

    // Handle time format
    if (update.startTime && update.startPeriod) {
      update.startTime = `${update.startTime}${update.startPeriod}`;
    }
    if (update.endTime && update.endPeriod) {
      update.endTime = `${update.endTime}${update.endPeriod}`;
    }

    if (update.startDate) {
      update.startDate = new Date(update.startDate);
    }
    // Fetch current event before update
    const eventBefore = await Event.findById(eventId);
    const event = await Event.findByIdAndUpdate(eventId, update, { new: true });
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    // Notification logic
    const Notification = require("../../models/Notification");
    // Use mentor's email (updatedBy) or fallback to admin
    if (eventBefore) {
      // Date updated
      if (
        update.startDate &&
        eventBefore.startDate &&
        new Date(update.startDate).getTime() !==
          new Date(eventBefore.startDate).getTime()
      ) {
        for (const studentEmail of event.registered || []) {
          await Notification.create({
            type: "event-date-updated",
            from: req.body.updatedBy || "admin@s2p.com",
            to: studentEmail,
            read: false,
            response: false,
            payload: {
              eventId,
              eventTitle: event.eventTitle,
              eventType: event.eventType,
              newDate: update.startDate,
            },
          });
        }
      }
      // Time updated
      if (
        update.startTime &&
        eventBefore.startTime &&
        update.startTime !== eventBefore.startTime
      ) {
        for (const studentEmail of event.registered || []) {
          await Notification.create({
            type: "event-time-updated",
            from: req.body.updatedBy || "admin@s2p.com",
            to: studentEmail,
            read: false,
            response: false,
            payload: {
              eventId,
              eventTitle: event.eventTitle,
              eventType: event.eventType,
              newTime: update.startTime,
            },
          });
        }
      }

      // Event cancelled
      if (
        update.status &&
        update.status === "cancelled" &&
        eventBefore.status !== "cancelled"
      ) {
        for (const studentEmail of event.registered || []) {
          await Notification.create({
            type: "event-cancelled",
            from: req.body.updatedBy || "admin@s2p.com",
            to: studentEmail,
            read: false,
            response: false,
            payload: {
              eventId,
              eventTitle: event.eventTitle,
              eventType: event.eventType,
            },
          });
        }
      }

      // Event reactivated
      if (
        update.status &&
        update.status === "active" &&
        eventBefore.status === "cancelled"
      ) {
        for (const studentEmail of event.registered || []) {
          await Notification.create({
            type: "event-reactivated",
            from: req.body.updatedBy || "admin@s2p.com",
            to: studentEmail,
            read: false,
            response: false,
            payload: {
              eventId,
              eventTitle: event.eventTitle,
              eventType: event.eventType,
            },
          });
        }
      }
    }
    res.json(event);
  } catch (err) {
    console.error("Event update error:", err);
    res
      .status(500)
      .json({ error: "Failed to update event", details: err.message });
  }
});

// Register a student for an event
router.put("/:id/register", async (req, res) => {
  try {
    const eventId = req.params.id;
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email required" });
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ error: "Event not found" });
    if (event.status === "completed" || event.status === "cancelled") {
      return res
        .status(400)
        .json({ error: "Event is not open for registration" });
    }
    if (!event.registered) event.registered = [];
    if (event.registered.includes(email)) {
      return res.status(400).json({ error: "Already registered" });
    }
    if (event.registrations >= event.maxParticipants) {
      return res.status(400).json({ error: "Event is full" });
    }
    event.registered.push(email);
    event.registrations += 1;
    await event.save();

    // Update student's registeredevents array
    const Student = require("../../models/Student");
    await Student.findOneAndUpdate(
      { email },
      { $addToSet: { registeredevents: event._id } }
    );

    res.json(event);
  } catch (err) {
    console.error("Event registration error:", err);
    res
      .status(500)
      .json({ error: "Failed to register for event", details: err.message });
  }
});

// Cancel registration for an event
router.put("/:id/cancel-registration", async (req, res) => {
  try {
    const eventId = req.params.id;
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email required" });
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ error: "Event not found" });
    if (!event.registered) event.registered = [];
    if (!event.registered.includes(email)) {
      return res.status(400).json({ error: "Not registered for this event" });
    }
    // Remove email from registered array
    event.registered = event.registered.filter((e) => e !== email);
    // Decrement registrations
    event.registrations = Math.max(0, event.registrations - 1);
    await event.save();

    // Remove event from student's registeredevents array
    const Student = require("../../models/Student");
    await Student.findOneAndUpdate(
      { email },
      { $pull: { registeredevents: event._id } }
    );

    res.json(event);
  } catch (err) {
    console.error("Cancel registration error:", err);
    res
      .status(500)
      .json({ error: "Failed to cancel registration", details: err.message });
  }
});

module.exports = router;
