const express = require('express');
const authMiddleware = require('../middleware/auth');
const { listNotifications } = require('../controllers/notificationController');

const router = express.Router();

router.get('/', authMiddleware, listNotifications);

module.exports = router;
