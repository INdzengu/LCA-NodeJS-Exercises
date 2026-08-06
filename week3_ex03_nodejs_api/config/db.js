// config/db.js
const mysql = require("mysql2/promise");
require("dotenv").config();

// using pool.createPool so we can reuse database connections instead of reopening one every query.
// setting port to 3307 as required by the database setup for this exercise.
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3307,
});

// export the pool object so our models can execute SQL queries.
module.exports = pool;
