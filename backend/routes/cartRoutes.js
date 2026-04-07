const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");


//  ADD TO CART 
router.post("/add", protect, cartController.addToCart);


//  GET USER CART 
router.get("/", protect, cartController.getCart);


//  UPDATE CART ITEM 
router.put("/update/:id", protect, cartController.updateCartItem);


//  REMOVE CART ITEM 
router.delete("/remove/:id", protect, cartController.removeCartItem);


//  CLEAR CART 
router.delete("/clear", protect, cartController.clearCart);


module.exports = router;