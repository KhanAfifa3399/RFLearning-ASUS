const { pool } = require('../config/db');

async function getProgress(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM enrollments WHERE user_id = ?', [req.user.id]);
    res.json({ progress: rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { getProgress };
