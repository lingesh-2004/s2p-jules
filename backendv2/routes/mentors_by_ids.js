const express = require("express");
const Mentor = require("../models/Mentor");
const router = express.Router();

// POST /mentors/by-ids - get mentors by array of IDs
router.post("/by-ids", async (req, res) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: "ids array required" });
    }
    const mentors = await Mentor.find({ _id: { $in: ids } });
    res.json(mentors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
