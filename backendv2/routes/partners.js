const express = require('express');
const Partner = require('../models/Partner');

const router = express.Router();

// POST endpoint to register a partner
router.post('/', async (req, res) => {
  const { institutionName, contactPerson, email, phone, website, description } = req.body;
  if (!institutionName || !contactPerson || !email || !phone || !website || !description) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  try {
    const partner = new Partner({ institutionName, contactPerson, email, phone, website, description });
    await partner.save();
    res.status(201).json({ message: 'Partner request sent, we will be in touch soon.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
