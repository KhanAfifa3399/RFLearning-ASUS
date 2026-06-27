# Islamic Learning Platform — Architecture Blueprint

## 1. Complete folder structure

```text
RFLEARNING/
  backend/
    src/
      app.js
      server.js
      config/
        db.js
        env.js
        multer.js
        jwt.js
      controllers/
        authController.js
        userController.js
        courseController.js
        lectureController.js
        quizController.js
        quranController.js
        bookController.js
        liveClassController.js
        attendanceController.js
        certificateController.js
        paymentController.js
        notificationController.js
        discussionController.js
        settingController.js
      routes/
        authRoutes.js
        userRoutes.js
        courseRoutes.js
        lectureRoutes.js
        quizRoutes.js
        quranRoutes.js
        bookRoutes.js
        liveClassRoutes.js
        attendanceRoutes.js
        certificateRoutes.js
        paymentRoutes.js
        notificationRoutes.js
        discussionRoutes.js
        settingRoutes.js
      middleware/
        auth.js
        roleGuard.js
        validate.js
        rateLimit.js
        errorHandler.js
      models/
        User.js
        Role.js
        Course.js
        Category.js
        Enrollment.js
        Lecture.js
        Download.js
        LiveClass.js
        Attendance.js
        Quiz.js
        Question.js
        Answer.js
        Result.js
        Book.js
        BookCategory.js
        Surah.js
        Ayah.js
        QuranAudio.js
        AyahProgress.js
        Note.js
        Notification.js
        Certificate.js
        Payment.js
        Discussion.js
        Reply.js
        Rating.js
        AppSetting.js
      services/
        authService.js
        emailService.js
        storageService.js
        notificationService.js
        certificateService.js
        paymentService.js
        liveClassService.js
        downloadService.js
        quranService.js
      validators/
        authValidator.js
        courseValidator.js
        quizValidator.js
        bookValidator.js
        liveClassValidator.js
      utils/
        jwt.js
        response.js
        logger.js
        crypto.js
        pagination.js
      uploads/
      sockets/
        index.js
      cron/
        reminderJobs.js
      jobs/
        certificateJob.js
      database/
        schema.sql
        seed.sql
  admin-panel/
    src/
      pages/
        DashboardPage.jsx
        UsersPage.jsx
        TeachersPage.jsx
        StudentsPage.jsx
        CoursesPage.jsx
        QuranPage.jsx
        BooksPage.jsx
        PaymentsPage.jsx
        CertificatesPage.jsx
        SettingsPage.jsx
      components/
        Sidebar.jsx
        Topbar.jsx
        StatsCard.jsx
        DataTable.jsx
        Modal.jsx
      layouts/
        AdminLayout.jsx
      hooks/
        useAuth.jsx
        useTheme.jsx
      services/
        api.js
        authService.js
        analyticsService.js
      routes/
        AppRoutes.jsx
      store/
        authStore.js
        dashboardStore.js
  mobile-app/
    src/
      assets/
      components/
        AppButton.jsx
        AppCard.jsx
        AppInput.jsx
        LoadingState.jsx
        EmptyState.jsx
      constants/
        theme.js
        routes.js
        languages.js
      hooks/
        useTheme.js
        useLocalization.js
        useNetwork.js
      navigation/
        AppNavigator.jsx
        BottomTabs.jsx
        AuthStack.jsx
        TeacherStack.jsx
        StudentStack.jsx
      screens/
        SplashScreen.jsx
        OnboardingScreen.jsx
        LoginScreen.jsx
        RegisterScreen.jsx
        ForgotPasswordScreen.jsx
        OtpScreen.jsx
        StudentDashboardScreen.jsx
        CourseListScreen.jsx
        CourseDetailScreen.jsx
        QuranHomeScreen.jsx
        DownloadsScreen.jsx
        ProfileScreen.jsx
        LiveClassScreen.jsx
        BookLibraryScreen.jsx
        QuizScreen.jsx
        CertificateScreen.jsx
      services/
        api.js
        authService.js
        downloadService.js
        notificationService.js
        liveClassService.js
        storageService.js
      store/
        authStore.js
        themeStore.js
        languageStore.js
        progressStore.js
      utils/
        validation.js
        date.js
        file.js
      modules/
        auth/
        courses/
        quran/
        downloads/
        liveclasses/
        books/
        profile/
        notifications/
```

