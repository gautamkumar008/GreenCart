const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const orderController = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");


//  GET USER PROFILE 
router.get("/profile", protect, userController.getProfile);

//get  order
router.get("/:id", protect, orderController.getMyOrders);


//  UPDATE USER PROFILE 
router.put("/profile", protect, userController.updateProfile);


//  CHANGE PASSWORD 
router.put("/change-password", protect, userController.changePassword);


module.exports = router;