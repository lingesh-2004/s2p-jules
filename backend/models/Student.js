const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  university: { type: String, required: true },
  course: { type: String, required: true },
  field: { type: String, required: true },
  graduationYear: { type: String, required: true },
  status: { type: String, default: 'inactive' },
  goals: { type: String, required: true },
  profileImage: { type: String, default: "" }, // URL or base64 string
  about: { type: String, default: "" },
  areasOfInterest: [{ type: String }],
  extracurriculars: [
    {
      id: { type: String },
      title: { type: String },
      description: { type: String },
      year: { type: String },
      role: { type: String },
      institution: { type: String },
    }
  ],
  resumeData: {
    type: { type: String },
    content: { type: String },
    fileName: { type: String },
  },
  githubLink: { type: String, default: '' },
  linkedinLink: { type: String, default: '' },
  educationData: [
    {
      id: { type: String },
      type: { type: String },
      institution: { type: String },
      startYear: { type: String },
      endYear: { type: String },
      grade: { type: String },
      gradeType: { type: String },
      highlights: { type: String },
    }
  ],
  achievementsData: [
    {
      id: { type: String },
      title: { type: String },
      description: { type: String },
      date: { type: String },
      type: { type: String },
      images: [{ type: String }],
      link: { type: String },
    }
  ],
  certificates: [
    {
      id: { type: String },
      title: { type: String },
      imageUrl: { type: String },
      type: { type: String },
    }
  ],
  mymentors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Mentor" }], // List of mentor IDs
  pendingrequests: [{ type: mongoose.Schema.Types.ObjectId, ref: "Mentor" }], // List of pending mentor IDs
  registeredevents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Event" }], // List of registered event IDs
  createdAt: { type: Date, default: Date.now },
});

module.exports =
  mongoose.models.Student || mongoose.model("Student", studentSchema);
