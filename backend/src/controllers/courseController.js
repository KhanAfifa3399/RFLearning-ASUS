const Course = require("../models/courseModel");

exports.createCourse = async (req, res) => {
  try {
    const result = await Course.createCourse(req.body);

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      courseId: result.insertId,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};