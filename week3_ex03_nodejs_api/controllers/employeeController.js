// controllers/employeeController.js
const employeeModel = require("../models/employeeModel");

const fetchEmployees = async (req, res) => {
  try {
    const employees = await employeeModel.getAllEmployees();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const fetchEmployeeById = async (req, res) => {
  try {
    const employee = await employeeModel.getEmployeeById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addEmployee = async (req, res) => {
  try {
    const { first_name, last_name, email, department_id } = req.body;
    const result = await employeeModel.createEmployee(
      first_name,
      last_name,
      email,
      department_id,
    );
    res.status(201).json({ message: "Employee created", id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const editEmployee = async (req, res) => {
  try {
    const { first_name, last_name, email, department_id } = req.body;
    const result = await employeeModel.updateEmployee(
      req.params.id,
      first_name,
      last_name,
      email,
      department_id,
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json({ message: "Employee updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const removeEmployee = async (req, res) => {
  try {
    const result = await employeeModel.deleteEmployee(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// controller function calling model for JOIN query filtered by location param
const fetchEmployeesByLocation = async (req, res) => {
  try {
    const location = req.params.location;
    const employees = await employeeModel.getEmployeesByLocation(location);
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  fetchEmployees,
  fetchEmployeeById,
  addEmployee,
  editEmployee,
  removeEmployee,
  fetchEmployeesByLocation,
};
