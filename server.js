const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

// PRODUCTS ROUTES (5 HTTP Methods)

// GET route for products
app.get("/products", (req, res) => {
  // Send a descriptive JSON response
  res.json({ message: "This is the GET products route" });
});

// POST route for products
app.post("/products", (req, res) => {
  // Send a descriptive JSON response
  res.json({
    message: "This is the POST products route, a new product was added",
  });
});

// PUT route for products
app.put("/products", (req, res) => {
  // Send a descriptive JSON response
  res.json({
    message: "This is the PUT products route, a product was fully updated",
  });
});

// PATCH route for products
app.patch("/products", (req, res) => {
  // Send a descriptive JSON response
  res.json({
    message:
      "This is the PATCH products route, a product was partially updated",
  });
});

// DELETE route for products
app.delete("/products", (req, res) => {
  // Send a descriptive JSON response
  res.json({
    message: "This is the DELETE products route, a product was removed",
  });
});

// EMPLOYEES ROUTES (5 HTTP Methods)

// GET route for employees
app.get("/employees", (req, res) => {
  // Send a descriptive JSON response
  res.json({ message: "This is the GET employees route" });
});

// POST route for employees
app.post("/employees", (req, res) => {
  // Send a descriptive JSON response
  res.json({
    message: "This is the POST employees route, a new employee was added",
  });
});

// PUT route for employees
app.put("/employees", (req, res) => {
  // Send a descriptive JSON response
  res.json({
    message: "This is the PUT employees route, an employee was fully updated",
  });
});

// PATCH route for employees
app.patch("/employees", (req, res) => {
  // Send a descriptive JSON response
  res.json({
    message:
      "This is the PATCH employees route, an employee was partially updated",
  });
});

app.delete("/employees", (req, res) => {
  res.json({
    message: "This is the DELETE employees route, an employee was removed",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
