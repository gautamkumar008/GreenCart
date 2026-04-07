const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");


//  REGISTER 
router.post("/register", authController.register);


//  LOGIN 
router.post("/login", authController.login);


module.exports = router;