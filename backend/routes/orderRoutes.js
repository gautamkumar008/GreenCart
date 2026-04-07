const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");


//  PLACE ORDER 
router.post("/create", protect, orderController.placeOrder);


//  GET MY ORDERS 
router.get("/", protect, orderController.getMyOrders);


//  TRACK SINGLE ORDER 
router.get("/:id", protect, orderController.trackOrder);


//  CANCEL ORDER 
router.delete("/cancel/:id", protect, orderController.cancelOrder);

module.exports = router;