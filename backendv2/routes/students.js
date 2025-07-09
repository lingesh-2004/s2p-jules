const express = require("express");
const Student = require("../models/Student");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const router = express.Router();

// POST endpoint to register a student
router.post("/", async (req, res) => {
  const {
    fullName,
    email,
    phone,
    password,
    university,
    course,
    field,
    graduationYear,
    goals,
  } = req.body;
  if (
    !fullName ||
    !email ||
    !phone ||
    !password ||
    !university ||
    !course ||
    !field ||
    !graduationYear ||
    !goals
  ) {
    return res.status(400).json({ error: "All fields are required." });
  }
  try {
    // Check if email already exists in Student or User
    const existingStudent = await Student.findOne({ email });
    const existingUser = await User.findOne({ email });
    if (existingStudent || existingUser) {
      return res
        .status(400)
        .json({ error: "A user with this email already exists." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const student = new Student({
      fullName,
      email,
      phone,
      password: hashedPassword,
      university,
      course,
      field,
      graduationYear,
      goals,
    });
    await student.save();
    // Create user record for login
    const user = new User({
      name: fullName,
      email,
      password: hashedPassword,
      role: "student",
      status: "active",
    });
    await user.save();
    res.status(201).json({
      message:
        "Student registration successful! Login to access your dashboard.",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET endpoint to fetch a student by email
router.get("/by-email/:email", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }
    // Do not send password hash
    const { password, ...studentData } = student.toObject();
    res.json(studentData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH endpoint to update student profile image (accepts URL or base64 string)
router.patch("/profile-image/:email", async (req, res) => {
  const { imageUrl } = req.body;
  console.log("PATCH /profile-image/:email", req.params.email);
  console.log(
    "Body imageUrl:",
    typeof imageUrl,
    imageUrl ? imageUrl.slice(0, 100) + "..." : imageUrl
  );
  try {
    const student = await Student.findOne({ email: req.params.email });
    console.log("Student found:", student ? student.email : null);
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }
    student.profileImage = imageUrl;
    await student.save();
    res.json({
      message: "Profile image updated.",
      profileImage: student.profileImage,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /students/by-email/:email - update student profile fields
router.patch("/by-email/:email", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: "Student not found." });
    // Update only allowed fields
    const allowed = [
      "fullName",
      "phone",
      "university",
      "course",
      "field",
      "graduationYear",
      "goals",
    ];
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) student[field] = req.body[field];
    });
    await student.save();
    // Do not send password hash
    const { password, ...studentData } = student.toObject();
    res.json(studentData);
  } catch (error) {
    res.status(500).json({ error: "Failed to update student profile" });
  }
});

// POST /students/by-ids - get students by array of IDs
router.post("/by-ids", async (req, res) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: "ids array required" });
    }
    // Find all students by _id, exclude password
    const students = await Student.find({ _id: { $in: ids } }).select(
      "-password"
    );
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
