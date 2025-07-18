const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
  type: { type: String, required: true }, // e.g. 'mentor_request', 'message', etc.
  response: { type: Boolean, default: false }, // renamed from 'read', tracks accept/reject
  read: { type: Boolean, default: false }, // new field, tracks if notification has been seen
  from: { type: String, required: true }, // email or userId
  to: { type: String, required: true }, // email or userId
  payload: { type: Object, default: {} }, // extra info (optional)
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Notification", NotificationSchema);
