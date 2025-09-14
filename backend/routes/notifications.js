const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");

// Create a new notification
router.post("/", async (req, res) => {
  try {
    const { type, from, to, payload, response, read } = req.body;
    if (!type || !from || !to) {
      return res.status(400).json({ error: "type, from, and to are required" });
    }
    const notification = new Notification({
      type,
      from,
      to,
      payload,
      response,
      read,
    });
    await notification.save();

    // If this is a mentor_request, add mentor to student's pendingrequests
    if (type === "mentor_request") {
      const Student = require("../models/Student");
      const Mentor = require("../models/Mentor");
      const student = await Student.findOne({ email: from });
      const mentor = await Mentor.findOne({ email: to });
      if (student && mentor) {
        if (!Array.isArray(student.pendingrequests))
          student.pendingrequests = [];
        if (
          !student.pendingrequests
            .map((id) => id.toString())
            .includes(mentor._id.toString())
        ) {
          student.pendingrequests.push(mentor._id);
          await student.save();
        }
      }
    }

    res.status(201).json(notification);
  } catch (err) {
    res.status(500).json({ error: "Failed to create notification" });
  }
});

// Get notifications for a user (to)
router.get("/to/:to", async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 12;
    const total = await Notification.countDocuments({ to: req.params.to });
    const totalPages = Math.ceil(total / limitNum);
    const notifications = await Notification.find({ to: req.params.to })
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);
    res.json({
      notifications,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

// Fetch notifications for a specific user (student)
router.get("/", async (req, res) => {
  try {
    const { to, page = 1, limit = 12 } = req.query;
    if (!to) {
      return res.status(400).json({ error: "'to' query param required" });
    }
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const total = await Notification.countDocuments({ to });
    const totalPages = Math.ceil(total / limitNum);
    const notifications = await Notification.find({ to })
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);
    res.json({
      notifications,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

// Mark notification as read (seen by user)
router.patch("/:id/read", async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!notification)
      return res.status(404).json({ error: "Notification not found" });
    res.json(notification);
  } catch (err) {
    res.status(500).json({ error: "Failed to update notification" });
  }
});

// Mark all notifications as read for a user
router.patch("/mark-read/:to", async (req, res) => {
  try {
    await Notification.updateMany(
      { to: req.params.to, read: false },
      { $set: { read: true } }
    );
    res.json({ message: "All notifications marked as read" });
  } catch (err) {
    res.status(500).json({ error: "Failed to mark notifications as read" });
  }
});

// Accept or refuse mentor request (update only response, not type)
router.patch("/:id", async (req, res) => {
  try {
    const { response } = req.body;
    // Only update the response field, do not change type
    const updateObj = {};
    if (response !== undefined) updateObj.response = response;
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      updateObj,
      { new: true }
    );
    if (!notification)
      return res.status(404).json({ error: "Notification not found" });
    res.json(notification);
  } catch (err) {
    res.status(500).json({ error: "Failed to update notification" });
  }
});

// Delete notification
router.delete("/:id", async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);
    if (!notification)
      return res.status(404).json({ error: "Notification not found" });
    res.json({ message: "Notification deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete notification" });
  }
});

module.exports = router;
