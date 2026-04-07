const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware"); // your multer setup

//  ADD PRODUCT 
router.post("/add", protect, upload.single("image"), productController.addProduct);

//  UPDATE PRODUCT 
router.put("/update/:id", protect, upload.single("image"), productController.updateProduct);

//  DELETE PRODUCT 
router.delete("/delete/:id", protect, productController.deleteProduct);

//  SEARCH PRODUCTS 
router.get("/search", productController.searchProducts);

//  GET ALL PRODUCTS 
router.get("/", productController.getProducts);

//  GET SINGLE PRODUCT 
router.get("/:id", productController.getSingleProduct);

module.exports = router;