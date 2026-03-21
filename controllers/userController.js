const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

// SIGNUP
const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check empty fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // check user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "User created successfully ✅",
      user
    });

  } catch (error) {
    console.log(error); // 👈 VERY IMPORTANT
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { signupUser };