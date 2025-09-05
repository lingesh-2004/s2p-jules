const express = require("express");
const router = express.Router();
const Mentor = require("../../models/Mentor");
const User = require("../../models/User");
const bcrypt = require("bcryptjs");

// GET /admin/pending-mentors - get all mentors with approval pending status
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const [mentors, total] = await Promise.all([
      Mentor.find({ status: "approval pending" })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Mentor.countDocuments({ status: "approval pending" })
    ]);
    const totalPages = Math.ceil(total / limit) || 1;
    res.json({ mentors, totalPages });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch mentors" });
  }
});

// PATCH /admin/pending-mentors/approve - approve mentor
router.patch("/approve", async (req, res) => {
  try {
    const { mentorId } = req.body;
    if (!mentorId) return res.status(400).json({ error: "mentorId required" });
  const mentor = await Mentor.findByIdAndUpdate(mentorId, { status: "active" }, { new: true });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Send approval email
    try {
      const { sendWelcomeEmail } = require("../../utils/email");
      await sendWelcomeEmail(mentor.email, mentor.fullName || mentor.name);
    } catch (e) {
      // Log but don't fail the request
      console.error("Failed to send approval email to mentor:", e);
    }
    // Create user record if not exists
    let user = await User.findOne({ email: mentor.email });
    if (!user) {
      // Use mentor.password (already hashed) if available, else set a random one
      let password = mentor.password;
      // If mentor.password is not hashed, hash it now
      if (password && !password.startsWith('$2')) { // bcrypt hashes start with $2
        password = await bcrypt.hash(password, 10);
      }
      if (!password) {
        password = await bcrypt.hash(Math.random().toString(36).slice(-8), 10);
      }
      user = new User({
        name: mentor.fullName || mentor.name,
        email: mentor.email,
        password,
        role: "mentor",
        status: "active"
      });
      await user.save();
    } else {
      user.role = "mentor";
      user.status = "active";
      await user.save();
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to approve mentor" });
  }
});

// PATCH /admin/pending-mentors/reject - reject mentor
router.patch("/reject", async (req, res) => {
  try {
    const { mentorId } = req.body;
    if (!mentorId) return res.status(400).json({ error: "mentorId required" });
  const mentor = await Mentor.findByIdAndUpdate(mentorId, { status: "rejected" }, { new: true });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Send rejection email
    try {
      const nodemailer = require("nodemailer");
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
      await transporter.sendMail({
        from: `S2P Community <${process.env.EMAIL_USER}>`,
        to: mentor.email,
        subject: "S2P Mentor Application Update",
        html: `
          <h2>Mentor Application Update</h2>
          <p>Dear ${mentor.fullName || mentor.name || "Mentor"},</p>
          <p>We regret to inform you that your application to join the S2P Community as a mentor has not been approved at this time.</p>
          <p>Thank you for your interest. You may reapply in the future or contact us for more information.</p>
          <p>Best wishes,<br/>The S2P Team</p>
        `,
      });
    } catch (e) {
      // Log but don't fail the request
      console.error("Failed to send rejection email to mentor:", e);
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to reject mentor" });
  }
});

module.exports = router;
