const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  eventType: { type: String, required: true },
  eventTitle: { type: String, required: true },
  hostMentor: { type: String, required: true },
  startDate: { type: Date, required: true },
  startTime: { type: String, required: false },
  endTime: { type: String, required: false },
  duration: {
    months: { type: String, required: false },
    weeks: { type: String, required: false },
    hours: { type: String, required: false },
    minutes: { type: String, required: false },
  },
  maxParticipants: { type: Number, required: true },
  description: { type: String, required: true },
  targetAudience: { type: String, required: true },
  requirements: { type: String, required: true },
  eventLink: { type: String, required: false },
  featured: { type: Boolean, default: false },
  certificate: { type: Boolean, default: false },
  registrations: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["active", "completed", "cancelled", "pending approval"],
    default: "active",
  },
  creator: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  registered: { type: [String], default: [] },
});

module.exports = mongoose.model("Event", EventSchema);
