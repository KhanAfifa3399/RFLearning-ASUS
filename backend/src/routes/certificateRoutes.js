const express = require('express');
const authMiddleware = require('../middleware/auth');
const { listCertificates, generateCertificate } = require('../controllers/certificateController');

const router = express.Router();

router.get('/', authMiddleware, listCertificates);
router.post('/generate', authMiddleware, generateCertificate);

module.exports = router;
