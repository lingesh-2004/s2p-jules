const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const nodemailer = require("nodemailer");

// POST /api/auth/reset-password/:token
router.post("/reset-password/:token", async (req, res) => {
	const { token } = req.params;
	const { password } = req.body;
	if (!password || password.length < 6) return res.status(400).json({ error: "Password must be at least 6 characters." });
	try {
		const users = await User.find({ passwordResetToken: { $exists: true }, passwordResetExpires: { $gt: new Date() } });
		let user = null;
		for (const u of users) {
			if (await bcrypt.compare(token, u.passwordResetToken)) {
				user = u;
				break;
			}
		}
		if (!user) return res.status(400).json({ error: "Invalid or expired reset link." });
		user.password = await bcrypt.hash(password, 10);
		user.passwordResetToken = undefined;
		user.passwordResetExpires = undefined;
		await user.save();
		return res.json({ success: true });
	} catch (err) {
		console.error("Password reset error:", err);
		return res.status(500).json({ error: "Failed to reset password." });
	}
});

// POST /api/auth/request-password-reset
router.post("/request-password-reset", async (req, res) => {
	console.log("req.body:", req.body); // Debug log
	const { email } = req.body;
	if (!email) return res.status(400).json({ error: "Email required" });
	try {
		const user = await User.findOne({ email });
		// Always return success to prevent email enumeration
		if (!user) return res.json({ success: true });

		// Generate secure token
		const rawToken = crypto.randomBytes(32).toString("hex");
		const hashedToken = await bcrypt.hash(rawToken, 10);
		const expires = Date.now() + 1000 * 60 * 30; // 30 minutes
		user.passwordResetToken = hashedToken;
		user.passwordResetExpires = new Date(expires);
		await user.save();

			// Send reset email
			const transporter = nodemailer.createTransport({
				service: "gmail",
				auth: {
					user: process.env.EMAIL_USER,
					pass: process.env.EMAIL_PASS,
				},
			});
			const resetUrl = `http://localhost:8080/reset-password/${rawToken}`;
			await transporter.sendMail({
				from: `S2P Community <${process.env.EMAIL_USER}>`,
				to: user.email,
				subject: "S2P Password Reset Request",
				html: `
					<h2>Password Reset Request</h2>
					<p>We received a request to reset your password for your S2P account.</p>
					<p>Click the link below to set a new password. This link will expire in 30 minutes and can only be used once.</p>
					<p><a href="${resetUrl}" style="font-size:1.2rem;color:#4f46e5;">Reset Password</a></p>
					<p>If you did not request this, you can safely ignore this email.</p>
					<p>Best regards,<br/>S2P Community Team</p>
				`,
			});
		return res.json({ success: true });
	} catch (err) {
		console.error("Password reset error:", err);
		return res.status(500).json({ error: "Failed to process request" });
	}
});

module.exports = router;
