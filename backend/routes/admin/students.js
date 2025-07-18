const express = require('express');
const router = express.Router();
const Student = require('../../models/Student');
const User = require('../../models/User');

// Get all students with status (including graduated)
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    const users = await User.find({ role: 'student' });
    const userStatusMap = Object.fromEntries(users.map(u => [u.email, u.status]));
    const now = new Date();
    const result = students.map(s => {
      let status = userStatusMap[s.email] || 'inactive';
      if (s.graduationYear && s.graduationYear < now.getFullYear()) status = 'graduated';
      return { ...s.toObject(), status };
    });
    res.json(result);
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
router.patch('/inactive', async (req, res) => {
  try {
    const { email } = req.body;
    await User.updateOne({ email, role: 'student' }, { $set: { status: 'inactive' } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
