

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");
const {
  createOrder,
  getUserOrders,
  updateOrderStatus,
} = require("../controllers/ordersController");

// Checkout
router.post("/", authMiddleware, createOrder);

// Get logged-in user's orders
router.get("/", authMiddleware, getUserOrders);

// Admin: update order status
router.put("/:orderId", authMiddleware, adminMiddleware, updateOrderStatus);

module.exports = router;

