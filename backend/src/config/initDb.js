const { pool, testConnection } = require('./db');

async function initDatabase() {
  if (typeof testConnection !== 'function') {
    throw new Error('testConnection is not defined in db.js');
  }

  const connected = await testConnection();
  if (!connected) {
    throw new Error('Database connection failed');
  }

  await pool.query('CREATE DATABASE IF NOT EXISTS islamic_learning');
  await pool.query('USE islamic_learning');

  console.log('Database initialized');
}

module.exports = initDatabase;