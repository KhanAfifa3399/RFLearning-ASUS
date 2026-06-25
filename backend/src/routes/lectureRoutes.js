const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roleMiddleware");
const { pool } = require("../config/db");

// ===============================
// CREATE LECTURE
// ===============================
router.post("/", auth, role(1), async (req, res) => {
  try {
    const {
      course_id,
      title,
      description,
      video_url,
      duration,
      is_free,
      content,
      position,
    } = req.body;

    const [result] = await pool.query(
      `
      INSERT INTO lectures
      (
        course_id,
        title,
        description,
        video_url,
        duration,
        is_free,
        content,
        position
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        course_id,
        title,
        description,
        video_url,
        duration,
        is_free,
        content,
        position,
      ],
    );

    res.status(201).json({
      success: true,
      message: "Lecture created successfully",
      lectureId: result.insertId,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ===============================
// GET LECTURES BY COURSE
// ===============================

router.get("/course/:id", async (req, res) => {
  try {
    const courseId = req.params.id;

    const [courseRows] = await pool.query(
      "SELECT * FROM courses WHERE id = ?",
      [courseId],
    );

    const [lectureRows] = await pool.query(
      "SELECT * FROM lectures WHERE course_id = ?",
      [courseId],
    );

    const [weekRows] = await pool.query(
      "SELECT * FROM course_weeks WHERE course_id = ?",
      [courseId],
    );

    // ADD DAYS TO EACH WEEK
    for (const week of weekRows) {
      const [days] = await pool.query(
        "SELECT * FROM course_days WHERE week_id = ?",
        [week.id],
      );

      week.days = days;
    }

    res.json({
      course: courseRows[0],
      lectures: lectureRows,
      weeks: weekRows,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message,
    });
  }
});

// ===============================
// GET SINGLE LECTURE
// ===============================
// router.get('/:id', auth,  async (req, res) => {
//   try {

//     const [rows] = await pool.query(
//       'SELECT * FROM lectures WHERE id = ?',
//       [req.params.id]
//     );

//     if (!rows.length) {
//       return res.status(404).json({
//         message: 'Lecture not found'
//       });
//     }

//     res.json(rows[0]);

//   } catch (err) {
//     res.status(500).json({
//       message: err.message
//     });
//   }
// });

// ===============================
// UPDATE LECTURE
// ===============================
// router.put('/:id', auth, role(1), async (req, res) => {
//   try {

//     const {
//       title,
//       description,
//       video_url,
//       duration,
//       is_free,
//       content,
//       position
//     } = req.body;

//     await pool.query(
//       `
//       UPDATE lectures
//       SET
//         title = ?,
//         description = ?,
//         video_url = ?,
//         duration = ?,
//         is_free = ?,
//         content = ?,
//         position = ?
//       WHERE id = ?
//       `,
//       [
//         title,
//         description,
//         video_url,
//         duration,
//         is_free,
//         content,
//         position,
//         req.params.id
//       ]
//     );

//     res.json({
//       success: true,
//       message: 'Lecture updated successfully'
//     });

//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: err.message
//     });
//   }
// });

// ===============================
// DELETE LECTURE
// ===============================
router.delete("/:id", auth, role(1), async (req, res) => {
  try {
    await pool.query("DELETE FROM lectures WHERE id = ?", [req.params.id]);

    res.json({
      success: true,
      message: "Lecture deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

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
