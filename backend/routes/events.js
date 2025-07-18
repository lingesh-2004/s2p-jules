const express = require('express');
const router = express.Router();

// Example static events data. Replace with DB query in production.
const events = [
  {
    title: "React Development Workshop",
    type: "Webinars",
    date: "Dec 28, 2024",
    description: "Learn advanced React patterns and best practices from industry experts."
  },
  {
    title: "AI/ML Hackathon 2024",
    type: "Hackathons",
    date: "Jan 15, 2025",
    description: "48-hour intensive hackathon focusing on artificial intelligence solutions."
  },
  {
    title: "Frontend Developer Internship",
    type: "Internships",
    date: "Ongoing",
    description: "3-month paid internship opportunity with top tech companies."
  },
  {
    title: "Mobile App Development",
    type: "Freelance",
    date: "Dec 30, 2024",
    description: "Freelance project opportunity for building mobile applications."
  },
  {
    title: "DevOps Masterclass",
    type: "Webinars",
    date: "Jan 5, 2025",
    description: "Comprehensive guide to modern DevOps practices and tools."
  },
  {
    title: "Startup Pitch Competition",
    type: "Hackathons",
    date: "Feb 10, 2025",
    description: "Present your startup idea to a panel of investors and industry experts."
  }
];

router.get('/events', (req, res) => {
  res.json(events);
});

module.exports = router;
