const express = require("express");
const router = express.Router();

// POST /whatsapp-join-log
router.post("/join-log", async (req, res) => {
  try {
    const { user } = req.body;
    // Here you could log to a database or analytics service
    console.log("WhatsApp join action:", user);
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to log join action" });
  }
});

module.exports = router;
