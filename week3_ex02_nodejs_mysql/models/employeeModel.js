const pool = require("../config/db");

// Task 1: Fetch all employees
async function getAllEmployees() {
  try {
    const [rows] = await pool.execute("SELECT * FROM employees");
    return rows;
  } catch (error) {
    console.error("Could not get employees:", error.message);
    throw error;
  }
}

// Task 2: Fetch a single employee by ID
async function getEmployeeById(id) {
  try {
    const [rows] = await pool.execute("SELECT * FROM employees WHERE id = ?", [
      id,
    ]);
    return rows[0] || null;
  } catch (error) {
    console.error("Could not get employee by ID:", error.message);
    throw error;
  }
}

// Task 3: Add a new employee
async function addEmployee(name, email, department) {
  try {
    const [result] = await pool.execute(
      "INSERT INTO employees (name, email, department) VALUES (?, ?, ?)",
      [name, email, department],
    );
    return { id: result.insertId, name, email, department };
  } catch (error) {
    console.error("Could not add employee:", error.message);
    throw error;
  }
}

// Task 4: Delete an employee by ID
async function deleteEmployee(id) {
  try {
    const [result] = await pool.execute("DELETE FROM employees WHERE id = ?", [
      id,
    ]);
    return result.affectedRows > 0;
  } catch (error) {
    console.error("Could not delete employee:", error.message);
    throw error;
  }
}

module.exports = {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  deleteEmployee,
};
