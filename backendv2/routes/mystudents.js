const express = require("express");
const Mentor = require("../models/Mentor");
const Student = require("../models/Student");
const router = express.Router();

// GET /mystudents/:mentorEmail - get all students for a mentor (active and pending)
router.get("/:mentorEmail", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.mentorEmail })
      .populate({ path: "mystudents", model: "Student" })
      .populate({ path: "pendingoffers", model: "Student" });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Defensive: filter out null students (in case of dangling ObjectIds)
    const accepted = (mentor.mystudents || []).filter(Boolean).map(s => ({ ...s.toObject(), studentStatus: "active" }));
    const pending = (mentor.pendingoffers || []).filter(Boolean)
      // Remove students already in accepted
      .filter(s => !mentor.mystudents.map(id => id.toString()).includes(s._id.toString()))
      .map(s => ({ ...s.toObject(), studentStatus: "pending" }));
    res.json([...accepted, ...pending]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
