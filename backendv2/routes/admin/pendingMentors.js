const express = require("express");
const router = express.Router();
const Mentor = require("../../models/Mentor");
const User = require("../../models/User");
const bcrypt = require("bcryptjs");

// GET /admin/pending-mentors - get all mentors with approval pending status
router.get("/", async (req, res) => {
  try {
    const mentors = await Mentor.find({ status: "approval pending" });
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch mentors" });
  }
});

// PATCH /admin/pending-mentors/approve - approve mentor
router.patch("/approve", async (req, res) => {
  try {
    const { mentorId } = req.body;
    if (!mentorId) return res.status(400).json({ error: "mentorId required" });
    const mentor = await Mentor.findByIdAndUpdate(mentorId, { status: "active" }, { new: true });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Create user record if not exists
    let user = await User.findOne({ email: mentor.email });
    if (!user) {
      // Use mentor.password (already hashed) if available, else set a random one
      let password = mentor.password;
      // If mentor.password is not hashed, hash it now
      if (password && !password.startsWith('$2')) { // bcrypt hashes start with $2
        password = await bcrypt.hash(password, 10);
      }
      if (!password) {
        password = await bcrypt.hash(Math.random().toString(36).slice(-8), 10);
      }
      user = new User({
        name: mentor.fullName || mentor.name,
        email: mentor.email,
        password,
        role: "mentor",
        status: "active"
      });
      await user.save();
    } else {
      user.role = "mentor";
      user.status = "active";
      await user.save();
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to approve mentor" });
  }
});

// PATCH /admin/pending-mentors/reject - reject mentor
router.patch("/reject", async (req, res) => {
  try {
    const { mentorId } = req.body;
    if (!mentorId) return res.status(400).json({ error: "mentorId required" });
    const mentor = await Mentor.findByIdAndUpdate(mentorId, { status: "rejected" }, { new: true });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to reject mentor" });
  }
});

module.exports = router;
