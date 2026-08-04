// Import our db connection pool
const pool = require("../config/db");

// Task 1: Fetch all products from the table
async function getAllProducts() {
  try {
    // Execute SELECT query and destructure the first element (rows)
    const [rows] = await pool.execute("SELECT * FROM products");
    return rows;
  } catch (error) {
    console.error("Could not get products:", error.message);
    throw error;
  }
}

// Task 2: Get a single product using its ID
async function getProductById(id) {
  try {
    // Use ? as a placeholder to safely pass the id parameter
    const [rows] = await pool.execute("SELECT * FROM products WHERE id = ?", [
      id,
    ]);
    // Return only the single record object, or null if nothing was found
    return rows[0] || null;
  } catch (error) {
    console.error("Could not get product by ID:", error.message);
    throw error;
  }
}

// Task 3: Insert a new product into the database
async function addProduct(name, price, category) {
  try {
    const [result] = await pool.execute(
      "INSERT INTO products (name, price, category) VALUES (?, ?, ?)",
      [name, price, category],
    );
    // Return the inserted product details along with the new ID created by MySQL
    return { id: result.insertId, name, price, category };
  } catch (error) {
    console.error("Could not add product:", error.message);
    throw error;
  }
}

// Task 4: Update an existing product by ID
async function updateProduct(id, name, price, category) {
  try {
    const [result] = await pool.execute(
      "UPDATE products SET name = ?, price = ?, category = ? WHERE id = ?",
      [name, price, category, id],
    );
    // Returns true if a row was changed, false if no row was updated
    return result.affectedRows > 0;
  } catch (error) {
    console.error("Could not update product:", error.message);
    throw error;
  }
}

// Task 5: Delete a product by ID
async function deleteProduct(id) {
  try {
    const [result] = await pool.execute("DELETE FROM products WHERE id = ?", [
      id,
    ]);
    // Returns true if the row was removed
    return result.affectedRows > 0;
  } catch (error) {
    console.error("Could not delete product:", error.message);
    throw error;
  }
}

// Export functions so index.js can use them
module.exports = {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
};
