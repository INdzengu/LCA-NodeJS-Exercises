// Bring in the promise version of mysql2 so we can use async/await
const mysql = require("mysql2/promise");

// Load environment variables from the .env file into process.env
const dotenv = require("dotenv");
dotenv.config();

// Create a pool of connections so we don't open and close a connection every time
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // Use the DB_PORT variable from .env (3307)
  port: process.env.DB_PORT || 3307,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Export pool so our model files can run SQL queries
module.exports = pool;
