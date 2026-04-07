const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { successResponse, errorResponse } = require("../utils/responseHandler");

//  ADD TO CART 

exports.addToCart = async (req, res) => {

    try {

        const { productId, quantity } = req.body;

        if (!productId || !quantity) {
            return errorResponse(res, "Product ID and quantity required", 400);
        }

        if (quantity <= 0) {
            return errorResponse(res, "Quantity must be greater than 0", 400);
        }

        const product = await Product.findById(productId);

        if (!product) {
            return errorResponse(res, "Product not found", 404);
        }

        if (product.stock < quantity) {
            return errorResponse(res, "Not enough stock available", 400);
        }

        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {

            cart = new Cart({
                user: req.user.id,
                items: []
            });

        }

        if (!cart.items) {
            cart.items = [];
        }

        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex > -1) {

            cart.items[itemIndex].quantity += quantity;

        } else {

            cart.items.push({
                product: productId,
                quantity
            });

        }

        await cart.save();

        return successResponse(res, "Product added to cart", cart);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  GET CART 

exports.getCart = async (req, res) => {

    try {

        const cart = await Cart.findOne({ user: req.user.id })
            .populate("items.product");

        if (!cart) {
            return successResponse(res, "Cart empty", []);
        }

        return successResponse(res, "Cart fetched", cart);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  UPDATE CART QUANTITY 

exports.updateCartItem = async (req, res) => {

    try {

        const productId = req.params.id;
        const { quantity } = req.body;

        if (!productId || !quantity) {
            return errorResponse(res, "Product ID and quantity required", 400);
        }

        const cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return errorResponse(res, "Cart not found", 404);
        }

        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex === -1) {
            return errorResponse(res, "Product not in cart", 404);
        }

        cart.items[itemIndex].quantity = quantity;

        await cart.save();

        return successResponse(res, "Cart updated", cart);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  REMOVE ITEM 

exports.removeCartItem = async (req, res) => {

    try {

        const { productId } = req.body;

        const cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return errorResponse(res, "Cart not found", 404);
        }

        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        await cart.save();

        return successResponse(res, "Item removed from cart", cart);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  CLEAR CART 

exports.clearCart = async (req, res) => {

    try {

        const cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return errorResponse(res, "Cart not found", 404);
        }

        cart.items = [];

        await cart.save();

        return successResponse(res, "Cart cleared");

    } catch (error) {

        return errorResponse(res, error.message);

    }

};