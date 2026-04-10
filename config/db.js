const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a connection pool for better performance
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'school_management',
  port: process.env.DB_PORT || 3306,
});

// Test the connection and auto-create table if not exists
async function initializeDB() {
  try {
    const conn = await pool.getConnection();
    // console.log('✅ MySQL connected successfully');

    // Auto-create schools table if it doesn't exist
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS schools (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        address VARCHAR(500) NOT NULL,
        latitude FLOAT NOT NULL,
        longitude FLOAT NOT NULL
      )
    `);
    // console.log('✅ Schools table ready');
    conn.release();
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1); // Exit if DB fails — nothing works without it
  }
}

module.exports = { pool, initializeDB };
