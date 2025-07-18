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
  goals: { type: String, required: true },
  profileImage: { type: String, default: "" }, // URL or base64 string
  mymentors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Mentor" }], // List of mentor IDs
  pendingrequests: [{ type: mongoose.Schema.Types.ObjectId, ref: "Mentor" }], // List of pending mentor IDs
  registeredevents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Event" }], // List of registered event IDs
  createdAt: { type: Date, default: Date.now },
});

module.exports =
  mongoose.models.Student || mongoose.model("Student", studentSchema);
