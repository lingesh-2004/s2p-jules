const mongoose = require("mongoose");

const MentorSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  designation: { type: String },
  institution: { type: String },
  yearsOfExperience: { type: Number, default: 0 },
  profileImage: { type: String, default: "" },
  bannerImage: { type: String, default: "" },
  bio: { type: String },
  expertise: [{ type: String, default: [] }],
  mentorshipAreas: [
    {
      id: String,
      name: String,
      category: String,
    },
  ],
  professionalExperience: [
    {
      id: String,
      position: String,
      company: String,
      startDate: String,
      endDate: String,
      current: Boolean,
      responsibilities: [String],
      achievements: [String],
    },
  ],
  education: [
    {
      id: String,
      degree: String,
      institution: String,
      year: String,
      grade: String,
      gradeType: String,
      highlights: String,
    },
  ],
  highestEducation: { type: String },
  certificates: [
    {
      id: { type: String },
      title: { type: String },
      imageUrl: { type: String },
      type: { type: String },
    },
  ],
  professionalHighlights: [
    {
      id: { type: String },
      title: { type: String },
      description: { type: String },
      date: { type: String },
      type: { type: String },
      images: [{ type: String }],
      tags: [{ type: String }],
      link: { type: String },
    },
  ],
  linkedinUrl: { type: String },
  websiteUrl: { type: String },
  calendlyUrl: { type: String },
  hourlyRate: { type: Number },
  currency: { type: String },
  languages: [{ type: String, default: [] }],
  location: { type: String },
  timeZone: { type: String },
  status: { type: String, default: "approval pending" },
  mystudents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
  pendingoffers: [{ type: String }],
  myevents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Event" }],
  createdAt: { type: Date, default: Date.now },
});

MentorSchema.index({ status: 1 });

// Keep name and fullName in sync

module.exports = mongoose.model("Mentor", MentorSchema);
MentorSchema.pre("save", function (next) {
  if (this.fullName && !this.name) {
    this.name = this.fullName;
  }
  if (this.name && !this.fullName) {
    this.fullName = this.name;
  }
  next();
});
