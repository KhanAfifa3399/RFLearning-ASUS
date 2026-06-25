const { pool } = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  try {
    const { full_name, email, password } = req.body;

   const [existing] =await pool.query(
  "SELECT * FROM users WHERE email=?",
  [email]
);

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

   await pool.query(
      `INSERT INTO users
      (full_name,email,password_hash)
      VALUES (?,?,?)`,
      [full_name, email, hashedPassword]
    );

    res.status(201).json({
      success: true,
      message: "Registration successful",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] =await pool.query(
      "SELECT * FROM users WHERE email=?",
      [email]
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
      user.password_hash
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
        role_id: user.role_id,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};

// Profile
exports.profile = async (req, res) => {
  try {
    const [users] =await pool.query(
      `SELECT id, full_name, email, role_id
       FROM users
       WHERE id=?`,
      [req.user.id]
    );

    res.json(users[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};