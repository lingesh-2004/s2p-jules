// ...existing code...
// ...existing code...
// ...existing code...
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const path = require("path");
// Parse JSON bodies for all requests (must be first)
app.use(express.json({ limit: "12mb" }));
const PORT = process.env.PORT || 5000;
// Register all routes using the new routes.js file
require("./routes")(app);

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
