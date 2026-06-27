const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roleMiddleware");
const { pool } = require("../config/db");
const packageJson = require("../../package.json");

// ===============================
// DASHBOARD STATS
// ===============================
router.get("/stats", auth, role(1), async (req, res) => {
  try {
    const [[courses]] = await pool.query(
      "SELECT COUNT(*) AS total_courses FROM courses",
    );

    const [[teachers]] = await pool.query(
      "SELECT COUNT(*) AS total_teachers FROM users WHERE role_id = 2",
    );

    const [[students]] = await pool.query(
      "SELECT COUNT(*) AS total_students FROM users WHERE role_id = 3",
    );

    const [[lectures]] = await pool.query(
      "SELECT COUNT(*) AS total_lectures FROM lectures",
    );

    res.json({
      total_courses: courses.total_courses,
      total_teachers: teachers.total_teachers,
      total_students: students.total_students,
      total_lectures: lectures.total_lectures,
    });
  } catch (err) {
    console.error(err); // Add this
    res.status(500).json({
      message: err.message,
    });
  }
});

//recent activity
router.get("/recent-activity", auth, role(1), async (req, res) => {
  try {
    const [users] = await pool.query(`
      SELECT
        'user' AS type,
        full_name,
        created_at
      FROM users
      ORDER BY created_at DESC
      LIMIT 5
    `);

    const [courses] = await pool.query(`
      SELECT
        'course' AS type,
        title,
        created_at
      FROM courses
      ORDER BY created_at DESC
      LIMIT 5
    `);

    const [lectures] = await pool.query(`
      SELECT
        'lecture' AS type,
        title,
        created_at
      FROM lectures
      ORDER BY created_at DESC
      LIMIT 5
    `);

    const activity = [...users, ...courses, ...lectures]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 10);

    res.json(activity);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message,
    });
  }
});
const fs = require("fs");

router.get("/system-health", auth, role(1), async (req, res) => {
  try {
    let database = "Connected";

    try {
      await pool.query("SELECT 1");
    } catch {
      database = "Disconnected";
    }

    const storage = fs.existsSync("./uploads")
      ? "Available"
      : "Unavailable";

    const environment =
      process.env.NODE_ENV || "Development";

    res.json({
      api: "Healthy",
      database,
      storage,
      server: "Running",
      environment,
      version: packageJson.version
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message
    });
  }
});

// ===============================
// LATEST COURSES
// ===============================
router.get("/latest-courses", auth, role(1), async (req, res) => {
  try {

    const [courses] = await pool.query(`
      SELECT
        c.id,
        c.title,
        c.category,
        c.created_at,
        u.full_name AS teacher
      FROM courses c
      LEFT JOIN users u
        ON c.teacher_id = u.id
      ORDER BY c.created_at DESC
      LIMIT 5
    `);

    res.json(courses);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message
    });
  }
});

// ===============================
// LATEST USERS
// ===============================
router.get("/latest-users", auth, role(1), async (req, res) => {
  try {

    const [users] = await pool.query(`
      SELECT
        u.id,
        u.full_name,
        u.status,
        u.created_at,
        r.name AS role
      FROM users u
      LEFT JOIN roles r
        ON u.role_id = r.id
      ORDER BY u.created_at DESC
      LIMIT 5
    `);

    res.json(users);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message
    });
  }
});
module.exports = router;
