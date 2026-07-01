const User = require("../models/User");

const signup = async (req, res) => {
  try {
    const { fullName, email, password, mobile } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newUser = new User({ fullName, email, password, mobile });
    await newUser.save();

    res -
      res.status(201)
        .json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = `${user.email}-${Date.now()}`;
    const name = user.fullName;
    res.status(200).json({ message: "Login successful", token, name });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { signup, login };