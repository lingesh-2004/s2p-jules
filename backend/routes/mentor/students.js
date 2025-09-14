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
    // Add status: 'active' to student query
    const activeStudentQuery = { ...studentQuery, status: 'active' };
    const students = await Student.find(activeStudentQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    const result = students.map(s => ({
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
      areasOfInterest: s.areasOfInterest || [],
    }));
    // Pagination: count total active students
    const total = await Student.countDocuments(activeStudentQuery);
    const totalPages = Math.ceil(total / parseInt(limit)) || 1;
    res.json({ students: result, totalPages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
