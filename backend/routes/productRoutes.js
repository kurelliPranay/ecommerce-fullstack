const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
// Add Product
router.post("/", protect, admin, addProduct);
// Get Products
router.get("/", getProducts);

// Update Product
router.put("/:id", protect, admin, updateProduct);

// Delete Product
router.delete("/:id", protect, admin, deleteProduct);
module.exports = router;