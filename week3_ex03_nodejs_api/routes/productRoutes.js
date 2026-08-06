// routes/productRoutes.js
const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

// defining endpoints and mapping them to controller functions
router.get("/", productController.fetchProducts);
router.get("/:id", productController.fetchProductById);
router.post("/", productController.addProduct);
router.put("/:id", productController.editProduct);
router.delete("/:id", productController.removeProduct);

module.exports = router;
