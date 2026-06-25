const express = require('express');
const authMiddleware = require('../middleware/auth');
const { listPayments, createPayment } = require('../controllers/paymentController');

const router = express.Router();

router.get('/', authMiddleware, listPayments);
router.post('/', authMiddleware, createPayment);

module.exports = router;
