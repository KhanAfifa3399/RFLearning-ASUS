const express = require('express');
const authMiddleware = require('../middleware/auth');
const { listLiveClasses, createLiveClass } = require('../controllers/liveClassController');

const router = express.Router();

router.get('/', authMiddleware, listLiveClasses);
router.post('/', authMiddleware, createLiveClass);

module.exports = router;
