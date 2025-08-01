const nodemailer = require("nodemailer");

async function sendVerificationEmail(userEmail, token) {
  const transporter = nodemailer.createTransport({
    service: "gmail", // Change to your provider if needed
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const verificationUrl = `https://yourdomain.com/verify?token=${token}`;

  await transporter.sendMail({
    from: `S2P Community <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: "Verify your email address",
    html: `
      <h2>Welcome to S2P!</h2>
      <p>Please verify your email by clicking the link below:</p>
      <a href="${verificationUrl}">Verify Email</a>
    `,
  });
}

module.exports = { sendVerificationEmail };
