const express = require('express');
const router = express.Router();
const Student = require('../../models/Student');
const User = require('../../models/User');

// Get all students with status (including graduated)
router.get('/', async (req, res) => {
  try {
    const { status, search, page = 1, limit = 12 } = req.query;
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
    // Do not filter by status in Student collection, will merge from User
    const allStudents = await Student.find(query)
      .select('fullName email university field status profileImage areasOfInterest createdAt graduationYear mymentors registeredevents')
      .sort({ createdAt: -1 });

    // Merge User status
    const emails = allStudents.map((s) => s.email);
    const users = await User.find({ email: { $in: emails }, role: 'student' });
    const userStatusMap = {};
    users.forEach((u) => {
      userStatusMap[u.email] = u.status;
    });

    const now = new Date();
    let result = allStudents.map(s => {
      let statusVal = userStatusMap[s.email] || s.status || 'inactive';
      if (s.graduationYear && s.graduationYear < now.getFullYear()) statusVal = 'graduated';
      return { ...s.toObject(), status: statusVal };
    });

    // Graduation filter (handled after merging)
    if (status && status.toLowerCase() === 'graduated') {
      result = result.filter(s => s.status === 'graduated');
    } else if (status && status.toLowerCase() !== 'all') {
      result = result.filter(s => s.status === status.toLowerCase());
    }

    const total = result.length;
    const paginatedStudents = result.slice(skip, skip + parseInt(limit));

    res.json({ students: paginatedStudents, total });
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
