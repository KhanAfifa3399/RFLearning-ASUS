const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const role = require('../middleware/roleMiddleware');

// 👤 any logged-in user
router.get('/profile', auth, (req, res) => {
  res.json({
    message: 'Profile access granted',
    user: req.user
  });
});

// 👑 only super admin
router.get('/admin', auth, role(1), (req, res) => {
  res.json({
    message: 'Admin access granted'
  });
});

// 👨‍🏫 admin + teacher
router.get('/teacher', auth, role(1, 2), (req, res) => {
  res.json({
    message: 'Teacher access granted'
  });
});

// 🎓 student only
router.get('/student', auth, role(3), (req, res) => {
  res.json({
    message: 'Student access granted'
  });
});

module.exports = router;