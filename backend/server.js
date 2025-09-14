// ...existing code...
// ...existing code...
// ...existing code...
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const eventsRouter = require("./routes/events");

const app = express();
const path = require("path");
// Parse JSON bodies for all requests (must be first)
app.use(express.json({ limit: "12mb" }));
const PORT = process.env.PORT || 5000;
// Register all routes using the new routes.js file
require("./routes")(app);
app.use("/api/mymentors", require("./routes/mymentors"));

// Mentors by IDs route (for fetching mentors by array of IDs)
app.use("/api/mentors_by_ids", require("./routes/mentors_by_ids"));

// WhatsApp Community log route
app.use("/api/whatsapp_community", require("./routes/whatsapp_community"));

// Admin events route
app.use("/api/admin/events", require("./routes/admin/events"));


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

mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/s2pdb2", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log("Connected to MongoDB s2pdb2");
    // Start the cron job after successful DB connection
    const eventStatusJob = require('./cron/updateEventStatus');
    eventStatusJob.start();
    console.log('Event status update cron job started.');
  })
  .catch(err => console.error("MongoDB connection error:", err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
