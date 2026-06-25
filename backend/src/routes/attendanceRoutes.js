const express = require('express');
const authMiddleware = require('../middleware/auth');
const { listAttendance, markAttendance } = require('../controllers/attendanceController');

const router = express.Router();

router.get('/', authMiddleware, listAttendance);
router.post('/mark', authMiddleware, markAttendance);

module.exports = router;
