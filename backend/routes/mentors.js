const express = require("express");
const router = express.Router();
const Mentor = require("../models/Mentor");
const Student = require("../models/Student");

// GET /mentors/by-email/:email - Get mentor profile by email
router.get("/by-email/:email", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.email });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor);
  } catch (error) {
    console.error("GET /mentors/by-email/:email error:", error);
    res.status(500).json({ error: "Failed to fetch mentor" });
  }
});

// PUT /mentors/by-email/:email - Update mentor profile by email
router.put("/by-email/:email", async (req, res) => {
  try {
    const update = req.body;
    const mentor = await Mentor.findOneAndUpdate(
      { email: req.params.email },
      { $set: update },
      { new: true, runValidators: true }
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor);
  } catch (error) {
    console.error("PUT /mentors/by-email/:email error:", error);
    res.status(500).json({ error: "Failed to update mentor" });
  }
});
const bcrypt = require("../utils/bcrypt");

// GET /mentor/students - Return all students for FindStudents page
router.get("/mentor/students", async (req, res) => {
  try {
    const students = await Student.find(
      {},
      "_id fullName email university course field graduationYear goals phone profileImage"
    );
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// POST /mentors/add-pendingoffer - Add studentId to mentor's pendingoffers array
router.post("/add-pendingoffer", async (req, res) => {
  try {
    const { mentorId, studentEmail } = req.body;
    if (!mentorId || !studentEmail) {
      return res
        .status(400)
        .json({ error: "mentorId and studentEmail required" });
    }
    const mentor = await Mentor.findById(mentorId);
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Store emails in pendingoffers
    if (!mentor.pendingoffers.includes(studentEmail)) {
      mentor.pendingoffers.push(studentEmail);
      try {
        await mentor.save();
        console.log(
          "Mentor saved successfully:",
          mentor._id,
          mentor.pendingoffers
        );
      } catch (saveError) {
        console.error("Error saving mentor:", saveError);
        return res
          .status(500)
          .json({ error: "Failed to save mentor after adding pending offer" });
      }
    }
    res.json({
      message: "Student added to pendingoffers",
      pendingoffers: mentor.pendingoffers,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to add pending offer" });
  }
});

// POST /mentors/remove-pendingoffer - Remove studentId from mentor's pendingoffers array
router.post("/remove-pendingoffer", async (req, res) => {
  try {
    const { mentorId, studentId } = req.body;
    if (!mentorId || !studentId) {
      return res.status(400).json({ error: "mentorId and studentId required" });
    }
    const mentor = await Mentor.findById(mentorId);
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Ensure all IDs in pendingoffers are ObjectId
    mentor.pendingoffers = mentor.pendingoffers.map((id) =>
      typeof id === "string" ? mongoose.Types.ObjectId(id) : id
    );
    mentor.pendingoffers = mentor.pendingoffers.filter(
      (id) => id.toString() !== studentId
    );
    await mentor.save();
    res.json({
      message: "Student removed from pendingoffers",
      pendingoffers: mentor.pendingoffers.map((id) => id.toString()),
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to remove pending offer" });
  }
});

// POST /mentors/add-student - Add student to mentor's mystudents array
router.post("/add-student", async (req, res) => {
  try {
    const { mentorId, studentId } = req.body;
    if (!mentorId || !studentId) {
      return res.status(400).json({ error: "mentorId and studentId required" });
    }
    const mentor = await Mentor.findById(mentorId);
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    if (!mentor.mystudents.includes(studentId)) {
      mentor.mystudents.push(studentId);
      await mentor.save();
    }
    res.json({
      message: "Student added to mentor's mystudents",
      mystudents: mentor.mystudents,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to add student" });
  }
});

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
      name: fullName,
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
    // Find all mentors who are approved or active
    const mentors = await Mentor.find({
      $or: [{ status: "approved" }, { isApproved: true }, { status: "active" }],
    }).select("-password");

    // Get all mentor emails
    const emails = mentors.map((m) => m.email);
    // Find corresponding users
    const User = require("../models/User");
    const users = await User.find({ email: { $in: emails } });
    const userStatusMap = {};
    users.forEach((u) => {
      userStatusMap[u.email] = u.status;
    });

    // Only include mentors whose User status is not 'inactive' and Mentor status is not 'inactive'
    const filtered = mentors.filter(
      (m) =>
        m.status?.toLowerCase() !== "inactive" &&
        userStatusMap[m.email]?.toLowerCase() !== "inactive"
    );
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
