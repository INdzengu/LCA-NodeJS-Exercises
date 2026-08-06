// models/employeeModel.js
const pool = require("../config/db");

// return all employee records
const getAllEmployees = async () => {
  const [rows] = await pool.execute("SELECT * FROM employees");
  return rows;
};

// find employee matching primary key id
const getEmployeeById = async (id) => {
  const [rows] = await pool.execute("SELECT * FROM employees WHERE id = ?", [
    id,
  ]);
  return rows[0];
};

// create a new employee row connected to a department id
const createEmployee = async (first_name, last_name, email, department_id) => {
  const [result] = await pool.execute(
    "INSERT INTO employees (first_name, last_name, email, department_id) VALUES (?, ?, ?, ?)",
    [first_name, last_name, email, department_id],
  );
  return result;
};

// update existing employee info by id
const updateEmployee = async (
  id,
  first_name,
  last_name,
  email,
  department_id,
) => {
  const [result] = await pool.execute(
    "UPDATE employees SET first_name = ?, last_name = ?, email = ?, department_id = ? WHERE id = ?",
    [first_name, last_name, email, department_id, id],
  );
  return result;
};

// delete employee record by id
const deleteEmployee = async (id) => {
  const [result] = await pool.execute("DELETE FROM employees WHERE id = ?", [
    id,
  ]);
  return result;
};

// INNER JOIN query combining employees and departments tables to filter staff by location
const getEmployeesByLocation = async (location) => {
  const query = `
    SELECT e.id, e.first_name, e.last_name, e.email, d.department_name, d.location
    FROM employees e
    INNER JOIN departments d ON e.department_id = d.id
    WHERE d.location = ?
  `;
  const [rows] = await pool.execute(query, [location]);
  return rows;
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeesByLocation,
};
