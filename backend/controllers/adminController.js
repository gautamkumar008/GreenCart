const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { successResponse, errorResponse } = require("../utils/responseHandler");

//ADMIN DASHBOARD
exports.getDashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalProducts = await Product.countDocuments();

        const totalOrders = await Order.countDocuments();

        const deliveredOrders = await Order.countDocuments({ orderStatus: "delivered" });

        const cancelledOrders = await Order.countDocuments({ orderStatus: "cancelled" });

        const pendingOrders = await Order.countDocuments({ orderStatus: "pending" });


        const revenueData = await Order.aggregate([
            { $match: { orderStatus: "delivered" } },
            { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" } } }
        ]);

        const totalRevenue = revenueData.length > 0 ? revenueData[0].totalRevenue : 0;


        const dashboard = {
            totalUsers,
            totalProducts,
            totalOrders,
            deliveredOrders,
            cancelledOrders,
            pendingOrders,
            totalRevenue
        };

        return successResponse(res, "Dashboard data fetched", dashboard);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  GET ALL USERS 

exports.getUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        return successResponse(res, "Users fetched", users);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  DELETE USER 

exports.deleteUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return errorResponse(res, "User not found", 404);
        }

        await user.deleteOne();

        return successResponse(res, "User deleted successfully");

    } catch (error) {

        return errorResponse(res, error.message);

    }

};


//  GET ALL ORDERS 


exports.getOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("user", "name email")
            .populate("products.product")
            .sort({ createdAt: -1 });

        return successResponse(res, "Orders fetched", orders);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};



//  GET SINGLE ORDER 

exports.getSingleOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id)
            .populate("user", "name email")
            .populate("items.product");

        if (!order) {
            return errorResponse(res, "Order not found", 404);
        }

        return successResponse(res, "Order fetched", order);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};


//  UPDATE ORDER STATUS 

exports.updateOrderStatus = async (req, res) => {

    try {

        const { status } = req.body;

        const validStatus = [
            "pending",
            "confirmed",
            "shipped",
            "out_for_delivery",
            "delivered",
            "cancelled"
        ];

        if (!validStatus.includes(status)) {
            return errorResponse(res, "Invalid order status", 400);
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return errorResponse(res, "Order not found", 404);
        }

        order.orderStatus = status;

        await order.save();

        return successResponse(res, "Order status updated", order);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};