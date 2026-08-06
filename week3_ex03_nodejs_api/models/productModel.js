// models/productModel.js
const pool = require("../config/db");

// grab all records from products table and return the data array
const getAllProducts = async () => {
  const [rows] = await pool.execute("SELECT * FROM products");
  return rows;
};

// fetch single product using parameterized query to avoid SQL injection
const getProductById = async (id) => {
  const [rows] = await pool.execute("SELECT * FROM products WHERE id = ?", [
    id,
  ]);
  return rows[0]; // returning just the single product object
};

// insert a new product row into MySQL
const createProduct = async (product_name, price, quantity) => {
  const [result] = await pool.execute(
    "INSERT INTO products (product_name, price, quantity) VALUES (?, ?, ?)",
    [product_name, price, quantity],
  );
  return result; // contains insertId
};

// update product details based on id passed from controller
const updateProduct = async (id, product_name, price, quantity) => {
  const [result] = await pool.execute(
    "UPDATE products SET product_name = ?, price = ?, quantity = ? WHERE id = ?",
    [product_name, price, quantity, id],
  );
  return result; // gives back affectedRows to check if update actually matched a row
};

// delete product record matching id
const deleteProduct = async (id) => {
  const [result] = await pool.execute("DELETE FROM products WHERE id = ?", [
    id,
  ]);
  return result;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
