const express = require("express");
const Student = require("../models/Student");
const Mentor = require("../models/Mentor");
const router = express.Router();

// GET /mymentors/:studentEmail - get all mentors for a student
router.get("/:studentEmail", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.studentEmail })
      .populate({ path: "mymentors", model: "Mentor" })
      .populate({ path: "pendingrequests", model: "Mentor" });
    if (!student) return res.status(404).json({ error: "Student not found" });
    // Defensive: filter out null mentors (in case of dangling ObjectIds)
    const accepted = (student.mymentors || []).filter(Boolean).map(m => ({ ...m.toObject(), mentorStatus: "active" }));
    const pending = (student.pendingrequests || []).filter(Boolean)
      // Remove mentors already in accepted
      .filter(m => !student.mymentors.map(id => id.toString()).includes(m._id.toString()))
      .map(m => ({ ...m.toObject(), mentorStatus: "pending" }));
    res.json([...accepted, ...pending]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
