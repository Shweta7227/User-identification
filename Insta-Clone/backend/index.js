const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
 // Make sure User.js is in the same folder

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/Insta")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

app.get("/", (req, res) => res.send("Backend is running"));

// Check username availability
app.get("/checkUsername/:username", async (req, res) => {
  const { username } = req.params;
  const user = await User.findOne({ username: username.toLowerCase() });
  res.json({ available: !user });
});

// Create user
app.post("/createUser", async (req, res) => {
  try {
    console.log("Request Body:", req.body);
    const { emailOrPhone, password, fullName, username, dob } = req.body;

    let email = null, phone = null;
    if (isNaN(emailOrPhone)) email = emailOrPhone.toLowerCase();
    else phone = emailOrPhone;

    console.log("Parsed email:", email, "phone:", phone);

    const existingUser = await User.findOne({
      $or: [{ username: username.toLowerCase() }, { email }, { phone }]
    });

    if (existingUser) {
      console.log("Existing user found:", existingUser);
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Password hashed successfully");

    const [year, month, day] = dob.split("-").map(Number);
    console.log("Parsed DOB:", day, month, year);

    const newUser = new User({
      email,
      phone,
      username: username.toLowerCase(),
      password: hashedPassword,
      fullName,
      dateOfBirth: { day, month, year },
      signupStep: "ACTIVE"
    });

    await newUser.save();
    console.log("User saved successfully");

    res.json({ message: "User created successfully" });
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: "Server error" });
  }
});


const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
