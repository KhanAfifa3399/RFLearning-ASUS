const express = require('express');
const { listSurahs, getAyahs } = require('../controllers/quranController');

const router = express.Router();

router.get('/surahs', listSurahs);
router.get('/ayahs/:surahId', getAyahs);

module.exports = router;
