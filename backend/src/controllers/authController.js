const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  try {
    const { full_name, email, mobile, password } = req.body;

    const [existing] = await db.query(
      "SELECT * FROM users WHERE email=? OR mobile=?",
      [email, mobile]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      `INSERT INTO users 
      (full_name,email,mobile,password)
      VALUES (?,?,?,?)`,
      [full_name, email, mobile, hashedPassword]
    );

    res.status(201).json({
      success: true,
      message: "Registration successful",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    const [users] = await db.query(
      "SELECT * FROM users WHERE mobile=?",
      [mobile]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const user = users[0];

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role_id: user.role_id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

// Profile
exports.profile = async (req, res) => {
  try {
    const [users] = await db.query(
      `SELECT id,full_name,email,mobile,role_id
       FROM users
       WHERE id=?`,
      [req.user.id]
    );

    res.json(users[0]);
  } catch (error) {
    res.status(500).json(error);
  }
};