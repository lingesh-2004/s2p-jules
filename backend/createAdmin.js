// Script to create an admin user in the users collection
const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb+srv://sarojanandhinik:sarojas2p@cluster0.bcry32x.mongodb.net/s2pdb2?retryWrites=true&w=majority";

async function createAdmin() {
  await mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  // Remove existing admin if present
  await User.deleteOne({ email: "admin@s2p.com" });
  const hashedPassword = await bcrypt.hash("admin123", 10);
  const admin = new User({
    name: "Admin",
    email: "admin@s2p.com",
    password: hashedPassword,
    role: "admin",
    status: "active",
  });
  await admin.save();
  console.log("Admin user created with hashed password.");
  process.exit(0);
}

createAdmin();
