const { pool } = require("../config/db");

async function getMe(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT id, full_name, email, phone, status, locale, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user: rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { getMe };