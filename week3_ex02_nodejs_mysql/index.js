// Import all functions from our model files
const productModel = require("./models/productModel");
const employeeModel = require("./models/employeeModel");

async function testAllTasks() {
  console.log("=== TESTING PRODUCT OPERATIONS ===");

  // Call getAllProducts to read all initial items
  const productsList = await productModel.getAllProducts();
  console.log("1. All Products:", productsList);

  // Call addProduct to insert a test item
  const newProduct = await productModel.addProduct(
    "Chakalaka Hot",
    22.0,
    "Canned Goods",
  );
  console.log("2. New Product Added:", newProduct);

  // Call getProductById using the ID of the new item
  const foundProduct = await productModel.getProductById(newProduct.id);
  console.log("3. Product Found by ID:", foundProduct);

  // Call updateProduct to edit the newly created item
  const isUpdated = await productModel.updateProduct(
    newProduct.id,
    "Chakalaka Extra Hot",
    25.0,
    "Canned Goods",
  );
  console.log("4. Product Updated:", isUpdated);

  // Call deleteProduct to remove the item we just created
  const isDeleted = await productModel.deleteProduct(newProduct.id);
  console.log("5. Product Deleted:", isDeleted);

  console.log("\n=== TESTING EMPLOYEE OPERATIONS ===");

  // Call getAllEmployees to list staff
  const employeesList = await employeeModel.getAllEmployees();
  console.log("1. All Employees:", employeesList);

  // Call addEmployee to create a new staff member
  const newEmployee = await employeeModel.addEmployee(
    "Lungile Dlamini",
    "lungile@techvibe.co.za",
    "Marketing",
  );
  console.log("2. New Employee Added:", newEmployee);

  // Call getEmployeeById to test finding an employee
  const foundEmployee = await employeeModel.getEmployeeById(newEmployee.id);
  console.log("3. Employee Found by ID:", foundEmployee);

  // Call deleteEmployee to clean up our test staff member
  const isEmployeeDeleted = await employeeModel.deleteEmployee(newEmployee.id);
  console.log("4. Employee Deleted:", isEmployeeDeleted);

  // Close process after logs finish
  process.exit(0);
}

// Run the testing function
testAllTasks();
