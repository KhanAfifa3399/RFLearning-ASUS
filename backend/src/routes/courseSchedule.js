const express = require("express");
const router = express.Router();
const { pool } = require("../config/db");

router.post("/generate-weeks", async (req, res) => {
  try {
    const { courseId } = req.body;

    const [courses] = await pool.query(
      "SELECT * FROM courses WHERE id = ?",
      [courseId]
    );

    if (!courses.length) {
      return res.status(404).json({
        success: false,
        message: "Course not found"
      });
    }

    const course = courses[0];

    const totalWeeks = (course.duration_months || 3) * 4;

    // delete old schedule
    await pool.query(
      `DELETE cd FROM course_days cd
       JOIN course_weeks cw ON cw.id = cd.week_id
       WHERE cw.course_id = ?`,
      [courseId]
    );

    await pool.query(
      "DELETE FROM course_weeks WHERE course_id = ?",
      [courseId]
    );

    const courseStart = new Date(course.start_date);

    if (isNaN(courseStart.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid start_date in course"
      });
    }

    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

  for (let week = 1; week <= totalWeeks; week++) {

  const weekStart = new Date(courseStart);
  weekStart.setDate(courseStart.getDate() + (week - 1) * 7);

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const start_date = weekStart.toISOString().split("T")[0];
  const end_date = weekEnd.toISOString().split("T")[0];

  console.log("DEBUG:", {
    week,
    start_date,
    end_date
  });

  await pool.query(
    `INSERT INTO course_weeks
     (course_id, week_no, start_date, end_date)
     VALUES (?, ?, ?, ?)`,
    [courseId, week, start_date, end_date]
  );
}

    res.json({
      success: true,
      message: "Weeks and days generated successfully"
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

module.exports = router;