## 2. Database ER architecture

Core entities and relationships:
- roles 1-to-many users
- users 1-to-many courses (teacher)
- users many-to-many courses via enrollments
- courses 1-to-many lectures
- courses 1-to-many quizzes
- courses 1-to-many discussions
- users 1-to-many attendance_records
- users 1-to-many certificates
- users 1-to-many payments
- users 1-to-many notes and ayah_progress
- surahs 1-to-many ayahs
- ayahs 1-to-many quran_audio
- books 1-to-many book_categories

## 3. MySQL schema

```sql
CREATE TABLE roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE,
  permissions JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  role_id INT NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(30),
  password_hash VARCHAR(255) NOT NULL,
  avatar VARCHAR(255),
  status ENUM('active','inactive','suspended') DEFAULT 'active',
  locale VARCHAR(10) DEFAULT 'en',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE course_categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  teacher_id INT NOT NULL,
  category_id INT,
  title VARCHAR(150) NOT NULL,
  slug VARCHAR(150) NOT NULL UNIQUE,
  description TEXT,
  thumbnail VARCHAR(255),
  price DECIMAL(10,2) DEFAULT 0,
  level VARCHAR(50),
  status ENUM('draft','published','archived') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (teacher_id) REFERENCES users(id),
  FOREIGN KEY (category_id) REFERENCES course_categories(id)
);

CREATE TABLE enrollments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  course_id INT NOT NULL,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  progress_percent INT DEFAULT 0,
  status ENUM('active','completed','cancelled') DEFAULT 'active',
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE lectures (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  video_url VARCHAR(255),
  audio_url VARCHAR(255),
  duration INT DEFAULT 0,
  order_index INT DEFAULT 0,
  is_free TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE lecture_downloads (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  lecture_id INT NOT NULL,
  file_path VARCHAR(255),
  status ENUM('pending','downloading','completed','failed') DEFAULT 'pending',
  downloaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (lecture_id) REFERENCES lectures(id)
);

CREATE TABLE live_classes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  teacher_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  scheduled_at TIMESTAMP NOT NULL,
  duration_min INT DEFAULT 60,
  provider VARCHAR(30) DEFAULT 'jitsi',
  meeting_url VARCHAR(255),
  status ENUM('scheduled','live','ended','cancelled') DEFAULT 'scheduled',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (teacher_id) REFERENCES users(id)
);

CREATE TABLE live_class_attendance (
  id INT PRIMARY KEY AUTO_INCREMENT,
  live_class_id INT NOT NULL,
  user_id INT NOT NULL,
  joined_at TIMESTAMP NULL,
  left_at TIMESTAMP NULL,
  status ENUM('present','absent','late') DEFAULT 'present',
  FOREIGN KEY (live_class_id) REFERENCES live_classes(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE quizzes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  time_limit INT DEFAULT 0,
  passing_score INT DEFAULT 60,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE quiz_questions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  quiz_id INT NOT NULL,
  question_text TEXT NOT NULL,
  question_type ENUM('mcq','true_false','fill_blank') DEFAULT 'mcq',
  options JSON,
  correct_answer VARCHAR(255),
  marks INT DEFAULT 1,
  FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
);

CREATE TABLE quiz_answers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  question_id INT NOT NULL,
  user_id INT NOT NULL,
  answer_text TEXT,
  is_correct TINYINT(1) DEFAULT 0,
  FOREIGN KEY (question_id) REFERENCES quiz_questions(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE student_results (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  quiz_id INT NOT NULL,
  score INT DEFAULT 0,
  total_marks INT DEFAULT 0,
  percentage DECIMAL(5,2) DEFAULT 0,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
);

CREATE TABLE books (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL,
  author VARCHAR(150),
  category_id INT,
  file_url VARCHAR(255),
  cover_url VARCHAR(255),
  language VARCHAR(30) DEFAULT 'en',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES book_categories(id)
);

CREATE TABLE book_categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE quran_surahs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  number INT NOT NULL UNIQUE,
  name_ar VARCHAR(100),
  name_en VARCHAR(100),
  revelation_order INT,
  verses INT
);

CREATE TABLE quran_ayahs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  surah_id INT NOT NULL,
  ayah_number INT NOT NULL,
  arabic_text TEXT,
  translation TEXT,
  transliteration TEXT,
  tafsir TEXT,
  audio_url VARCHAR(255),
  FOREIGN KEY (surah_id) REFERENCES quran_surahs(id)
);

CREATE TABLE quran_audio (
  id INT PRIMARY KEY AUTO_INCREMENT,
  ayah_id INT NOT NULL,
  reciter VARCHAR(100),
  url VARCHAR(255),
  duration INT DEFAULT 0,
  FOREIGN KEY (ayah_id) REFERENCES quran_ayahs(id)
);

CREATE TABLE ayah_progress (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  ayah_id INT NOT NULL,
  repeat_count INT DEFAULT 0,
  last_position INT DEFAULT 0,
  completed TINYINT(1) DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (ayah_id) REFERENCES quran_ayahs(id)
);

CREATE TABLE student_notes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  entity_type VARCHAR(50),
  entity_id INT,
  note_text TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE notifications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  title VARCHAR(150),
  body TEXT,
  type VARCHAR(50),
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE certificates (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  course_id INT,
  template VARCHAR(100),
  issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  certificate_url VARCHAR(255),
  status ENUM('pending','issued','revoked') DEFAULT 'pending',
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE payments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  course_id INT,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'USD',
  gateway VARCHAR(50),
  status ENUM('pending','paid','failed','refunded') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE discussions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  user_id INT NOT NULL,
  topic VARCHAR(150),
  body TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE discussion_replies (
  id INT PRIMARY KEY AUTO_INCREMENT,
  discussion_id INT NOT NULL,
  user_id INT NOT NULL,
  body TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (discussion_id) REFERENCES discussions(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE teacher_ratings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  teacher_id INT NOT NULL,
  student_id INT NOT NULL,
  rating INT DEFAULT 5,
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (teacher_id) REFERENCES users(id),
  FOREIGN KEY (student_id) REFERENCES users(id)
);

CREATE TABLE attendance_reports (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  course_id INT,
  lecture_id INT,
  attended TINYINT(1) DEFAULT 0,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (course_id) REFERENCES courses(id),
  FOREIGN KEY (lecture_id) REFERENCES lectures(id)
);

CREATE TABLE app_settings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  key_name VARCHAR(100) NOT NULL UNIQUE,
  value TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 4. Backend architecture

- Layered clean architecture with controllers, services, validators, models, middleware, and routes.
- JWT with refresh token support.
- Role-based access using middleware.
- Validation via express-validator or Joi.
- MySQL via mysql2/promise.
- Socket.io for live classes and notifications.
- Cron jobs for reminders and certificate preparation.

### API design principles
- /api/v1/auth
- /api/v1/users
- /api/v1/courses
- /api/v1/lectures
- /api/v1/quizzes
- /api/v1/quran
- /api/v1/books
- /api/v1/live-classes
- /api/v1/attendance
- /api/v1/certificates
- /api/v1/payments
- /api/v1/notifications
- /api/v1/discussions
- /api/v1/settings

## 5. API endpoint list

### Auth
- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/refresh
- POST /api/v1/auth/forgot-password
- POST /api/v1/auth/verify-otp
- POST /api/v1/auth/reset-password

### Users
- GET /api/v1/users/me
- PATCH /api/v1/users/me
- GET /api/v1/users
- GET /api/v1/users/:id

### Courses
- GET /api/v1/courses
- GET /api/v1/courses/:id
- POST /api/v1/courses
- PATCH /api/v1/courses/:id
- DELETE /api/v1/courses/:id
- POST /api/v1/courses/:id/enroll

### Lectures
- GET /api/v1/courses/:id/lectures
- POST /api/v1/lectures
- PATCH /api/v1/lectures/:id
- DELETE /api/v1/lectures/:id
- POST /api/v1/lectures/:id/download

### Quizzes
- GET /api/v1/quizzes/:courseId
- POST /api/v1/quizzes
- POST /api/v1/quizzes/:id/submit

### Quran
- GET /api/v1/quran/surahs
- GET /api/v1/quran/ayahs/:surahId
- GET /api/v1/quran/search?query=...
- POST /api/v1/quran/ayah-progress

### Books
- GET /api/v1/books
- GET /api/v1/books/:id
- POST /api/v1/books/download

### Live Classes
- GET /api/v1/live-classes
- POST /api/v1/live-classes
- PATCH /api/v1/live-classes/:id
- POST /api/v1/live-classes/:id/join

### Attendance
- GET /api/v1/attendance/reports
- POST /api/v1/attendance/mark

### Certificates
- GET /api/v1/certificates
- POST /api/v1/certificates/generate

### Notifications
- GET /api/v1/notifications
- PATCH /api/v1/notifications/:id/read

## 6. Authentication flow

1. User opens app and sees splash screen.
2. App checks secure token in Expo Secure Store.
3. If token exists, app verifies via JWT and loads dashboard.
4. If not, user goes to onboarding/login.
5. On successful login, backend returns access token + refresh token.
6. Access token is used in API calls; refresh token is stored securely.
7. On 401, refresh token endpoint is called and token pair is renewed.

## 7. Role permissions

- Super Admin: all modules
- Teacher: course, lecture, quiz, live classes, attendance, discussion
- Student: register, enroll, watch, quiz, download, progress

## 8. Mobile architecture

- Expo app with navigation stacks for auth, student, teacher, and admin roles.
- Zustand stores for auth, theme, language, and progress.
- Expo AV for audio/video playback.
- Expo FileSystem for downloads and offline storage.
- Expo Notifications for push alerts.
- Secure Store for tokens.

## 9. Admin panel architecture

- React + Material UI dashboard
- route-based modules for analytics, users, courses, books, payments, certificates, and settings
- service layer for API calls and analytics

## 10. Download manager architecture

- Use Expo FileSystem to download lecture files into:
  Downloads/IslamicCourses/{CourseName}/{LectureName}.mp4
- Track progress in store and show pause/resume/delete controls.
- Support offline playback through local file path resolution.

## 11. Quran repeat-learning architecture

- Ayah playback with repeat count selection (1, 3, 5, 10, 20, unlimited).
- Auto-advance after each completed repetition.
- Voice recording and progress tracking for memorization mode.

## 12. Live class architecture

- Interface-first provider abstraction for Agora/Jitsi.
- Backend emits meeting status events through Socket.io.
- Mobile app uses a provider adapter to launch meetings later.

## 13. Attendance architecture

- Attendance can be marked via live session, lecture watch time, or teacher manual verification.
- Stored in attendance_reports and live_class_attendance tables.

## 14. Certificate architecture

- Generate PDF certificate after course completion, attendance threshold, and quiz completion.
- Store certificate metadata in certificates table.

## 15. Development roadmap

Phase 1
- Architecture, schema, folder structure, auth, role guard, base API

Phase 2
- Courses, lectures, enrollment, progress, quizzes

Phase 3
- Quran module, books, downloads, notifications

Phase 4
- Live classes, attendance, certificates, payments

Phase 5
- Admin dashboard, analytics, multilingual and dark mode polish

## 16. Phase-wise implementation plan

- Phase 1: bootstrap backend, database schema, auth, middleware, base routes
- Phase 2: mobile app shell, onboarding, auth, dashboard, course browsing
- Phase 3: Quran, downloads, lecture player, progress tracking
- Phase 4: live classes, attendance, notifications, certificates
- Phase 5: admin panel, analytics, reporting, performance hardening
