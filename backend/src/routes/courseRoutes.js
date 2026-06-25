const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const role = require('../middleware/roleMiddleware');

const { pool } = require("../config/db");


// ===============================
// 📚 CREATE COURSE
// Admin Only
// ===============================
router.post('/', auth, role(1), async (req, res) => {
  try {
    const {
      title,
      description,
      thumbnail,
      category,
      price,
      level,
      teacher_id,start_date,
duration_months
    } = req.body;

    const created_by = req.user.id;

    const [result] = await pool.query(
      `
      INSERT INTO courses
(
 title,
 description,
 thumbnail,
 category,
 price,
 level,
 teacher_id,
 start_date,
 duration_months,
 created_by
)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
 title,
 description,
 thumbnail,
 category,
 price,
 level,
 teacher_id,
 start_date,
 duration_months,
 created_by
]
    );

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      courseId: result.insertId
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// ===============================
// 📚 GET ALL COURSES
// ===============================
router.get("/", auth, async (req, res) => {
  try {
    const category = req.query.category;
    const level = req.query.level;
    const search = req.query.search || "";

    let sql = `
      SELECT
        c.*,
        u.full_name AS teacher_name
      FROM courses c
      LEFT JOIN users u
      ON c.teacher_id = u.id
      WHERE 1=1
    `;

    let params = [];

    // Search by title
    if (search) {
      sql += " AND c.title LIKE ?";
      params.push(`%${search}%`);
    }

    // Category filter
    if (category && category !== "All") {
      sql += " AND c.category = ?";
      params.push(category);
    }

    // Level filter
    if (level && level !== "All") {
      sql += " AND c.level = ?";
      params.push(level);
    }

    sql += " ORDER BY c.created_at DESC";

    const [rows] = await pool.query(sql, params);

    res.json(rows);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// ===============================
// 📖 GET COURSE BY ID
// ===============================
router.get('/:id', auth, async (req, res) => {
  try {

    const [rows] = await pool.query(
      `SELECT * FROM courses WHERE id = ?`,
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({
        message: 'Course not found'
      });
    }

    res.json(rows[0]);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

router.put('/:id', auth, role(1), async (req, res) => {
  try {
    const {
      title,
      description,
      thumbnail,
      category,
      price,
      level,
      teacher_id
    } = req.body;

    await pool.query(
      `
      UPDATE courses
      SET
        title = ?,
        description = ?,
        thumbnail = ?,
        category = ?,
        price = ?,
        level = ?,
        teacher_id = ?
      WHERE id = ?
      `,
      [
        title,
        description,
        thumbnail,
        category,
        price,
        level,
        teacher_id,
        req.params.id
      ]
    );

    res.json({
      success: true,
      message: 'Course updated successfully'
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

router.delete('/:id', auth, role(1), async (req, res) => {
  try {

    const [result] = await pool.query(
  'DELETE FROM courses WHERE id = ?',
  [req.params.id]
);

if (result.affectedRows === 0) {
  return res.status(404).json({
    success: false,
    message: "Course not found"
  });
}

res.json({
  success: true,
  message: "Course deleted successfully"
});

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});
// ===============================
// COURSE DETAILS + LECTURES
// ===============================
router.get('/:id/details', auth, async (req, res) => {
  try {

    const courseId = req.params.id;

    const [courses] = await pool.query(
      'SELECT * FROM courses WHERE id = ?',
      [courseId]
    );

    if (courses.length === 0) {
      return res.status(404).json({
        message: 'Course not found'
      });
    }

    const [lectures] = await pool.query(
      `
      SELECT *
      FROM lectures
      WHERE course_id = ?
      ORDER BY position ASC
      `,
      [courseId]
    );

    res.json({
      course: courses[0],
      lectures
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

router.get("/categories", auth, async (req, res) => {
  try {

    const [rows] = await pool.query(
      "SELECT * FROM course_categories ORDER BY name"
    );

    res.json(rows);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
});
module.exports = router;