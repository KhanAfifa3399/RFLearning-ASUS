const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');

async function seedData() {
  try {

    // roles already exist (you already did this)
    await pool.query(`
      INSERT IGNORE INTO roles (id, name, permissions)
      VALUES
      (1, 'super_admin', '["manage_all"]'),
      (2, 'teacher', '["create_course"]'),
      (3, 'student', '["enroll_courses"]')
    `);

    // ✅ CREATE ADMIN USER
    const adminPassword = await bcrypt.hash('root8788', 10);

    await pool.query(`
      INSERT IGNORE INTO users (role_id, full_name, email, password_hash)
      VALUES (?, ?, ?, ?)
    `, [
      1,
      'Super Admin',
      'admin@rflearning.com',
      adminPassword
    ]);

    console.log('Seed data applied');
  } catch (error) {
    console.error('Seed failed:', error.message);
  }
}

module.exports = seedData;