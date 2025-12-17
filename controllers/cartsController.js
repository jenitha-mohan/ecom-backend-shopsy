
const Cart = require("../models/Cart");
const Product = require("../models/Product");

const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.userData.id })
    .populate("products.product");
  
  if (!cart) {
    return res.status(200).json({ message: "Cart not found", cart: [] });
  }
  
  res.status(200).json({ cart });
};

const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const cart = await Cart.findOne({ user: req.userData.id });

  if(!cart) {
    // create a cart and add
    const newCart = await Cart.create({ user: req.userData.id, products: [{ product: productId, quantity }] });
    return res.status(200).json({ message: "Cart created", cart: newCart });
  }
  const product = await Product.findById(productId);
  if(!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  cart.products.push({ product: productId, quantity });
  await cart.save();
  res.status(200).json({ message: "Product added to cart", cart });
}

// const updateCartItem = async (req, res) => {
//   const { productId, quantity } = req.body;

//   const cart = await Cart.findOne({ user: req.userData.id });
//   if (!cart) {
//     return res.status(404).json({ error: "Cart not found" });
//   }

//   const item = cart.products.find(
//     (item) => item.product.toString() === productId
//   );

//   if (!item) {
//     return res.status(404).json({ error: "Product not in cart" });
//   }

//   item.quantity = quantity; // set new quantity
//   await cart.save();

//   res.status(200).json({ message: "Cart item updated", cart });
// };

const updateCartItem = async (req, res) => {
  const { productId, quantity } = req.body;

  const cart = await Cart.findOne({ user: req.userData.id });
  if (!cart) {
    return res.status(404).json({ message: "Cart not found" });
  }

  const item = cart.products.find(
    (p) => p.product.toString() === productId
  );

  if (!item) {
    return res.status(404).json({ message: "Product not in cart" });
  }

  item.quantity = quantity;
  await cart.save();

  // 🔥 THIS IS THE FIX
  const populatedCart = await Cart.findOne({ user: req.userData.id })
    .populate("products.product");

  res.status(200).json({ cart: populatedCart });
};


/* ================= DELETE CART ITEM ================= */
const deleteCartItem = async (req, res) => {
  const { productId } = req.params;

  const cart = await Cart.findOne({ user: req.userData.id });
  if (!cart) {
    return res.status(404).json({ error: "Cart not found" });
  }

  cart.products = cart.products.filter(
    (item) => item.product.toString() !== productId
  );

  await cart.save();
  res.status(200).json({ message: "Cart item removed", cart });
};

/* ================= CLEAR CART (OPTIONAL) ================= */
const clearCart = async (req, res) => {
  await Cart.findOneAndDelete({ user: req.userData.id });
  res.status(200).json({ message: "Cart cleared" });
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  deleteCartItem,
  clearCart,
};




