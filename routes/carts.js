

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const {getCart,addToCart,updateCartItem,deleteCartItem,clearCart} = require("../controllers/cartsController")



router.get("/",authMiddleware,  getCart);
router.post("/",authMiddleware, addToCart);
// update quantity
router.put("/", authMiddleware, updateCartItem);

// delete single item
router.delete("/:productId", authMiddleware, deleteCartItem);

// clear entire cart (optional)
router.delete("/", authMiddleware, clearCart);


module.exports = router;

