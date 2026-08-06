// controllers/productController.js
const productModel = require("../models/productModel");

// handle GET request for all products
const fetchProducts = async (req, res) => {
  try {
    const products = await productModel.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    // catch DB or server errors and send 500 status code
    res.status(500).json({ error: error.message });
  }
};

// handle GET request for product by URL parameter id
const fetchProductById = async (req, res) => {
  try {
    const product = await productModel.getProductById(req.params.id);
    if (!product) {
      // return 404 if no item matched the id
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// handle POST request to add product
const addProduct = async (req, res) => {
  try {
    const { product_name, price, quantity } = req.body;
    const result = await productModel.createProduct(
      product_name,
      price,
      quantity,
    );
    // status 201 indicates resource creation succeeded
    res.status(201).json({ message: "Product created", id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// handle PUT request for updating a full product entry
const editProduct = async (req, res) => {
  try {
    const { product_name, price, quantity } = req.body;
    const result = await productModel.updateProduct(
      req.params.id,
      product_name,
      price,
      quantity,
    );

    // affectedRows is 0 when the id doesn't exist in DB
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// handle DELETE request to remove product entry
const removeProduct = async (req, res) => {
  try {
    const result = await productModel.deleteProduct(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  fetchProducts,
  fetchProductById,
  addProduct,
  editProduct,
  removeProduct,
};
