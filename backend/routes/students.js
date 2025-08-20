
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Student = require("../models/Student");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const Mentor = require("../models/Mentor");
const router = express.Router();

// POST /students/resend-otp - resend OTP to email
router.post("/resend-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email is required." });
  }
  try {
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }
    // Generate new 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const otpHash = await bcrypt.hash(otp, 8);
    const Otp = require("../models/Otp");
    await Otp.findOneAndUpdate(
      { email },
      { email, otpHash, createdAt: new Date() },
      { upsert: true, new: true }
    );
    // Send OTP email
    const { sendOtpEmail } = require("../utils/email");
    await sendOtpEmail(email, otp);
    res.json({ message: "A new OTP has been sent to your email." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /students/verify-otp - verify OTP and activate user
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ error: "Email and OTP are required." });
  }
  try {
    const Otp = require("../models/Otp");
    const otpRecord = await Otp.findOne({ email });
    if (!otpRecord) {
      return res.status(400).json({ error: "OTP expired or not found. Please register again." });
    }
    const isMatch = await require("bcryptjs").compare(otp, otpRecord.otpHash);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid OTP. Please try again." });
    }
    // Activate user: create User record if not exists, set status active, verification true
    const Student = require("../models/Student");
    const User = require("../models/User");
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(400).json({ error: "Student not found." });
    }
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({
        name: student.fullName,
        email: student.email,
        password: student.password,
        role: "student",
        status: "active",
        verification: true,
      });
    } else {
      user.status = "active";
      user.verification = true;
    }
    await user.save();
    // Clean up OTP record
    await Otp.deleteOne({ email });

    // Send welcome email
    try {
      const { sendWelcomeEmail } = require("../utils/email");
      await sendWelcomeEmail(student.email, student.fullName);
    } catch (welcomeErr) {
      // Log but do not block registration if welcome email fails
      console.error("Failed to send welcome email:", welcomeErr);
    }

    res.json({ message: "Email verified and registration complete!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



// GET /mystudents/:mentorEmail - Return students with pending/active connection requests for a mentor
router.get("/mystudents/:mentorEmail", async (req, res) => {
  try {
    const mentorEmail = req.params.mentorEmail;
    const mentor = await Mentor.findOne({ email: mentorEmail });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Find students whose _id is in mentor.pendingoffers or mentor.mystudents
    const studentIds = [
      ...(mentor.pendingoffers || []),
      ...(mentor.mystudents || [])
    ];
    const students = await Student.find({ _id: { $in: studentIds } }).select("-password");
    // Get all student emails
    const studentEmails = students.map(s => s.email);
    // Find corresponding users
    const users = await User.find({ email: { $in: studentEmails } });
    const userStatusMap = {};
    users.forEach(u => {
      userStatusMap[u.email] = u.status;
    });
    // Only include students whose User status is not 'inactive'
    const filteredStudents = students.filter(s => (userStatusMap[s.email]?.toLowerCase() !== "inactive"));
    // Add requestStatus: 'pending' if in pendingoffers, 'active' if in mystudents
    const result = filteredStudents.map(s => ({
      ...s.toObject(),
      requestStatus: mentor.mystudents.map(id => id.toString()).includes(s._id.toString()) ? 'active' : 'pending'
    }));
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// POST /students/add-mentor - Add mentor to student's mymentors array
router.post("/add-mentor", async (req, res) => {
  try {
    const { studentId, mentorId } = req.body;
    if (!studentId || !mentorId) {
      return res.status(400).json({ error: "studentId and mentorId required" });
    }
    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ error: "Student not found" });
    if (!student.mymentors.includes(mentorId)) {
      student.mymentors.push(mentorId);
      await student.save();
    }
    res.json({ message: "Mentor added to student's mymentors", mymentors: student.mymentors });
  } catch (error) {
    res.status(500).json({ error: "Failed to add mentor" });
  }
});

// POST /students/upload-profile-image/:email - accepts base64 string or URL in body.profileImage
router.post('/upload-profile-image/:email', async (req, res) => {
  try {
    const email = req.params.email;
    const { profileImage } = req.body;
    if (!profileImage) return res.status(400).json({ error: 'No image provided' });
    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    student.profileImage = profileImage;
    await student.save();
    res.json({ profileImage: student.profileImage });
  } catch (err) {
    res.status(500).json({ error: 'Failed to upload image' });
  }
});

const upload = multer({ dest: "uploads/resumes/" });

// DELETE /students/resume/:email - remove resume from student and delete file if present
router.delete("/resume/:email", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: "Student not found." });
    if (
      student.resumeData &&
      student.resumeData.type === "file" &&
      student.resumeData.content
    ) {
      // Remove file from disk
      const filePath = path.join(__dirname, "..", student.resumeData.content);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    student.resumeData = { type: null, content: "", fileName: "" };
    const { sendVerificationEmail } = require("../utils/email");
    await student.save();
    return res.json({ message: "Resume removed." });
  } catch (error) {
    res.status(500).json({ error: "Failed to remove resume." });
  }
});

