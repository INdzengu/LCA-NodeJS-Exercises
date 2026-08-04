const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

// Read environment variables
dotenv.config();

async function seedDatabase() {
  try {
    // First connect to MySQL without picking a database so we can create it
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT || 3307,
    });

    console.log("Connecting to MySQL...");

    // Make sure the database and tables are ready
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`,
    );
    await connection.query(`USE \`${process.env.DB_NAME}\`;`);

    await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                category VARCHAR(100) NOT NULL
            );
        `);

    await connection.query(`
            CREATE TABLE IF NOT EXISTS employees (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                department VARCHAR(100) NOT NULL
            );
        `);

    // Clear existing data so we don't double insert if we run this script twice
    await connection.query("SET FOREIGN_KEY_CHECKS = 0");
    await connection.query("TRUNCATE TABLE products");
    await connection.query("TRUNCATE TABLE employees");
    await connection.query("SET FOREIGN_KEY_CHECKS = 1");

    // Additional sample South African products
    const products = [
      ["Mrs Ball's Chutney 470g", 38.5, "Condiments"],
      ["Ultra Mel Custard 1L", 32.0, "Dairy"],
      ["NikNaks Cheese 135g", 16.5, "Snacks"],
      ["All Gold Tomato Sauce 700g", 34.0, "Condiments"],
      ["Simba Potato Chips 120g", 19.0, "Snacks"],
    ];

    // Loop through and insert the new product records
    for (const prod of products) {
      await connection.execute(
        "INSERT INTO products (name, price, category) VALUES (?, ?, ?)",
        prod,
      );
    }

    // Additional sample South African employees
    const employees = [
      ["Nkosana Dlamini", "nkosana@techvibe.co.za", "Logistics"],
      ["Chantel Naidoo", "chantel@techvibe.co.za", "Marketing"],
      ["Kagiso Maseko", "kagiso@techvibe.co.za", "IT Support"],
      ["Fatima Patel", "fatima@techvibe.co.za", "Finance"],
      ["Jaco Botha", "jaco@techvibe.co.za", "Operations"],
    ];
    // Loop through and insert employees
    for (const emp of employees) {
      await connection.execute(
        "INSERT INTO employees (name, email, department) VALUES (?, ?, ?)",
        emp,
      );
    }

    console.log("Database successfully seeded with data!");
    await connection.end();
  } catch (error) {
    console.error("Seeding failed:", error.message);
  }
}

seedDatabase();
