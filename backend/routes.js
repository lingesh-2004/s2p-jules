const express = require("express");
const path = require("path");
const cors = require("cors");

module.exports = function(app) {
  // Parse JSON bodies for all requests (must be first)
  app.use(express.json({ limit: "12mb" }));

  // Mount auth route after app is initialized
  app.use("/api/auth", require("./routes/auth"));
  // Allow CORS from frontend (must be before any routes)
  app.use(
    cors({
      origin: ["http://localhost:8080", "https://s2pcommunity.tarcin.in"],
      credentials: true,
    })
  );

  // Serve uploads directory as static files
  app.use("/uploads", express.static(path.join(__dirname, "uploads")));
  app.use("/api/uploads", express.static(path.join(__dirname, "uploads")));

  // Admin event requests route
  app.use("/api/admin", require("./routes/admin/eventRequests"));
  app.use("/api/admin", require("./routes/admin/eventRequestsActions"));
  // Mentor events route
  app.use("/api/mentor/events", require("./routes/mentor/events"));

  // Partner routes
  app.use("/api/partners", require("./routes/partners"));
  // Users route
  app.use("/api/users", require("./routes/users"));

  // Student routes
  app.use("/api/students", require("./routes/students"));

  // Login route
  app.use("/api/login", require("./routes/login"));

  // Mentor routes
  app.use("/api/mentors", require("./routes/mentors"));

  // Admin students route
  app.use("/api/admin/students", require("./routes/admin/students"));
  // Student statistics route
  app.use("/api/admin/students", require("./routes/admin/studentStatistics"));

  // Admin partners route
  app.use("/api/admin/partners", require("./routes/admin/partners"));

  // Admin pending mentors route
  app.use("/api/admin/pending-mentors", require("./routes/admin/pendingMentors"));

  // Admin mentors route
  app.use("/api/admin/mentors", require("./routes/admin/mentors"));
  // Mentor statistics route
  app.use("/api/admin/mentors", require("./routes/admin/mentorStatistics"));

  // Mentor students route
  app.use("/api/mentor/students", require("./routes/mentor/students"));

  // Student mentors route
  app.use("/api/student/mentors", require("./routes/student/mentors"));

  // Notifications route
  app.use("/api/notifications", require("./routes/notifications"));

  // Mentor add-student route
  app.use("/api/mentor_students", require("./routes/mentor_students"));

  // MyMentors route (for fetching mentors by student)
  app.use("/api/mymentors", require("./routes/mymentors"));

  // Mentors by IDs route (for fetching mentors by array of IDs)
  app.use("/api/mentors_by_ids", require("./routes/mentors_by_ids"));

  // WhatsApp Community log route
  app.use("/api/whatsapp_community", require("./routes/whatsapp_community"));

  // Admin events route
  app.use("/api/admin/events", require("./routes/admin/events"));

  // Events route
  app.use("/api/events", require("./routes/events"));

  // Force download for resume PDFs with correct headers
  app.get('/download/resume/:filename', (req, res) => {
    const filePath = path.join(__dirname, 'uploads', 'resumes', req.params.filename);
    res.download(filePath, req.params.filename, (err) => {
      if (err) {
        res.status(404).send('File not found');
      }
    });
  });

  app.get("/", (req, res) => {
    res.send("S2P Backend is running!");
  });
}
