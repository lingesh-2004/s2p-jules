const express = require('express');
const router = express.Router();
const Student = require('../../models/Student');
const User = require('../../models/User');

// GET /mentor/students - get all active students for mentor dashboard
router.get('/', async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    // Build MongoDB query
    let studentQuery = {};
    if (search && search.trim() !== '') {
      const s = search.trim();
      studentQuery.$or = [
        { fullName: { $regex: s, $options: 'i' } },
        { field: { $regex: s, $options: 'i' } },
        { university: { $regex: s, $options: 'i' } },
      ];
    }
    const students = await Student.find(studentQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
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
    // Pagination: count total active students after filtering
    const allStudentEmails = (await Student.find(studentQuery)).map(s => s.email);
    const allActiveUsers = await User.find({ email: { $in: allStudentEmails }, role: 'student', status: 'active' });
    const total = allActiveUsers.length;
    const totalPages = Math.ceil(total / parseInt(limit)) || 1;
    res.json({ students: result, totalPages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
