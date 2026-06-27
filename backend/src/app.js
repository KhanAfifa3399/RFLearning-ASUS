const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const courseRoutes = require('./routes/courseRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const categoryRoutes = require("./routes/categoryRoutes");
const lectureRoutes = require('./routes/lectureRoutes');
const courseScheduleRoutes = require('./routes/courseSchedule');
const quizRoutes = require('./routes/quizRoutes');
const progressRoutes = require('./routes/progressRoutes');
const quranRoutes = require('./routes/quranRoutes');
const bookRoutes = require('./routes/bookRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const certificateRoutes = require('./routes/certificateRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const liveClassRoutes = require('./routes/liveClassRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/courses', courseRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use('/api/v1/lectures', lectureRoutes);
app.use("/api/v1/course-schedule", courseScheduleRoutes);
app.use('/api/v1/quizzes', quizRoutes);
app.use('/api/v1/progress', progressRoutes);
app.use('/api/v1/quran', quranRoutes);
app.use('/api/v1/books', bookRoutes);
app.use('/api/v1/attendance', attendanceRoutes);
app.use('/api/v1/certificates', certificateRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/live-classes', liveClassRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/analytics', analyticsRoutes);

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Islamic Learning Platform API is running'
  });
});

module.exports = app;