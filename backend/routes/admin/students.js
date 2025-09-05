const express = require('express');
const router = express.Router();
const Student = require('../../models/Student');
const User = require('../../models/User');

// Get all students with status (including graduated)
router.get('/', async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    // Build MongoDB query
    const query = {};
    if (search && search.trim()) {
      const s = search.trim();
      query.$or = [
        { fullName: { $regex: s, $options: "i" } },
        { university: { $regex: s, $options: "i" } },
        { field: { $regex: s, $options: "i" } },
      ];
    }
    // Get all users with role student
    const users = await User.find({ role: 'student' });
    const userStatusMap = Object.fromEntries(users.map(u => [u.email, u.status]));
    // Apply status filter in query if not 'all'
    if (status && status.toLowerCase() !== 'all') {
      // Find all emails with matching status
      let statusEmails = Object.entries(userStatusMap)
        .filter(([email, s]) => {
          if (status.toLowerCase() === 'graduated') return false; // handled after
          return s && s.toLowerCase() === status.toLowerCase();
        })
        .map(([email]) => email);
      if (statusEmails.length > 0) {
        query.email = { $in: statusEmails };
      } else {
        query.email = { $in: [] };
      }
    }
    let students = await Student.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    const now = new Date();
    let result = students.map(s => {
      let statusVal = userStatusMap[s.email] || 'inactive';
      if (s.graduationYear && s.graduationYear < now.getFullYear()) statusVal = 'graduated';
      return { ...s.toObject(), status: statusVal };
    });
    // Graduation filter (handled after merging)
    if (status && status.toLowerCase() === 'graduated') {
      result = result.filter(s => s.status === 'graduated');
    }
    const total = await Student.countDocuments(query);
    const totalPages = Math.ceil(total / parseInt(limit)) || 1;
    res.json({ students: result, totalPages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get student by email
router.get('/by-email/:email', async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Set student inactive
const Notification = require('../../models/Notification');
const Mentor = require('../../models/Mentor');

router.patch('/inactive', async (req, res) => {
  try {
    const { email } = req.body;
    await User.updateOne({ email, role: 'student' }, { $set: { status: 'inactive' } });

    // Find the student and their mentors
    const student = await Student.findOne({ email });
    if (student && Array.isArray(student.mymentors) && student.mymentors.length > 0) {
      // Populate mentors to get their emails
      const mentors = await Mentor.find({ _id: { $in: student.mymentors } });
      const notifications = mentors.map((mentor) => ({
        type: 'student_inactive',
        from: 'admin',
        to: mentor.email,
        payload: {
          studentEmail: student.email,
          studentName: student.fullName,
        },
      }));
      if (notifications.length > 0) {
        await Notification.insertMany(notifications);
      }
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
