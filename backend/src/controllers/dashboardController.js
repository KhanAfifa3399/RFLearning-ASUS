const { pool } = require("../config/db");

exports.getStats = async (req, res) => {
  try {
    const [[courses]] = await pool.query(
      "SELECT COUNT(*) AS total_courses FROM courses"
    );

    const [[teachers]] = await pool.query(
      "SELECT COUNT(*) AS total_teachers FROM users WHERE role_id = 2"
    );

    const [[students]] = await pool.query(
      "SELECT COUNT(*) AS total_students FROM users WHERE role_id = 3"
    );

    const [[lectures]] = await pool.query(
      "SELECT COUNT(*) AS total_lectures FROM lectures"
    );

    res.json({
      total_courses: courses.total_courses,
      total_teachers: teachers.total_teachers,
      total_students: students.total_students,
      total_lectures: lectures.total_lectures,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};