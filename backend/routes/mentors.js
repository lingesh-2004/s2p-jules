const express = require("express");
const router = express.Router();
const Mentor = require("../models/Mentor");
const bcrypt = require("../utils/bcrypt");

// POST /api/mentors - Create mentor application (approval pending)
router.post("/", async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      company,
      jobTitle,
      yearsOfExperience,
      education,
      expertise,
      linkedin,
      about,
      focusAreas = [],
    } = req.body;

    if (
      !fullName ||
      !email ||
      !password ||
      !company ||
      !jobTitle ||
      !yearsOfExperience ||
      !education ||
      !expertise ||
      !linkedin ||
      !about
    ) {
      return res.status(400).json({ error: "Please fill in all fields." });
    }

    // Check for duplicate email
    const existing = await Mentor.findOne({ email });
    if (existing) {
      return res
        .status(409)
        .json({ error: "A mentor with this email already exists." });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const mentor = new Mentor({
      fullName,
      email,
      password: hashedPassword,
      company,
      jobTitle,
      yearsOfExperience,
      education,
      expertise,
      linkedin,
      about,
      focusAreas,
      status: "approval pending",
    });
    await mentor.save();
    res
      .status(201)
      .json({ message: "Mentor application submitted. Await admin approval." });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

// GET /mentors/by-email/:email - get mentor by email (for mystudents)
router.get("/by-email/:email", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.email }).select(
      "-password"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /mentors/approved - get all approved mentors for homepage
router.get("/approved", async (req, res) => {
  try {
    const mentors = await Mentor.find({
      $or: [
        { status: "approved" },
        { isApproved: true },
        { status: "active" }, // Also allow 'active' as approved
      ],
    }).select("-password");
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
