const express = require("express");
const router = express.Router();
const bcryptjs = require("bcryptjs");
const Otp = require("../models/Otp");
const User = require("../models/User");
const Mentor = require("../models/Mentor");
const Student = require("../models/Student");

// GET /api/mentors/by-email/:email/experience - Get mentor's professional experience by email
router.get("/by-email/:email/experience", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.email }).select(
      "professionalExperience"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor.professionalExperience || []);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/mentors/by-email/:email/education - Get mentor's education by email
router.get("/by-email/:email/education", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.email }).select(
      "education"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor.education || []);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/mentors/by-email/:email/certificates - Get mentor's certificates by email
router.get("/by-email/:email/certificates", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.email }).select(
      "certificates"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor.certificates || []);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/mentors/by-email/:email/highlights - Get mentor's professional highlights by email
router.get("/by-email/:email/highlights", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.email }).select(
      "professionalHighlights"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor.professionalHighlights || []);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/mentors/:mentorId - Get mentor by MongoDB _id
router.get("/:mentorId", async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.mentorId).select(
      "-password"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/mentors/:mentorId/experience - Get mentor's professional experience by _id
router.get("/:mentorId/experience", async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.mentorId).select(
      "professionalExperience"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor.professionalExperience || []);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/mentors/:mentorId/education - Get mentor's education by _id
router.get("/:mentorId/education", async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.mentorId).select(
      "education"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor.education || []);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/mentors/:mentorId/certificates - Get mentor's certificates by _id
router.get("/:mentorId/certificates", async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.mentorId).select(
      "certificates"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor.certificates || []);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/mentors/:mentorId/highlights - Get mentor's professional highlights by _id
router.get("/:mentorId/highlights", async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.mentorId).select(
      "professionalHighlights"
    );
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    res.json(mentor.professionalHighlights || []);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/mentors/resend-otp - Resend OTP to mentor email
router.post("/resend-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email is required." });
  }
  try {
    // Check if mentor exists
    const mentor = await Mentor.findOne({ email });
    if (!mentor) {
      return res.status(404).json({ error: "Mentor not found." });
    }
    // Generate new OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcryptjs.hash(otp, 8);
    await Otp.findOneAndUpdate(
      { email },
      { email, otpHash, createdAt: new Date() },
      { upsert: true, new: true }
    );
    // Send OTP email
    try {
      const { sendOtpEmail } = require("../utils/email");
      await sendOtpEmail(email, otp);
    } catch (err) {
      console.error("Failed to send mentor OTP email:", err);
    }
    res.json({ message: "A new OTP has been sent to your email." });
  } catch (err) {
    res.status(500).json({ error: err.message || "Server error." });
  }
});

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
  console.log("Mentor registration payload (backend):", req.body);
  try {
    const {
      fullName,
      email,
      password,
      company,
      jobTitle,
      yearsOfExperience,
      highestEducation,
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
      !highestEducation ||
      !expertise ||
      !linkedin ||
      !about
    ) {
      return res.status(400).json({ error: "Please fill in all fields." });
    }

    // Check for duplicate email in User collection only (do not check Mentor collection)
    const existingUser = await User.findOne({ email });
<<<<<<< HEAD
    if (existingMentor || existingUser) {
      return res
        .status(409)
        .json({ error: "A mentor with this email already exists." });
=======
    if (existingUser) {
      return res.status(409).json({ error: "A user with this email already exists." });
>>>>>>> a7118fa7733568df2df3a076d321756156955ec5
    }

    // Hash the password before saving
    const hashedPassword = await bcryptjs.hash(password, 10);

    const mentor = new Mentor({
      name: fullName,
      fullName,
      email,
      password: hashedPassword,
      company,
      jobTitle,
      yearsOfExperience,
      highestEducation,
      expertise,
      linkedin,
      about,
      focusAreas,
      status: "approval pending",
    });
    await mentor.save();

    // Create User record for mentor
    const user = new User({
      name: fullName,
      email,
      password: hashedPassword,
      role: "mentor",
      status: "approval pending",
      verification: false,
    });
    await user.save();

    // Generate OTP and send email
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcryptjs.hash(otp, 8);
    await Otp.findOneAndUpdate(
      { email },
      { email, otpHash, createdAt: new Date() },
      { upsert: true, new: true }
    );
    // Send OTP email (reuse student logic)
    try {
      const { sendOtpEmail } = require("../utils/email");
      await sendOtpEmail(email, otp);
    } catch (err) {
      // Log but do not block registration if email fails
      console.error("Failed to send mentor OTP email:", err);
    }

    res.status(201).json({
      message: "Mentor application submitted. OTP sent to your email.",
    });
  } catch (err) {
    res
      .status(500)
      .json({ error: err.message || "Server error.", stack: err.stack });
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
// POST /mentors/verify-otp - verify mentor OTP and update verification field
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ error: "Email and OTP are required." });
  }
  try {
    const otpRecord = await Otp.findOne({ email });
    if (!otpRecord) {
      return res
        .status(400)
        .json({ error: "OTP expired or not found. Please register again." });
    }
    const isMatch = await bcryptjs.compare(otp, otpRecord.otpHash);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid OTP. Please try again." });
    }
    // Update verification field for User, keep status as 'approval pending'
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Mentor user not found." });
    }
    user.verification = true;
    await user.save();
    // Clean up OTP record
    await Otp.deleteOne({ email });
    // Send mentor verification success email
    try {
      const { sendMentorVerificationEmail } = require("../utils/email");
      await sendMentorVerificationEmail(email, user.name);
    } catch (err) {
      console.error("Failed to send mentor verification email:", err);
    }
    res.json({ message: "Email verified. Await admin approval." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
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
    // Ensure _id is present in response
    const filteredWithId = filtered.map((mentor) => ({
      ...mentor.toObject(),
      _id: mentor._id,
    }));
    res.json(filteredWithId);
  } catch (err) {
    console.error("/mentors/approved error:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

module.exports = router;
