const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
// const { sendEmail } = require("../services/emailService");
// const { orderEmailTemplate } = require("../services/emailTemplate");
const { successResponse, errorResponse } = require("../utils/responseHandler");

//  PLACE ORDER 
exports.placeOrder = async (req, res) => {

    try {

        const { address, paymentMethod } = req.body;

        if (!address) {
            return errorResponse(res, "Delivery address required", 400);
        }

        if (!paymentMethod) {
            return errorResponse(res, "Payment method required", 400);
        }

        const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

        if (!cart || cart.items.length === 0) {
            return errorResponse(res, "Cart is empty", 400);
        }

        let totalPrice = 0;

        const orderItems = cart.items.map(item => {

            totalPrice += item.product.price * item.quantity;

            return {
                product: item.product._id,
                quantity: item.quantity,
                price: item.product.price
            };

        });


        //  ONLINE PAYMENT 
        if (paymentMethod === "online") {

            const { createOrder } = require("../services/paymentService");
            const razorOrder = await createOrder(totalPrice, `order_${Date.now()}`);

            return successResponse(res, "Order created. Complete payment.", {
                razorpayOrderId: razorOrder.id,
                amount: razorOrder.amount,
                currency: razorOrder.currency,
                items: orderItems
            });
        }

        //  COD ORDER CREATE 
        const order = new Order({
            user: req.user.id,
            products: orderItems,
            totalAmount: totalPrice,
            paymentMethod,
            paymentStatus: "pending",
            status: "pending"
        });


        await order.save();


        //  UPDATE PRODUCT STOCK 

        for (let item of cart.items) {

            const product = await Product.findById(item.product._id);

            if (!product) continue;

            product.stock -= item.quantity;

            if (product.stock < 0) {
                product.stock = 0;
            }

            if (product.stock === 0) {
                product.status = "out_of_stock";
            } else {
                product.status = "in_stock";
            }
            await product.save();

        }


        //  CLEAR CART 

        cart.items = [];

        await cart.save();


        return successResponse(res, "Order placed successfully", order);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  GET MY ORDERS 

exports.getMyOrders = async (req, res) => {

    try {

        const orders = await Order.find({ user: req.user.id })
            .populate("items.product")
            .sort({ createdAt: -1 });

        return successResponse(res, "Orders fetched", orders);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  TRACK ORDER 

exports.trackOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id)
            .populate("items.product");

        if (!order) {
            return errorResponse(res, "Order not found", 404);
        }

        if (order.user.toString() !== req.user.id) {
            return errorResponse(res, "Unauthorized access", 403);
        }

        return successResponse(res, "Order status fetched", {
            status: order.orderStatus,
            order
        });

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  CANCEL ORDER 

exports.cancelOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {
            return errorResponse(res, "Order not found", 404);
        }

        if (order.user.toString() !== req.user.id) {
            return errorResponse(res, "Unauthorized", 403);
        }

        if (order.orderStatus === "delivered") {
            return errorResponse(res, "Delivered orders cannot be cancelled", 400);
        }

        order.orderStatus = "cancelled";

        await order.save();

        return successResponse(res, "Order cancelled successfully", order);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};
