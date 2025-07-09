const express = require('express');
const router = express.Router();
const Mentor = require('../../models/Mentor');
const User = require('../../models/User');

// GET /student/mentors - get all active mentors for student dashboard
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    // Find all mentors (search if provided)
    let mentorQuery = {};
    if (search && search.trim() !== '') {
      mentorQuery.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { expertise: { $regex: search, $options: 'i' } }
      ];
    }
    const mentors = await Mentor.find(mentorQuery);
    // Get emails of all mentors
    const mentorEmails = mentors.map(m => m.email);
    // Find active users with role mentor
    const activeUsers = await User.find({ email: { $in: mentorEmails }, role: 'mentor', status: 'active' });
    const activeEmails = new Set(activeUsers.map(u => u.email));
    // Only return mentors whose user is active
    const result = mentors.filter(m => activeEmails.has(m.email)).map(m => ({
      fullName: m.fullName,
      email: m.email,
      company: m.company,
      jobTitle: m.jobTitle,
      expertise: m.expertise,
      profileImage: m.profileImage || '',
      about: m.about || '',
      status: m.status || 'active',
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
