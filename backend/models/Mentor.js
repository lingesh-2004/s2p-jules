const mongoose = require("mongoose");

const MentorSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  company: { type: String, required: true },
  jobTitle: { type: String, required: true },
  yearsOfExperience: { type: String, required: true },
  education: { type: String, required: true },
  expertise: { type: String, required: true },
  linkedin: { type: String, required: true },
  about: { type: String, required: true },
  profileImage: { type: String, default: "" }, // URL or base64 string
  languages: { type: String, default: "" }, // Added languages field
  focusAreas: [{ type: String, default: [] }], // Mentorship focus areas
  status: { type: String, default: "approval pending" },
  mystudents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }], // List of student IDs
  pendingoffers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }], // List of pending student IDs
  myevents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Event" }], // List of event IDs created by this mentor
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Mentor", MentorSchema);
