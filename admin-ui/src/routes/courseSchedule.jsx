const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const role = require('../middleware/roleMiddleware');
const { pool } = require('../config/db');

router.post('/add-day', auth, role(1), async (req, res) => {
  const { week_id, day_label, custom_date } = req.body;

  await pool.query(
    `INSERT INTO course_days (week_id, day_label, custom_date)
     VALUES (?, ?, ?)`,
    [week_id, day_label, custom_date || null]
  );

  res.json({ message: "Day added" });
});
router.post("/generate-weeks", auth, role(1), async (req, res) => {
  const { course_id, start_date, duration_months } = req.body;

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const startDate = new Date(start_date);

    // 1 month = 4 weeks approx
    const totalWeeks = duration_months * 4;

    for (let i = 0; i < totalWeeks; i++) {

      const weekStart = new Date(startDate);
      weekStart.setDate(startDate.getDate() + (i * 7));

      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);

      await connection.query(
        `INSERT INTO course_weeks 
        (course_id, week_no, start_date, end_date)
        VALUES (?, ?, ?, ?)`,
        [
          course_id,
          i + 1,
          weekStart.toISOString().split("T")[0],
          weekEnd.toISOString().split("T")[0]
        ]
      );
    }

    await connection.commit();

    res.json({
      success: true,
      message: "Weeks generated successfully"
    });

  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ error: err.message });
  } finally {
    connection.release();
  }
});