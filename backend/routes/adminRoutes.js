const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const productController = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/adminMiddleware");

const upload = require("../middleware/uploadMiddleware");

//  DASHBOARD 
router.get(
    "/dashboard",
    protect,
    isAdmin,
    adminController.getDashboard
);


//  USERS 
router.get(
    "/users",
    protect,
    isAdmin,
    adminController.getUsers
);

router.delete(
    "/users/:id",
    protect,
    isAdmin,
    adminController.deleteUser
);


//  ORDERS 
router.get(
    "/orders",
    protect,
    isAdmin,
    adminController.getOrders
);

router.get(
    "/orders/:id",
    protect,
    isAdmin,
    adminController.getSingleOrder
);

router.put(
    "/orders/:id/status",
    protect,
    isAdmin,
    adminController.updateOrderStatus
);


//  PRODUCTS (ADMIN) 

// Admin view all products
router.get(
    "/products",
    protect,
    isAdmin,
    productController.getProducts
);


// Admin add product
router.post(
    "/products",
    protect,
    isAdmin,
    upload.single("image"),
    productController.addProduct
);


// Admin update product
router.put(
    "/products/:id",
    protect,
    isAdmin,
    upload.single("image"),
    productController.updateProduct
);


// Admin delete product
router.delete(
    "/products/:id",
    protect,
    isAdmin,
    productController.deleteProduct
);


module.exports = router;