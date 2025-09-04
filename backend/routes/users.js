const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /users/by-email/:email - get user by email
router.get('/by-email/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    // Only return safe fields
    const { password, passwordResetToken, passwordResetExpires, ...userData } = user.toObject();
    res.json(userData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
