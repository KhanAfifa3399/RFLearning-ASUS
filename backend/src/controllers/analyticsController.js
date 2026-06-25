function getDashboard(req, res) {
  res.json({
    summary: {
      totalStudents: 120,
      totalCourses: 8,
      completionRate: 74,
      activeLiveClasses: 3,
    },
  });
}

module.exports = { getDashboard };
