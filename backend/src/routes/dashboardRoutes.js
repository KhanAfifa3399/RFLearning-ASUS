const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const role = require('../middleware/roleMiddleware');
const { pool } = require('../config/db');

// ===============================
// DASHBOARD STATS
// ===============================
router.get('/stats', auth, role(1), async (req, res) => {
  try {

    const [[courses]] = await pool.query(
      'SELECT COUNT(*) AS total_courses FROM coursess'
    );

    const [[teachers]] = await pool.query(
      'SELECT COUNT(*) AS total_teachers FROM users WHERE role_id = 2'
    );

    const [[students]] = await pool.query(
      'SELECT COUNT(*) AS total_students FROM users WHERE role_id = 3'
    );

    const [[lectures]] = await pool.query(
      'SELECT COUNT(*) AS total_lectures FROM lecturess'
    );

    res.json({
      total_courses: courses.total_courses,
      total_teachers: teachers.total_teachers,
      total_students: students.total_students,
      total_lectures: lectures.total_lectures
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

module.exports = router;