// POST /students/resume/:email - upload resume PDF or save link
router.post("/resume/:email", upload.single("resume"), async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: "Student not found." });

    // If multipart/form-data with file
    if (req.file) {
      // Remove old PDF if present
      if (
        student.resumeData &&
        student.resumeData.type === "file" &&
        student.resumeData.content
      ) {
        const oldPath = path.join(__dirname, "..", student.resumeData.content);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }
      // Save PDF to local server (uploads/resumes/)
      const fileName =
        req.body.fileName || req.file.originalname || "resume.pdf";
      const ext =
        path.extname(fileName).toLowerCase() === ".pdf"
          ? ".pdf"
          : path.extname(fileName);
      const safeFileName = `${student._id}_${Date.now()}${ext}`;
      const destPath = path.join("uploads", "resumes", safeFileName);
      fs.renameSync(req.file.path, destPath);
      const fileUrl = `/uploads/resumes/${safeFileName}`;
      student.resumeData = {
        type: "file",
        content: fileUrl,
        fileName,
      };
      await student.save();
      return res.json({
        message: "Resume uploaded.",
        resumeData: student.resumeData,
      });
    }

    // If JSON body with link
    if (req.body.type === "link" && req.body.content && req.body.linkType) {
      if (req.body.linkType === "github") {
        student.githubLink = req.body.content;
      } else if (req.body.linkType === "linkedin") {
        student.linkedinLink = req.body.content;
      } else {
        // fallback: treat as resume link
        student.resumeData = {
          type: "link",
          content: req.body.content,
          fileName: undefined,
        };
      }
      await student.save();
      return res.json({
        message: "Link saved.",
        resumeData: student.resumeData,
        githubLink: student.githubLink,
        linkedinLink: student.linkedinLink,
      });
    }

    return res.status(400).json({ error: "No file or link provided." });
  } catch (error) {
    res.status(500).json({ error: "Failed to upload resume." });
  }
});

// PATCH /students/education/:email - update educationData (replace array)
router.patch("/education/:email", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: "Student not found." });
    // Accepts: { educationData: [...] }
    if (!Array.isArray(req.body.educationData)) {
      return res.status(400).json({ error: "educationData must be an array." });
    }
    student.educationData = req.body.educationData;
    await student.save();
    res.json({
      message: "Education updated.",
      educationData: student.educationData,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update education." });
  }
});

// PATCH /students/certificates/:email - update certificates (replace array)
router.patch("/certificates/:email", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: "Student not found." });
    // Accepts: { certificates: [{ id, title, imageUrl, type }] }
    if (!Array.isArray(req.body.certificates)) {
      return res.status(400).json({ error: "certificates must be an array." });
    }
    // Only allow id, title, imageUrl, type fields for each certificate
    student.certificates = req.body.certificates.map((cert) => ({
      id: cert.id,
      title: cert.title,
      imageUrl: cert.imageUrl,
      type: cert.type,
    }));
    await student.save();
    res.json({
      message: "Certificates updated.",
      certificates: student.certificates,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update certificates." });
  }
});

// PATCH /students/achievements/:email - update achievementsData (replace array)
router.patch("/achievements/:email", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: "Student not found." });
    // Accepts: { achievementsData: [...] }
    if (!Array.isArray(req.body.achievementsData)) {
      return res
        .status(400)
        .json({ error: "achievementsData must be an array." });
    }
    student.achievementsData = req.body.achievementsData;
    await student.save();
    res.json({
      message: "Achievements updated.",
      achievementsData: student.achievementsData,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update achievements." });
  }
});

