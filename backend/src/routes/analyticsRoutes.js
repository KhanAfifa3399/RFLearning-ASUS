const express = require('express');
const authMiddleware = require('../middleware/auth');
const { getDashboard } = require('../controllers/analyticsController');

const router = express.Router();

router.get('/dashboard', authMiddleware, getDashboard);

module.exports = router;
