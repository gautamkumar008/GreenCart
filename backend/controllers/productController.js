const Product = require("../models/Product");
const { successResponse, errorResponse } = require("../utils/responseHandler");

//  ADD PRODUCT 

exports.addProduct = async (req, res) => {

    try {

        const { name, price, category, stock, description } = req.body;

        if (!name || !price || !category || !stock) {
            return errorResponse(res, "Required fields missing", 400);
        }

        const nameRegex = /^[A-Za-z0-9\s]{2,100}$/;

        if (!nameRegex.test(name)) {
            return errorResponse(res, "Invalid product name format", 400);
        }

        if (price <= 0) {
            return errorResponse(res, "Price must be greater than 0", 400);
        }

        if (stock < 0) {
            return errorResponse(res, "Stock cannot be negative", 400);
        }

        let image = "";

        if (req.file) {
            image = req.file.filename;
        }

        const product = new Product({
            name,
            price,
            category,
            stock,
            description,
            image,
            status: stock === 0 ? "out_of_stock" : "in_stock"
        });

        await product.save();

        return successResponse(res, "Product added successfully", product);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  GET ALL PRODUCTS 

exports.getProducts = async (req, res) => {

    try {

        const products = await Product.find().sort({ createdAt: -1 });

        return successResponse(res, "Products fetched", products);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  GET SINGLE PRODUCT 

exports.getSingleProduct = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return errorResponse(res, "Product not found", 404);
        }

        return successResponse(res, "Product fetched", product);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  UPDATE PRODUCT 

exports.updateProduct = async (req, res) => {

    try {

        const { name, price, category, stock, description } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {
            return errorResponse(res, "Product not found", 404);
        }

        if (name) product.name = name;
        if (price) product.price = price;
        if (category) product.category = category;
        if (stock !== undefined) {

            product.stock = stock;

            if (stock === 0) {
                product.status = "out_of_stock";
            } else {
                product.status = "in_stock";
            }

        }
        if (description) product.description = description;

        if (req.file) {
            product.image = req.file.filename;
        }

        await product.save();

        return successResponse(res, "Product updated", product);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  DELETE PRODUCT 

exports.deleteProduct = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return errorResponse(res, "Product not found", 404);
        }

        await product.deleteOne();

        return successResponse(res, "Product deleted successfully");

    } catch (error) {

        return errorResponse(res, error.message);

    }

};

//  SEARCH PRODUCTS 

exports.searchProducts = async (req, res) => {

    try {

        const keyword = req.query.keyword;

        if (!keyword) {
            return errorResponse(res, "Search keyword required", 400);
        }

        const products = await Product.find({
            name: { $regex: keyword, $options: "i" }
        });

        return successResponse(res, "Search results", products);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};