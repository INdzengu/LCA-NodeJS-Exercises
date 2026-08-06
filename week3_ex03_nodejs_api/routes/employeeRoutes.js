// routes/employeeRoutes.js
const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");

// note: place static/specific parameter routes like /department/:location before generic /:id to prevent route conflicts
router.get("/", employeeController.fetchEmployees);
router.get(
  "/department/:location",
  employeeController.fetchEmployeesByLocation,
);
router.get("/:id", employeeController.fetchEmployeeById);
router.post("/", employeeController.addEmployee);
router.put("/:id", employeeController.editEmployee);
router.delete("/:id", employeeController.removeEmployee);

module.exports = router;