// POST endpoint to register a student
router.post("/", async (req, res) => {
  const {
    fullName,
    email,
    phone,
    password,
    university,
    course,
    field,
    graduationYear,
    goals,
  } = req.body;
  if (
    !fullName ||
    !email ||
    !phone ||
    !password ||
    !university ||
    !course ||
    !field ||
    !graduationYear ||
    !goals
  ) {
    return res.status(400).json({ error: "All fields are required." });
  }
  try {
    // Check if email already exists in Student or User
    const existingStudent = await Student.findOne({ email });
    const existingUser = await User.findOne({ email });
    if (existingStudent || existingUser) {
      return res
        .status(400)
        .json({ error: "A user with this email already exists." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save student
    const student = new Student({
      fullName,
      email,
      phone,
      password: hashedPassword,
      university,
      course,
      field,
      graduationYear,
      goals,
    });
    await student.save();

    // Also create User with status inactive and verification false
    const user = new User({
      name: fullName,
      email,
      password: hashedPassword,
      role: "student",
      status: "inactive",
      verification: false,
    });
    await user.save();

    // Generate 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    // Hash OTP
    const otpHash = await bcrypt.hash(otp, 8);
    // Store OTP in DB (expires in 10 min)
    const Otp = require("../models/Otp");
    await Otp.findOneAndUpdate(
      { email },
      { email, otpHash, createdAt: new Date() },
      { upsert: true, new: true }
    );

    // Send OTP email
    const { sendOtpEmail } = require("../utils/email");
    await sendOtpEmail(email, otp);

    res.status(201).json({
      message: "OTP sent to your email. Please verify to complete registration.",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/by-email/:email", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }
    // Do not send password hash
    const { password, ...studentData } = student.toObject();
    res.json(studentData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH endpoint to update student profile image (accepts URL or base64 string)
router.patch("/profile-image/:email", async (req, res) => {
  const { imageUrl } = req.body;
  console.log("PATCH /profile-image/:email", req.params.email);
  console.log(
    "Body imageUrl:",
    typeof imageUrl,
    imageUrl ? imageUrl.slice(0, 100) + "..." : imageUrl
  );
  try {
    const student = await Student.findOne({ email: req.params.email });
    console.log("Student found:", student ? student.email : null);
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }
    student.profileImage = imageUrl;
    await student.save();
    res.json({
      message: "Profile image updated.",
      profileImage: student.profileImage,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /students/by-email/:email - update student profile fields
router.patch("/by-email/:email", async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ error: "Student not found." });
    // Update only allowed fields
    const allowed = [
      "fullName",
      "phone",
      "university",
      "course",
      "field",
      "graduationYear",
      "goals",
      "profileImage",
      "about",
      "areasOfInterest",
      "extracurriculars",
    ];
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) student[field] = req.body[field];
    });
    await student.save();
    // Do not send password hash
    const { password, ...studentData } = student.toObject();
    // Ensure all requested fields are present in response
    res.json({
      fullName: studentData.fullName || "",
      university: studentData.university || "",
      course: studentData.course || "",
      email: studentData.email || "",
      phone: studentData.phone || "",
      goals: studentData.goals || "",
      profileImage: studentData.profileImage || "",
      // Include any other fields as needed
      ...studentData,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update student profile" });
  }
});

// POST /students/by-ids - get students by array of IDs
router.post("/by-ids", async (req, res) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: "ids array required" });
    }
    // Find all students by _id, exclude password
    const students = await Student.find({ _id: { $in: ids } }).select("-password");
    // Get all student emails
    const emails = students.map(s => s.email);
    // Find corresponding users
    const users = await require("../models/User").find({ email: { $in: emails } });
    const userStatusMap = {};
    users.forEach(u => {
      userStatusMap[u.email] = u.status;
    });
    // Add status to each student
    const studentsWithStatus = students.map(s => {
      const obj = s.toObject();
      obj.status = userStatusMap[s.email];
      return obj;
    });
    res.json(studentsWithStatus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ensure router is exported directly, not as an object
// GET /verify-email?token=... - verify user email
module.exports = router;
