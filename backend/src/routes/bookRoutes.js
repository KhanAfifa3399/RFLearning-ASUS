const express = require('express');
const { listBooks } = require('../controllers/bookController');

const router = express.Router();

router.get('/', listBooks);

module.exports = router;
