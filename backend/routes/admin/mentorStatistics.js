// GET /admin/mentors/statistics - get mentor statistics (total, active, inactive, pending)
const express = require("express");
const router = express.Router();
const Mentor = require("../../models/Mentor");
const User = require("../../models/User");

router.get("/statistics", async (req, res) => {
  try {
    // Get all mentors
    const mentors = await Mentor.find({});
    const emails = mentors.map((m) => m.email);
    const users = await User.find({ email: { $in: emails } });
    const userStatusMap = {};
    users.forEach((u) => {
      userStatusMap[u.email] = u.status;
    });
    let total = 0, active = 0, inactive = 0, pending = 0;
    mentors.forEach((m) => {
      const status = (userStatusMap[m.email] || m.status || "").toLowerCase();
      total++;
      if (status === "active") active++;
      else if (status === "inactive") inactive++;
      else if (status === "approval pending" || status === "pending") pending++;
    });
    res.json({ total, active, inactive, pending });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch mentor statistics" });
  }
});

module.exports = router;
