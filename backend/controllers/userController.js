const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { successResponse, errorResponse } = require("../utils/responseHandler");


// GET PROFILE

exports.getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return errorResponse(res, "User not found", 404);
        }

        return successResponse(res, "Profile fetched", user);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};



// UPDATE PROFILE

exports.updateProfile = async (req, res) => {

    try {

        const { name, phone } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return errorResponse(res, "User not found", 404);
        }

        if (name) user.name = name;
        if (phone) user.phone = phone;

        await user.save();

        return successResponse(res, "Profile updated", user);

    } catch (error) {

        return errorResponse(res, error.message);

    }

};



// CHANGE PASSWORD

exports.changePassword = async (req, res) => {

    try {

        const { oldPassword, newPassword } = req.body;

        const user = await User.findById(req.user.id);

        const match = await bcrypt.compare(oldPassword, user.password);

        if (!match) {
            return errorResponse(res, "Old password incorrect", 400);
        }

        const salt = await bcrypt.genSalt(10);

        user.password = await bcrypt.hash(newPassword, salt);

        await user.save();

        return successResponse(res, "Password changed");

    } catch (error) {

        return errorResponse(res, error.message);

    }

};