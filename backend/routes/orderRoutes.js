const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getOrders,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

// Place Order
router.post("/", protect, placeOrder);

// Get User Orders
router.get("/", protect, getOrders);

module.exports = router;