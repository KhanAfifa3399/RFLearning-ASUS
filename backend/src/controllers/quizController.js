const { pool } = require('../config/db');

async function listQuizzes(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM quizzes WHERE course_id = ?', [req.params.courseId]);
    res.json({ quizzes: rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function submitQuiz(req, res) {
  try {
    const { quiz_id, score, total_marks } = req.body;
    await pool.query('INSERT INTO student_results (user_id, quiz_id, score, total_marks, percentage) VALUES (?, ?, ?, ?, ?)', [req.user.id, quiz_id, score, total_marks, Math.round((score / total_marks) * 100)]);
    res.status(201).json({ message: 'Quiz submitted', score, total_marks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { listQuizzes, submitQuiz };
