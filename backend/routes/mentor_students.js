const express = require("express");
const Mentor = require("../models/Mentor");
const Student = require("../models/Student");
const router = express.Router();

// PATCH /mentors/add-student - Add a student to a mentor's mystudents list
router.patch("/add-student", async (req, res) => {
  const { mentorEmail, studentEmail } = req.body;
  if (!mentorEmail || !studentEmail) {
    return res
      .status(400)
      .json({ error: "mentorEmail and studentEmail are required." });
  }
  try {
    const student = await Student.findOne({ email: studentEmail });
    if (!student) return res.status(404).json({ error: "Student not found." });
    const mentor = await Mentor.findOne({ email: mentorEmail });
    if (!mentor) return res.status(404).json({ error: "Mentor not found." });

    // Add student._id to mentor's mystudents if not already present
    if (!Array.isArray(mentor.mystudents)) mentor.mystudents = [];
    let addedToMyStudents = false;
    if (!mentor.mystudents.map(id => id.toString()).includes(student._id.toString())) {
      mentor.mystudents.push(student._id);
      addedToMyStudents = true;
    }
    // Remove studentEmail from pendingoffers if present (after acceptance)
    if (Array.isArray(mentor.pendingoffers)) {
      mentor.pendingoffers = mentor.pendingoffers.filter(email => email !== studentEmail);
    }
    await mentor.save();

    // Add mentor._id to student's mymentors if not already present
    if (!Array.isArray(student.mymentors)) student.mymentors = [];
    if (!student.mymentors.map(id => id.toString()).includes(mentor._id.toString())) {
      student.mymentors.push(mentor._id);
      // Remove mentor._id from student's pendingrequests if present
      if (Array.isArray(student.pendingrequests)) {
        student.pendingrequests = student.pendingrequests.filter(
          id => id.toString() !== mentor._id.toString()
        );
      }
      await student.save();
    }

    res.json({ message: "Student added to mentor's mystudents list and mentor added to student's mymentors list." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
