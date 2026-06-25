function validateCreateCourse(req, res, next) {
  const { title, description } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    return res.status(400).json({ message: 'Title must be at least 3 characters' });
  }

  if (description && typeof description !== 'string') {
    return res.status(400).json({ message: 'Description must be a string' });
  }

  next();
}

module.exports = { validateCreateCourse };
