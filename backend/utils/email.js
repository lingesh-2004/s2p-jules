const nodemailer = require("nodemailer");

async function sendOtpEmail(userEmail, otp) {
  const transporter = nodemailer.createTransport({
    service: "gmail", // Change to your provider if needed
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `S2P Community <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: "Your S2P OTP Code",
    html: `
      <h2>Your One-Time Password (OTP)</h2>
      <p>Your OTP code is:</p>
      <div style="font-size:2rem;font-weight:bold;letter-spacing:0.2em;">${otp}</div>
      <p>This code is valid for a limited time. Please do not share it with anyone.</p>
    `,
  });
}

async function sendWelcomeEmail(userEmail, userName) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `S2P Community <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: "Welcome to the S2P Community!",
    html: `
      <h2>Welcome to S2P Community, ${userName || ""}!</h2>
      <p>We're excited to have you join our community of students and mentors.</p>
      <p>Start exploring, connect with mentors, and take the next step in your journey!</p>
      <p>Best wishes,<br/>The S2P Team</p>
    `,
  });
}

async function sendMentorVerificationEmail(userEmail, userName) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `S2P Community <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: "S2P Mentor Email Verification Successful",
    html: `
      <h2>Welcome to the S2P Community, ${userName || "Mentor"}!</h2>
      <p>Your email has been successfully verified.</p>
      <p>Your application is now pending admin approval. You will be notified once your request to join as a mentor is approved.</p>
      <p>Thank you for your interest in mentoring with S2P!</p>
    `,
  });
}

module.exports = { sendOtpEmail, sendWelcomeEmail, sendMentorVerificationEmail };
