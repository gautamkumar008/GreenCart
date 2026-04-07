const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const { successResponse, errorResponse } = require("../utils/responseHandler");


//  REGISTER 

exports.register = async (req, res) => {
    try {

        const { name, email, password, phone } = req.body;

        // validation
        if (!name || !email || !password || !phone) {
            return errorResponse(res, "All fields are required", 400);
        }

        // regex validation
        const nameRegex = /^[A-Za-z ]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[6-9]\d{9}$/;

        if (!nameRegex.test(name)) {
            return errorResponse(res, "Name must contain only letters", 400);
        }

        if (!emailRegex.test(email)) {
            return errorResponse(res, "Invalid email format", 400);
        }

        if (!phoneRegex.test(phone)) {
            return errorResponse(res, "Phone must be 10 digits", 400);
        }

        if (password.length < 6) {
            return errorResponse(res, "Password must be at least 6 characters", 400);
        }

        // check existing user
        const userExists = await User.findOne({ email });

        if (userExists) {
            return errorResponse(res, "User already exists", 400);
        }

        // hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            phone,
            password: hashedPassword
        });

        const token = generateToken(user._id);

        return successResponse(res, "User registered successfully", {
            token
        });

    } catch (error) {

        return errorResponse(res, error.message, 500);

    }
};


//  LOGIN 

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return errorResponse(res, "Email and password required", 400);
        }

        const user = await User.findOne({ email });

        if (!user) {
            return errorResponse(res, "Invalid email or password", 401);
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return errorResponse(res, "Invalid email or password", 401);
        }

        const token = generateToken(user._id);

        const response = {
            id: user.id,
            email: user.email,
            name: user.name,
            token: token,
            phone: user.phone,
            role: user.role
        }

        return successResponse(res, "Login successful", {
            response,
            token
        });

    } catch (error) {

        return errorResponse(res, error.message, 500);

    }

};