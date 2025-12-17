

const Order = require("../models/Order");
const Cart = require("../models/Cart");

/* ================= CREATE ORDER (CHECKOUT) ================= */
const createOrder = async (req, res) => {
  try {
    const userId = req.userData.id;
    const { paymentMethod } = req.body;

    if (!paymentMethod) {
      return res.status(400).json({ message: "Payment method required" });
    }

    // Get user's cart
    const cart = await Cart.findOne({ user: userId }).populate(
      "products.product"
    );

    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Prepare order items
    const items = cart.products.map((item) => ({
      productId: item.product._id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      total: item.product.price * item.quantity,
    }));

    const totalAmount = items.reduce(
      (sum, item) => sum + item.total,
      0
    );

    // Create order
    const order = await Order.create({
      user: userId,
      items,
      totalAmount,
      paymentMethod,
      status: "Pending",
    });

    // Clear cart after order placed
    await Cart.findOneAndDelete({ user: userId });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
  console.error("CREATE ORDER ERROR:", error); // 👈 ADD THIS

  res.status(500).json({
    message: "Order creation failed",
    error: error.message,
  });
}
}
/* ================= GET USER ORDERS ================= */
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userData.id }).sort({
      createdAt: -1,
    });

    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

/* ================= UPDATE ORDER STATUS (ADMIN) ================= */
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const validStatus = ["Pending", "On the Way", "Delivered"];
    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({
      message: "Order status updated",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update order",
      error: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  updateOrderStatus,
};
