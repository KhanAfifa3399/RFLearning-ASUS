const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const role = require('../middleware/roleMiddleware');
const bcrypt = require('bcryptjs');
const { pool } = require("../config/db");
const dashboardController = require("../controllers/dashboardController");

// ===============================
// 👑 CREATE USER (TEACHER / STUDENT)
// ===============================
router.post('/create-user', auth, role(1), async (req, res) => {
  try {
    const { full_name, email, password, role_id } = req.body;

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      `INSERT INTO users (role_id, full_name, email, password_hash)
       VALUES (?, ?, ?, ?)`,
      [role_id, full_name, email, hash]
    );

    res.json({ message: 'User created successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/test', (req, res) => {
  res.json({ message: "admin routes working" });
});

// ===============================
// ✏️ delete USER
// ===============================
router.delete('/user/:id', auth, role(1), async (req, res) => {
  try {
    const { id } = req.params;

    // Count courses created by this user
    const [createdCourses] = await pool.query(
      "SELECT COUNT(*) AS total FROM courses WHERE created_by = ?",
      [id]
    );

    // Count courses assigned to this teacher
    const [assignedCourses] = await pool.query(
      "SELECT COUNT(*) AS total FROM courses WHERE teacher_id = ?",
      [id]
    );

    const createdCount = createdCourses[0].total;
    const assignedCount = assignedCourses[0].total;

    if (createdCount > 0 || assignedCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete user. Created courses: ${createdCount}, Assigned courses: ${assignedCount}. Reassign or remove these courses first.`
      });
    }

    const [result] = await pool.query(
      "DELETE FROM users WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully."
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
// ✏️ UPDATE USER
// ===============================
router.put('/user/:id', auth, role(1), async (req, res) => {
  try {

    const { id } = req.params;

    const {
      full_name,
      email,
      role,
      status
    } = req.body;

    // Convert role name to role_id
    let role_id = 3;

    if (role === "Admin") role_id = 1;
    if (role === "Teacher") role_id = 2;
    if (role === "Student") role_id = 3;

    await pool.query(
      `
      UPDATE users
      SET
      full_name=?,
      email=?,
      role_id=?,
      status=?
      WHERE id=?
      `,
      [
        full_name,
        email,
        role_id,
        status,
        id
      ]
    );

    res.json({
      success: true,
      message: "User updated successfully"
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message
    });

  }
});

router.get("/users", auth, role(1), async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const roleFilter = req.query.role;
    const statusFilter = req.query.status;

    // Main query
    let sql = `
      SELECT id, full_name, email, role_id, status
      FROM users
      WHERE 1=1
    `;

    let params = [];

    // Role filter
    if (roleFilter && roleFilter !== "All") {
      let roleId;

      if (roleFilter === "Admin") roleId = 1;
      if (roleFilter === "Teacher") roleId = 2;
      if (roleFilter === "Student") roleId = 3;

      sql += " AND role_id = ?";
      params.push(roleId);
    }

    // Status filter
    if (statusFilter && statusFilter !== "All") {
      sql += " AND status = ?";
      params.push(statusFilter.toLowerCase());
    }

    // Count query
    let countSql = `
      SELECT COUNT(*) total
      FROM users
      WHERE 1=1
    `;

    let countParams = [...params];

    if (roleFilter && roleFilter !== "All") {
      countSql += " AND role_id = ?";
      countParams.push(
        roleFilter === "Admin"
          ? 1
          : roleFilter === "Teacher"
          ? 2
          : 3
      );
    }

    if (statusFilter && statusFilter !== "All") {
      countSql += " AND status = ?";
      countParams.push(statusFilter.toLowerCase());
    }

    // Pagination
    sql += " LIMIT ? OFFSET ?";
    params.push(limit, offset);

    const [rows] = await pool.query(sql, params);

    const [countRows] = await pool.query(countSql, countParams);

    const totalUsers = countRows[0].total;

    res.json({
      users: rows,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers
    });

  } catch (err) {
    console.error("USERS ROUTE ERROR:", err);

    res.status(500).json({
      message: err.message
    });
  }
});
router.post("/categories", auth, role(1), async (req, res) => {
  try {

    const { name } = req.body;

    await pool.query(
      "INSERT INTO course_categories(name) VALUES(?)",
      [name]
    );

    res.json({
      success: true,
      message: "Category added successfully"
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
});
router.delete("/categories/:id", auth, role(1), async (req, res) => {

  await pool.query(
    "DELETE FROM course_categories WHERE id=?",
    [req.params.id]
  );

  res.json({
    success:true
  });

});

router.get(
  "/stats",
  auth,
  dashboardController.getStats
);

module.exports = router;