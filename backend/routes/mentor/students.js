const express = require('express');
const router = express.Router();
const Student = require('../../models/Student');
const User = require('../../models/User');

// GET /mentor/students - get all active students for mentor dashboard
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    // Find all students (search if provided)
    let studentQuery = {};
    if (search && search.trim() !== '') {
      studentQuery.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { field: { $regex: search, $options: 'i' } }
      ];
    }
    const students = await Student.find(studentQuery);
    // Get emails of all students
    const studentEmails = students.map(s => s.email);
    // Find active users with role student
    const activeUsers = await User.find({ email: { $in: studentEmails }, role: 'student', status: 'active' });
    const activeEmails = new Set(activeUsers.map(u => u.email));
    // Only return students whose user is active
    const result = students.filter(s => activeEmails.has(s.email)).map(s => ({
      _id: s._id,
      fullName: s.fullName,
      email: s.email,
      university: s.university,
      course: s.course,
      field: s.field,
      graduationYear: s.graduationYear,
      goals: s.goals,
      phone: s.phone,
      profileImage: s.profileImage || '',
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
