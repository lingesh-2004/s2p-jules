const express = require("express");
const router = express.Router();
const Mentor = require("../../models/Mentor");
const User = require("../../models/User");

// GET /admin/mentors - get all mentors with status from users collection, filter by ?status=active|inactive|rejected
router.get("/", async (req, res) => {
  try {
    const { status, search } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;
    // Build MongoDB query
    const query = {};
    if (status && status.toLowerCase() !== "all") {
      query.status = new RegExp(`^${status}$`, "i");
    }
    // Exclude approval pending/pending
    query.status = query.status || { $nin: ["approval pending", "pending"] };
    if (search && search.trim()) {
      const s = search.trim();
      query.$or = [
        { fullName: { $regex: s, $options: "i" } },
        { name: { $regex: s, $options: "i" } },
        { company: { $regex: s, $options: "i" } },
        { jobTitle: { $regex: s, $options: "i" } },
        { position: { $regex: s, $options: "i" } },
        { expertise: { $regex: s, $options: "i" } },
      ];
    }
    // Fetch all mentors matching the initial query filters
    const allMentors = await Mentor.find(query).sort({ createdAt: -1 });

    // Get all user records for these mentors by email
    const emails = allMentors.map((m) => m.email);
    const users = await User.find({ email: { $in: emails } });

    // Map email to user status
    const userStatusMap = {};
    users.forEach((u) => {
      userStatusMap[u.email] = u.status;
    });

    // Merge status into mentors
    let merged = allMentors.map((m) => ({
      ...m.toObject(),
      status: userStatusMap[m.email] || m.status || "Active",
    }));

    // Filter by status if provided (case-insensitive)
    if (status && status.toLowerCase() !== "all") {
      merged = merged.filter(
        (m) => m.status && m.status.toLowerCase() === status.toLowerCase()
      );
    }

    // Always exclude approval pending mentors from the list
    merged = merged.filter(
      (m) =>
        m.status?.toLowerCase() !== "approval pending" &&
        m.status?.toLowerCase() !== "pending"
    );

    const total = merged.length;
    const paginatedMentors = merged.slice(skip, skip + limit);

    res.json({ mentors: paginatedMentors, total });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch mentors" });
  }
});

// GET /admin/mentors/by-email/:email - get mentor by email
router.get("/by-email/:email", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.email });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Map DB fields to frontend expected fields
    const mapped = {
      fullName: mentor.fullName || "",
      email: mentor.email || "",
      company: mentor.company || "",
      jobTitle: mentor.jobTitle || "",
      yearsOfExperience: mentor.yearsOfExperience || "",
      education: mentor.education || "",
      expertise: mentor.expertise || "",
      linkedin: mentor.linkedin || "",
      about: mentor.about || "",
      profileImage: mentor.profileImage || "",
      // Add more fields as needed
      status: mentor.status || "",
      createdAt: mentor.createdAt || "",
    };
    res.json(mapped);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch mentor by email" });
  }
});

// PATCH /admin/mentors/profile-image/:email - update mentor profile image (URL)
router.patch("/profile-image/:email", async (req, res) => {
  const { imageUrl } = req.body;
  try {
    const mentor = await Mentor.findOne({ email: req.params.email });
    if (!mentor) {
      return res.status(404).json({ error: "Mentor not found" });
    }
    mentor.profileImage = imageUrl;
    await mentor.save();
    res.json({
      message: "Profile image updated.",
      profileImage: mentor.profileImage,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /admin/mentors/by-email/:email - update mentor profile fields
router.patch("/by-email/:email", async (req, res) => {
  try {
    const mentor = await Mentor.findOne({ email: req.params.email });
    if (!mentor) return res.status(404).json({ error: "Mentor not found" });
    // Update only allowed fields
    const allowed = [
      "fullName",
      "company",
      "jobTitle",
      "yearsOfExperience",
      "education",
      "expertise",
      "languages",
      "linkedin",
      "about",
    ];
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) mentor[field] = req.body[field];
    });
    await mentor.save();
    // Return updated mapped fields
    const mapped = {
      fullName: mentor.fullName || "",
      email: mentor.email || "",
      company: mentor.company || "",
      jobTitle: mentor.jobTitle || "",
      yearsOfExperience: mentor.yearsOfExperience || "",
      education: mentor.education || "",
      expertise: mentor.expertise || "",
      languages: mentor.languages || "",
      linkedin: mentor.linkedin || "",
      about: mentor.about || "",
      profileImage: mentor.profileImage || "",
      status: mentor.status || "",
      createdAt: mentor.createdAt || "",
    };
    res.json(mapped);
  } catch (err) {
    res.status(500).json({ error: "Failed to update mentor profile" });
  }
});

// PATCH /admin/mentors/inactive - set mentor status to inactive
router.patch("/inactive", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });
  try {
    // Set status to 'inactive' in both Mentor and User collections atomically
    const [mentor, user] = await Promise.all([
      Mentor.findOneAndUpdate({ email }, { status: "inactive" }, { new: true }),
      User.findOneAndUpdate({ email }, { status: "inactive" }, { new: true }),
    ]);
    if (!mentor || !user) {
      return res
        .status(404)
        .json({ error: !mentor ? "Mentor not found" : "User not found" });
    }

    // Notify all students of this mentor
    const studentIds = mentor.mystudents || [];
    if (studentIds.length > 0) {
      const Student = require("../../models/Student");
      const Notification = require("../../models/Notification");
      const students = await Student.find({ _id: { $in: studentIds } });
      const notifications = students.map((student) => ({
        type: "mentor_inactive",
        from: "admin",
        to: student.email,
        read: false,
        response: false,
        payload: {
          mentorName: mentor.fullName,
          mentorEmail: mentor.email,
        },
      }));
      if (notifications.length > 0) {
        await Notification.insertMany(notifications);
      }
    }

    res.json({
      message:
        "Mentor and user set to inactive, notifications sent to students",
      email,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to set mentor and user inactive" });
  }
});

module.exports = router;
