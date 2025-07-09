const express = require("express");
const router = express.Router();
const Partner = require("../../models/Partner");

// GET /admin/partners - get all partner requests
router.get("/", async (req, res) => {
  try {
    const partners = await Partner.find({});
    res.json(partners);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch partners" });
  }
});

module.exports = router;
