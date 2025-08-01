const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Student = require('../../models/Student');

const router = express.Router();

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '../../../uploads/profile-images');
    fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // Use email and timestamp for uniqueness
    const ext = path.extname(file.originalname);
    const email = req.params.email.replace(/[^a-zA-Z0-9]/g, '_');
    cb(null, `${email}_${Date.now()}${ext}`);
  }
});
const upload = multer({ storage });

// POST /api/students/upload-profile-image/:email
router.post('/upload-profile-image/:email', upload.single('profileImage'), async (req, res) => {
  try {
    const email = req.params.email;
    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ error: 'Student not found' });

    // Read the uploaded file and convert to base64
    const fs = require('fs');
    const path = require('path');
    const filePath = req.file.path;
    const mimeType = req.file.mimetype;
    const fileData = fs.readFileSync(filePath);
    const base64String = `data:${mimeType};base64,${fileData.toString('base64')}`;

    // Save base64 string in profileImage
    student.profileImage = base64String;
    await student.save();

    // Remove the temp file
    fs.unlinkSync(filePath);

    res.json({ profileImage: base64String });
  } catch (err) {
    res.status(500).json({ error: 'Failed to upload image' });
  }
});

module.exports = router;
