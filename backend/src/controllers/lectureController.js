const { pool } = require('../config/db');
const { saveFile } = require('../services/uploadService');
// const pool = require("../db");
async function listLectures(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM lectures WHERE course_id = ? ORDER BY order_index ASC', [req.params.courseId]);
    res.json({ lectures: rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function createLecture(req, res) {
  try {
    const { course_id, title, video_url, duration = 0 } = req.body;
    if (!course_id || !title) return res.status(400).json({ message: 'Course ID and title are required' });

    let uploadedUrl = video_url || null;
    if (req.file) {
      uploadedUrl = saveFile(req.file, 'lectures');
    }

    await pool.query('INSERT INTO lectures (course_id, title, video_url, duration, order_index) VALUES (?, ?, ?, ?, 0)', [course_id, title, uploadedUrl, duration]);
    res.status(201).json({ message: 'Lecture created', video_url: uploadedUrl });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const getLecturesByCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      `SELECT * 
       FROM lectures 
       WHERE course_id = ? 
       ORDER BY week_no ASC, day_no ASC, lecture_order ASC`,
      [id]
    );

    // STEP 1: group by week → day
    const grouped = {};

    rows.forEach((lec) => {
      const week = lec.week_no || 0;
      const day = lec.day_no || 0;

      if (!grouped[week]) {
        grouped[week] = {};
      }

      if (!grouped[week][day]) {
        grouped[week][day] = [];
      }

      grouped[week][day].push(lec);
    });

    // STEP 2: convert to array structure
    const weeks = Object.keys(grouped).map((weekKey) => {
      const daysObj = grouped[weekKey];

      const days = Object.keys(daysObj).map((dayKey) => ({
        day_no: Number(dayKey),
        lectures: daysObj[dayKey],
      }));

      return {
        week_no: Number(weekKey),
        days,
      };
    });

    return res.json({
      success: true,
      weeks,
    });
  } catch (error) {
    console.error("getLecturesByCourse error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = { listLectures, createLecture, getLecturesByCourse};
