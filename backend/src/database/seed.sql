USE islamic_learning;

INSERT IGNORE INTO roles (id, name, permissions) VALUES
(1, 'super_admin', JSON_ARRAY('manage_all','manage_teachers','manage_students','manage_courses','manage_quran','manage_books','manage_reports','manage_certificates','manage_payments','manage_settings')),
(2, 'teacher', JSON_ARRAY('create_course','update_course','upload_lectures','create_quizzes','schedule_live_classes','view_attendance','reply_discussions','manage_enrolled_students')),
(3, 'student', JSON_ARRAY('register','login','enroll_courses','watch_lectures','download_lectures','read_quran','join_live_classes','take_quizzes','download_certificates','track_progress'));
