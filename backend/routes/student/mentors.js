const express = require('express');
const router = express.Router();
const Mentor = require('../../models/Mentor');
const User = require('../../models/User');

// GET /student/mentors - get all active mentors for student dashboard
router.get('/', async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    let mentorQuery = {};
    if (search && search.trim() !== '') {
      mentorQuery.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { expertise: { $regex: search, $options: 'i' } }
      ];
    }
    // Find active users with role mentor
    const activeUsers = await User.find({ role: 'mentor', status: 'active' });
    const activeEmails = activeUsers.map(u => u.email);
    // Add email filter to mentor query
    mentorQuery.email = { $in: activeEmails };
    // Get total count for pagination
    const total = await Mentor.countDocuments(mentorQuery);
    const totalPages = Math.ceil(total / limitNum);
    // Paginate mentors directly in DB
    const mentors = await Mentor.find(mentorQuery)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);
    const paginatedMentors = mentors.map(m => ({
      fullName: m.fullName,
      email: m.email,
      company: m.company,
      jobTitle: m.jobTitle,
      expertise: m.expertise,
      profileImage: m.profileImage || '',
      about: m.about || '',
      status: m.status || 'active',
    }));
    res.json({
      mentors: paginatedMentors,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
