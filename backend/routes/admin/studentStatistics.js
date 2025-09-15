// GET /admin/students/statistics - get student statistics (total, active, inactive)
const express = require("express");
const router = express.Router();
const Student = require("../../models/Student");
const User = require("../../models/User");

router.get("/statistics", async (req, res) => {
  try {
    // Get all students
    const students = await Student.find({});
    const emails = students.map((s) => s.email);
    const users = await User.find({ email: { $in: emails } });
    const userStatusMap = {};
    users.forEach((u) => {
      userStatusMap[u.email] = u.status;
    });
    let total = 0, active = 0, inactive = 0;
    students.forEach((s) => {
      const status = (userStatusMap[s.email] || s.status || "").toLowerCase();
      total++;
      if (status === "active") active++;
      else if (status === "inactive") inactive++;
    });
    res.json({ total, active, inactive });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch student statistics" });
  }
});

module.exports = router;
