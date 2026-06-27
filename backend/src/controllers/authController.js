const { pool } = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if user exists
    const [existing] = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // insert user
    await pool.query(
  `INSERT INTO users (role_id, full_name, email, password_hash)
   VALUES (?, ?, ?, ?)`,
  [2, name, email, hashedPassword]   // 2 = normal user
);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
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

    // Allow only students
if (user.role_id !== 3) {
  return res.status(403).json({
    success: false,
    message: "Only students can login here",
  });
}

   await pool.query(
  "UPDATE users SET last_login = NOW() WHERE id = ?",
  [user.id]
);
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

//logout

exports.logout = async (req, res) => {
  try {

    await pool.query(
      "UPDATE users SET last_logout = NOW() WHERE id = ?",
      [req.user.id]
    );

    res.json({
      success: true,
      message: "Logout successful"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
// Profile
exports.profile = async (req, res) => {
  try {
    const [users] = await pool.query(
  `SELECT
      id,
      full_name,
      email,
      role_id,
      last_login,
      last_logout
   FROM users
   WHERE id = ?`,
  [req.user.id]
);
    res.json(users[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};