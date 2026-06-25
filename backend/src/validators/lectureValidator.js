function validateCreateLecture(req, res, next) {
  const { title, course_id } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    return res.status(400).json({ message: 'Lecture title must be at least 3 characters' });
  }

  if (!course_id || Number.isNaN(Number(course_id))) {
    return res.status(400).json({ message: 'Valid course_id is required' });
  }

  next();
}

module.exports = { validateCreateLecture };
