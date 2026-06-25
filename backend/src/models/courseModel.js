const { pool } = require("../config/db");

const createCourse = async (courseData) => {
  const sql = `
    INSERT INTO coursess (
      title,
      description,
      thumbnail,
      category,
      price,
      level,
      teacher_id,
      created_by
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const [result] = await pool.query(sql, [
    courseData.title,
    courseData.description,
    courseData.thumbnail,
    courseData.category,
    courseData.price,
    courseData.level,
    courseData.teacher_id,
    courseData.created_by,
  ]);

  return result;
};

module.exports = {
  createCourse,
};