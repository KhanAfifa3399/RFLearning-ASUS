const express = require('express');
const authMiddleware = require('../middleware/auth');
const { listQuizzes, submitQuiz } = require('../controllers/quizController');

const router = express.Router();

router.get('/:courseId', listQuizzes);
router.post('/submit', authMiddleware, submitQuiz);

module.exports = router;
